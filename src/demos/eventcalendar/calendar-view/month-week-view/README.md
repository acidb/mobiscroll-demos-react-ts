To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/month-week-view#).

## Demo description

The calendar view supports variable weeks. Save space by only displaying one or two weeks or go for a full month where it makes sense.
Use the `type` and `size` properties of the  `view`
option to set the size of the month or week view.

You can also set the first day of the week using the `firstDay` option, where Sunday is 0, Monday is 1, etc.

To display only part of the week, for example the work days from Monday to Friday, use the [startDay](https://mobiscroll.com/docs/react/eventcalendar/calendar#view-calendar-startDay) and [endDay](https://mobiscroll.com/docs/react/eventcalendar/calendar#view-calendar-endDay) properties of the calendar view. Days outside of this range are not displayed, and each calendar row starts with the `startDay`. Don't mistake `startDay` for the `firstDay` option: the weeks still start with `firstDay`. If the visible range wraps around the first day of the week (e.g. Saturday to Tuesday, with Sunday as the first day), set `firstDay` to the value of `startDay`, otherwise the first visible days of a month can be left out.

## Implementation instructions

- Create three separate Eventcalendar instances. Use `type: 'week'` in the `calendar` object of each `view`, varying `size` to display 1, 2, or 3 weeks: `view: { calendar: { type: 'week' } }`, `view: { calendar: { type: 'week', size: 2 } }`, `view: { calendar: { type: 'week', size: 3 } }`.
- The week views show the events as labels by default, so the demo doesn't set `labels`.
- Put the three instances into Mobiscroll's grid: `mbsc-grid`, in it `mbsc-row`, and in it three columns with the classes `mbsc-col-sm-12 mbsc-col-md-4`. In each column, a `mbsc-form-group` holds the title (`mbsc-form-group-title`) and the calendar below it.
- Render the grid inside a `Page` component: it gives the titles the look of the theme.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass the same array as `data` to all three instances.
- To hide weekdays, add `startDay` and `endDay` (new in 6.3.0) to the `calendar` object, e.g. `view: { calendar: { type: 'week', startDay: 1, endDay: 5 } }` for Monday to Friday. Sunday is 0, Monday is 1, etc.; `startDay` defaults to `firstDay` and `endDay` to the day before `firstDay`. They work the same way with `type: 'month'`. The demo doesn't set them.

## What this demo shows

- Shows three event calendars side by side, which display one, two and three weeks.
- **Layout** The titles above the calendars are `One week view`, `Two week view` and `Three week view`. The calendars stand side by side when the window is at least 768px wide, and below each other when it is narrower.
- **Calendar layout** Each calendar opens with the current week in its first row, followed by the next one or two weeks in the second and the third calendar.
- **Event labels** Days with events display labels inside the day cell. Label styling changes based on the event type, including all-day, multi-day, and timed events. Event labels use different colors to distinguish between events.
- **Overflow handling** Each day has room for one label. When a day has more events, an `X more` label is shown, where `X` represents the number of events that aren't visible in the cell.
- **Popover interaction** Clicking the `X more` indicator opens a popover that lists all the events of that day.
- **Event selection** Hovering over or selecting an event label highlights that event.
- **Cell hover and selection** Hovering over a day cell highlights the day number above the label with a gray background. Clicking the empty area of a day cell selects that day and highlights the day number with a blue background.
- **Navigation** Each calendar can be navigated on its own, by clicking and dragging left or right.
- **Header controls** The header of each calendar shows the current month and year on the left, with blue previous and next arrows plus a `Today` button on the right.

## Best for

- **Space-sensitive calendar layouts** Interfaces that need to show one, two, or three weeks instead of a full month to save space.
- **Compact weekly overviews** Pages where users need the current week, or also the next one or two weeks, at a glance.
- **Small containers** Columns and panels of a page where a full month grid would be too tall.
- **Event-dense week grids** Calendars that need to show event labels in day cells while still handling overflow through a popover.
