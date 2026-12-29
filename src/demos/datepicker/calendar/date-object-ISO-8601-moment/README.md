To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/date-object-ISO-8601-moment#).

## Demo description

The date & time picker works with different date types:

- **JS date object** - a common way of passing a date is through a Date object: `new Date(1995, 11, 17, 15, 24)` (make sure to not simply pass a date string to `new Date()`)
- **ISO date string** - standardized way of passing dates: `'2008-09-15T15:53:00'` (make sure to pass it as a string)
- **Moment.js object** - a great solution that solves common date management difficulties: `moment([2018, 3, 27, 12, 15])` (make sure to have moment.js loaded, and pass it in the `moment` option if you want to get Moment.js objects back)

When passing dates to the component - eg. [invalids](https://demo.mobiscroll.com/react/calendar/disabled-invalid-values#), [min/max](https://demo.mobiscroll.com/react/calendar/min-max-restrictions#) - you can do it in either format and the picker will automatically know what to do with it. If you want to specify how the picker should return values, you can do it in the `returnFormat` option.

## Implementation instructions

- Create three input-based date pickers with `controls: ['calendar']`, one for each date type. They differ in `returnFormat` and in the type of their value.
- Set `returnFormat` to control the type of the value that the picker returns: `'jsdate'` (a native `Date` object, the default), `'iso8601'` (an ISO 8601 date string, such as `'2020-05-20T12:30:00'`), or `'moment'` (a Moment.js object).
- `returnFormat` controls only what comes back. It doesn't change what the picker accepts: `Date` objects, ISO strings, and Moment.js objects can all be passed in as the value, and in options such as `min`, `max`, `invalid`, and `valid`, whatever the `returnFormat` is.
- With `returnFormat: 'moment'`, the picker also needs the Moment.js library itself: import `moment` and pass it in the `moment` option. Without it, the picker returns native `Date` objects.
- The example values are `new Date(2020, 10, 15, 10, 45)`, `'2020-05-20T12:30:00'`, and `moment([2020, 2, 6, 15, 30])`. In a `Date` object and in the Moment.js array the months start at 0, so `10` is November and `2` is March.
- Pass the ISO value as a string. Don't put it into `new Date()` first.
- The picker selects a date without a time. A value that is set by a button keeps its time (such as 10:45). A date that is picked by hand has no time of its own: a `Date` object is then at midnight. With `'iso8601'`, the string can come without a time or with it, such as `'2026-12-14'` or `'2026-12-14T00:00:00'`, depending on the value and the controls.
- Keep each value in state (`useState`). Pass it to the picker as `value`, and update it in `onChange` from `ev.value`, so a date that is picked by hand is kept.
- The `onClick` handler of each button sets the state to the example date. The picker follows the state.
- To show the returned value under the input, render the state. It is empty at the start, so call `toString()` on the `Date` or the Moment.js object only when there is a value.

## What this demo shows

- Three input-based date pickers, one for each date type that the picker accepts and returns. Each one selects a date from a calendar.
- **Supported formats** The examples use a `JS date object`, an `ISO date string`, and a `Moment.js object`.
- **Example groups** The three examples are below each other. Each one has a title, a button, an input whose label names the date type, and a line for the returned value.
- **Button labels** Each label starts with `Set:`, followed by the example date, such as `Set: 2020-05-20T12:30:00`.
- **Button interaction** Hovering over a button highlights it. Clicking it sets the example date as the value of the picker below it: November 15, 2020, May 20, 2020, or March 6, 2020. The input shows it as `MM/DD/YYYY`.
- **Return value** The `Return value:` line under an input shows what the picker returns, for example `2020-05-20T12:30:00` after a click on the button of the ISO string example.
- **Input behavior** Clicking an input opens its calendar in a popup next to the input. With a mouse, selecting a day puts it into the input and closes the popup. Clicking outside the popup closes it too.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Header navigation** Clicking the month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Dragging the calendar left or right moves between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. Selecting a day highlights its number with a blue background.
- **Current date** The current date is highlighted by default and remains blue when another date is selected.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Supported date inputs** Showing developers which date formats the date picker accepts and returns, and how to set a date in each format.
