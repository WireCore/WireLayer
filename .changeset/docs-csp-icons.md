---
'@wirecore/wirelayer-mcp': patch
---

Guides: running under a strict Content Security Policy (Vite's `assetsInlineLimit: 0`, so the fonts of `fonts.css` are
not inlined as `data:`; no inline styles needed), and the icons: Lucide is not exported, add `@lucide/vue` /
`lucide-react` to the app's own dependencies. The new props: CopyButton `copied`, NativeSelect `group`,
`aria-describedby` on the date pickers.
