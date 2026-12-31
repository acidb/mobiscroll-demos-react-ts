To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/date-range#).

## Demo description

Set up the range picker for date pair selection. Regardless if you are interested in the start/end date or the actual range, you have several possibilities of rendering a date range picker. The `controls` option supports different values:

- `calendar` - will render a calendar view for date range selection
- `date` - will render a date scroller or dropdown for date range selection
- `datetime` - will render a compact date scroller or dropdown with time picker for date & time range selection ([explore date & time ranges](https://demo.mobiscroll.com/react/range/date-time-range#))
- `time` - will render a time picker for range selection ([explore time ranges](https://demo.mobiscroll.com/react/range/time-range#))
- `timegrid` - will render a time grid for range selection ([explore time ranges](https://demo.mobiscroll.com/react/range/time-range#))

## Implementation instructions

- Set `select: 'range'` with `controls: ['calendar']` for a calendar-grid range picker, or `controls: ['date']` for a date scroller/dropdown range picker.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- On the inline calendar, set `calendarType: 'month'` (the default) with `responsive: { xsmall: { pages: 1 }, small: { pages: 2 } }` to show two months side by side from 576px, and one month below that, where two don't fit. For an inline picker, the width of its own place on the page counts. `display: 'inline'` embeds it directly on the page. The date scroller has `display: 'inline'` too.
- The pickers with inputs set neither `display` nor `pages`: they open in a popup when an input is clicked, with one month.
- Use `select: 'preset-range'` instead of `select: 'range'` to constrain selection to a fixed-length window rather than free start/end picking; `firstSelectDay` sets the weekday on which the selection starts, and `selectSize` sets the fixed number of days in the range. The demo uses `firstSelectDay: 2` (Tuesday) and `selectSize: 10`, with `controls: ['calendar']`, `display: 'inline'`, and the same `responsive` option as the inline calendar above.
- With one input, the picker renders the input itself. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`. The input shows both the start and the end.
- With separate start and end inputs, use one picker for both, and pass the two inputs as `startInput` and `endInput`. Keep each `Input` in state, with the state setter as its `ref`: `const [start, startRef] = useState(null)`, `<Input ref={startRef} />`, and `startInput={start}` on the picker. The end works the same way.
- The two inputs, Start and End, stand side by side: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that two columns with the class `mbsc-col-6`, one for each input.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies. On touch devices the wheels are a touch-friendly scroller, and a picker with an input opens in a popup with `Cancel` and `Set` buttons. With a mouse the wheels are a compact list, and the picker opens as a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.

## What this demo shows

- Shows five range picker examples for selecting start and end dates.
- **Inline calendar** This example displays two months in an inline calendar for range selection, and one month where the page is narrow, as on a phone.
- **Inline date scroller** This example uses an inline date scroller with month, day, and year wheels. Clicking the `End` field switches to the end of the range.
- **Preset date range** This example displays an inline calendar with the same number of months and with preset selection parameters instead of unrestricted start and end date selection. Clicking a day selects 10 days at once, starting on the Tuesday on or before that day.
- **Input-triggered calendar** This example opens a one-month range calendar when the input is clicked. The input shows the whole range.
- **Separate start and end inputs** This example uses separate inputs for the start and end dates. Clicking either of them opens the same one-month range calendar.
- **Popup behavior** With a mouse, the calendar opens next to the input, and selecting the end of the range closes it. Clicking outside the popup closes it too.
- **Start and end fields** Clickable `Start` and `End` fields appear at the top of the pickers, except in the preset example. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day states** Hovering over a day highlights its number with a gray background. The first selected day sets the range start, and the second sets the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected dates appear in the input in a month, day, and year format, such as `12/15/2026 - 12/20/2026`. With separate inputs, each one shows its own date.

## Best for

- **Travel bookings** Select check-in and check-out dates for hotels, rentals, and other accommodations.
- **Appointment scheduling** Define start and end dates for appointments, meetings, and reservations.
- **Event planning** Select start and end dates for multi-day events.
- **Reporting and analytics** Choose a date range for filtering reports, dashboards, and historical data.
