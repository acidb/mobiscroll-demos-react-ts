To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/month-week-view#).

## Demo description

The calendar view supports variable weeks. Save space by only displaying one or two weeks or go for a full month where it makes sense.
Use the `type` and `size` properties of the  `view`
option to set the size of the month or week view.

You can also set the first day of the week using the `firstDay` option, where Sunday is 0, Monday is 1, etc.

To display only part of the week, for example the work days from Monday to Friday, use the [startDay](https://mobiscroll.com/docs/react/eventcalendar/calendar#view-calendar-startDay) and [endDay](https://mobiscroll.com/docs/react/eventcalendar/calendar#view-calendar-endDay) properties of the calendar view. Days outside of this range are not displayed, and each calendar row starts with the `startDay`. Don't mistake `startDay` for the `firstDay` option: the weeks still start with `firstDay`. If the visible range wraps around the first day of the week (e.g. Saturday to Tuesday, with Sunday as the first day), set `firstDay` to the value of `startDay`, otherwise the first visible days of a month can be left out.

## Implementation instructions

- Render three separate `Eventcalendar` instances side by side. Use `type: 'week'` in each `calendar` config, varying `size` to display 1, 2, or 3 weeks: `{ calendar: { type: 'week' } }`, `{ calendar: { type: 'week', size: 2 } }`, `{ calendar: { type: 'week', size: 3 } }`.
- Load events from a remote endpoint using `getJson` and pass the same `data` array to all three instances; in JavaScript and jQuery, call `inst.setEvents(events)` in the callback.
- To hide weekdays, add `startDay` and `endDay` (new in 6.3.0) to the `calendar` config, e.g. `{ calendar: { type: 'month', startDay: 1, endDay: 5 } }` for Monday to Friday. Sunday is 0, Monday is 1, etc.; `startDay` defaults to `firstDay` and `endDay` to the day before `firstDay`. The interactive configurator on the demo page passes the selected values to both the month and week views; the three-instance demo code does not set them.

## What this demo shows

- This demo shows an Event Calendar that can switch between a full month view and variable week views.
- **Calendar layout** In week mode, the calendar can display one, two, or three weeks at a time. In month mode, it shows the full month grid.
- **Event labels** Days with events display labels inside the day cell. Label styling changes based on the event type, including all-day, multi-day, and timed events. Event labels use different colors to distinguish between events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. Additional events are moved into a popover and indicated by an `X more` label where `X` represents the number of events inside the popover.
- **Popover interaction** Clicking the `X more` indicator opens a popover that lists the hidden events for that day.
- **Event selection** Hovering over or selecting an event label highlights that event.
- **Cell hover and selection** Hovering over a day cell highlights the day number in the top-right corner with a gray background. Clicking the empty area of a day cell selects that day and highlights the day number with a blue background.
- **Navigation** The calendar can be navigated by clicking and dragging left or right.
- **Header controls** The header shows the current month and year on the left, with blue previous and next arrows plus a `Today` button on the right.
- **View configuration panel** A side panel lets the user switch between `Month view` and `Week view`. In week view, a segmented control lets the user choose `One`, `Two`, or `Three` weeks.
- **Week start panel** A second side panel lets the user set the first day of the week to `Auto (set by locale)`, `Sunday`, or `Monday`.
- **Visible days panel** A `Display days from ... to ...` row with two dropdowns lets the user pick the first and last displayed weekday, from `Sunday` to `Saturday` (Sunday to Saturday by default). Days outside of the range are hidden in both the month and week views. The end day must come after the start day, so options that would break this are disabled in the other dropdown.

## Best for

- **Space-sensitive calendar layouts** Interfaces that need to show one, two, or three weeks instead of a full month to save space.
- **Switchable overview depth** Experiences where users need to move between a compact weekly overview and a full month view.
- **Locale-aware calendars** Setups where the first day of the week should follow locale defaults or be switched explicitly to Sunday or Monday.
- **Work-week calendars** Month or week grids that show only the working days, e.g. Monday to Friday, and hide the weekend.
- **Event-dense month and week grids** Calendars that need to show event labels in day cells while still handling overflow through a more popup.
