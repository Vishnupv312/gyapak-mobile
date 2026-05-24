import { darkColors, lightColors } from "@/src/theme/color";
import { SectionResponse } from "@/src/types/career.types";
import React from "react";
import {
    Linking,
    ScrollView,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from "react-native";

/* ─────────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────────── */

const MAX_DEPTH = 12;
const MAX_ITEMS = 500;
const COL_MIN_WIDTH = 140;

/* ─────────────────────────────────────────────────────────────
   THEME HOOK
   Only consumed for color values.
   All layout / spacing / typography lives in NativeWind className.
───────────────────────────────────────────────────────────── */

function useAppTheme() {
  const scheme = useColorScheme();
  return scheme === "dark" ? darkColors : lightColors;
}

/* ─────────────────────────────────────────────────────────────
   TYPE GUARDS & HELPERS  (logic unchanged)
───────────────────────────────────────────────────────────── */

function isObject(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function isPrimitive(val: unknown): val is string | number | boolean {
  return (
    typeof val === "string" ||
    typeof val === "number" ||
    typeof val === "boolean"
  );
}

function safeArray(val: unknown): unknown[] {
  return Array.isArray(val) ? val : [];
}

function safeObjectArray(val: unknown): Record<string, unknown>[] {
  return safeArray(val).filter(isObject) as Record<string, unknown>[];
}

function hasTableShape(obj: Record<string, unknown>): boolean {
  return (
    Array.isArray(obj.columns) &&
    obj.columns.length > 0 &&
    Array.isArray(obj.rows)
  );
}

function hasRowsOnly(obj: Record<string, unknown>): boolean {
  return (
    !Array.isArray(obj.columns) &&
    Array.isArray(obj.rows) &&
    obj.rows.length > 0 &&
    isObject(obj.rows[0])
  );
}

function hasSteps(obj: Record<string, unknown>): boolean {
  return Array.isArray(obj.steps) && obj.steps.length > 0;
}

function hasItems(obj: Record<string, unknown>): boolean {
  return Array.isArray(obj.items) && obj.items.length > 0;
}

function hasCards(obj: Record<string, unknown>): boolean {
  return Array.isArray(obj.cards) && obj.cards.length > 0;
}

function hasTextContent(obj: Record<string, unknown>): boolean {
  return (
    (typeof obj.content === "string" && obj.content.trim().length > 0) ||
    (typeof obj.text === "string" && obj.text.trim().length > 0) ||
    (typeof obj.description === "string" &&
      obj.description.trim().length > 0) ||
    (typeof obj.message === "string" && obj.message.trim().length > 0) ||
    (typeof obj.body === "string" && obj.body.trim().length > 0)
  );
}

function getTextContent(obj: Record<string, unknown>): string {
  return String(
    obj.content ?? obj.text ?? obj.description ?? obj.message ?? obj.body ?? "",
  ).trim();
}

function deriveColumns(rows: Record<string, unknown>[]): string[] {
  const seen = new Set<string>();
  for (const row of rows) {
    for (const key of Object.keys(row)) {
      if (!key.startsWith("_") && key !== "__v") seen.add(key);
    }
  }
  return Array.from(seen);
}

function looksLikeTable(rows: Record<string, unknown>[]): boolean {
  if (rows.length < 2) return false;
  const cols = deriveColumns(rows);
  if (cols.length < 2) return false;
  const threshold = Math.ceil(cols.length * 0.5);
  let matching = 0;
  for (const row of rows) {
    const shared = Object.keys(row).filter(
      (k) => !k.startsWith("_") && k !== "__v" && cols.includes(k),
    ).length;
    if (shared >= threshold) matching++;
  }
  return matching >= Math.ceil(rows.length * 0.6);
}

function formatLabel(key: string): string {
  return key
    .replace(/[-_]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function formatValue(val: unknown): string {
  if (val === null || val === undefined || val === "") return "—";
  if (typeof val === "number" && val === 0) return "NOT DISCLOSED";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  const str = String(val).trim();
  return str.length > 0 ? str : "—";
}

function isUrl(val: unknown): val is string {
  if (typeof val !== "string") return false;
  return /^https?:\/\//.test(val.trim());
}

const SKIP_KEYS = new Set([
  "type",
  "_id",
  "__v",
  "id",
  "createdAt",
  "updatedAt",
  "created_at",
  "updated_at",
]);

/* ─────────────────────────────────────────────────────────────
   SHARED TINY COMPONENTS
───────────────────────────────────────────────────────────── */

function Empty({ label }: { label: string }) {
  const colors = useAppTheme();
  return (
    <Text className="text-sm italic py-1" style={{ color: colors.muted }}>
      {label}
    </Text>
  );
}

function Truncated({ total, shown }: { total: number; shown: number }) {
  const colors = useAppTheme();
  return (
    <Text className="text-sm text-center py-2" style={{ color: colors.muted }}>
      Showing {shown} of {total} items
    </Text>
  );
}

function ExternalLink({ href, label }: { href: string; label?: string }) {
  const colors = useAppTheme();
  return (
    <TouchableOpacity
      className="flex-row items-center gap-1"
      activeOpacity={0.7}
      onPress={() => Linking.openURL(href)}
    >
      <Text className="text-sm" style={{ color: colors.primary }}>
        {label ?? "Link"} ↗
      </Text>
    </TouchableOpacity>
  );
}

/* ─────────────────────────────────────────────────────────────
   TABLE RENDERER
   Horizontal ScrollView keeps wide tables scrollable.
   Column width is a JS constant since it drives layout math.
───────────────────────────────────────────────────────────── */

function TableRenderer({
  columns,
  rows,
}: {
  columns: string[];
  rows: Record<string, unknown>[];
}) {
  const colors = useAppTheme();
  if (rows.length === 0) return <Empty label="No data available" />;

  const cols = columns.length > 0 ? columns : deriveColumns(rows);
  const display = rows.slice(0, MAX_ITEMS);

  return (
    <View
      className="rounded-lg border overflow-hidden"
      style={{ borderColor: colors.border }}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View>
          {/* Header */}
          <View
            className="flex-row"
            style={{ backgroundColor: colors.elevatedCard }}
          >
            {cols.map((col) => (
              <View
                key={col}
                className="px-4 py-2.5 border-b"
                style={{
                  width: COL_MIN_WIDTH,
                  borderBottomColor: colors.border,
                }}
              >
                <Text
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: colors.muted }}
                >
                  {formatLabel(col)}
                </Text>
              </View>
            ))}
          </View>

          {/* Data rows */}
          {display.map((row, i) => {
            const isTotalRow =
              String(row[cols[0]] ?? "")
                .toLowerCase()
                .trim() === "total";
            return (
              <View
                key={i}
                className="flex-row"
                style={{
                  borderBottomWidth: i < display.length - 1 ? 1 : 0,
                  borderBottomColor: colors.border,
                }}
              >
                {cols.map((col, colIdx) => {
                  const cell = row[col];
                  return (
                    <View
                      key={col}
                      className="px-4 py-2.5"
                      style={{ width: COL_MIN_WIDTH }}
                    >
                      {isUrl(cell) ? (
                        <ExternalLink href={cell} label="View" />
                      ) : isObject(cell) || Array.isArray(cell) ? (
                        <DataRenderer data={cell} depth={1} nested />
                      ) : (
                        <Text
                          className={
                            isTotalRow
                              ? "text-sm font-semibold"
                              : colIdx === 0
                                ? "text-sm font-medium"
                                : "text-sm"
                          }
                          style={{
                            color:
                              isTotalRow || colIdx === 0
                                ? colors.foreground
                                : colors.muted,
                          }}
                        >
                          {formatValue(cell)}
                        </Text>
                      )}
                    </View>
                  );
                })}
              </View>
            );
          })}
        </View>
      </ScrollView>
      {rows.length > MAX_ITEMS && (
        <Truncated total={rows.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   STEPS RENDERER
───────────────────────────────────────────────────────────── */

function StepsRenderer({ steps, depth }: { steps: unknown[]; depth: number }) {
  const colors = useAppTheme();
  const display = steps.slice(0, MAX_ITEMS);

  return (
    <View className="gap-2.5">
      {display.map((step, i) => (
        <View key={i} className="flex-row items-start gap-3">
          <View
            className="w-6 h-6 rounded-full items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: colors.elevatedCard }}
          >
            <Text
              className="text-xs font-semibold"
              style={{ color: colors.muted }}
            >
              {i + 1}
            </Text>
          </View>
          <View className="flex-1">
            {isPrimitive(step) ? (
              <Text
                className="text-sm leading-relaxed"
                style={{ color: colors.foreground }}
              >
                {formatValue(step)}
              </Text>
            ) : (
              <DataRenderer data={step} depth={depth + 1} nested />
            )}
          </View>
        </View>
      ))}
      {steps.length > MAX_ITEMS && (
        <Truncated total={steps.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   ITEMS RENDERER
───────────────────────────────────────────────────────────── */

function ItemsRenderer({ items, depth }: { items: unknown[]; depth: number }) {
  const colors = useAppTheme();
  const display = items.slice(0, MAX_ITEMS);

  return (
    <View className="gap-1.5">
      {display.map((item, i) => (
        <View key={i} className="flex-row items-start gap-2.5 py-1">
          <View
            className="w-1.5 h-1.5 rounded-full shrink-0 mt-[7px]"
            style={{ backgroundColor: colors.muted }}
          />
          <View className="flex-1">
            {isPrimitive(item) ? (
              <Text
                className="text-sm leading-relaxed"
                style={{ color: colors.foreground }}
              >
                {formatValue(item)}
              </Text>
            ) : (
              <DataRenderer data={item} depth={depth + 1} nested />
            )}
          </View>
        </View>
      ))}
      {items.length > MAX_ITEMS && (
        <Truncated total={items.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   CARDS RENDERER  (2-column grid)
───────────────────────────────────────────────────────────── */

function CardsRenderer({
  cards,
  depth,
}: {
  cards: Record<string, unknown>[];
  depth: number;
}) {
  const colors = useAppTheme();
  const display = cards.slice(0, MAX_ITEMS);

  // chunk into rows of 2
  const rows: Record<string, unknown>[][] = [];
  for (let i = 0; i < display.length; i += 2)
    rows.push(display.slice(i, i + 2));

  return (
    <View className="gap-3">
      {rows.map((pair, rowIdx) => (
        <View key={rowIdx} className="flex-row gap-3">
          {pair.map((card, i) => {
            const title =
              card.title ??
              card.label ??
              card.name ??
              card.heading ??
              `Card ${rowIdx * 2 + i + 1}`;
            const body =
              card.body ??
              card.value ??
              card.description ??
              card.content ??
              card.text ??
              card.summary;

            return (
              <View
                key={i}
                className="flex-1 rounded-lg border p-4"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.card,
                }}
              >
                <Text
                  className="text-xs font-semibold uppercase tracking-wider mb-1.5"
                  style={{ color: colors.muted }}
                >
                  {formatValue(title)}
                </Text>

                {body != null ? (
                  isObject(body) || Array.isArray(body) ? (
                    <DataRenderer data={body} depth={depth + 1} nested />
                  ) : isUrl(body) ? (
                    <ExternalLink href={String(body)} />
                  ) : (
                    <Text
                      className="text-sm font-medium"
                      style={{ color: colors.foreground }}
                    >
                      {formatValue(body)}
                    </Text>
                  )
                ) : (
                  <KeyValueRenderer
                    entries={Object.entries(card).filter(
                      ([k]) =>
                        !["title", "label", "name", "heading"].includes(k) &&
                        !SKIP_KEYS.has(k),
                    )}
                    depth={depth + 1}
                  />
                )}
              </View>
            );
          })}
          {/* Empty filler when card count is odd */}
          {pair.length === 1 && <View className="flex-1" />}
        </View>
      ))}
      {cards.length > MAX_ITEMS && (
        <Truncated total={cards.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   KEY VALUE RENDERER
───────────────────────────────────────────────────────────── */

function KeyValueRenderer({
  entries,
  depth,
}: {
  entries: [string, unknown][];
  depth: number;
}) {
  const colors = useAppTheme();
  const filtered = entries.filter(([k]) => !SKIP_KEYS.has(k));
  if (filtered.length === 0) return null;

  return (
    <View className="gap-2.5">
      {filtered.map(([key, val]) => (
        <View key={key} className="mt-0.5">
          {val == null ? (
            <Text className="text-sm" style={{ color: colors.muted }}>
              —
            </Text>
          ) : isUrl(val) ? (
            <ExternalLink href={String(val)} />
          ) : isObject(val) || Array.isArray(val) ? (
            <DataRenderer data={val} depth={depth + 1} nested />
          ) : (
            <Text className="text-sm" style={{ color: colors.foreground }}>
              {formatValue(val)}
            </Text>
          )}
        </View>
      ))}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   PRIMITIVE ARRAY RENDERER
───────────────────────────────────────────────────────────── */

function PrimitiveArrayRenderer({ items }: { items: unknown[] }) {
  const colors = useAppTheme();
  const display = items.slice(0, MAX_ITEMS);

  return (
    <View className="gap-1.5">
      {display.map((item, i) => (
        <View key={i} className="flex-row items-start gap-2.5 py-1">
          <View
            className="w-1.5 h-1.5 rounded-full shrink-0 mt-[7px]"
            style={{ backgroundColor: colors.muted }}
          />
          <View className="flex-1">
            {isUrl(item) ? (
              <ExternalLink href={String(item)} />
            ) : (
              <Text
                className="text-sm leading-relaxed"
                style={{ color: colors.foreground }}
              >
                {formatValue(item)}
              </Text>
            )}
          </View>
        </View>
      ))}
      {items.length > MAX_ITEMS && (
        <Truncated total={items.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   MIXED ARRAY RENDERER
───────────────────────────────────────────────────────────── */

function MixedArrayRenderer({
  items,
  depth,
}: {
  items: unknown[];
  depth: number;
}) {
  const colors = useAppTheme();
  const display = items.slice(0, MAX_ITEMS);

  return (
    <View className="gap-3">
      {display.map((item, i) => (
        <View
          key={i}
          className="rounded-lg border p-3.5"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.card,
          }}
        >
          <DataRenderer data={item} depth={depth + 1} nested />
        </View>
      ))}
      {items.length > MAX_ITEMS && (
        <Truncated total={items.length} shown={MAX_ITEMS} />
      )}
    </View>
  );
}

/* ─────────────────────────────────────────────────────────────
   CORE RECURSIVE RENDERER
───────────────────────────────────────────────────────────── */

function DataRenderer({
  data,
  sectionType,
  depth = 0,
  nested = false,
}: {
  data: unknown;
  sectionType?: string;
  depth?: number;
  nested?: boolean;
}) {
  const colors = useAppTheme();

  if (
    data == null ||
    typeof data === "function" ||
    typeof data === "symbol" ||
    typeof data === "bigint"
  )
    return null;

  if (depth > MAX_DEPTH) {
    return (
      <Text className="text-sm italic" style={{ color: colors.muted }}>
        [Nested data truncated]
      </Text>
    );
  }

  // ── Primitive ──────────────────────────────────────────────
  if (isPrimitive(data)) {
    if (isUrl(data)) return <ExternalLink href={data} />;
    return (
      <Text
        className="text-sm leading-relaxed"
        style={{ color: nested ? colors.foreground : colors.muted }}
      >
        {formatValue(data)}
      </Text>
    );
  }

  // ── Array ──────────────────────────────────────────────────
  if (Array.isArray(data)) {
    if (data.length === 0) return <Empty label="No items" />;
    if (data.every(isPrimitive)) return <PrimitiveArrayRenderer items={data} />;
    if (data.every(isObject) && data.length > 1) {
      const objData = data as Record<string, unknown>[];
      if (looksLikeTable(objData)) {
        return (
          <TableRenderer columns={deriveColumns(objData)} rows={objData} />
        );
      }
    }
    if (data.length === 1) {
      return <DataRenderer data={data[0]} depth={depth + 1} nested={nested} />;
    }
    return <MixedArrayRenderer items={data} depth={depth} />;
  }

  // ── Date ───────────────────────────────────────────────────
  if (data instanceof Date) {
    return (
      <Text className="text-sm" style={{ color: colors.muted }}>
        {isNaN(data.getTime())
          ? "Invalid date"
          : data.toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
      </Text>
    );
  }

  // ── Object ─────────────────────────────────────────────────
  const obj = data as Record<string, unknown>;

  if (hasTableShape(obj) || sectionType === "table") {
    const columns = (Array.isArray(obj.columns) ? obj.columns : []) as string[];
    const rows = safeObjectArray(obj.rows);
    return (
      <TableRenderer
        columns={columns.length > 0 ? columns : deriveColumns(rows)}
        rows={rows}
      />
    );
  }

  if (hasRowsOnly(obj)) {
    const rows = safeObjectArray(obj.rows);
    return <TableRenderer columns={deriveColumns(rows)} rows={rows} />;
  }

  if (hasSteps(obj))
    return <StepsRenderer steps={safeArray(obj.steps)} depth={depth} />;

  if (hasItems(obj))
    return <ItemsRenderer items={safeArray(obj.items)} depth={depth} />;

  if (hasCards(obj))
    return <CardsRenderer cards={safeObjectArray(obj.cards)} depth={depth} />;

  if (hasTextContent(obj)) {
    const text = getTextContent(obj);
    const rest = Object.entries(obj).filter(
      ([k]) =>
        !["content", "text", "description", "message", "body"].includes(k) &&
        !SKIP_KEYS.has(k),
    );
    return (
      <View className="gap-2.5">
        <Text
          className="text-sm leading-relaxed"
          style={{ color: colors.muted }}
        >
          {text}
        </Text>
        {rest.length > 0 && (
          <KeyValueRenderer entries={rest} depth={depth + 1} />
        )}
      </View>
    );
  }

  // Single-key wrapper → unwrap
  const entries = Object.entries(obj).filter(([k]) => !SKIP_KEYS.has(k));
  if (
    entries.length === 1 &&
    (isObject(entries[0][1]) || Array.isArray(entries[0][1]))
  ) {
    return <DataRenderer data={entries[0][1]} depth={depth + 1} nested />;
  }

  if (entries.length === 0) return <Empty label="No data available" />;
  return <KeyValueRenderer entries={entries} depth={depth} />;
}

/* ─────────────────────────────────────────────────────────────
   PUBLIC EXPORT
───────────────────────────────────────────────────────────── */

export default function GenericSection({
  section,
}: {
  section: SectionResponse;
}) {
  const colors = useAppTheme();
  if (!section) return null;

  const label = section.label ?? section.type ?? "Section";

  return (
    <View
      className="rounded-xl border overflow-hidden"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.card,
      }}
    >
      {/* Header */}
      <View
        className="px-5 py-3.5 border-b"
        style={{ borderBottomColor: colors.border }}
      >
        <Text
          className="text-[15px] font-bold tracking-tight"
          style={{ color: colors.foreground }}
        >
          {label}
        </Text>
      </View>

      {/* Body */}
      <View className="p-5">
        <DataRenderer data={section.data} sectionType={section.type} />
      </View>
    </View>
  );
}
