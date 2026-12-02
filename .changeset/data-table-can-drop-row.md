---
'@wirecore/wirelayer-vue': minor
'@wirecore/wirelayer-react': minor
---

DataTable: `canDropRow(row, target, position)` limits where a row may be dropped with `reorderableRows` (e.g. only
within its class). Where it returns false there is no drop line and no `row-reorder` (React: `onRowReorder`), and the
arrow keys of the drag handle stop before that row. Not used in tree tables.
