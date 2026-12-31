To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/hour-day-week-month-quarter-year-header-footer-template#).

## Demo description

The headers hold key information like the date, day of the week and in some cases it also holds the full date.
Whenever you need to show extra information, or if you would like to change the styling or date format, time format
you can use the various header templates, depending on the view configuration.
You can also show a footer element, for displaying more information.

Add summaries, statistics or simply color the background depending on the number events that occur on that specific day, like in this example.

- **Check out how you can customize the date header for the scheduler** [Let's go &#8594;](https://demo.mobiscroll.com/react/scheduler/date-header-template#)

## Related demos

- [Let's go &#8594;](https://demo.mobiscroll.com/react/scheduler/date-header-template#)

## Implementation instructions

- Render 6 separate event calendars on the same page, one for each timeline resolution: hourly, daily, weekly, monthly, quarterly, and yearly. All of them share the same 8 resources, with the `id` 1 to 8, the names Resource A to Resource H, and the colors `#e20000`, `#d6d145`, `#4981d6`, `#e25dd2`, `#1dab2f`, `#430404`, `#f7961e` and `#34c8e0`.
- Put each calendar into a `div` with the class `mbsc-form-group`. The first thing in it, above the calendar, is a `div` with the class `mbsc-form-group-title` and the title: "Hourly header template", "Daily header template" and so on. One `div` around all six groups has the class `md-date-header-template`.
- Put everything inside the `Page` component: only inside of it do the titles get the look of the theme.
- Six view configurations:
- Hourly: `view: { timeline: { type: 'day' } }`, one column per hour for today
- Daily: `view: { timeline: { type: 'month' } }`, one column per day for the current month
- Weekly: `view: { timeline: { type: 'week', resolutionHorizontal: 'week', size: 6 } }`, 6 week columns
- Monthly: `view: { timeline: { type: 'month', resolutionHorizontal: 'month', size: 6 } }`, 6 month columns
- Quarterly: `view: { timeline: { type: 'year', resolutionHorizontal: 'quarter', size: 1 } }`, 4 quarter columns within 1 year
- Yearly: `view: { timeline: { type: 'year', resolutionHorizontal: 'year', size: 6 } }`, 6 year columns
- Each calendar has 12 events of its own (Event 1 to Event 12) as `data`, with `start`, `end`, `title` and `resource`. In each set, the resources A, D, E and G have two events, the other four have one. Compute the dates from today, so that the columns stay filled:
- Hourly: today, 5 to 9 hours each, between 2 AM and 11 PM. Daily: 6 to 11 days each, from the 2nd to the 30th of the current month. Weekly: about 9 to 23 days each, from the 9th of the current month to the 27th of the next.
- Monthly: about one to two months each, from the previous month to five months ahead. Quarterly: the same events as monthly. Yearly: about one to two years each, from the previous year to five years ahead.
- Implement two helper functions shared across all templates:
- `getEventOccurrence`: turns the number of events into `'none'` (0), `'one'` (1), `'few'` (2–3), or `'more'` (4+). It is the end of a class name on the header cell, `md-date-header-events-one` for example, which sets the background color.
- `getOccupancy`: counts the distinct resource IDs in the events array, and returns `((count * 100) / myResources.length).toFixed(0)`, where `myResources` is the array of the 8 resources. It is the occupancy percentage in the footers.
- Each calendar uses a **header template** and a **footer template**. Both receive an object, here called `args`, with `args.events` (all events overlapping that column) and `args.date`. The week header takes `args.startDate` and `args.endDate`.
- The options are functions that return JSX. Hourly: `renderHour` and `renderHourFooter`. Daily: `renderTimelineDay` and `renderDayFooter`. Weekly: `renderWeek` and `renderWeekFooter`. Monthly: `renderMonth` and `renderMonthFooter`. Quarterly: `renderQuarter` and `renderQuarterFooter`. Yearly: `renderYear` and `renderYearFooter`.
- Import `formatDate` from the Mobiscroll package.
- The text of the headers:
- Hour: `formatDate('h:mm A', args.date)`
- Day: `formatDate('DDD', args.date)` (abbreviated day name) and below it, in a `div` of its own, `formatDate('DD', args.date)` (day number)
- Week: `formatDate('MMM DD', args.startDate) + ' - ' + formatDate('MMM DD', args.endDate)`
- Month: `formatDate('MMM', args.date)`
- Quarter: "Quarter " and the number, `args.date.getMonth() / 3 + 1`
- Year: `formatDate('YYYY', args.date)`
- All footer templates are identical: a `div` with the class `md-date-footer`, with the value of `getOccupancy(args.events)` and a percent sign after it.
- Each header is a `div` with three classes: `md-date-header`, `md-date-header-hour` (or `-day`, `-week`, `-month`, `-quarter`, `-year`), and `md-date-header-events-` with the word from `getEventOccurrence`. The two lines of the day have the classes `md-date-header-day-name` and `md-date-header-day-nr`.
- CSS of the headers: `.md-date-header { text-align: center; border-radius: 8px; line-height: 20px; }`, `.md-date-header-hour { font-size: 12px; padding: 0; margin: 3px; color: #000; font-weight: 600; }`, `.md-date-header-day { padding: 3px; margin: 4px; }`. The week, month, quarter and year headers have `padding: 0 8px; margin: 3px; color: initial; font-weight: 600;`.
- The name of the day has `font-size: 13px; font-weight: 600;`, its number `font-size: 14px;`.
- CSS of the colors: `.md-date-header-events-one { background: #e9f5e4; }`, `.md-date-header-events-few { background: #d0e3c6; }`, `.md-date-header-events-more { background: #8ca77e; }`.
- CSS of the footers: `.md-date-footer { font-size: 14px; font-weight: 600; text-align: center; line-height: 26px; }`.
- Two more rules center the week header and the week footer in their columns: `.md-date-header-template .mbsc-timeline-header-week-text { display: block; }` and `.md-date-header-template .mbsc-timeline-footer-week { text-align: center; }`.

## What this demo shows

- Shows six timelines below each other, with hour, day, week, month, quarter, and year resolutions. Each has a title above it, such as "Hourly header template".
- **Timeline layout** Time periods are arranged horizontally, while resources are listed as rows on the left: the same eight, Resource A to Resource H, in all six.
- **Header templates** Each timeline resolution uses a custom header format for its time scale: `9:00 AM`, the weekday above the day (`Wed`, `30`), `Dec 27 - Jan 02`, `Dec`, `Quarter 4` and `2026`.
- **Header colors** The background of a header cell shows how many events its period has: none for no event, light green for one, a darker green for two or three, and the darkest for four or more.
- **Footer templates** Footer cells display the resource occupancy percentage for each visible time slot.
- **Occupancy calculation** Percentages are calculated from the number of distinct resources occupied by events in each time slot.
- **Density overview** Values such as 25%, 63%, 88%, and 100% highlight how fully booked each time slot is.
- **Header and footer rendering** The demo demonstrates custom rendering for timeline header and footer cells with aggregated scheduling metrics.
- **Navigation** Each timeline has its own header with the label of the visible range, the previous and next arrows and the Today button. They move only this timeline.
- **Event cards** Events are shown as cards in the color of their resource, with the title, and the start and end below it: the times in the first two timelines, the dates in the other four.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** On a laptop screen, the timelines with hours and days are wider than the screen and scroll horizontally. The page scrolls vertically through the six timelines.

## Best for

- **Workforce planning** Compare staffing coverage and open capacity across different timeline resolutions.
- **Equipment scheduling** Track when shared equipment is booked and identify time slots with remaining availability.
- **Room booking** Review resource occupancy across rooms while keeping the individual event schedule visible.
- **Asset management** Monitor scheduled usage for multiple resources in a row-based timeline layout.
- **Capacity analysis** Show high-level utilization metrics without hiding the detailed events for each resource.
- **Custom scheduling dashboards** Add summary values, occupancy indicators, or other aggregated metrics to timeline headers and footers.
