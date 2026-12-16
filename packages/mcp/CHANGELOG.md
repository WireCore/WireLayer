# @wirecore/wirelayer-mcp

## 0.3.5

### Patch Changes

- 8275f3f: Guides: running under a strict Content Security Policy (Vite's `assetsInlineLimit: 0`, so the fonts of `fonts.css` are
  not inlined as `data:`; no inline styles needed), and the icons: Lucide is not exported, add `@lucide/vue` /
  `lucide-react` to the app's own dependencies. The new props: CopyButton `copied`, NativeSelect `group`,
  `aria-describedby` on the date pickers.

## 0.3.4

### Patch Changes

- 4742ccd: Extra attributes and listeners (`data-*`, `id`, `title`, `aria-describedby` …) now land on the outermost element of
  these components – before, Vue passed on only `class` and `style`, and the React props did not take them:
  AngleSlider, BarChart, BlockUi, Calendar, Carousel, CascadeSelect, Chart, ColorPicker, CompositeChart, CopyButton,
  DataView, Editor, Fieldset, Gallery, JsonViewer, Knob, LineChart, Listbox, LogViewer, MeterGroup, NavigationMenu,
  NotificationCenter (Vue), OrderList, OrgChart, Panel, PickList, PieChart, PinInput, ProgressCircle, Rating,
  ScrollPanel, SidebarNav, SignaturePad, Sortable, SpeedDial (its button), SplitButton, Splitter, Spoiler, Stepper,
  TableOfContents, Timeline, Toolbar, Tree, TreeSelect, VirtualTree and WaterfallChart. A `Tour` step or a test can
  target them by e.g. `data-tour` without a wrapper element.

    - `aria-label` still names what it labels, not the outer element: the list of Sortable and Listbox, the tree of Tree,
      VirtualTree and JsonViewer, the dial of Knob, the field of CascadeSelect, TreeSelect, ColorPicker, PinInput and
      Editor.
    - An `id` on a component built on an Ark root (e.g. Carousel, Stepper, Tree) becomes that root's id, so Ark keeps
      finding it. A control's own `id` prop is unchanged; Fieldset takes `id` as the base of its legend's and texts' ids.

## 0.3.3

### Patch Changes

- ad4939e: READMEs and the guide "Getting started": installation with npm, pnpm, Yarn and Bun (React Native: also
  `npx expo install`).

## 0.3.2

### Patch Changes

- ed18228: The MCP server knows the new props, events and stories for desktop apps (focus API of the text fields, typed values,
  open state of Select, Combobox and ContextMenu, Menu `closeOn*` and `highlightFirst`, Alert actions, compact Progress,
  `mono`, Dialog `titlePosition`) and the section "Desktop apps" in the guide "Getting started › Migrating from PrimeVue".

## 0.3.1

### Patch Changes

- e7ecc8e: New guide "Getting started › Migrating from PrimeVue" (also in `llms-full.txt` and the MCP server): PrimeVue
  components and APIs side by side with their WireLayer counterparts, and the places where the two behave differently.

## 0.3.0

### Minor Changes

- 056ef12: Closes gaps found when moving an app from PrimeVue.

    **Changed default:** with `stateKey`, the DataTable no longer saves the selection (`stateExclude` defaults to
    `['selection']`); a selection saved earlier is not restored either. Pass `stateExclude: []` (Vue `:state-exclude="[]"`)
    to keep it as before.

    DataTable

    - `resetFilters()` and `resetState()` (filters, search, page; plus sorting back to `defaultSorting`, no selection,
      saved state forgotten); `filterReset` adds a "Reset filters" button to the toolbar
    - Column `filterInputProps` (`placeholder`, `filter`, `maxShown`, `clearable`) for the built-in filter inputs, and an own
      option template: Vue `#option-<id>`, React `renderOption` (also for select editors); choices can have `keywords`
    - `selectedRows` – the selection as row objects, both ways (Vue `v-model:selected-rows`, React with
      `onSelectedRowsChange`)
    - `stateExclude` – parts of the state that `stateKey` does not keep; `showFilters` is saved now
    - Column `cellClass` (a text or per row), `headerClass` and `headerHidden` (header text for screen readers only)
    - `rowKeywords` – more text the search finds a row by, e.g. fields without a column
    - Fixed (Vue): controlled props are compared by value – an equal copy (inline in the template, from a computed) no
      longer resets the user's sorting, page or filters; a new page no longer resets the rows per page the user chose (so
      the saved `pageSize` sticks)

    Forms and lists

    - Select, MultiSelect, Combobox: an item with the value `null` (e.g. "All") is a choice of its own; `itemKeywords` –
      the search also finds items by other fields (items can bring `keywords`)
    - Field (Vue): slots `#label`, `#helper-text`, `#success`, `#error`, part of the control's description; FormField
      passes them on
    - SegmentedControl, RadioGroup, ChipGroup inside a Field: named by its label, described by its texts; SegmentedControl
      `label` is optional there; SegmentedControl stays as wide as its segments in a column (e.g. a Field)
    - DatePicker, DateRangePicker, MonthPicker, YearPicker: `placeholder` while the field is empty and not focused
    - FileUpload: `showFileList` and the chosen files controlled (Vue `v-model:files`, React `files` with `onFilesChange`)

    Buttons, overlays, charts

    - `iconProps` on IconButton, Button, Badge and ToggleButton (e.g. `{ fill: 'currentColor' }`); ToggleButton
      `pressedIcon` and `pressedIconProps`
    - Toaster: `placement`, `max`, `overlap` and `gap` – also for the app-wide toaster of `toast()`
    - Chart: `plugins` (inline Chart.js plugins); `data`/`options` take their type from `type` only; the Chart.js types
      `ChartData`, `ChartOptions`, `ChartType` and `ChartPlugin` come from `/chart`
    - DialogContent: the sizes set `--wc-dialog-w` – another width without `size`, e.g. `style="--wc-dialog-w: 36rem"`
      (same look as before)

    Docs and AI: llms-full.txt and the MCP server list the Vue components' own props (defineProps, defineModel) – e.g. Card
    `title` and Field `label`/`helperText`/`error` were missing; DialogContent, DrawerContent and EmptyState declare their
    slots. React Native: lists find items by their `keywords`, too.

## 0.2.0

### Minor Changes

- 9fbee02: The component data has the slots and events of the Vue components (read from `defineSlots`, `defineEmits` and
  `defineModel` with their doc comments) and the functions of `@wirecore/wirelayer-vue`; `get_component` lists them in
  Vue terms (`#item`, `@filter-change`, `v-model:open`).

## 0.1.5

### Patch Changes

- b46176b: Docs: `bindInput` lists every component it fits – in Vue all components with a string `v-model` (Input, Textarea,
  PasswordInput, SearchField, MaskInput, PhoneInput, ColorInput, JsonInput, PinInput, Mentions, Autocomplete), in React
  Input, Textarea and PasswordInput (the others report their text with `onValueChange` and take `bindValue`). The READMEs
  point to the MCP server `@wirecore/wirelayer-mcp` and llms.txt; the component packages ship no llms.txt.

## 0.1.4

### Patch Changes

- 9c4aa96: Getting started (MCP server and `llms.txt`) names Tailwind CSS 4.1 or newer as the requirement.

## 0.1.3

### Patch Changes

- 5e0740a: Getting started (MCP server and `llms.txt`) describes the smaller CSS with `styles-core.css` and the classes per
  component.

## 0.1.2

### Patch Changes

- 54609a3: Documentation says English is the default language, as it is in the code: `useLocale` and the MCP server/`llms.txt`
  no longer claim German without a `LocaleProvider`.

## 0.1.1

### Patch Changes

- 1cbdeda: Every package has a README on npm now (installation, usage, links to Storybook and GitHub).

## 0.1.0

### Minor Changes

- 3226614: First public release of WireLayer under the MIT license.

    - **Components (Vue and React):** around 180 components with an identical API and identical DOM – among them selection
      lists with arbitrary values, groups, search and loading more; date and time pickers (QuarterPicker, TimeRangePicker,
      DurationInput, TimeGrid, MiniCalendar); overlays, menus, MegaMenu, AppShell with rail and resizing, layout building
      blocks, Banner, NotificationCenter, Statistic, Persona, Wizard, FilterPanel, QrCode, SignaturePad, ImageCropper,
      FloatingPanel, JsonViewer/JsonInput, EmojiPicker, Mentions, PhoneInput, Sortable, LogViewer, Kanban, chat building
      blocks, Markdown, SessionTimeout, Scheduler (resources, timeline, recurrences, iCalendar, time zones) and Gantt;
      hooks/composables; `RecipesProvider` and `classes` for customization.
    - **DataTable:** filter and column menus, grouping, pivot, tree rows, cell ranges with copy/paste, editing with undo,
      Excel/CSV export, printing, virtual scrolling and a server data source; advanced filter (`advancedFilter`) with a
      condition tree whose editor the table receives via `renderAdvancedFilter` (React) or the slot `#advancedFilter` (Vue).
    - **Blocks (`@wirecore/wirelayer-blocks-vue`, `@wirecore/wirelayer-blocks-react`):** SiteHeader, CtaSection,
      ModeToggle, AuthForm, AuthLayout and the **ConditionBuilder** (nested AND/OR rules).
    - **Server data:** shared names (`loadMore`, `loading`, `hasMore`, `filterChange`, `manualFilter`) and `dataSource` for
      lists, trees, tables and the Scheduler.
    - **Subpaths with optional peers:** `/form` (TanStack Form, validators, FormList), `/data-table` (TanStack Table),
      `/virtual`, `/chart` (Chart.js), `/editor` (Tiptap), `/code` (Shiki with a vetted language list), `/pdf` (PdfViewer
      on pdf.js).
    - **Languages:** English (default) and German built in; `registerLocale` and language modules under
      `…/locales/<code>` for fr, es, it, pt, pt-BR, nl, pl, cs, hu, lv, ar and tr; numbers in texts follow the locale,
      right-to-left support.
    - **React Native (`@wirecore/wirelayer-native`):** around 145 components with the prop names of the web – forms,
      display, feedback, overlays as sheets, navigation without a router, hooks, data and complex building blocks; subpaths
      `/form`, `/data-table`, `/chart` (react-native-svg), `/pdf`, `/code`, `/expo-sharing`, `/expo-clipboard`,
      `/expo-document-picker`, `/expo-image-picker` and `/locales/<code>`.
    - **HTML (`@wirecore/wirelayer-css`):** `.wc-*` classes generated from the recipes for everything that works without
      JavaScript; the font license (`dist/fonts/OFL.txt`) and Tailwind's license notice are included.
    - **Tokens:** colors, radii, typography, size grid, local fonts and themes (WireLayer, Ocean, Violet, Teal) with
      contrast-checked tints.
    - **MCP (`@wirecore/wirelayer-mcp`):** MCP server `wirelayer` (command `wirelayer-mcp`) and `llms.txt` with the
      component API and guides for AI assistants.
