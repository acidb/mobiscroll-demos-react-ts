To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/mobile-desktop-display#).

## Demo description

The range has seven built-in display modes that can be controlled through the display option:

- `top` - modal that slides down from the top
- `bottom` - modal that slides up from the bottom
- `left` and `right` - side panel docked to the edge of the viewport (from 6.4.0)
- `center` - modal that shows up in the middle with a pop animation
- `anchored` - modal that shows up anchored to an input or any dom element
- `inline` - embeddable picker that is rendered into the markup without its own modal

Use the touchUi option to switch between touch optimized mobile rendering and pointer optimized desktop rendering. It can be dynamically switched with the help of the `responsive` option.

The defaults change on a theme to theme basis. The `ios` theme comes with `bottom` on mobile and `anchored` on desktop while the `material` and `windows` themes have `center` on mobile and `anchored` on desktop.

- **Want to see how to set up responsiveness?** [Check out the previous example →](https://demo.mobiscroll.com/react/range/responsive#)

## Related demos

- [Check out the previous example →](https://demo.mobiscroll.com/react/range/responsive#)

## Implementation instructions

- Use `controls: ['calendar']` and `select: 'range'` on five separate pickers.
- Set the `display` option to `'inline'`, `'anchored'`, `'top'`, `'bottom'`, or `'center'` to control how the range picker is rendered: embedded in the page, next to its input, or as a modal at the top, at the bottom, or in the center.
- The four input-based examples set `label` (`Anchored`, `Top`, `Bottom`, and `Center`), `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and `placeholder`, so the picker renders a stacked-label, outline-style Mobiscroll input. The `inline` example has no associated input.
- Pass the options as props: `<Datepicker select="range" display="top" />`.
- The default buttons depend on `display` and `touchUi`. `'top'`, `'bottom'`, and `'center'` have a `Cancel` and a `Set` button, and so does `'anchored'` in the touch-optimized layout. `'inline'`, and `'anchored'` in the pointer-optimized layout, have none: a selection becomes the value at once. The `buttons` option overrides this.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized layout with a mouse. Set it to `true` or `false` to use one of them everywhere. It is independent of `display`.
- **When `display` isn't set,** its default depends on the layout and the theme. In the pointer-optimized layout it is `'anchored'` in every theme. In the touch-optimized layout it is `'bottom'` in the `ios` theme, and `'center'` in the `material` and `windows` themes. Set `display` and `touchUi` explicitly to override this, or combine them with the `responsive` option to switch them automatically by breakpoint.
- **Also possible, not in this demo: other controls.** Set `controls` to `['date']` (date wheels), `['calendar', 'time']`, `['date', 'time']`, or `['time']` to change which picker control renders. They work in all five display modes.
- To change the controls later, change the `controls` option. The picker follows it, there is no need to create it again.
- **Also possible, not in this demo: `context`.** Pass a selector or an element, and a picker that is not inline (e.g. `'top'`, `'bottom'`, `'center'`) is placed in that container instead of the whole viewport.
- **Also possible, not in this demo: side panels.** From 6.4.0, `display: 'left'` and `display: 'right'` show the picker as a panel at the side of the viewport.
- **Also possible, not in this demo: `anchor`.** With `display: 'anchored'`, it positions the picker next to another element than its input.

## What this demo shows

- Five range picker examples for selecting a start and an end date from a monthly calendar, each in another display mode: inline, anchored, top, bottom, and center.
- **Inline range picker** The inline example embeds the range picker directly in the page without an input or modal.
- **Anchored range picker** The anchored example opens from an input and positions the picker next to that input.
- **Top range picker** The top example opens in a modal that slides down from the top.
- **Bottom range picker** The bottom example opens in a modal that slides up from the bottom.
- **Center range picker** The center example opens in the middle of the viewport with a pop animation.
- **Modal behavior** Clicking an input opens its picker, while clicking outside the picker closes it. On touch devices, focusing the input opens the picker too, and the page behind it is darkened.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** The top, bottom, and center pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date range. Until a start and an end are selected, the `Set` button remains inactive. The anchored picker has the same buttons on touch devices. With a mouse it has none: a selection goes into the input at once, and selecting the end closes the picker.
- **Input value** In the input-based examples, the selected range appears in the input, with the start and the end in a month, day, and year format.

## Best for

- **Inline layouts** Keep the range picker visible in booking flows, forms, dashboards, or side panels where users need direct access to range selection.
- **Anchored desktop forms** Open the picker next to an input or another page element when the surrounding form should remain visible.
- **Top-aligned mobile flows** Use a modal that enters from the top when the range picker should follow a top-oriented mobile layout.
- **Bottom-aligned mobile flows** Use a modal that enters from the bottom for touch-oriented interfaces and bottom-sheet interaction patterns.
- **Focused modal tasks** Center the picker when range selection should appear as a distinct task in the middle of the viewport.
