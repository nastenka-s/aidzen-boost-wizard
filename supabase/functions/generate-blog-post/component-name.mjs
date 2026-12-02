// Keep source filenames and React identifiers valid for numeric article slugs.
export function pascalCase(slug) {
  const name = slug
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("")
    .replace(/[^A-Za-z0-9]/g, "");
  return /^[A-Z]/.test(name) ? name : `Article${name}`;
}