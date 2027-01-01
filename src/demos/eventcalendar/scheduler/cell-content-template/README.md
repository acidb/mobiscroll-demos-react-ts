To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/cell-content-template#).

## Demo description

Events appear over scheduler cells, which provide a great background layer for information.
They can be `disabled`, styled with `colored backgrounds`, or used to present rich content.

Cell content in the scheduler can be customized using the renderCell option.
The callback receives cell data such as the date, resource, and overlapping events in the cell. This lets you add custom content like icons or badges to cells based on their data. It's useful for showing holidays, availability, or statuses.

Cells can be hourly, 30 minute long, or however it is setup using the
[timeCellStep](https://mobiscroll.com/docs/react/eventcalendar/scheduler#view-scheduler-timeCellStep) option.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startTime: '08:00', endTime: '18:00', startDay: 1, endDay: 5 } }` — Mon–Fri, 8am–6pm. The all-day row is there by default.
- Define 14 inline events, each with `title`, `start`, `end`, and `id`. Count the dates from the current day. They have no color of their own, so they get the default blue.
- Two days ago: 8:00–8:45 System Health Review, 9:00–10:00 Project Kickoff & Coffee, 12:00–13:00 Database Backup. Yesterday: 10:15–11:30 Team Sync Meeting, 15:00–16:00 Apply Security Update.
- Today: 8:00–8:45 Morning System Scan, 12:00–13:00 Nightly Backup Prep, 14:00–15:00 Deployment Window, 16:00–17:00 Quarterly Health Audit.
- Tomorrow: 8:15–9:00 Morning Health Scan, 12:15–13:00 Afternoon Backup. In two days: 9:00–9:45 Sprint Review & Coffee, 12:00–12:45 Weekly Backup, 16:00–16:45 Final Health Check.
- Pass a cell renderer to `renderCell`. The function receives the cell's `date` in its argument — read `.getHours()` and `.getDay()` to determine which icons to show. Return JSX, or `null` when the cell has no icons.
- The icons, with their names and titles. One cell can get several, in this order:
- Monday and Friday at 9: `material-people` ("Launch Meeting" on Monday, "Sprint Review" on Friday) and `material-message` ("Coffee Break")
- Every day at 13: `bubbles` ("Lunch Time"). Monday to Friday at 17: `clock` ("Wrap Up")
- Tuesday at 10 and 11: `loop2` ("Dev Sync")
- Every day at 8, 12 and 16 (`hours % 4 === 0`): `cogs` ("Health Check")
- Every day at 12: `upload` ("Backup"), below the `cogs`
- Every day at 15: `lock` ("Security Patch")
- Wednesday at 14: `line-paperplane` ("Deploy Window")
- Every day at 3: `connection` ("Network Probe"). This one is outside of the visible hours, so it only shows when `startTime` is `'03:00'` or earlier.
- In the cell, render a background element that fills it, in that one a container at the right edge, and in the container one tile for each icon. The tile has the title as its `title` attribute, and holds an element with the classes `mbsc-font-icon mbsc-icon-{name}`.
- Give the calendar a class of your own with `cssClass`, such as `mds-schedule-cell-template`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.mds-schedule-cell-template .mbsc-schedule-time-wrapper` and `.mds-schedule-cell-template .mbsc-schedule-item` get `height: 70px`, so two tiles fit into an hour. `.mds-schedule-cell-template .mbsc-schedule-events` gets `margin-right: 28px`, so the events don't cover the icons. For right-to-left languages, `.mds-schedule-cell-template .mbsc-schedule-events.mbsc-rtl` gets `margin-left: 28px` and `margin-right: auto`.
- **CSS for the cell**: the background element has `width: 100%`, `height: 100%`, `background: rgba(170, 170, 170, .15)` and `pointer-events: none`. The container has `position: absolute`, `top: 2px`, `right: 6px` and `pointer-events: auto`, so the titles show on hover. Inside `.mbsc-rtl`, for right-to-left languages, it gets `left: 6px` and `right: auto`.
- **CSS for the tile**: `width: 25px`, `height: 22px`, `line-height: 22px`, `margin: 7px 0`, `font-size: 16px`, `text-align: center`, `color: #000`, `background: rgba(255, 255, 255, .8)`, `border-radius: 5px` and `box-shadow: 0 1px 3px rgba(0, 0, 0, .2)`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler for Monday through Friday, with a fixed week strip, a fixed all-day row, and a vertically scrollable time grid from 8 AM to 6 PM.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header shows the selected work week from Monday to Friday. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **All-day row** A dedicated row for all-day events stays fixed above the time grid. It is empty here, because the sample data has no all-day events.
- **Time grid** The scheduler shows a 10-hour range from 8 AM to 6 PM and supports vertical scrolling. The cells are one hour long and higher than usual, so that two icons fit below each other.
- **Timed events** Timed events appear as blue cards in the weekly scheduler grid, with the event title and the exact start and end time below it. The iOS and Windows themes add a blue stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Custom cell content** Some cells have a light gray background and one or two black icons on small white tiles at their right edge. The events leave this edge free, so the icons stay visible next to them.
- **Icons** Which icons a cell gets depends on its day of the week and its hour: for example two gears at 8 AM, 12 PM and 4 PM every day, two people and a message at 9 AM on Monday and Friday, a paper plane at 2 PM on Wednesday, and a clock at 5 PM every day. Hovering an icon shows its name, such as `Health Check` or `Deploy Window`.
- **Cell data usage** Custom cell rendering can show icons, badges, or status markers based on cell data such as holidays, availability, or other scheduling states.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Employee shift scheduling** Weekly work schedules where icons in the cells mark breaks, handovers, or other fixed points of the day next to the shifts.
- **Appointment and service booking** Schedules of clinics, salons, consulting firms, and service businesses where the cells show what a time slot is meant for.
- **Maintenance and operations planning** Weekly plans where recurring checks, backups, or deployments are marked in the background, while the real jobs stay events.
- **Project and team planning** Weekly tasks, workshops, standups, and milestones, with markers for the regular meetings and breaks of the team.
