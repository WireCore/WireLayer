---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

CheckboxGroup and CheckboxCard: when the app refuses a change (the group's value or the card's `checked` stays the
same), the hidden checkbox goes back to the held state. Before, it stayed ticked while the box showed unchecked, so the
next click reported the wrong value (like Checkbox in 0.21.1).
