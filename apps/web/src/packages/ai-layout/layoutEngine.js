export async function generateLayout(content, images, branding) {
  return content.map((article, index) => {
    const imageCount = article.images?.length || 0;

    let columns = 2;
    if (imageCount === 0) columns = 3;
    if (imageCount >= 2) columns = 1;

    return {
      id: index,
      title: article.title,
      body: article.body,
      columns,
      layout: autoFlow(article, columns),
      style: applyBranding(branding)
    };
  });
}

function autoFlow(article, columns) {
  return {
    wrapImages: true,
    spacing: "balanced",
    avoidWhiteSpace: true,
    columnFlow: columns
  };
}

function applyBranding(branding) {
  return {
    primaryColor: branding.primaryColor || "#0A2540",
    accentColor: branding.accentColor || "#FF6B00",
    fontHeading: "Montserrat",
    fontBody: "Merriweather"
  };
}
