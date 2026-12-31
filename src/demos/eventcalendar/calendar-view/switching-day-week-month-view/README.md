To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/switching-day-week-month-view#).

## Demo description

Dynamically switch views within one calendar instance. Use a UI control to let users do the switching or do it programmatically. This example features a segmented component inside the header, but the live option changes can be invoked from anywhere.

Switch between a month view with a monthly agenda, a week view with a weekly agenda and daily event list.

The options are passed as props, so all option changes are live and propagate accordingly.

- **Interested in the agenda?** [How to render an agenda instead of a calendar &#8594;](https://demo.mobiscroll.com/react/agenda/daily-weekly-monthly-annual-agenda#)

## Related demos

- [How to render an agenda instead of a calendar &#8594;](https://demo.mobiscroll.com/react/agenda/daily-weekly-monthly-annual-agenda#)

## Implementation instructions

- Define three configurations of the `view` option, and start with the month.
- Month: `view: { calendar: { type: 'month' }, agenda: { type: 'month' } }`
- Week: `view: { calendar: { type: 'week' }, agenda: { type: 'week' } }`
- Day: `view: { agenda: { type: 'day' } }`
- The three items of the segmented control have only an icon: `material-event-note` for month, `material-date-range` for week, and `material-view-day` for day. A `div` around the control, with the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-center`, puts it in the center of the header.
- Build the header in `renderHeader`: a `CalendarNav`, the centered `div` with a `SegmentedGroup` of three `Segmented` items (each with a `value` and an `icon`), then `CalendarPrev` and `CalendarNext`.
- Keep the selected value and the view in state. Pass the value as the `value` of the `SegmentedGroup`, and set both in its `onChange` from `event.target.value`.
- Put the calendar into a `div` with the class `md-switching-view-cont`. In CSS, `.md-switching-view-cont .mbsc-segmented { margin: 0; }`, `.md-switching-view-cont .mbsc-segmented .mbsc-segmented-button { padding: 0 1px; }` and `.md-switching-view-cont .mbsc-segmented .mbsc-icon { font-size: 20px; }` make the segmented control compact. The Material and Windows themes need `.md-switching-view-cont .mbsc-segmented.mbsc-material, .md-switching-view-cont .mbsc-segmented.mbsc-windows { padding: 0; }` as well, and Windows also `.md-switching-view-cont .mbsc-segmented-button.mbsc-windows { border: 0; }`.
- Give the `CalendarNav` the class `cal-header-nav` with `className`.
- `.cal-header-nav { width: 165px; }` keeps the segmented control in place when the title changes. In the Material theme, `.cal-header-nav .mbsc-calendar-title.mbsc-material { font-size: 16px; }` makes the title smaller. Without the CSS of the segmented control and the title, the header can be wider than the screen of a phone, and the arrows are then out of sight.
- Give this `div` around the calendar a height, for example `height: 100%` when all of its parents have a height too. The agenda then scrolls below the calendar, and the selected day and the list follow each other. Without a height, the calendar grows with the list, the whole page scrolls, and the two don't follow each other.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.

## What this demo shows

- This demo switches an event calendar instance between month, week, and day layouts from a segmented control in the header.
- **Header control** The center area of the header contains a segmented control for switching between month, week, and day views represented with icons.
- **Calendar header** The top-left side shows the current month and year or the current date in case of day view, while the top-right side includes previous and next navigation arrows.
- **Month view** The default layout shows a month calendar at the top and a monthly agenda below it.
- **Event markers** Dates that have events are marked with a small dot in the day cell.
- **Monthly agenda** Under the month view, events are grouped by date in a monthly agenda vertical list, with sticky date headers as the user scrolls.
- **Month and agenda sync** Scrolling the agenda updates the selected date in the month calendar so it stays aligned with the visible event group.
- **Date selection** Clicking a date in the month calendar navigates the agenda to that date and reveals its events.
- **Week view** Switching to week view shows a week calendar at the top and a weekly agenda below it.
- **Day view** Switching to day view shows a daily agenda event list for the selected date.
- **Month and week navigation** The month and week view can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the cell selects the day and highlights the day number with a blue background.

## Best for

- **Multi-level schedule browsing** Apps where users need to move between month overview, week planning, and day-level details without leaving the same screen.
- **Mobile scheduling flows** Touch-friendly experiences where a header control is a simple way to switch between calendar scopes.
- **Operational planning** Use cases where users need both a quick overview of upcoming activity and a detailed list of events for the selected date.
