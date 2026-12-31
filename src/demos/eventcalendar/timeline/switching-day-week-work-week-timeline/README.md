To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/switching-day-week-work-week-timeline#).

## Demo description

Scheduling people, teams or an entire workforce requires different views. Sometimes you'll be needing a helicopter view of a week and other times you might want to dig into a specific day. This all can be served through a simple switching mechanism implemented with a segmented control right in the header of the calendar.

By dynamically changing the options you can set the level of detail you want to see. *Eg. Show a daily timeline with hourly steps, show the work week with the same resolution or zoom out for a full week-view with 12 hour steps.*

- **Want to see how to set other views?** [Check out this example for switching views &#8594;](https://demo.mobiscroll.com/react/scheduler/switching-calendar-scheduler-agenda#)

## Implementation instructions

- Set `view: { timeline: { type: 'week' } }` as the default view. The three switchable views are:
- **Day**: `view: { timeline: { type: 'day' } }`
- **Work week**: `view: { timeline: { type: 'week', startDay: 1, endDay: 5 } }`
- **Week** (default): `view: { timeline: { type: 'week' } }`
- Return the header from `renderHeader`: `CalendarNav`, a `div` with a `SegmentedGroup` of three `Segmented` (Day, `value="day"`; Work week, `value="workweek"`; Week, `value="week"`), then `CalendarPrev`, `CalendarToday` and `CalendarNext`.
- Keep the selected value and the view in state. Pass the value as the `value` of the group, and in the change event of the group set both from `event.target.value`.
- Define 5 people resources, each with `id` (1 to 5), `name`, `color`, a `title` (job title string), and an `img` (avatar URL from `https://img.mobiscroll.com/demos/`): Ryan, Cloud System Engineer, `#ff0101`, `m1.png`; Kate, Help Desk Specialist, `#239a21`, `f1.png`; John, Application Developer, `#8f1ed6`, `m2.png`; Mark, Network Administrator, `#01adff`, `m3.png`; Sharon, Data Quality Manager, `#d8ca1a`, `f2.png`.
- Use `renderResource` to render a custom resource label. It receives the resource, and shows the person's name, below it the job title, and the avatar on the left.
- Define an `invalid` array to block off non-working time on all resources:
- Early morning: `{ start: '00:00', end: '06:00', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`
- Late evening: `{ start: '20:00', end: '23:59', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`
- Full weekend: `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`
- Let users create, move and resize events with `clickToCreate: true` (a double click), `dragToCreate: true`, `dragToMove: true` and `dragToResize: true`. Without these options, the two events of the next step never fire.
- Handle `onEventCreateFailed` and `onEventUpdateFailed` by showing a `Toast` with the message "Can't schedule outside of working hours": both set a state to `true` that is the `isOpen` of the `Toast`, and `onClose` of the `Toast` sets it back to `false`. They fire when a new or a dragged event lands in an invalid slot.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timeline-events/`. Each event has a `title`, a `start`, an `end` and the `resource` id of its row. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The resource label is a `div` with `position: relative; padding-left: 50px;`. The avatar in it has `position: absolute; max-height: 50px; max-width: 50px; top: 21px; left: 20px; transform: translate(-50%, -50%);`, the name `font-size: 16px;`, the job title `font-size: 12px; margin-top: 5px;`.
- Give the parts of the header the classes `md-work-week-nav`, `md-work-week-picker` (the `div`), `md-work-week-prev`, `md-work-week-today` and `md-work-week-next`.
- The parts of the header take the class as `className`, the calendar gets the class `md-switching-timeline-view-cont` with `cssClass`.
- The column of the resources is a little wider than usual, and its content stands in the middle of the row: `.md-switching-timeline-view-cont .mbsc-timeline-resource-col { width: 205px; }` and `.md-switching-timeline-view-cont .mbsc-timeline-resource { display: flex; align-items: center; }`.
- Center the view switcher with `.md-work-week-picker { flex: 1 0 auto; }` and `.md-switching-timeline-view-cont .mbsc-segmented { max-width: 350px; margin: 0 auto; padding: 1px; }`. `.md-work-week-nav { width: 200px; }` keeps it in place when the month changes.
- The Material theme has another order in the header (arrows, label, switcher, Today): `.mbsc-material.md-work-week-prev { order: 1; }`, `.mbsc-material.md-work-week-next { order: 2; }`, `.mbsc-material.md-work-week-nav { order: 3; }`, `.mbsc-material .md-work-week-picker { order: 4; }` and `.mbsc-material .md-work-week-today { order: 5; }`.
- The Windows theme has the label first: the same rules with `.mbsc-windows`, with the label at 1, the arrows at 2 and 3, the switcher at 4 and Today at 5.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.

## What this demo shows

- A desktop timeline with days arranged horizontally and resources listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next buttons move between weeks, or between days in the day view, and the Today button returns to the current date.
- **View switcher** The header includes Day, Work week, and Week options, with Week selected by default.
- **Day view** Selecting Day updates the timeline to a single-day timeline view.
- **Work week view** Selecting Work week updates the timeline to show Monday through Friday.
- **Week view** Selecting Week updates the timeline to show a full Sunday-to-Saturday week.
- **Week strip** The strip below the header shows the days of the selected view with labels such as `30 Wed Dec 2026`, with the current date highlighted.
- **Time grid** The timeline displays hourly columns, 24 for each day, and opens scrolled to the current time.
- **Invalid time ranges** On weekdays, the hours from 12 AM to 6 AM and from 8 PM to midnight are blocked and appear with a gray background.
- **Invalid weekend** Saturdays and Sundays are blocked, so the weekend columns appear with a gray background.
- **Resources** Each of the five people is displayed as a separate timeline row with an avatar, name, and job title: Ryan, Kate, John, Mark and Sharon.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events are shown as cards in the color of their resource, with the title and the time range below it.
- **Date positioning** Events are positioned by their assigned resource, date, start time, and end time.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the hours, and vertically when the calendar has a fixed height that is too small for its rows.

## Best for

- **Workforce scheduling** Switching between day, work-week, and full-week views for teams that need both detailed daily planning and broader weekly coverage.
- **Resource planning** Assigning events to people, teams, rooms, equipment, or other resources that need separate rows in a timeline.
- **Shift and availability planning** Marking non-working hours and weekends as blocked, so that planners see the allowed time ranges.
- **Operational calendars** Reviewing many scheduled items across multiple resources while keeping resource details visible on the left.
- **Staffing dashboards** Showing names, roles, and avatars next to each resource so planners can identify the right person quickly.
