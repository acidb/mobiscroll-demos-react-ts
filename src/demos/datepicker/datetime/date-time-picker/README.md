To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/date-time-picker#).

## Demo description

The date picker ships with five built-in variations for rendering the UI. The controls option supports the following:

- `date` - renders a date-only scroller or dropdown control
- `time` - renders a time-only scroller or dropdown control
- `timegrid` - renders a time grid for time selection
- `datetime` - renders a date & time scroller or dropdown
- `calendar` - renders a calendar view for date picking

Use `controls: ['datetime']` for rendering a date & time picker within the same control, tied to the same input, or use them separately for two inputs - `controls: ['date']` and `controls: ['time']`. It will render scrollers for `touchUi: true` and dropdowns for `touchUi: false`.

- **Interested in dynamically switching between modes?** [Learn how to set up responsive behavior →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Related demos

- [Learn how to set up responsive behavior →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Implementation instructions

- Use four independent datepickers, each bound to its own input, illustrating three ways to combine date and time controls.
- **Compact picker** `controls: ['datetime']` renders a single combined wheel set (day/date label + hour + minute + AM/PM) in one control tied to one input.
- **Expanded picker** `controls: ['date', 'time']` renders the full month/date/year wheels alongside the hour/minute/AM-PM wheels in the same picker instance/input — two control types combined but still one input, distinct from the single fused `datetime` wheel of the compact variant.
- **Separate inputs** Two independent datepickers are used instead of one: `controls: ['date']` on one input and `controls: ['time']` on the other, so date and time are captured, validated, and formatted independently.
- The two inputs of the third example, Date and Time, stand side by side: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that two columns with the class `mbsc-col-6`, one for each input.
- Each picker renders its own input. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies: on touch devices each picker is a scroller in a popup with `Cancel` and `Set` buttons, and with a mouse it is a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.

## What this demo shows

- Three wheel-style configurations for selecting a single date and time.
- **Compact date and time picker** The first example uses one scrollable wheel for the whole date, and separate wheels for the hour, minute, and AM/PM. The current date is labeled `Today`, while other dates use an abbreviated day, month, and date format, such as `Wed Dec 30`.
- **Expanded date and time picker** The second example uses separate scrollable wheels for the month, date, and year, with the hour, minute, and AM/PM wheels displayed alongside them, or below them on a phone.
- **Date and time picker with separate inputs** The third example uses one input to open month, date, and year wheels and a second input to open hour, minute, and AM/PM wheels.
- **Input behavior** With a mouse, clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Scrolling behavior** The selected values appear in a central selection area, with the neighboring values above and below them. Users scroll vertically through each wheel to change the selection.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected value appears in the input, the date as `MM/DD/YYYY` and the time as in `9:05 AM`. In the first two examples, one input shows both.

## Best for

- **Compact date and time selection** Forms and mobile interfaces where users need to choose a date and time in a space-efficient picker.
- **Detailed date and time selection** Workflows where displaying the month, date, year, and time wheels together makes each part of the selection easy to review.
- **Separate date and time fields** Forms that collect the date and time independently or apply separate validation and formatting to each value.
