export function slugify(input) {
  const text = String(input).trim().toLowerCase();
  return text.replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
