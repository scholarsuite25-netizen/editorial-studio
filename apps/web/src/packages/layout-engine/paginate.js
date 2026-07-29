import { measureTextBlock } from "./textMeasure.js";

const PAGE_HEIGHT = 1123;
const PAGE_WIDTH = 794;
const MARGIN_TOP = 150;
const MARGIN_BOTTOM = 150;
const MARGIN_LEFT = 100;
const MARGIN_RIGHT = 100;

export function paginate(design) {
  let pages = [];
  let currentPage = createPage();

  for (const section of design.sections) {
    const block = createSectionBlock(section);

    if (!fits(currentPage, block)) {
      pages.push(currentPage);
      currentPage = createPage();
    }

    placeBlock(currentPage, block);
  }

  pages.push(currentPage);

  return pages;
}

function createPage() {
  return {
    y: MARGIN_TOP,
    content: []
  };
}

function fits(page, block) {
  return page.y + block.height <= PAGE_HEIGHT - MARGIN_BOTTOM;
}

function placeBlock(page, block) {
  block.y = page.y;
  page.content.push(block);
  page.y += block.height + 20;
}

function createSectionBlock(section) {
  const height =
    measureTextBlock(section.title, 20) +
    measureTextBlock(section.body, 14) +
    40;

  return {
    type: "section",
    ...section,
    height
  };
}
