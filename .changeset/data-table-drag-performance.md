---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

DataTable `reorderableRows`: dragging a row no longer renders the whole table on every `dragover` – the drop target only
changes when the row or the position changes, and moving between the cells of a row no longer clears it. With ~150
rows each extra render took 60–90 ms, so dragging stuttered.
