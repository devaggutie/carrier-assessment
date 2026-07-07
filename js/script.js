/*
 Everything in this file is purely additive. The CSS will take care of the mobile responsiveness of the table. In my current position I just made a searchable FAQ table and figured that functionality would help here as well.

 Feature:
 Live filter/search per table (nice-to-have for a ~50-row table on a small phone screen).
 */

document.addEventListener("DOMContentLoaded", () => {
  const tables = [
    { tableId: "status-table", searchId: "status-search", countId: "status-count" },
    { tableId: "menu-table", searchId: "menu-search", countId: "menu-count" },
  ];

  tables.forEach(setupTable);
});

function setupTable({ tableId, searchId, countId }) {
  const table = document.getElementById(tableId);
  const searchInput = document.getElementById(searchId);
  const countEl = document.getElementById(countId);
  if (!table) return;

  const tbody = table.querySelector("tbody");
  const rows = Array.from(tbody.querySelectorAll("tr"));

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      filterRows(rows, searchInput.value, countEl);
    });
    // Set the initial count on load.
    filterRows(rows, "", countEl);
  }
}

/*
Hides rows that don't match the query. Matching is a case-insensitive substring match against the row's full text 
*/
function filterRows(rows, query, countEl) {
  const needle = query.trim().toLowerCase();
  let visibleCount = 0;

  rows.forEach((row) => {
    const haystack = row.textContent.toLowerCase();
    const matches = needle === "" || haystack.includes(needle);
    row.classList.toggle("is-hidden", !matches);
    if (matches) visibleCount += 1;
  });

  if (countEl) {
    countEl.textContent = needle
      ? `${visibleCount} match${visibleCount === 1 ? "" : "es"}`
      : `${rows.length} rows`;
  }
}