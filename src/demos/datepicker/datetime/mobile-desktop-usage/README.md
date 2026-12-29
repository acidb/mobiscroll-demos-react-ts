To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/mobile-desktop-usage#).

## Demo description

Use the date & time for both mobile and desktop or set it up responsively.

The main difference between the two rendering modes is how the picker is laid out. Set the `touchUi` option to `false` and the component shows up suitable for larger screens and pointer interaction while setting it to `true` renders it suitable for touch screens.

Use the date picker on an existing form field, custom input or use it on Mobiscroll form fields. You can also embed it directly into your page.
When linked to an input, the component will be shown when someone clicks on the field, and on touch devices also on focus. Alternatively, you can leave the input editable and show the component only on a button click.

- **Handle different screen sizes by setting it up responsively** [Check out the responsive demo →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Related demos

- [Check out the responsive demo →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Implementation instructions

- Four separate date pickers, all with `controls: ['date']` (wheel-style, not the month-grid `calendar` control).
- Put a short, muted caption above each example that says how its picker is used.
- **Bind to a plain input**: set `inputComponent="input"`, with `className` and `placeholder` in `inputProps`, so the picker renders a plain `<input>` instead of its own Mobiscroll input.
- The picker opens when the input is clicked, and on touch devices also when it gets the focus. This is the default, it needs no option.
- **Trigger-button only**: set `showOnClick: false` and `showOnFocus: false` so the input no longer opens the picker on its own. A button next to the input opens it.
- Keep the open state in `useState` and pass it as `isOpen`. Set it to `true` in the `onClick` of the button, and back to `false` in `onClose`.
- This picker starts without a value. To start with one, set `defaultValue`, for example to `new Date()`.
- **Mobiscroll-styled input**: leave out `inputComponent`, and the picker renders its own Mobiscroll input. The demo sets `className`, `inputStyle: 'box'`, and `placeholder` for it in `inputProps`.
- **Inline, no input**: set `display: 'inline'` to embed the wheels directly in the page.
- `touchUi` isn't set in the demo, so its default, `'auto'`, applies: the touch-optimized layout on touch devices, and the pointer-optimized layout with a mouse. Set it to `true` or `false` to use one of them everywhere. The date is on wheels in both. In the iOS theme, the touch-optimized wheels are rounded, with faded neighboring values. The pointer-optimized ones are flat lists.

## What this demo shows

- Four wheel-style date picker configurations for selecting a single date: on a standard input, opened from a button, on a Mobiscroll input, and inline.
- **Captions** A short, muted caption above each example says how its picker is used.
- **Date picker with inputs** The first example opens the picker when the user clicks a standard input, and on touch devices also when the input gets the focus. The second opens it only from the `Show picker` button next to the input. The third uses a Mobiscroll input.
- **Initial value** All four pickers start without a value.
- **Input behavior** In the three input-based examples, the picker opens in a popup next to the input with a mouse. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Inline date picker** The fourth example embeds the picker directly in the page without an input by using inline display mode.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.
- **Footer actions** On touch devices, the input-based pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. With a mouse there are no buttons: a selection goes into the input at once, and clicking outside the picker closes the picker.
- **Input value** In the input-based examples, the selected date appears in the input in a month, day, and year format.
- **Selection pattern** The wheel interface provides an alternative to selecting a date from a calendar grid.

## Best for

- **Personal details** Birth dates and profile forms that require a specific date.
- **Appointments and reservations** Booking flows where users choose an appointment or reservation date.
- **Planning and deadlines** Forms for selecting due dates, deadlines, and other single dates.
- **Touch and desktop forms** Date entry workflows that need layouts suited to both touch and pointer interaction.
