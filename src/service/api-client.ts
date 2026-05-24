import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";

// ─── Constants ────────────────────────────────────────────────────────────────

const MAIN_BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;
const ADMIN_BASE_URL = process.env.EXPO_PUBLIC_ADMIN_BASE_URL;

if (!MAIN_BASE_URL) throw new Error("EXPO_PUBLIC_BASE_URL is not defined");
if (!ADMIN_BASE_URL)
  throw new Error("EXPO_PUBLIC_ADMIN_BASE_URL is not defined");

const BASE_URLS: Record<ApiBase, string> = {
  main: MAIN_BASE_URL,
  admin: ADMIN_BASE_URL,
};

// ─── Types ────────────────────────────────────────────────────────────────────

type ApiBase = "main" | "admin";
type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type ApiOptions<TBody = unknown> = {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
  /**
   * Pass `true` to attach the stored auth token from SecureStore.
   * Defaults to `true` for all requests; set `false` for public endpoints.
   */
  auth?: boolean;
  /**
   * Pass a custom signal to support request cancellation via AbortController.
   */
  signal?: AbortSignal;
};

type ApiResponse<T> =
  | { success: true; data: T; status: number }
  | { success: false; error: ApiFetchError };

// ─── Error Class ──────────────────────────────────────────────────────────────

export class ApiFetchError extends Error {
  status: number;
  data: unknown;
  endpoint: string;
  base: ApiBase;

  constructor(
    message: string,
    status: number,
    data: unknown,
    base: ApiBase,
    endpoint: string,
  ) {
    super(message);
    this.name = "ApiFetchError";
    this.status = status;
    this.data = data;
    this.endpoint = endpoint;
    this.base = base;
  }

  /** True for any 4xx client error */
  get isClientError() {
    return this.status >= 400 && this.status < 500;
  }

  /** True for any 5xx server error */
  get isServerError() {
    return this.status >= 500;
  }

  /** True when the request never reached the server (no network) */
  get isNetworkError() {
    return this.status === 0;
  }
}

// ─── Token Helpers ────────────────────────────────────────────────────────────

const TOKEN_KEY = "auth_token";

export const tokenStore = {
  get: () => SecureStore.getItemAsync(TOKEN_KEY),
  set: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  remove: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};

// ─── Request Builder ──────────────────────────────────────────────────────────

async function buildRequest<TBody>(
  url: string,
  options: ApiOptions<TBody>,
): Promise<{ init: RequestInit }> {
  const { method = "GET", body, headers = {}, auth = true, signal } = options;

  const isFormData = body instanceof FormData;

  const baseHeaders: Record<string, string> = {
    Accept: "application/json",
    ...(!isFormData && body !== undefined
      ? { "Content-Type": "application/json" }
      : {}),
    ...headers,
  };

  if (auth) {
    const token = await tokenStore.get();
    if (token) baseHeaders["Authorization"] = `Bearer ${token}`;
  }

  return {
    init: {
      method,
      headers: baseHeaders,
      credentials: "include",
      signal,
      ...(body !== undefined
        ? { body: isFormData ? (body as FormData) : JSON.stringify(body) }
        : {}),
    },
  };
}

// ─── Response Parser ──────────────────────────────────────────────────────────

async function parseResponse<T>(res: Response): Promise<T> {
  const contentType = res.headers.get("Content-Type") ?? "";
  if (contentType.includes("application/json")) {
    return res.json() as Promise<T>;
  }
  // Fall back to text for non-JSON responses (e.g. plain 200 OK)
  return res.text() as unknown as T;
}

// ─── Core Fetch ───────────────────────────────────────────────────────────────

/**
 * Core API fetch utility for Expo.
 *
 * Throws `ApiFetchError` on non-2xx responses so React Query / error boundaries
 * can catch structured errors. Returns typed data directly on success.
 *
 * @example
 * const user = await apiFetch<User>("main", "/users/me");
 *
 * @example – with body
 * const session = await apiFetch<Session>("main", "/auth/login", {
 *   method: "POST",
 *   body: { email, password },
 *   auth: false,
 * });
 */
export async function apiFetch<T>(
  base: ApiBase,
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const url = `${BASE_URLS[base]}${endpoint}`;
  const { init } = await buildRequest(url, options);

  let res: Response;

  try {
    res = await fetch(url, init);
  } catch (err) {
    // Network failure, DNS error, timeout, etc.
    const message =
      err instanceof Error ? err.message : "Network request failed";
    throw new ApiFetchError(message, 0, null, base, endpoint);
  }

  if (!res.ok) {
    let errorData: unknown = null;
    try {
      errorData = await parseResponse(res);
    } catch {
      // Response body may be empty on some error codes
    }

    // Auto-redirect on session expiry
    if (res.status === 401) {
      await tokenStore.remove();
      router.push("/(auth)/sign-in");
    }

    throw new ApiFetchError(
      `[${base.toUpperCase()}] ${options.method ?? "GET"} ${endpoint} → ${res.status} ${res.statusText}`,
      res.status,
      errorData,
      base,
      endpoint,
    );
  }

  // 204 No Content — return undefined cast as T
  if (res.status === 204) return undefined as T;

  return parseResponse<T>(res);
}

// ─── Safe Variant ─────────────────────────────────────────────────────────────

/**
 * Non-throwing variant — returns a discriminated union instead of throwing.
 * Useful in fire-and-forget scenarios or when you want inline error handling.
 *
 * @example
 * const result = await safeApiFetch<Profile>("main", "/profile");
 * if (!result.success) {
 *   if (result.error.status === 404) return showNotFound();
 * }
 * setProfile(result.data);
 */
export async function safeApiFetch<T>(
  base: ApiBase,
  endpoint: string,
  options: ApiOptions = {},
): Promise<ApiResponse<T>> {
  try {
    const data = await apiFetch<T>(base, endpoint, options);
    const status = 200; // success path; exact code not exposed here
    return { success: true, data, status };
  } catch (err) {
    if (err instanceof ApiFetchError) {
      return { success: false, error: err };
    }
    // Re-wrap unexpected errors
    return {
      success: false,
      error: new ApiFetchError(
        err instanceof Error ? err.message : "Unknown error",
        0,
        null,
        base,
        endpoint,
      ),
    };
  }
}

// ─── Convenience Wrappers ─────────────────────────────────────────────────────

export const api = {
  get: <T>(
    base: ApiBase,
    endpoint: string,
    options?: Omit<ApiOptions, "method" | "body">,
  ) => apiFetch<T>(base, endpoint, { ...options, method: "GET" }),

  post: <T, B = unknown>(
    base: ApiBase,
    endpoint: string,
    body?: B,
    options?: Omit<ApiOptions<B>, "method" | "body">,
  ) => apiFetch<T>(base, endpoint, { ...options, method: "POST", body }),

  put: <T, B = unknown>(
    base: ApiBase,
    endpoint: string,
    body?: B,
    options?: Omit<ApiOptions<B>, "method" | "body">,
  ) => apiFetch<T>(base, endpoint, { ...options, method: "PUT", body }),

  patch: <T, B = unknown>(
    base: ApiBase,
    endpoint: string,
    body?: B,
    options?: Omit<ApiOptions<B>, "method" | "body">,
  ) => apiFetch<T>(base, endpoint, { ...options, method: "PATCH", body }),

  delete: <T>(
    base: ApiBase,
    endpoint: string,
    options?: Omit<ApiOptions, "method">,
  ) => apiFetch<T>(base, endpoint, { ...options, method: "DELETE" }),
};

// ─── Usage Examples (remove in production) ───────────────────────────────────
//
// ① Basic GET
//    const user = await api.get<User>("main", "/users/me");
//
// ② POST with body
//    const session = await api.post<Session>("main", "/auth/login", { email, password }, { auth: false });
//
// ③ File upload
//    const fd = new FormData();
//    fd.append("avatar", { uri, name: "avatar.jpg", type: "image/jpeg" } as any);
//    await api.post("main", "/users/avatar", fd);
//
// ④ Cancellable request (e.g. inside useEffect)
//    const controller = new AbortController();
//    api.get<Search>("main", "/search", { signal: controller.signal });
//    return () => controller.abort();
//
// ⑤ Safe (non-throwing) variant
//    const result = await safeApiFetch<Profile>("main", "/profile");
//    if (!result.success) console.log(result.error.status);
