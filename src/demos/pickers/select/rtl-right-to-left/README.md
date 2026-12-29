To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/rtl-right-to-left#).

## Demo description

RTL support is built in and can be explicitly controlled through the `rtl` option. If not set, it is inherited from the `locale` settings.

- **Explore the different locales** [Check out this example →](https://demo.mobiscroll.com/react/select/localization#)

## Related demos

- [Check out this example →](https://demo.mobiscroll.com/react/select/localization#)

## Implementation instructions

- `rtl: true` mirrors the picker layout (text direction, checkmark side, order of the buttons). Without it, the layout is left-to-right.
- `rtl` sets only the direction of the layout. It doesn't translate anything.
- For a right-to-left language, set its `locale` (such as `localeAr`, `localeHe`, or `localeFa`) instead. It translates the built-in texts and brings the right-to-left layout with it, so `rtl` isn't needed. When `rtl` is not set, it is inherited from the `locale`.
- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list. The demo has nine cities.
- The select renders its own Mobiscroll input: set `label: 'Select'`, `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and a `placeholder` on it.
- `display: 'bottom'` opens the picker at the bottom of the screen on every device. In this mode it has a `Cancel` and a `Set` button with a mouse too.
- **Also possible, not in this demo: changing the direction later.** Keep `rtl` in state and pass it as a prop. The select follows the state.

## What this demo shows

- Shows a single-value select with a right-to-left layout. The label of the input is `Select`.
- **RTL layout** The picker is mirrored: with a mouse, the options are aligned to the right, with the checkmark on their right side. The `Set` button is on the left, and the `Cancel` button on the right. The texts stay English, because the demo sets no `locale`.
- **Input** The input is mirrored too: its label and text are on the right, and the arrow icon is on the left.
- **Select input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Input behavior** The picker opens at the bottom of the screen. On touch devices, the page behind it is darkened. Clicking outside the picker closes it.
- **Picker content** With a mouse, the options are a list in a dropdown-style popup. On touch devices they are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark to indicate the current value. On touch devices, scrolling or tapping brings an option to the middle.
- **Footer actions** The gray `Cancel` button discards the change, and the blue `Set` button confirms the selection.
- **Input value** Confirming a selection updates the associated input with the selected text.

## Best for

- **RTL interfaces** Building selects for products used in right-to-left languages such as Arabic, Hebrew, or Farsi.
- **Multilingual applications** Supporting users who need the same select workflow in both LTR and RTL rendering modes.
