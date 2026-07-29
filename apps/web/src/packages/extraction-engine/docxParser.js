import mammoth from "mammoth";

export async function parseDocx(filePath) {
  const result = await mammoth.convertToHtml({ path: filePath });
  const html = result.value;

  const sections = [];
  
  // Basic Regex parsing for H1 headings
  const articleRegex = /<h1>(.*?)<\/h1>(.*?)(?=<h1>|$)/gi;
  let match;

  while ((match = articleRegex.exec(html)) !== null) {
    const title = match[1].replace(/<[^>]+>/g, ""); 
    const rawBody = match[2];
    
    // Extract embedded images as base64 strings
    const imageRegex = /<img.*?src="(data:image\/.*?)".*?>/gi;
    const images = [];
    let imgMatch;
    while ((imgMatch = imageRegex.exec(rawBody)) !== null) {
      images.push(imgMatch[1]);
    }
    
    // Clean body text
    const body = rawBody.replace(/<[^>]+>/g, " ").trim();
    
    sections.push({ title, body, images });
  }

  // Fallback if no <h1> tags exist in the docx
  if (sections.length === 0) {
    const imageRegex = /<img.*?src="(data:image\/.*?)".*?>/gi;
    const images = [];
    let imgMatch;
    while ((imgMatch = imageRegex.exec(html)) !== null) {
      images.push(imgMatch[1]);
    }
    sections.push({
      title: "Extracted Article",
      body: html.replace(/<[^>]+>/g, " ").trim(),
      images
    });
  }

  return sections;
}
