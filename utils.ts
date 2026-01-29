// Fisher-Yates Shuffle
export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Remove un, une, le, la, l', des, les, etc.
export function stripArticle(text: string): string {
  // Regex matches start of string, common articles, case insensitive
  return text.replace(/^(un |une |le |la |l'|les |des |du |de la )/i, '').trim();
}