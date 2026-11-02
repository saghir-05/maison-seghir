/**
 * Pick the right value out of a localised field.
 *
 * Data uses `{ ar, fr, en, es }` objects everywhere so the same shape can come
 * from a future API. Plain strings pass through unchanged, which keeps the
 * helper safe for optional CMS fields.
 */
export function localize(value, language = "ar") {
  if (value == null) return "";
  if (typeof value === "string") return value;

  const base = String(language).split("-")[0];
  return value[base] ?? value.ar ?? Object.values(value)[0] ?? "";
}
