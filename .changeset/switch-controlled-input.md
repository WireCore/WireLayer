---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

Switch: when controlled and the app refuses a change (`checked` stays the same), the hidden checkbox goes back to
`checked`. Before, it stayed ticked while the switch showed "off", so the next click reported `false` and seemed to do
nothing.
