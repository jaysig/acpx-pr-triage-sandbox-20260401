export function slugify(input) {
  const text = String(input).toLowerCase();
  return text.replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
