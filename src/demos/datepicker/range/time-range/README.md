To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/time-range#).

## Demo description

Set up the range picker for time pair selection. Regardless if you are interested in the start/end date or the actual range, you have several possibilities of rendering a time range picker. The `controls` option supports different values:

- `time` - will render a time picker or dropdown for range selection
- `timegrid` - will render a time grid for range selection
- `calendar` - will render a calendar view for date range selection ([explore date ranges](https://demo.mobiscroll.com/react/range/date-range#))
- `date` - will render a date scroller or dropdown for date range selection ([explore date ranges](https://demo.mobiscroll.com/react/range/date-range#))
- `datetime` - will render a compact date scroller or dropdown with time picker for date & time range selection ([explore date & time ranges](https://demo.mobiscroll.com/react/range/date-time-range#))

## Implementation instructions

- Set `select: 'range'` together with `controls` to pick the time-range rendering: `['time']` renders a scroller/dropdown time picker, and `['timegrid']` renders a tappable time grid (30-minute slots by default). The demo uses the time grid in one of the inline examples and `['time']` everywhere else.
- **Also possible, not in this demo: ranges with dates.** `['date']`/`['calendar']` render date-only range pickers, and `['datetime']` renders a combined date & time range picker.
- The value of a range is an array with the start and the end, `[start, end]`. The end is `null` while only the start is selected.
- Set `display: 'inline'` to embed the picker directly in the page instead of opening it from an input.
- With one input, the picker renders the input itself. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`. The input shows both the start and the end.
- With separate start and end inputs, use one picker for both, and pass the two inputs as `startInput` and `endInput`. Keep each `Input` in state, with the state setter as its `ref`: `const [start, startRef] = useState(null)`, `<Input ref={startRef} />`, and `startInput={start}` on the picker. The end works the same way.
- The two inputs, Start and End, stand side by side: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that two columns with the class `mbsc-col-6`, one for each input.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies. On touch devices the wheels are a touch-friendly scroller, and a picker with an input opens in a popup with `Cancel` and `Set` buttons. With a mouse the wheels are a compact list, and the picker opens as a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.
- **Also possible, not in this demo: reading and setting the range.** Keep the range in state (`useState`), pass it as `value`, and update it in `onChange` from `ev.value`.
- **Also possible, not in this demo: changing `touchUi` later.** Keep it in state and pass it as a prop. The picker follows the state.

## What this demo shows

- Four examples of time-only range selection, two inline and two with inputs, each using a different configuration.
- **Inline time scroller** A compact scroller for picking start and end times directly on the page, without any date component.
- **Inline time grid** A time grid displayed at 30-minute increments, letting users select a start and end slot by tapping directly on the grid.
- **Single input with popover** One input field that opens a time range scroller in a popup on touch devices and as a dropdown with a mouse.
- **Separate start and end inputs** Dedicated input fields for start and end time. Clicking either of them opens the same picker.
- **Start and end fields** In all examples the selected start and end times are displayed above the picker component, in clickable `Start` and `End` fields. Clicking the `End` field switches to selecting the end. The end can't be earlier than the start.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected times appear in the input, such as `9:05 AM`. The single input shows both, with a dash between them.

## Best for

- **Time-only scheduling** Use cases where only the time range matters and no date needs to be selected, such as setting working hours, defining shift windows, or configuring opening times.
- **Slot-based selection** A time grid is well-suited for appointment booking or resource scheduling where time is divided into fixed increments.
- **Flexible form layouts** The examples cover the main form patterns (inline, single input, split inputs), making it straightforward to match the control to the surrounding form design.
