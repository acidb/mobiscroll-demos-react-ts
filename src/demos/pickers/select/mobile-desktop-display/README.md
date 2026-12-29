To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/mobile-desktop-display#).

## Demo description

The select/combobox has seven built-in display modes that can be controlled through the display option:

- `top` - modal that slides down from the top
- `bottom` - modal that slides up from the bottom
- `left` and `right` - side panel docked to the edge of the viewport (from 6.4.0)
- `center` - modal that shows up in the middle with a pop animation
- `anchored` - modal that shows up anchored to an input or any dom element
- `inline` - embeddable picker that is rendered into the markup without its own modal

Use the touchUi option to switch between touch optimized mobile rendering and pointer optimized desktop rendering. It can be dynamically switched with the help of the `responsive` option.

The defaults change on a theme to theme basis. The `ios` theme comes with `bottom` on mobile and `anchored` on desktop while the `material` and `windows` themes have `center` on mobile and `anchored` on desktop.

- **Want to see how to set up responsiveness?** [Check out the previous example →](https://demo.mobiscroll.com/react/select/responsive#)

## Related demos

- [Check out the previous example →](https://demo.mobiscroll.com/react/select/responsive#)

## Implementation instructions

- The demo has five separate selects, one for each `display` value: `'top'` (modal sliding down from the top), `'bottom'` (modal sliding up from the bottom), `'center'` (centered modal with a pop animation), `'anchored'` (positioned next to its input), and `'inline'` (rendered directly into the page with no modal).
- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list. The demo has nine cities.
- The four input-based selects render their own Mobiscroll input: set `label` (`Anchored`, `Top`, `Bottom`, and `Center`), `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and a `placeholder` on them. The `inline` one has no input.
- Without `display`, the mode depends on the theme and the device: with a mouse it is `'anchored'` in every theme. On touch devices it is `'bottom'` in the `ios` theme, and `'center'` in the `material` and `windows` themes.
- The default buttons depend on `display` and `touchUi`. `'top'`, `'bottom'`, and `'center'` have a `Cancel` and a `Set` button, and so does `'anchored'` in the touch-optimized layout. `'inline'`, and `'anchored'` in the pointer-optimized layout, have none: a selection becomes the value at once. The `buttons` option overrides this.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized wheel on touch devices, and the pointer-optimized list with a mouse. It is independent of `display`. Set it to `true` or `false` to use one of them everywhere, or set it in the `responsive` option to change it per breakpoint.
- **Also possible, not in this demo: side panels.** From 6.4.0, `display: 'left'` and `display: 'right'` show the picker as a panel at the side of the viewport.
- **Also possible, not in this demo: `anchor`.** With `display: 'anchored'`, it positions the picker next to another element than its input.

## What this demo shows

- Five select pickers demonstrate single-value selection, each in another display mode: inline, anchored, top, bottom, and center.
- **Inline select** Embeds the picker directly in the page without an input or modal.
- **Anchored picker** Opens from an input and positions the picker next to that input.
- **Top picker** Opens in a modal that slides down from the top.
- **Bottom picker** Opens in a modal that slides up from the bottom.
- **Center picker** Opens in the middle of the viewport with a pop animation.
- **Modal behavior** Clicking an input opens its picker, while clicking outside the picker closes it. On touch devices, focusing the input opens the picker too, and the page behind it is darkened.
- **Picker content** Input-based examples show a predefined list of cities in a popup, while inline mode displays the options directly on the page. On touch devices the options are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark to indicate the current value. On touch devices, scrolling or tapping brings an option to the middle.
- **Footer actions** The top, bottom, and center pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selection. The anchored picker has the same buttons on touch devices. With a mouse it has none: a selection goes into the input at once, and closes the picker.
- **Input value** The input shows the text of the selected option.

## Best for

- **Inline forms** Keep a short list of options visible when selection is a central part of the page and does not need a popup.
- **Desktop forms** Use the anchored display to keep the option list close to its input or another triggering element.
- **Mobile forms** Use the top or bottom display for touch-oriented selection in a modal that enters from a screen edge.
- **Focused selection** Use the center display when choosing a value should appear as a distinct modal task in the middle of the viewport.
- **Responsive interfaces** Switch between touch-optimized mobile rendering and pointer-optimized desktop rendering for the same select control.
