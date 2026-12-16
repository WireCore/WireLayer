---
'@wirecore/wirelayer-vue': patch
---

Field: an `error` slot that comes later (`<template v-if="…" #error>`) now marks the field invalid and shows the
message. Vue does not track slots, so the field read them only once; `invalid` no longer has to be set as well.
