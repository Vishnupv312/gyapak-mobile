import { StateItem } from "@/src/types/state.types";
import { apiFetch } from "./api-client";

export const fetchStates = async () => {
  const res = await apiFetch<StateItem[]>("main", "/api/state/list", {
    method: "GET",
  });
  // console.log(res);

  return res;
};
