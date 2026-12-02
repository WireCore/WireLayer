---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

DataTable: with an own empty state (`#empty`, React `empty`) a search or filter without hits now shows the no-results
text (`noResultsText`, default "No results") instead of the empty state – its next step ("Add person") is not the
answer to a search without hits. Without data the own content shows as before, the toolbar stays.
