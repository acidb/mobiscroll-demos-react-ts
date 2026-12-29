To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/mobile-desktop-display#).

## Demo description

The date picker has seven built-in display modes that can be controlled through the display option:

- `top` - modal that slides down from the top
- `bottom` - modal that slides up from the bottom
- `left` and `right` - side panel docked to the edge of the viewport (from 6.4.0)
- `center` - modal that shows up in the middle with a pop animation
- `anchored` - modal that shows up anchored to an input or any dom element
- `inline` - embeddable picker that is rendered into the markup without its own modal

Use the touchUi option to switch between touch optimized mobile rendering and pointer optimized desktop rendering. It can be dynamically switched with the help of the `responsive` option.

The defaults change on a theme to theme basis. The `ios` theme comes with `bottom` on mobile and `anchored` on desktop while the `material` and `windows` themes have `center` on mobile and `anchored` on desktop.

- **Want to see how to set up responsiveness?** [Check out the previous example →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Related demos

- [Check out the previous example →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Implementation instructions

- Use `controls: ['date']` (wheel-style, not the month-grid `calendar` control) with `display` set to `'inline'` (embedded, no popup), `'anchored'` (opens next to the input), `'top'` (modal entering from the top), `'bottom'` (modal entering from the bottom), or `'center'` (centered modal) — five separate date pickers, one for each mode.
- `'inline'` mode has no popup/modal semantics — it's always embedded directly in the page. The other four values open the picker in a popup from an associated input. Only `'anchored'` is positioned next to that input.
- The four input-based examples set `label` (`Anchored`, `Top`, `Bottom`, and `Center`), `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and `placeholder`, so the picker renders a stacked-label, outline-style Mobiscroll input. The `inline` example has no associated input.
- The default buttons depend on `display` and `touchUi`. `'top'`, `'bottom'`, and `'center'` have a `Cancel` and a `Set` button, and so does `'anchored'` in the touch-optimized layout. `'inline'`, and `'anchored'` in the pointer-optimized layout, have none: a selection becomes the value at once. The `buttons` option overrides this.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized layout with a mouse. Set it to `true` or `false` to use one of them everywhere. The date is on wheels in both. In the iOS theme, the touch-optimized wheels are rounded, with faded neighboring values. The pointer-optimized ones are flat lists.
- **Also possible, not in this demo: side panels.** From 6.4.0, `display: 'left'` and `display: 'right'` show the picker as a panel at the side of the viewport.
- **Also possible, not in this demo: `anchor`.** With `display: 'anchored'`, it positions the picker next to another element than its input.

## What this demo shows

- Five wheel-style date pickers demonstrate single-date selection, each in another display mode: inline, anchored, top, bottom, and center.
- **Inline date picker** The inline example embeds the date picker directly in the page without an input or modal.
- **Anchored date picker** The anchored example opens from an input and positions the picker next to that input.
- **Top date picker** The top example opens in a modal that slides down from the top.
- **Bottom date picker** The bottom example opens in a modal that slides up from the bottom.
- **Center date picker** The center example opens in the middle of the viewport with a pop animation.
- **Modal behavior** Clicking an input opens its picker, while clicking outside the picker closes it. On touch devices, focusing the input opens the picker too, and the page behind it is darkened.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.
- **Footer actions** The top, bottom, and center pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. The anchored picker has the same buttons on touch devices. With a mouse it has none: a selection goes into the input at once, and clicking outside the picker closes the picker.
- **Input value** In the input-based examples, the selected date appears in the input in a month, day, and year format.

## Best for

- **Inline layouts** Keep the date picker visible in booking flows, forms, dashboards, or side panels where users need direct access to date selection.
- **Anchored desktop forms** Open the picker next to an input or another page element when the surrounding form should remain visible.
- **Top-aligned mobile flows** Use a modal that enters from the top when the date picker should follow a top-oriented mobile layout.
- **Bottom-aligned mobile flows** Use a modal that enters from the bottom for touch-oriented interfaces and bottom-sheet interaction patterns.
- **Focused modal tasks** Center the picker when date selection should appear as a distinct task in the middle of the viewport.
