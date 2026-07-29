export function flowColumns(section, columns = 2) {
  const columnWidth = (794 - 100) / columns;

  return {
    ...section,
    layout: {
      columns,
      columnWidth,
      gap: 20
    }
  };
}
