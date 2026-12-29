To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/time-picker#).

## Demo description

The date picker ships with five built-in variations for rendering the UI. The controls option supports the following:

- `date` - renders a date-only scroller or dropdown control
- `time` - renders a time-only scroller or dropdown control
- `timegrid` - renders a time grid for time selection
- `datetime` - renders a date & time scroller or dropdown
- `calendar` - renders a calendar view for date picking

When passing `controls: ['time']`, it will render a time-only picker - scroller for `touchUi: true` and a dropdown for `touchUi: false`. For a time grid use `controls: ['timegrid'] instead.`

You can change the `timeFormat` or rely on the formats coming from the [locale settings](https://demo.mobiscroll.com/react/datetime/localization#).

- **Interested in date selection?** [Learn how to set up a date-only picker →](https://demo.mobiscroll.com/react/datetime/date-picker#)

## Related demos

- [Learn how to set up a date-only picker →](https://demo.mobiscroll.com/react/datetime/date-picker#)

## Implementation instructions

- Use four independent datepickers, each bound to its own input, all with `controls: ['time']`. They differ only in the format, and the last one also in the header.
- **Default time picker**: `controls: ['time']` with no `timeFormat` override — uses the locale's default hour/minute/AM-PM format.
- **24-hour time picker**: `controls: ['time'], timeFormat: 'HH:mm'` — hour and minute wheels only, no AM/PM.
- **12-hour time picker**: `controls: ['time'], timeFormat: 'h:mm A'` — hour, minute, and AM/PM wheels.
- **Time picker with seconds**: `controls: ['time'], timeFormat: 'HH:mm:ss', headerText: 'Time: {value}'` — adds an hour/minute/second wheel set and overrides the picker header to show the live-selected value via the `{value}` placeholder.
- Each picker renders its own input. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies: on touch devices each picker is a scroller in a popup with `Cancel` and `Set` buttons, and with a mouse it is a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.
- **Also possible, not in this demo: a time grid.** `controls: ['timegrid']` shows the times in a grid instead of on wheels, 30 minutes apart by default.
- **Also possible, not in this demo: switching between the list and the grid.** Keep the value of `controls` in state and pass it to all four pickers. They follow the state.

## What this demo shows

- Four time picker configurations for selecting a single time with different time formats.
- **Default time picker** Separate scrollable wheels let users select the hour, minute, and AM/PM value.
- **24-hour time picker** Separate scrollable wheels let users select the hour and minute in 24-hour format.
- **12-hour time picker** Separate scrollable wheels let users select the hour, minute, and AM/PM value.
- **Time picker with seconds** Separate scrollable wheels let users select the hour, minute, and second in 24-hour format. The header displays the selected time after the text `Time:`.
- **Input behavior** With a mouse, clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Scrolling behavior** The current values appear in a central selection area, with the neighboring values above and below them. Users can scroll vertically through each wheel to change the selected time.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected time appears in the input in the format of that example, such as `9:05 AM`, `09:05`, or `09:05:30`.

## Best for

- **Appointment and booking forms** Let users choose a single appointment, reservation, or service time from a wheel-style list or time grid.
- **Localized time entry** Support interfaces that need either 12-hour time with AM/PM or 24-hour time.
- **Precise time selection** Include seconds when users need to record or configure a time more precisely than hours and minutes.
- **Configurable scheduling workflows** Offer different time selection layouts and formats while keeping the interaction focused on a single time value.
