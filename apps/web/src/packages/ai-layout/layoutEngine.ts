import { Article, LayoutResult, LayoutPage } from "./types";

export function generateLayout(articles: any[], settings: any) {
  return {
    pages: articles.map((article) => {
      const length = article.body.length;
      const images = article.images?.length || 0;

      let columns = 2;

      if (settings?.forceColumns) {
        columns = settings.forceColumns;
      } else {
        if (length < 800 && images > 0) columns = 1;
        else if (length > 2000) columns = 3;
      }

      return {
        columns,
        blocks: [
          {
            type: "article",
            wrapImages: true,
            content: article,
          },
        ],
      };
    }),
  };
}
