To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/date-header-template#).

## Demo description

Customize the date headers of the scheduler by adding relevant content, labels or completely change how they look. Use the `renderSchedulerDay` option for rendering a custom date header.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '08:00', endTime: '17:00' } }` — Mon–Fri, 8am–5pm, no all-day row.
- Set `groupBy: 'date'`, so the resources are repeated under each day and every day has one header.
- Load the events once, from `https://node.mobiscroll.com/trial/resource-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Define 3 `resources`, each with `id`, `name`, `color`, and `img` (avatar URL, all under `https://img.mobiscroll.com/demos/`): 1 Ryan (`#f7c4b4`, `m1.png`), 2 Kate (`#c6f1c9`, `f1.png`), 3 John (`#e8d0ef`, `m2.png`). The loaded events have no color, so they get the color of their resource. Events of other resources don't appear.
- Define a local `milestones` array of 3 objects (`date`, `name`, `color`) with dates relative to today: two days ago Project review (`#f5da7b`), yesterday Product shipping (`#acf3a3`), tomorrow Cycle finish (`#ff84a0`). Each `date` is midnight of that day in local time.
- Pass a custom day header renderer to `renderSchedulerDay`. The function receives `args.date` and returns JSX — render the full day name with `formatDate('DDDD', args.date)` and the month and day with `formatDate('MMMM DD', args.date)`. `formatDate` is imported from `@mobiscroll/react`.
- Look up a milestone for the day by comparing the times, `+new Date(milestone.date) === +date` with the `date` of the header. If there is one, render a badge with the milestone's name and its color as background.
- Pass a custom resource renderer to `renderResource`. The function receives the resource and returns JSX.
- In it, render the resource's avatar image and its name below.
- Give the calendar a class of your own with `cssClass`, such as `md-date-header-template`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.md-date-header-template .mbsc-schedule-header-day-cont` gets `display: block`, so the header takes the full width of the day. Without this rule, it is only as wide as its text, and the badge covers the name of the day.
- **CSS for the day header**: the container has `padding: 10px`. The name and the date have `text-align: left` and `line-height: 20px`, the name is bold, the date is `12px`. The badge has `position: absolute`, `top: 14px`, `right: 10px`, `font-size: 12px`, `line-height: 22px`, `padding: 0 10px`, `border-radius: 12px` and `color: #555`.
- **CSS for the resource header**: the avatar has `max-width` and `max-height` of `40px`, the name is `14px`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler for Monday through Friday, with repeated daily resources and a vertically scrollable time grid from 8 AM to 5 PM. It opens at the current day.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Customized date header** Each day header uses a custom layout with the full day name in bold and the month name and day below it, on the left side of the day.
- **Milestone labels** Some date headers show a colored milestone badge on their right side: Project review in yellow two days ago, Product shipping in green on the previous day, and Cycle finish in red on the next day.
- **Resources** Each day repeats the same resources: Ryan, Kate and John, showing an avatar and the person's name in bold below the avatar.
- **Time grid** The scheduler shows a 9-hour range from 8 AM to 5 PM and can be scrolled vertically. With three resources for each of the five days, it also scrolls horizontally when the page is not wide enough.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold. The cards have the color of their resource.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Team planning and project management** Schedule meetings, project reviews, tasks, and deadlines across multiple team members, with the milestones of the project visible in the date header.
- **Manufacturing and production scheduling** Plan production teams, equipment, and operational activities, with milestones such as shipping dates or cycle completions highlighted in the date header.
- **Healthcare staff scheduling** Show the days of doctors, nurses, or specialists side by side, with inspections or holidays marked above the day.
- **Consulting and professional services** Organize client appointments, workshops, and internal work sessions for consultants working across multiple projects.
- **Education and training centers** Plan classes, instructors, rooms, and training sessions, with exam days or term dates in the date header.
- **Creative and marketing agencies** Coordinate designers, developers, content creators, and campaign milestones while keeping deadlines visible.
- **Field service and maintenance operations** Show the jobs of each technician throughout the week, with audits or deliveries marked in the date header.
