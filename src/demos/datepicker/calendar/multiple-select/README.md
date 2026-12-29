To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/multiple-select#).

## Demo description

To enable multiple selection set the `selectMultiple` option to `true`.

The `selectMax` option limits how many values can be selected.

To customize the header you can pass a `headerText` or turn `selectCounter` on to display a localized text with the number of dates selected.

Dynamically switching between single, multiple or range select can be done with option changes.

## Implementation instructions

- Use `controls: ['calendar']`, `display: 'inline'`, and `selectMultiple: true` to allow selecting more than one date. The demo has three separate calendars.
- The first calendar sets nothing else, so the number of dates has no limit.
- The second calendar sets `selectMax: 5` to cap how many dates can be selected at once — once the cap is reached, further clicks stop adding new dates until one is deselected. Unset by default (no cap).
- The second calendar also sets `headerText: 'Pick up to 5 days'` to show a fixed instructional text in the header.
- The third calendar sets `selectCounter: true` to show a live "N selected" style counter in the header.
- `selectCounter` and `headerText` both occupy the same header area, so set only one at a time. If both are set, the counter is shown.
- **Also possible, not in this demo: preselected dates.** Set `defaultSelection` to an array of dates to show them as selected when the calendar has no value yet. It is only a preselection, it does not set the value.
- **Also possible, not in this demo: changing the options later.** `selectMultiple`, `selectMax`, `selectCounter`, and `headerText` can change while the calendar is on the page. The calendar follows the new values.

## What this demo shows

- Three inline monthly calendars demonstrate selecting several dates: without a limit, with a limit, and with a counter.
- **Layout** The calendars are below each other.
- **Multiple date selection** The `selectMultiple` option lets users select more than one date. Selecting a date again removes it from the selection.
- **Any number of dates** The first calendar has no selection limit, so users can select as many dates as needed.
- **Maximum selection limit** In the second calendar, the `selectMax` option limits the number of selected dates to 5. Once the limit is reached, additional taps are ignored until a date is deselected.
- **Selection counter** In the third calendar, the `selectCounter` option displays a localized selection count, such as `3 selected`, in the header and updates it as dates are selected or deselected.
- **Custom header text** In the second calendar, the `headerText` option shows a custom text in the header: `Pick up to 5 days`.
- **Selection without a header count** The first calendar sets neither `selectCounter` nor `headerText`, so only the highlighted dates in the calendar grid indicate the current selection.

## Best for

- **Availability and override management** Select specific dates before applying an availability rule, exception, price override, or other configuration change.
- **Multi-date bookings and reservations** Let users book or reserve multiple non-contiguous dates in one flow.
- **Batch actions** Select a group of dates and apply one action to all of them, such as bulk scheduling or status updates.
- **Visual selection feedback** Use highlighted dates in the calendar grid as the primary indication of which dates are selected.
