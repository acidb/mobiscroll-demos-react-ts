To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/show-hide-hours-days#).

## Demo description

Customize the visible days and hours along with the scale of the time grid through the `scheduler` object under the view option. You can control the days to display (eg. Weekdays), the visible time range (eg. 8AM to 6PM), set the time scale (eg. 30 minutes) and set the labels shown (eg. every 15 minutes).

- **Specify the first and last day** - Use the `startDay` and `endDay` properties
- **Set the visible time range** - Use the `startTime` and `endTime` properties
- **Shift the visible time window** - Use the `startTime` and `endTime` properties to include ranges that extend into the previous or next day
- **Control the visibility of empty columns** - Use the `hideEmptyColumns` property
- **Control the visibility of fully invalid columns** - Use the `hideInvalidColumns` property
- **Control the granularity of the time grid** - Use the `timeCellStep` and `timeLabelStep` properties

- **Building a work calendar?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/scheduler/work-week-hours#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, startTime: '09:00', endTime: '18:00', timeCellStep: 30, timeLabelStep: 30 } }` — a Mon–Fri scheduler visible from 9 AM to 6 PM with 30-minute grid cells and labels.
- `startDay`/`endDay`: first and last visible day (0 = Sunday … 6 = Saturday)
- `timeCellStep`: grid interval in minutes; `timeLabelStep`: interval between time axis labels — both set to 30 here, but they can differ (e.g. 15-minute cells with 60-minute labels)
- Pass an array with one recurring range as the `invalid` prop to block the lunch hour across all weekdays: `[{ start: '12:00', end: '13:00', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }]`. A single object instead of the array blocks nothing, and the browser shows no error.
- Load the events once, from `https://node.mobiscroll.com/trial/workday-events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 9 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler that shows only the working days and hours: Monday to Friday, from 9 AM to 6 PM. It has a fixed week strip at the top, a fixed all-day row below it, and a vertically scrollable time grid.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Visible days** The fixed strip below the header displays Monday to Friday of the selected week. Saturday and Sunday are left out. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day row** The dedicated row for all-day events stays fixed above the time grid. The demo has no all-day events, so it is empty.
- **Visible hours** The time grid shows a 9-hour range from 9 AM to 6 PM and supports vertical scrolling. The part of an event that is outside of these hours is cut off, the event still shows its real start and end time.
- **Time scale and labels** Each hour is divided into two cells of 30 minutes, and each of them has a time label on the left (`10:00 AM`, `10:30 AM`; in the Windows theme `10:00 am`, `10:30 am`).
- **Lunch break** The time from 12 PM to 1 PM is disabled on each of the five days. It has a gray background and a `Lunch break` title.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts. The events of the demo don't overlap.
- **Current time** From Monday to Friday, between 9 AM and 6 PM, a blue line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date. Outside of the visible days and hours there is no line.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Work calendars** Showing only the days and hours in which a team works, without empty nights and weekends.
- **Configurable scheduler views** Fitting the visible days, the hour range, the grid scale, and the label frequency to the way a company works.
- **Finer time grids** Reading meetings and trainings that start at the half hour, with a label for every 30 minutes.
- **Team operations and project coordination** Following the meetings, workshops, and trainings of a week in a compact view.
