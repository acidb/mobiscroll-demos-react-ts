To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/switching-calendar-scheduler-agenda#).

## Demo description

Dynamically switch views within one instance. Use a UI control to let users do the switching or do it programmatically.

The example features a year view, a month view with events as labels, a weekly schedule view, a daily schedule and a weekly agenda. Keep the view in state and pass it to the `view` option: when the state changes, the calendar changes.

## Implementation instructions

- Define the view configurations to switch between. The demo starts with the month.
- **Year**: `{ calendar: { type: 'year' } }`. It shows a dot on the days with events; `labels: true` would show labels in place of the dots.
- **Month**: `{ calendar: { labels: true } }` (initial view)
- **Week**: `{ scheduler: { type: 'week' } }`
- **Day**: `{ scheduler: { type: 'day' } }`
- **Agenda**: `{ calendar: { type: 'week' }, agenda: { type: 'week' } }`
- Build the header in `renderHeader`: a `CalendarNav`, a `div` with the class `cal-header-picker` around a `SegmentedGroup` with one `Segmented` item per view, then `CalendarPrev`, `CalendarToday` and `CalendarNext`. Give the four calendar parts the classes `cal-header-nav`, `cal-header-prev`, `cal-header-today` and `cal-header-next` with `className`.
- Keep the selected option and the view in state. Pass the option as the `value` of the `SegmentedGroup`, and set both in the change event of the group from `event.target.value`.
- Give the calendar the class `md-switching-view-cont` with `cssClass`, and a height with `height={750}`. The height decides how many labels fit into a day of the month view, and the time grid and the agenda scroll inside it.
- CSS of the header: `.cal-header-nav { width: 200px; }` keeps the segmented control in place when the title changes, `.cal-header-picker { flex: 1 0 auto; }` gives the control the free space between the label and the buttons, and `.md-switching-view-cont .mbsc-segmented { max-width: 350px; margin: 0 auto; }` keeps the control narrow and in the middle.
- CSS of the year view: `.md-switching-view-cont .mbsc-calendar-grid-item { height: 490px; box-sizing: border-box; }` makes the months higher than they are without it, so that each week has a higher row and each day more room.
- The Material and Windows themes have their own order in the header, set with `order`. In Material: `.mbsc-material.cal-header-prev` 1, `.mbsc-material.cal-header-next` 2, `.mbsc-material.cal-header-nav` 3, `.mbsc-material .cal-header-picker` 4, and `.mbsc-material .cal-header-today` 5. In Windows: `.mbsc-windows.cal-header-nav` 1, `.mbsc-windows.cal-header-prev` 2, `.mbsc-windows.cal-header-next` 3, `.mbsc-windows .cal-header-picker` 4, and `.mbsc-windows .cal-header-today` 5. The iOS theme keeps the order of the markup.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- A desktop event calendar with a header segmented control for switching between year, month, week, day, and agenda views.
- **Header and segmented control** A segmented control with `Year`, `Month`, `Week`, `Day` and `Agenda` options stands in the middle of the header.
- **Header navigation** In the iOS theme, the month and year label stands on the left, and the blue previous and next arrows with a `Today` button between them on the right. In the Material theme, the arrows come first and the label next to them; in the Windows theme, the label comes first and the arrows next to it. In both, the `Today` button stands alone on the right. Clicking the label opens a panel for going to another date: in the month view, it shows the twelve months of the year; in the week, day, and agenda view, it is a small calendar with the days of the month.
- **Month view** The demo opens with the `Month` option selected and displays a desktop month view with event labels.
- **Event labels** Days with events show labels directly inside the month cells, with different colors and styles for all-day, multi-day, and timed events.
- **Overflow handling** When a day cell cannot show all events, additional events are collapsed into an `X more` label. Clicking the label opens a popover with all events of that day.
- **Label interaction** Hovering an event label highlights it, and clicking it selects it.
- **Day cell states** Hovering an empty day cell highlights the day number with a gray background. Clicking the empty part of a cell selects the day and highlights the day number with a blue background. The week, the day, and the agenda view then open at this day.
- **Year view** Selecting `Year` shows all twelve months of the year in a single scrollable layout. The label in the header then shows the year, and clicking it opens a list of years.
- **Year view events** Days with events show a small dot below the date. Clicking such a day opens a popover with the events of that date.
- **Week view** Selecting `Week` shows a desktop weekly scheduler layout with a fixed week strip, a fixed all-day row, and a scrollable time grid for the selected week.
- **Week strip** The strip below the header shows the days of the selected week. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Week events** Timed events appear in the scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Current time** A line across the week time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current date.
- **Day view** Selecting `Day` shows a desktop daily scheduler layout with a fixed week strip, a fixed all-day row, and a scrollable time grid for the selected day.
- **Day navigation** The week strip shows the days of the week for quick day switching. Dates highlight on hover, and the selected day is marked in the same way as the current date in the week view.
- **Day events** Timed events appear in the daily scheduler grid as the same cards as in the week view.
- **Day current time** The line of the current time appears across the daily time grid as well.
- **Agenda view** Selecting `Agenda` shows a week calendar at the top and below it a list with all events of the week, grouped by day.
- **Agenda selection** Selecting a different date in the week calendar scrolls the list to the events of that day. Scrolling the list moves the selection in the week calendar.
- **Agenda event markers** Days with events display a small marker below the day in the week calendar.

## Best for

- **Multi-level schedule browsing** Apps where users need to move between year, month, week, day, and agenda views without leaving the same calendar instance.
- **Operational planning** Workflows that need both a broad overview of upcoming activity and a detailed time grid for a selected week or day.
- **Daily event review** Interfaces where users need to select a date and review that day's events in an agenda list.
- **Dense calendars** Schedules where the month view needs to handle days with more events than can fit visibly in the cell.
