To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/mobile-desktop-usage#).

## Demo description

Use the select/combobox for both mobile and desktop or set it up responsively.

The main difference between the two rendering modes is how the picker is laid out. Set the `touchUi` option to `false` and the component shows up suitable for larger screens and pointer interaction while setting it to `true` renders it suitable for touch screens.

Use it on an existing form field, custom input or use it on Mobiscroll form fields. You can also embed it directly into your page.
When linked to an input, the component will be shown when someone clicks on the field, on touch devices also on focus. Alternatively, you can leave the input editable and show the component only on a button click.

- **Handle different screen sizes by setting it up responsively** [Check out the responsive demo →](https://demo.mobiscroll.com/react/select/responsive#)

## Related demos

- [Check out the responsive demo →](https://demo.mobiscroll.com/react/select/responsive#)

## Implementation instructions

- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list. All four selects have the same four cities.
- **Bind to a plain input**: set `inputComponent="input"`, with `className` and `placeholder` in `inputProps`, so the select renders a plain `<input>` instead of its own Mobiscroll input.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. This is the default, it needs no option.
- **Trigger-button only**: set `showOnClick: false` and `showOnFocus: false` so the input no longer opens the picker on its own, and stays editable. A button next to the input opens it.
- Keep the open state in `useState` and pass it as `isOpen`. Set it to `true` in the `onClick` of the button, and back to `false` in `onClose`.
- Keep the value in `useState`, starting with `'atl'`. Pass it as `value`, and set it to `ev.value` in `onChange`.
- **Mobiscroll input**: leave out `inputComponent`, and the select renders its own Mobiscroll input. The demo sets `className`, `inputStyle: 'outline'`, and `placeholder` for it in `inputProps`.
- **Inline, no input**: set `display: 'inline'` to embed the option list directly on the page with no input and no modal.
- `touchUi: true` on the third select uses the touch-optimized layout with the wheel everywhere. On the others it isn't set, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized list with a mouse. Where the picker opens and which buttons it has follow it too.

## What this demo shows

- Shows four single-value selects with four cities: on a standard input, opened from a button, on a Mobiscroll input, and inline.
- **Select inputs** The first example opens the picker when the user clicks a standard input, and on touch devices also when the input gets the focus. The second opens it only from the `Show picker` button next to the input. The third uses a Mobiscroll input as the trigger.
- **Initial value** The input next to the `Show picker` button starts with `Atlanta`. The others start without a value.
- **Editable input** The input next to the `Show picker` button can be edited too. Typing the exact text of an option selects that option when the input loses the focus.
- **Input behavior** In the first two examples, the picker opens next to the input with a mouse. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme), and in the third example with a mouse too. Clicking outside the picker closes it.
- **Inline select** The fourth example embeds the picker directly in the page without an input by using inline display mode.
- **Picker content** With a mouse, the options are a list. On touch devices, and in the third example on every device, they are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option of a list highlights it with a blue background.
- **Selection** Selecting an option of a list marks it with a checkmark to indicate the current value. In a popup, it closes the picker too.
- **Footer actions** A picker with a wheel has a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selection. A list in a popup has no buttons: a selection goes into the input at once.
- **Input value** In the input-based examples, the input shows the text of the selected option.

## Best for

- **Responsive forms** Use the touch or desktop layout to match the input method and available screen space.
- **Profile and account forms** Let users choose a single predefined value, such as a country, language, or notification preference.
- **Filters and settings** Provide a compact list for selecting one status, category, display mode, or configuration value.
- **Editable text fields** Keep an input editable while opening the predefined options from a separate button.
- **Always-visible choices** Use inline mode when the option list should remain visible without opening a popup.
