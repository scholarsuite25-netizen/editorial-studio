export function smartSplit(section) {
  const sentences = section.body.split(". ");

  let chunks = [];
  let current = "";

  sentences.forEach(s => {
    if ((current + s).length > 800) {
      chunks.push(current);
      current = s;
    } else {
      current += s + ". ";
    }
  });

  if (current) chunks.push(current);

  return chunks.map(chunk => ({
    ...section,
    body: chunk
  }));
}
