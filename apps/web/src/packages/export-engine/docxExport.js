import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Header,
  ImageRun,
  HorizontalPositionRelativeFrom,
  HorizontalPositionAlign,
  VerticalPositionRelativeFrom,
  VerticalPositionAlign,
} from "docx";
import fs from "fs";

export async function exportDOCX(pages, options = {}) {
  const { backgroundImagePath } = options;

  let headers = {};
  
  if (backgroundImagePath && fs.existsSync(backgroundImagePath)) {
    headers = {
      default: new Header({
        children: [
          new Paragraph({
            children: [
              new ImageRun({
                data: fs.readFileSync(backgroundImagePath),
                transformation: {
                  width: 794,
                  height: 1123,
                },
                floating: {
                  horizontalPosition: {
                    relative: HorizontalPositionRelativeFrom.PAGE,
                    align: HorizontalPositionAlign.LEFT,
                  },
                  verticalPosition: {
                    relative: VerticalPositionRelativeFrom.PAGE,
                    align: VerticalPositionAlign.TOP,
                  },
                  behindDocument: true,
                },
              }),
            ],
          }),
        ],
      }),
    };
  }

  const doc = new Document({
    sections: pages.map(page => ({
      headers: headers,
      properties: {
        page: {
          margin: {
            top: 2000,
            bottom: 2000,
            left: 1500,
            right: 1500
          }
        }
      },
      children: renderPage(page)
    }))
  });

  const buffer = await Packer.toBuffer(doc);
  const path = "./newsletter.docx";
  fs.writeFileSync(path, buffer);

  return path;
}

function renderPage(page) {
  let elements = [];

  page.content.forEach(block => {
    elements.push(
      new Paragraph({
        text: block.title,
        heading: HeadingLevel.HEADING_1
      })
    );

    elements.push(
      new Paragraph({
        children: [new TextRun(block.body)]
      })
    );
  });

  return elements;
}
