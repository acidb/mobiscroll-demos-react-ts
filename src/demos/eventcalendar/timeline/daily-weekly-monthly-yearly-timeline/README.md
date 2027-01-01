To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/daily-weekly-monthly-yearly-timeline#).

## Demo description

Set up `day`, `week`, `month` or `year` views.

For certain views you can customize the visible days along with the scale of the timeline through the `timeline` object under the view option. You can control the days shown (eg. Weekdays), set the time scale (eg. 30 minutes) and set the labels shown (eg. every 15 minutes).

- **Specify the first and last visible weekdays** - Use the `startDay` and `endDay` properties
- **Set the visible time range** - Use the `startTime` and `endTime` properties
- **Shift the visible time window** - In the day view, use the `startTime` and `endTime` properties with a day offset (eg. `'20:00-1'` and `'06:00+1'`) to include ranges that extend into the previous or next day
- **Control the granularity of the timeline** - Use the `timeCellStep` and `timeLabelStep` properties
- **Week numbers** - Controlled through the `weekNumbers` property
- **Real time positioning or event listing** - Set `eventDisplay: 'fill'` if you want to list the events on a daily basis rather than have them positioned with minute precision

- **Interested in the time grid?** [Check out how you can configure the vertical time rendering &#8594;](https://demo.mobiscroll.com/react/scheduler/show-hide-hours-days#)

## Implementation instructions

- Set `view: { timeline: { type: 'week', startDay: 1, endDay: 5, timeCellStep: 60, timeLabelStep: 60 } }` to render a Monday–Friday weekly timeline with one column per hour and a label for every hour. This is the configuration shown in the demo. All options below belong into the same `timeline` object.
- `type` accepts `'day'`, `'week'`, `'month'`, or `'year'`. Switching the type changes the page: a single day, a week, a month or a year. `'day'` and `'week'` have a column for each hour.
- For `'month'` and `'year'`, leave out `timeCellStep` and `timeLabelStep`: `'month'` then shows the days of a month, one column per day, and `'year'` the days of a year, below the names of the months. With the two steps of this demo, they have a column for every hour too, about 720 for a month and 8,760 for a year. For one column per month, set `type: 'year'` with `resolutionHorizontal: 'month'`.
- `startDay` and `endDay` (0 = Sunday … 6 = Saturday) trim the visible weekdays. Setting `startDay: 1, endDay: 5` restricts the view to Monday–Friday and hides weekend columns.
- `timeCellStep` controls the length of each time column in minutes; `timeLabelStep` controls how often the header label repeats. Set both to the same value (e.g. 60) for uniform labeled columns, or set `timeLabelStep` to a multiple of `timeCellStep` to show a label every N cells.
- `startTime` and `endTime` limit the visible hour range within each day (e.g. `'08:00'` to `'18:00'`). With `type: 'day'` they can also reach into the day before or after, with an offset in days: `startTime: '20:00-1'` and `endTime: '06:00+1'` start at 8 PM of the previous day and end at 6 AM of the next one. Without the offset, an end before the start (`'22:00'` to `'06:00'`) leaves the timeline without its hours.
- Set `eventDisplay: 'fill'` to list events below each other as blocks spanning the full width of their day, rather than positioning them by exact start/end minute. Leave out `timeCellStep` and `timeLabelStep` here too: a week then has one column per day. With the two steps, the hourly columns stay. Useful for month or year views where minute-precision layout is not meaningful.
- Define the rooms as resources with `id` (1 to 6), `name`, and `color`: Flatiron Room `#fdf500`, The Capital City `#ff0101`, Heroes Square `#01adff`, Gathering Field (the last one) `#8f1ed6`.
- The fourth and the fifth room: Thunderdome `#ff4600`, King’s Landing `#239a21`.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/daily-weekly-events/`. Each event needs a `resource` id, `start`, `end`, and `title`. The dates are around the current day.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Give every element around the calendar, up to the page, a height, for example `height: 100%`. The rows then stretch to fill it, or scroll inside the timeline when there are more than fit. Without a height, the calendar is as tall as its rows, and the page scrolls.
- With these steps, the events can be hovered and selected, but not changed. If users should move, resize or create events, set `dragToMove: true`, `dragToResize: true`, `dragToCreate: true` and `clickToCreate: true` (a double click on an empty place creates an event).

## What this demo shows

- A desktop timeline with working days arranged horizontally and resources listed vertically on the left. It is set up through the options of the view, in the code.
- **Header navigation** The month and year label in the top left opens date navigation. Previous and next arrows, together with the Today button, let users move between weeks and return to the current day.
- **Week view** A fixed strip below the header shows the work week from Monday to Friday, with labels such as `30 Wed Dec 2026` and the current date highlighted. Saturday and Sunday are left out.
- **Time grid** Each day has 24 hourly columns, from 12 AM to 11 PM, with a time label for every hour. On a working day the timeline opens scrolled to the current time.
- **Resources** Six resources are shown as individual rows on the left side of the timeline: Flatiron Room, The Capital City, Heroes Square, Thunderdome, King’s Landing and Gathering Field.
- **Current time** On a working day, a vertical line with a time label marks the current time.
- **Event cards** Events render as cards in the color of their resource, with the event title and the exact start and end time below it.
- **Event positioning** Events are positioned by assigned resource, date, start time, and end time.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating the days and hours of the week.

## Best for

- **Configurable timeline views** Setting the visible days, the hours, the grid scale and the label frequency through options, without changing the resources or the events.
- **Work week schedules of rooms and venues** Seeing at which hours of the week each room is taken.
