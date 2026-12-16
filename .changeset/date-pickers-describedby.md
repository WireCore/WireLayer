---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

DatePicker, MonthPicker, YearPicker and DateRangePicker: `aria-describedby` reaches the date fields (next to the
description of a surrounding Field), so a hint like "Required" outside a Field is read with the field. Before, it was
dropped.
