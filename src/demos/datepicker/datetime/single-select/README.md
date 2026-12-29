To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/single-select#).

## Demo description

Single value selection is the default behavior of the date picker. You can explicitly enable it by setting the `selectMultiple` to `false`.

You can dynamically switch between single and multiple select or range select which helps with building a system for one-way and two-way bookings.

## Implementation instructions

- Four separate input-based pickers, each with `selectMultiple: false`. They differ only in `controls`.
- **Date only**: `controls: ['date']` — separate wheels for the month, day, and year.
- **Time only (list)**: `controls: ['time']` — separate wheels for hour, minute, and AM/PM.
- **Time only (grid)**: `controls: ['timegrid']` — a fixed-interval time grid instead of scrollable wheels. The interval is 30 minutes, `stepMinute` changes it.
- **Date and time**: `controls: ['date', 'time']` — the date wheels and the time wheels next to each other, or below each other on small screens.
- **Also possible, not in this demo: the date on one wheel.** `controls: ['datetime']` combines the date and time into a single scroller: one wheel for the whole date, with the abbreviated weekday, month, and day (the current date is labeled `Today`), and the wheels of the time.
- `selectMultiple: false` is passed explicitly for clarity even though single selection is the default.
- Each picker renders its own Mobiscroll input: set `label` (`Date`, `Time`, `Time grid`, and `Date & time`), `inputStyle: 'box'`, `labelStyle: 'stacked'`, and `placeholder` on it.
- `touchUi` is not set, so its default, `'auto'`, applies: the touch-optimized wheels on touch devices (in the iOS theme they are rounded, with faded neighboring values), and flat lists with a mouse. Set it to `true` or `false` to use one of them everywhere.

## What this demo shows

- Four input-based pickers for selecting a single date, time, or date and time. The label of each input names what it selects.
- **Input behavior** Clicking an input opens its picker, with a mouse in a popup next to the input. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Date picker** Separate scrollable wheels for the month, day, and year.
- **Time list picker** Separate scrollable wheels for the hour, minute, and AM/PM.
- **Timegrid picker** Time slots arranged in a grid at 30-minute intervals.
- **Date and time picker** Separate scrollable wheels for the month, day, year, hour, minute, and AM/PM.
- **Scrolling behavior** The selected values appear in a central selection area, with the neighboring values above and below them. Users scroll vertically through each wheel to change the selection.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons: a selection goes into the input at once, and clicking outside the picker closes it.
- **Input value** The input shows the date in a month, day, and year format, the time, or both.

## Best for

- **Date-only selection** Choosing a birthday, travel date, due date, or other single calendar date.
- **Time-only wheel selection** Setting an appointment time, reminder time, opening time, or daily schedule time when compact scrolling controls are preferred.
- **Timegrid selection** Choosing an available appointment, reservation, or service time from clearly separated 30-minute slots.
- **Date and time selection** Scheduling an appointment, pickup, delivery, or other activity that requires one specific date and time.
- **Compact forms** Keeping the picker hidden in booking, scheduling, or settings interfaces until the user clicks its input.
