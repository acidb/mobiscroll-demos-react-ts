To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/resource-view#).

## Demo description

The scheduler can handle multiple resources inside a single instance. Pass the resource list to the `resources` option with an `id`, `name`, `color` and `eventCreation`.

- `id` - This is an id that can be referenced in the event `data`
- `name` - The name of the resource that will be printed at the top of the respective column
- `color` - The color controls the default event color of the resource. Event colors can be specified on top of this. If the color is omitted the underlying events will inherit the default calendar color
- `eventCreation` - This controls if events can be created or dropped onto this resource

The order
in which the resources appear follows the order of the array passed to the `resources` option.

Events can be [shared](https://demo.mobiscroll.com/react/scheduler/shared-events-across-resources#) between resources and it is possible to move events between resources. The move is handled automatically however you can block it if moving an event from one resource to the other is prohibited. Learn about [lifecycle event hooks](https://demo.mobiscroll.com/react/scheduler/event-hooks#).

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '05:00', endTime: '22:00' } }` — Mon–Fri, 5am–10pm, no all-day row.
- Define 5 resources in the `resources` option, each with `id`, `name`, and `color`: 1 is Flatiron Room (`#f7c4b4`), 2 is The Capital City (locked) (`#c6f1c9`), 3 is Heroes Square (`#e8d0ef`), 4 is Thunderdome (`#edeaba`), and 5 is King’s Landing (`#bacded`). An event without a color of its own gets the color of its resource.
- Set `eventCreation: false` on "The Capital City (locked)" to prevent any events from being created or dropped there. This has an effect only where creating or moving events is turned on, with `clickToCreate`, `dragToCreate` or `dragToMove`. The code of the demo sets none of them.
- Define 6 inline events in the `data` option, with dates anchored to the current week's Monday, each assigned to a resource by its `resource` property.
- Tuesday: "Product team mtg.", 11:00–12:30, resource 1.
- Wednesday: "Shaping the Future", 12:00–15:30, resource 2.
- Thursday: "Decision Making mtg.", 15:00–17:00, resource 1; "Innovation mtg.", 9:00–12:00, resource 3; "Decision Making mtg.", 11:00–16:00, resource 4; "Stakeholder mtg.", 11:00–13:00, resource 5.
- Add a `colors` entry for the locked resource, to tint its columns: `{ start: '05:00', end: '22:00', recurring: { repeat: 'daily' }, resource: 2, background: '#d3b9711a' }`. The last two digits of the color make it almost transparent.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 17 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed resource and week strip, and a vertically scrollable time grid running from 5 AM to 10 PM.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Resource grouping** The selected week is repeated under each resource, so every resource has its own week view in the scheduler grid. The resources are `Flatiron Room`, `The Capital City (locked)`, `Heroes Square`, `Thunderdome` and `King’s Landing`.
- **Horizontal scrolling** Where the 25 day columns don't fit, the scheduler scrolls horizontally. It opens at the current day of the first resource.
- **Locked resource** The time grid of the `The Capital City (locked)` resource has a light yellow background to indicate the restricted state.
- **Time grid** The scheduler displays a 17-hour range from 5 AM to 10 PM and supports vertical scrolling. It has no all-day row.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event colors** Each event has the color of its resource.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Room and asset scheduling** Displaying multiple rooms or other resources side by side in a weekly scheduler, with each of them represented by a resource header.
- **Resource-based week views** Giving each resource its own weekly schedule while keeping the same weekday and time range across all resources.
- **Restricted resource scheduling** Marking a resource that isn't open for new events, while keeping it visible in the same scheduler.
- **Workweek planning** Managing weekday schedules where the relevant time range is limited to business hours or extended working hours.
