---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

Checkbox: when controlled and the app refuses a change (`checked` stays the same), the hidden checkbox goes back to
`checked`, also to `indeterminate`. Before, it stayed ticked while the box showed unchecked, so the next click
reported `false` and seemed to do nothing (like Switch in 0.21.0).
