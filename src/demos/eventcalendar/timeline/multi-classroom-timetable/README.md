To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/multi-classroom-timetable#).

## Demo description

While the timeline can easily render multiple days horizontally with hourly resolutions,
in some situations it makes sense to multiply the vertical scrolling height and set a
`resolutionVertical`
to day even if working with multiple resources.

To render a timetable for multiple classrooms for a whole week the horizontal timeline can be reduced
from 8AM to 8PM and days along with the classrooms can be listed vertically Monday to Friday.

Use the `resolutionVertical` and `startTime`/`endTime` properties
in combination with the `startDay`/`endDay`
properties of the timeline to set such a view up.

## Implementation instructions

- All options of the view belong into `view: { timeline: { ... } }`. Use `type: 'week'` with `startDay: 1` and `endDay: 5` to limit the view to Monday through Friday.
- Set `startTime: '08:00'` and `endTime: '20:00'` to restrict the horizontal time axis to the relevant school hours.
- Set `resolutionHorizontal: 'hour'` so each column on the time axis represents one hour, and `columnWidth: 'xlarge'` so the names of the professors fit.
- Set `resolutionVertical: 'day'` to make the vertical axis repeat all resources under each day of the week, creating a timetable layout where rows represent classroom-per-day combinations rather than resources alone.
- Define `resources` as a flat list of classrooms with an `id` (1 to 5) and a `name`: Green Hall, White Hall, Red Hall, Blue Hall and Yellow Hall. They have no `color`, the colors come from the events. Each classroom row appears once under every day in the vertical axis.
- Use `renderTimelineDay` to render a custom day label from the `date` of its argument: `formatDate('DDDD', day.date)` (the full day name) and below it `formatDate('MM/DD/YYYY', day.date)`. Import `formatDate` from the Mobiscroll package.
- Use `renderTimelineEventContent` to render a custom event body: the class title (`args.title`), "Prof. " with the professor name (`args.original.prof`), and the student year level with " year" after it (`args.original.class`). `args.original` is the event object with your own properties.
- Use `extendDefaultEvent` to pre-populate newly created events: a function that returns a default title (`title: 'New class'`), professor (`prof: 'Stacia Jaden'`), year level (`class: 'Junior'`), and color (`color: '#ff0000'`).
- It only has an effect when users can create events: set `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event). To let them move and resize the classes, set `dragToMove: true` and `dragToResize: true`.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/timetable-events/`. Each event has a `title`, a `start`, an `end`, a `color`, the `resource` id of its room, and the two properties that the template shows: `prof` and `class`. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Give the calendar the class `md-timetable` with `cssClass`.
- In CSS, `.md-timetable .mbsc-timeline-row-date-col { width: 90px; }` sets the width of the column with the days, `.md-timetable .mbsc-timeline-row-gutter { height: 8px; }` the space below the classes, and `.md-timetable .mbsc-schedule-event-range { display: none; }` hides the start and end time, which the calendar writes below the custom event body.
- The day label has `font-size: 14px; padding: 7px;`, the name of the day in it `font-weight: 600; padding-bottom: 5px;`. In the event body, the title has `font-size: 12px; line-height: 18px;`, the professor `padding-bottom: 5px; opacity: 0.6;`, and the year level `opacity: 0.6; font-style: italic;`.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rooms then scroll inside the timeline, and the strip with the hours stays in sight. Without a height, the calendar is as tall as all 25 rows, and the page scrolls.

## What this demo shows

- A desktop weekly classroom timetable layout with Monday to Friday workdays, repeated room resources on the vertical axis, and working hours on the horizontal axis.
- **Header navigation** The month and year label in the top-left opens date navigation, while the previous and next arrows and the Today button move between weeks or return to the current day.
- **Time grid** The fixed strip below the header shows the hours from 8 AM to 8 PM in twelve hourly columns.
- **Vertical week view** The strip on the left shows the selected work week from Monday to Friday, each day with its full name and, below it, its date, such as `12/28/2026`.
- **Resources** Room resources are repeated in each day, with Green Hall, White Hall, Red Hall, Blue Hall, and Yellow Hall shown for every weekday.
- **Current time** On weekdays between 8 AM and 8 PM, the current time is shown with a vertical line and a time label.
- **Event cards** Classes are rendered as green, yellow, red and blue cards, with the course name, the professor (`Prof. Kim Sheryl`) in lighter text, and the student year level (`Freshman year`) in lighter italic text. The start and end time is not written on the card. Each class takes one hour.
- **Event positioning** Events are placed by resource, date, start time, and end time.
- **Event overlapping** The sample data has no overlapping classes. Events that overlap would be stacked within the resource row, with the row height increasing as needed.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally across the hours. The 25 room rows scroll vertically inside the timeline when the calendar has a fixed height, otherwise the page scrolls.

## Best for

- **School timetables** Weekly class schedules where courses need to be organized by day, time, and classroom.
- **University course scheduling** Multi-room academic schedules with parallel classes, professors, and student year levels.
- **Conference room planning** Room-based schedules where each location needs its own row for every workday.
- **Classroom management** Timetables that need to show room usage across a Monday to Friday week.
- **Facility scheduling** Resource planning scenarios where events are grouped by both date and location.
