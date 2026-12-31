To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/custom-event-sort#).

## Demo description

When rendering events, the default logic determines the order: 
- All-day events are placed at the top
- Non-all-day events follow, sorted by their start times
- Events with the same start time are ordered alphabetically by their title

The `order` property of the event data can be used to override the default ordering. The `order` property takes precedence over the default rules. If two events have the same order value, the default rules apply. For a more advanced order logic, the eventOrder option can be used which expects a function that compares two events and returns an order (-1 or 1).

- **Do you want to learn about the event ordering?** [Learn more about it in the documentation &#8594;](https://mobiscroll.com/docs/react/eventcalendar/calendar#event-order)

## Implementation instructions

- Set `view: { calendar: { type: 'week' } }` to display a weekly calendar with event labels in the day cells.
- Define 16 events in `data`, with `allDay: true`, and assign each a numeric `order` property. PROPOSED requests use `order: 1`; APPROVED use `order: 2` — this places all pending requests above approved ones within each day cell. The events also have a custom field, `accepted` (`true` or `false`), which has no effect on the order.
- Use `color` to distinguish status visually: yellow (`#e7b300`) for PROPOSED, green (`#00ca10`) for APPROVED.
- Count the dates from today, from two days before to two days after, so there are events in the week that opens on any day.
- Set the `height` of the calendar, here `270`: all six labels of the fullest day are visible. Without it a day shows one or two labels at most, and on a phone, and in the Material and Windows themes, a day with several events shows only the `X more` link.
- For more advanced sorting logic, the `eventOrder` option accepts a compare function that receives two events and returns `-1` or `1`.

## What this demo shows

- A weekly event calendar view where events are rendered as labels inside the day cells.
- **Event label ordering** Event labels are normally ordered with all-day events first, followed by non-all-day events sorted by start time, then alphabetically by title when start times match.
- **Custom event order** This demo reorganizes the labels with custom event ordering: within each day the proposed requests come first, then the approved ones, each group sorted by title.
- **Event states** Labels use different colors to distinguish the states in their titles: yellow for `PROPOSED`, green for `APPROVED`.
- **Event selection** Hovering over an event label highlights it, and clicking it selects it.
- **Visible labels** The calendar is 270px high, so each day shows all of its labels, six on the fullest day. In a lower calendar, a day shows as many labels as its height allows, and the rest is behind an `X more` link, which opens a popover with the events of the day.
- **Day hover state** Hovering over a day cell highlights the day number with a gray background.
- **Day selection** Clicking the empty area of a day cell selects that day and highlights the day number with a blue background.
- **Calendar navigation** The visible week can be changed by clicking and dragging the calendar left or right.
- **Header controls** The header shows the current month and year on the left, with previous and next navigation arrows and a `Today` button on the right.

## Best for

- **Staff absence planning** Showing multiple time-off requests on the same day in a compact weekly calendar.
- **Leave management** Tracking proposed and approved leave requests with distinct visual states.
- **Team availability overview** Giving HR teams, managers, and team leads a quick view of who is unavailable across the week.
