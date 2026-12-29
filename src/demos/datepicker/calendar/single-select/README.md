To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/single-select#).

## Demo description

Single value selection is the default behavior of the date picker. You can explicitly enable it by setting the `selectMultiple` to `false`.

You can dynamically switch between single and multiple select or range select which helps with building a system for one-way and two-way bookings.

- **Looking for multiple select?** [See how to enable multi-select →](https://demo.mobiscroll.com/react/calendar/multiple-select#)

## Related demos

- [See how to enable multi-select →](https://demo.mobiscroll.com/react/calendar/multiple-select#)

## Implementation instructions

- Three separate input-based pickers, each with `selectMultiple: false`. They differ only in `controls`.
- **Date only**: `controls: ['calendar']` — a single-month calendar for picking one date.
- **Date and time (scroller)**: `controls: ['calendar', 'time']` — pairs the calendar with scrollable hour, minute, and AM/PM wheels.
- **Date and time (grid)**: `controls: ['calendar', 'timegrid']` — pairs the calendar with a fixed-interval time grid instead. The interval is 30 minutes, `stepMinute` changes it.
- `selectMultiple` defaults to `false`; it is passed explicitly in all three variants for clarity even though single-date selection is the default behavior.
- Each picker renders its own Mobiscroll input: set `label` (`Date`, `Date & time`, and `Date & timegrid`), `inputStyle: 'box'`, `labelStyle: 'stacked'`, and `placeholder` on it.
- `display` and `touchUi` are not set, so the picker opens next to the input with a mouse, and on touch devices where the theme puts it: at the bottom in the iOS theme, in the center in the others.

## What this demo shows

- Three input-based examples demonstrate different ways to combine single-date selection with optional time selection. The label of each input names what it selects.
- **Input behavior** Clicking an input opens its picker, with a mouse in a popup next to the input. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months appear with a muted style. Selecting one navigates the calendar to the corresponding month. In the first example it closes the popup instead when there are no buttons.
- **Calendar selection:** The first example shows a single-month calendar for selecting one date.
- **Calendar and scroller time selection:** The second example adds a scroller-based time picker to the single-month calendar, next to it or below it on small screens. Its three scrollers contain hours from 1 to 12, minutes from 0 to 59, and AM/PM options. Users scroll each one to select an exact time.
- **Calendar and time grid selection:** The third example pairs a single-month calendar with a grid of time slots at 30-minute intervals.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons: a selection goes into the input at once. In the first example it closes the picker, in the other two the picker stays open for the time.
- **Input value** The input shows the date in a month, day, and year format, with the time after it in the examples with a time.

## Best for

- **Date-only selection:** Choosing a single date for a delivery, deadline, reminder, or one-way booking.
- **Appointment scheduling:** Selecting an appointment date and exact time with a calendar and a scroller-based time picker.
- **Reservations:** Choosing a date and time slot for a service, table, room, or other reservable item.
- **Interface comparison:** Evaluating scroller-based and time-grid selection patterns alongside the same single-month calendar.
