To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/date-time-range#).

## Demo description

Set up the range picker for date & time pair selection. Regardless if you are interested in the start/end date or the actual range, you have several possibilities of rendering a date and time range picker. The `controls` option supports different values:

- `datetime` - will render a compact date scroller or dropdown with time picker for date & time range selection
- `calendar` - will render a calendar view for date range selection ([explore date ranges](https://demo.mobiscroll.com/react/range/date-range#))
- `date` - will render a date scroller or dropdown for date range selection  ([explore date ranges](https://demo.mobiscroll.com/react/range/date-range#))
- `time` - will render a time picker for range selection ([explore time ranges](https://demo.mobiscroll.com/react/range/time-range#))
- `timegrid` - will render a time grid for range selection ([explore time range selection](https://demo.mobiscroll.com/react/range/time-range#))

## Implementation instructions

- Set `select: 'range'` on the datepicker for every configuration below — it is what turns single-value selection into start/end range selection.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- Use `controls: ['calendar', 'time']` for a calendar paired with a scroller-style time picker, or `controls: ['calendar', 'timegrid']` to pair the calendar with a time grid instead of scroller wheels. Without any other option, the slots of the grid are 30 minutes apart.
- Use `controls: ['datetime']` alone for the compact combined date-and-time scroller/dropdown layout (the inline scroller, the single input, and the separate inputs).
- Set `display: 'inline'` to render the picker directly on the page, or omit `display` to open it from an input.
- With one input, the picker renders the input itself. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`. The input shows both the start and the end.
- With separate start and end inputs, use one picker for both, and pass the two inputs as `startInput` and `endInput`. Keep each `Input` in state, with the state setter as its `ref`: `const [start, startRef] = useState(null)`, `<Input ref={startRef} />`, and `startInput={start}` on the picker. The end works the same way.
- The two inputs, Start and End, stand side by side: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that two columns with the class `mbsc-col-6`, one for each input.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies. On touch devices the wheels are a touch-friendly scroller, and a picker with an input opens in a popup with `Cancel` and `Set` buttons. With a mouse the wheels are a compact list, and the picker opens as a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.

## What this demo shows

- Five examples of date-and-time range selection, three inline and two with inputs, each using a different configuration.
- **Calendar + time picker** A month calendar for date selection combined with a time picker, giving a familiar two-panel layout for picking start and end date-times.
- **Calendar + time grid** A month calendar paired with a time grid at 30-minute increments, suited for slot-based selection.
- **Date-time scroller** A compact inline scroller combining date and time in a single control for both the start and end values.
- **Single input with popover/dropdown** One input field that opens a date-time range scroller in a popup on touch devices and as a dropdown with a mouse.
- **Separate start and end inputs** Same responsive behavior as the single-input example, but with dedicated input fields for the start and end date-time. Clicking either of them opens the same picker.
- **Start and end fields** In all examples the selected start and end date-times are displayed above the picker component, in clickable `Start` and `End` fields. Clicking the `End` field switches to selecting the end.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected date-times appear in the input, such as `12/15/2026 9:05 AM`. The single input shows both, with a dash between them.

## Best for

- **Flexible form configurations** The examples cover the most common form layouts: fully inline, single-input, and split start/end inputs, making it easy to pick the right pattern for a given form design.
- **Use-cases that need both date and time precision** Booking systems, scheduling tools, or any workflow where selecting just a date is not enough and the time component is required for both ends of the range.
- **Responsive UIs** The popover/dropdown examples demonstrate how the same control adapts between mobile and desktop without additional configuration.
