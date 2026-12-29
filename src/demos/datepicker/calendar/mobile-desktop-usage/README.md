To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/mobile-desktop-usage#).

## Demo description

Use the calendar for both mobile and desktop or set it up responsively.

The main difference between the two rendering modes is how the picker is laid out. Set the `touchUi` option to `false` and the component shows up suitable for larger screens and pointer interaction while setting it to `true` renders it suitable for touch screens.

Use the date picker on an existing form field, custom input or use it on Mobiscroll form fields. You can also embed it directly into your page.
When linked to an input, the component will be shown when someone clicks on the field, and on touch devices also on focus. Alternatively, you can leave the input editable and show the component only on a button click.

- **Handle different screen sizes by setting it up responsively** [Check out the responsive demo →](https://demo.mobiscroll.com/react/calendar/responsive#)

## Related demos

- [Check out the responsive demo →](https://demo.mobiscroll.com/react/calendar/responsive#)

## Implementation instructions

- Four separate date pickers, all with `controls: ['calendar']`.
- Put a short, muted caption above each example that says how its picker is used.
- **Bind to a plain input**: set `inputComponent="input"`, with `className` and `placeholder` in `inputProps`, so the picker renders a plain `<input>` instead of its own Mobiscroll input.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. This is the default, it needs no option.
- **Trigger-button only**: set `showOnClick: false` and `showOnFocus: false` so the input no longer opens the picker on its own. A button next to the input opens it.
- Keep the open state in `useState` and pass it as `isOpen`. Set it to `true` in the `onClick` of the button, and back to `false` in `onClose`.
- This picker starts without a value. To start with one, set `defaultValue`, for example to `new Date()`.
- **Mobiscroll-styled input**: leave out `inputComponent`, and the picker renders its own Mobiscroll input. The demo sets `className`, `inputStyle: 'box'`, and `placeholder` for it in `inputProps`.
- **Inline, no input**: set `display: 'inline'` to embed the calendar directly in the page.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized layout with a mouse. Set it to `true` or `false` to use one of them everywhere.

## What this demo shows

- Four monthly date picker examples for selecting a single date: on a standard input, opened from a button, on a Mobiscroll input, and inline.
- **Captions** A short, muted caption above each example says how its picker is used.
- **Date picker with inputs** The first example opens the picker when the user clicks a standard input, and on touch devices also when the input gets the focus. The second opens it only from the `Show picker` button next to the input. The third uses a Mobiscroll input.
- **Initial value** All four pickers start without a value.
- **Input behavior** In the three input-based examples, the picker opens in a popup next to the input with a mouse. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Inline date picker** The fourth example embeds the date picker directly in the page without an input by using inline display mode.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is preselected in the inline picker and in the pickers that have a `Set` button. Its number remains blue when the user selects another date.
- **Adjacent months** Dates from the previous and next months appear with a muted style. Selecting one navigates the calendar to the corresponding month. In a popup without buttons, it closes the picker instead.
- **Footer actions** On touch devices, the input-based pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. With a mouse there are no buttons: a selection goes into the input at once, and selecting a date closes the picker.
- **Input value** In the input-based examples, the selected date appears in the input in a month, day, and year format.

## Best for

- **Booking systems** Letting users choose a single date as part of a reservation flow.
- **Appointment creation** Selecting a date when scheduling an appointment.
- **Travel planning** Choosing dates for travel-related forms and workflows.
- **Event management** Assigning a calendar date when creating or updating an event.
- **Responsive forms** Supporting single-date selection across touch and desktop layouts.
