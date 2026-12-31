To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/custom-resource-header-template#).

## Demo description

Use the `renderResource` option for rendering a custom resource header. Customize how the resource headers look and what they show. Utilize properties passed in the resources array.

- **Interested in displaying resource information on hover?** [Show details on hover &#8594;](https://demo.mobiscroll.com/react/timeline/display-resource-information-on-hover#)

## Related demos

- [Show details on hover &#8594;](https://demo.mobiscroll.com/react/timeline/display-resource-information-on-hover#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '05:00', endTime: '22:00' } }` — Mon–Fri, 5am–10pm, no all-day row. The events are grouped by resource, which is the default.
- Define 3 `resources`, each with `id`, `name`, `color`, `description` (job title), and `img` (avatar URL, all under `https://img.mobiscroll.com/demos/`). `description` and `img` are fields of your own, the calendar passes them on to the header.
- 1 Ryan, Sales representative, `#f7c4b4`, `m1.png`. 2 Kate, Web developer, `#c6f1c9`, `f3.png`. 3 John, Territory sales manager, `#e8d0ef`, `m2.png`.
- Define 7 inline events with relative dates, each carrying `title`, `start`, `end`, `resource` (single id or array of ids), and `color`:
- Three days ago and two days ago, 10:00–15:00: Impact Training, `[2, 3]`, `#35bb5a`
- Today, 8:30–10:00: Quick mtg. with Martin, `3`, `#913aa7`
- Today, 12:00–13:00: General orientation, `[1, 2, 3]`, `#a71111`
- Tomorrow, 10:00–11:00: Product team mtg., `[2, 3]`, `#6e7f29`
- In two days, 14:00–16:00: Stakeholder mtg., `1`, `#dcd234`
- In three days, 10:00–14:00: Innovation mtg., `[1, 2]`, `#de3d83`
- Pass a custom resource renderer to `renderResource`. The function receives the resource and returns JSX.
- In it, render a content element with the resource's name, its description below, and its avatar image.
- **CSS for the header**: the content element has `position: relative`, `padding-left: 80px` and `text-align: left`. The avatar stands in the space on the left: `position: absolute`, `top: 50%`, `left: 40px`, `transform: translate(-50%, -50%)`, with `max-width` and `max-height` of `50px`. The name has `font-size: 20px`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed resource and week strip, and a vertically scrollable time grid running from 5 AM to 10 PM. It opens at the current day and time.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Custom resource headers** Each resource header displays an avatar on the left, and next to it the resource name in larger letters with the resource description or job title below: Ryan (Sales representative), Kate (Web developer), and John (Territory sales manager).
- **Resource grouping** The selected week is repeated under each resource, so every resource has its own week view in the scheduler grid.
- **Time grid** The scheduler shows a 17-hour range from 5 AM to 10 PM and can be scrolled vertically. With three resources of five days each, it also scrolls horizontally when the page is not wide enough.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Multi-resource events** Events assigned to more than one resource appear in each involved resource column for the same day.
- **Repeated event examples** The demo includes multi-resource events such as Impact Training for Kate and John on two days, General orientation for Ryan, Kate, and John on the current day, and Product team mtg. for Kate and John on the next day.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Team scheduling by person** Displaying several people side by side in a weekly scheduler, with each person represented by a custom resource header.
- **Role-aware resource planning** Showing names, avatars, and job titles directly in the resource header so users can identify who they are scheduling.
- **Workweek planning** Showing weekday schedules where the relevant working range is limited to business hours or extended working hours.
- **Shared meetings and training sessions** Representing events that involve multiple people while keeping the event visible under each assigned resource.
