/**
 * Gera o próximo nome incremental: Mirai → Mirai 1 → Mirai 2 …
 */
export function nextIncrementalName(
  baseName: string,
  existing: string[],
): string {
  const escaped = baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`^${escaped}( (\\d+))?$`);
  const matches = existing.filter((name) => pattern.test(name));

  if (matches.length === 0) {
    return baseName;
  }

  if (!matches.includes(baseName)) {
    return baseName;
  }

  const numbers = matches.map((name) => {
    const match = name.match(new RegExp(`^${escaped} (\\d+)$`));
    return match ? parseInt(match[1], 10) : 0;
  });

  const max = Math.max(...numbers, 0);
  return `${baseName} ${max + 1}`;
}
