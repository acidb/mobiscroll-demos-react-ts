To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/dynamic-content-based-resource-width#).

## Demo description

When resource content varies, fixed widths might not work well. To handle this, you can define a few preset width classes in CSS,
and assign them conditionally using the `cssClass` property in the resource data based on the content.

This approach lets you adapt the layout dynamically and ensure each resource column has the right width for its content.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '08:00', endTime: '19:00' } }` — Mon–Fri, 8am–7pm, no all-day row. Set `groupBy: 'date'`, so that each day has the four resources as its columns.
- Define 4 resources. Each resource has `id`, `name`, `color`, plus three boolean status flags (`inOffice`, `vacation`, `available`) and a `role` string (`'developer'`, `'designer'`, `'support'`). Assign a `cssClass` to each resource (`mds-variable-res-col-small`, `mds-variable-res-col-medium`, or `mds-variable-res-col-large`) based on how many status icons that resource will display.
- 1, Adam Johnson: `#328e39`, a developer, in the office, not available, `mds-variable-res-col-large`.
- 2, Hannah Williams: `#00aabb`, a designer, on vacation, available, `mds-variable-res-col-medium`.
- 3, Charlie Smith: `#28B372`, a developer, in the office, available, `mds-variable-res-col-medium`.
- 4, Ethan Roberts: `#ff5733`, in support, available, `mds-variable-res-col-small`.
- Define matching CSS rules that set the column width for each class: `.mds-variable-res-col-small { width: 70px; }`, `.mds-variable-res-col-medium { width: 100px; }`, and `.mds-variable-res-col-large { width: 130px; }`.
- Define a large set of inline events (90+) with dates relative to today, from 8 days before to 7 days after it, each assigned to a single resource. Hannah Williams, who is on vacation, has none. The events have no `color` of their own, so they get the color of their resource.
- Define the six icons once, each with a `title` and an `svg` string that is 20px wide: the three roles, office, vacation, and unavailable.
- For each resource, build an icon list from its properties: always include the role icon; add the office icon if `inOffice` is true; add the vacation icon if `vacation` is true; add the unavailable icon if `available` is false.
- Pass a custom resource renderer to `renderResource`. The function receives the `resource`, and returns the name and below it the assembled icon list. Each icon is a `div` with its `title`, and with the `svg` string in `dangerouslySetInnerHTML`.
- Give the name the classes `mds-variable-res-col-name mbsc-flex mbsc-align-items-center mbsc-justify-content-center`, with the CSS `.mds-variable-res-col-name { height: 40px; font-size: 14px; }`: a long name then breaks into two lines, and the icons of all resources stand at the same height.
- CSS of the icons: `.mds-variable-res-col-icons { padding-top: 8px; }` for the list, and `.mds-variable-res-col-icon { display: inline-block; vertical-align: middle; margin: 0 8px; fill: currentColor; }` for each icon.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 11 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed week strip, repeated resources for each day, and a vertically scrollable time grid running from 8 AM to 7 PM.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week strip**: The fixed strip below the header displays the days in the selected week. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Resources**: Each day repeats the same four resources: Adam Johnson, Hannah Williams, Charlie Smith, and Ethan Roberts.
- **Resource details**: Each resource shows the resource name and a set of icons below it, based on the resource data, such as role, office, vacation, or availability indicators. Hovering an icon shows its meaning as a tooltip: `Developer`, `Designer`, `Support`, `In office`, `On holiday`, or `Not available`.
- **Resource columns**: Each resource column can use a different CSS-based width, so columns can adapt to the amount of content shown in the resource header: 130px for Adam Johnson with three icons, 100px for Hannah Williams and Charlie Smith with two, and 70px for Ethan Roberts with one.
- **Horizontal scrolling**: Where the columns of the five days don't fit, the scheduler scrolls horizontally. It opens at the current day.
- **Time grid** The scheduler shows an 11-hour range from 8 AM to 7 PM and can be scrolled vertically. It has no all-day row.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Resource headers with uneven content**: Useful when some resources need more visual details than others, such as extra status icons, role indicators, or availability markers.
- **Role-based scheduling**: Fits schedules where each person or resource has a distinct role, status, or working condition that should be visible directly in the column header.
- **Team availability planning**: Helps compare people, roles, and booked time across the same weekday range while keeping resource-specific context visible.
- **Custom resource layouts**: Useful when resource columns need to be controlled through CSS classes instead of a single fixed width for every resource.
