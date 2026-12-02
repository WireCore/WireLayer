---
'@wirecore/wirelayer-vue': patch
'@wirecore/wirelayer-react': patch
---

SearchField: `as="div"` for a search inside another form (e.g. a dialog's): no nested `<form>` (invalid HTML), the
`role="search"` stays, and Enter only emits `submit` (React: `onSubmit`) without submitting the outer form – unless an
open suggestion takes the Enter. Default `form`, as before.
