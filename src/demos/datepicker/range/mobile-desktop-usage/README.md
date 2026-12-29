To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/mobile-desktop-usage#).

## Demo description

Use the range picker for both mobile and desktop or set it up responsively.

The main difference between the two rendering modes is how the picker is laid out. Set the `touchUi` option to `false` and the component shows up suitable for larger screens and pointer interaction while setting it to `true` renders it suitable for touch screens.

Use it on an existing form field, custom input or use it on Mobiscroll form fields. You can also embed it directly into your page.
When linked to an input, the component will be shown when someone clicks on the field, and on touch devices also on focus. Alternatively, you can leave the input editable and show the component only on a button click.

- **Handle different screen sizes by setting it up responsively** [Check out the responsive demo →](https://demo.mobiscroll.com/react/range/responsive#)

## Related demos

- [Check out the responsive demo →](https://demo.mobiscroll.com/react/range/responsive#)

## Implementation instructions

- Four separate pickers, all with `controls: ['calendar']` and `select: 'range'`.
- Put a short, muted caption above each example that says how its picker is used.
- `showRangeLabels` is `true` by default. It shows the `Start` and `End` fields above the calendar.
- **Bind to a plain input**: set `inputComponent="input"`, with `className` and `placeholder` in `inputProps`, so the picker renders a plain `<input>` instead of its own Mobiscroll input.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. This is the default, it needs no option.
- **Trigger-button only**: set `showOnClick: false` and `showOnFocus: false` so the input no longer opens the picker on its own. A button next to the input opens it.
- Keep the open state in `useState` and pass it as `isOpen`. Set it to `true` in the `onClick` of the button, and back to `false` in `onClose`.
- This picker starts without a value. To start with one, set `defaultValue` to an array with the start and the end.
- **Mobiscroll-styled input**: leave out `inputComponent`, and the picker renders its own Mobiscroll input. The demo sets `className`, `inputStyle: 'box'`, and `placeholder` for it in `inputProps`.
- **Inline, no input**: set `display: 'inline'` to embed the range picker directly in the page.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized layout with a mouse. Set it to `true` or `false` to use one of them everywhere.

## What this demo shows

- Four date range picker examples for selecting a start and end date from a monthly calendar: on a standard input, opened from a button, on a Mobiscroll input, and inline.
- **Captions** A short, muted caption above each example says how its picker is used.
- **Date range picker with inputs** The first example opens the range picker when the user clicks a standard input, and on touch devices also when the input gets the focus. The second opens it only from the `Show picker` button next to the input. The third uses a Mobiscroll input.
- **Initial value** All four pickers start without a value.
- **Input behavior** In the three input-based examples, the range picker opens in a popup next to the input with a mouse. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Inline date range picker** The fourth example embeds the date range picker directly in the page without an input by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** On touch devices, the input-based pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons: a selection goes into the input at once, and selecting the end closes the picker.
- **Input value** In the input-based examples, the selected range appears in the input, with the start and the end in a month, day, and year format.

## Best for

- **Booking and reservation forms** Users can easily select an arrival and departure date, rental period, or reservation window.
- **Travel and accommodation searches** A date range can be entered through a standard input or a dedicated picker button.
- **Reporting and analytics filters** Users can define a start and end date for filtering data.
- **Forms with different input requirements** The picker can work with a standard HTML input, a Mobiscroll input, a trigger button, or without an input at all.
- **Always-visible date selection** An inline calendar provides direct access to range selection without opening a popup.
