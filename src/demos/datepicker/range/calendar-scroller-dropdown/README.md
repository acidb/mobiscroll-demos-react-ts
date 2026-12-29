To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/calendar-scroller-dropdown#).

## Demo description

The picker supports multiple controls:

- **Calendar view** - can be used on its own or combined with a time scroller
- **Date picker** - can be used separately or together with a time picker as a scroller on mobile and as a dropdown on desktop
- **Time picker** - can be used separately or together with a date picker or calendar
- **Datetime picker** - can be used as a scroller on mobile and as a dropdown on desktop

Use the controls option (expecting an array) to configure the picker.

## Implementation instructions

- Set `select: 'range'` on every variant; `controls` determines which UI renders: `['calendar']` (month grid), `['date']` (date scroller/dropdown), `['datetime']` (compact one-wheel date+time scroller/dropdown), `['calendar', 'time']` (calendar plus a time scroller/dropdown), `['time']` (time scroller/dropdown only).
- Use five independent datepickers, each bound to its own input. The same component accepts all of these `controls` combinations — no separate component is needed per view.
- Each picker renders its own input. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies. On touch devices the wheels are a touch-friendly scroller, and a picker with an input opens in a popup with `Cancel` and `Set` buttons. With a mouse the wheels are a compact list, and the picker opens as a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.
- The `calendar` control is a month grid in both cases, only the popup around it changes.
- The start and end fields above the pickers are there by default for any control combination. To hide them, set `showRangeLabels: false`.
- The time format for the `['time']`, `['datetime']`, and `['calendar', 'time']` controls is taken from the active `locale` option and can be overridden with `timeFormat`.

## What this demo shows

- Shows five range picker examples for selecting a start and end date, time or date and time. The label of each input names its controls.
- **Calendar view** The first example opens a calendar view for range selection.
- **Input behavior** With a mouse, clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Start and end fields** Clickable `Start` and `End` fields appear at the top of each picker. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. In the calendar example, the first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Selecting the end** In the other four examples, clicking the `End` field switches to the end of the range.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Date picker** The second example renders a date picker with month, day, and year wheels, as a scroller for touch and a dropdown for pointer interaction.
- **Date and time picker** The third example renders a compact (one wheel) date picker with time, as a scroller for touch and a dropdown for pointer interaction.
- **Calendar and time picker** The fourth example renders a combined view of a calendar and time wheels for date and time range selection.
- **Time picker** The fifth example renders time wheels, as a scroller for touch and a dropdown for pointer interaction. The time format comes from the locale option that can be overridden.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected range appears in the input, with a dash between the start and the end. Dates are in a month, day, and year format, such as `12/15/2026`, and times look like `9:05 AM`.

## Best for

- **Travel bookings** Select check-in and check-out dates for hotels, rentals, or other accommodations.
- **Appointment scheduling** Define a start and end date or time for appointments, meetings, or reservations.
- **Event planning** Select the start and end date and time for multi-day or timed events.
- **Reporting and analytics** Choose a date range for filtering reports, dashboards, or historical data.
- **Availability and working hours** Define time ranges for shifts, opening hours, or employee availability.
- **Rental and reservation periods** Select precise date and time ranges for cars, equipment, rooms, or other bookable resources.
