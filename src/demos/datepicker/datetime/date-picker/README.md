To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/date-picker#).

## Demo description

The date picker ships with five built-in variations for rendering the UI. The controls option supports the following:

- `date` - renders a date-only scroller or dropdown control
- `time` - renders a time-only scroller or dropdown control
- `timegrid` - renders a time grid for time selection
- `datetime` - renders a date & time scroller or dropdown
- `calendar` - renders a calendar view for date picking

When passing `controls: ['date']`, the date picker will render a date-only picker - scroller for `touchUi: true` and a dropdown for `touchUi: false`.

You can further customize the `dateFormat` and `dateWheels` to fine-tune the UX... use it as a credit card expiration picker.

- **Interested in dynamically switching between modes?** [Learn how to set up responsive behavior →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Related demos

- [Learn how to set up responsive behavior →](https://demo.mobiscroll.com/react/datetime/responsive#)

## Implementation instructions

- Use two independent datepickers, each bound to its own input, both with `controls: ['date']`.
- **Date picker** Uses `controls: ['date']` with no format overrides — renders the default month/day/year wheel set.
- **Month & year picker** Same `controls: ['date']`, but adds `dateFormat: 'MM/YYYY'` (controls the input's displayed value) and `dateWheels: 'MMMM YYYY'` (controls the wheel set actually shown, the full name of the month and the year, without a day wheel).
- When `dateWheels` isn't set, the wheels follow the `dateFormat`, so `dateFormat: 'MM/YYYY'` alone leaves out the day wheel too. Setting only `dateWheels` would still show the full date in the input.
- Each picker renders its own input. Set its text with `label` and `placeholder`, and its look with `inputStyle: 'outline'` and `labelStyle: 'stacked'`.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies: on touch devices each picker is a scroller in a popup with `Cancel` and `Set` buttons, and with a mouse it is a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.
- No other options are required for this pair — it is the minimal setup for a day-level vs. month-level wheel picker sharing the same `controls: ['date']` mode.

## What this demo shows

- Two wheel-style date picker configurations: one for selecting a specific date and another for selecting only a month and year.
- **Date picker** In the first example, separate scrollable wheels let users select the month, day, and year.
- **Month and year picker** In the second example, separate scrollable wheels let users select the month and year without choosing a day.
- **Selection** The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, months, and years.
- **Input behavior** With a mouse, clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected value appears in the associated input: the date as `MM/DD/YYYY` in the first example, and the month and year as `MM/YYYY` in the second.

## Best for

- **Single-date selection** Choosing a specific date while keeping neighboring month, day, and year values visible.
- **Month and year selection** Choosing month-and-year values when a specific day is unnecessary, such as for credit card expiration dates.
