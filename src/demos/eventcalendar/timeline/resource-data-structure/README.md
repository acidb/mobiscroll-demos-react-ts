To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-data-structure#).

## Demo description

The resource data structure for the scheduler is straightforward with a couple of base properties that the component understands and uses to render the UI. Besides the base properties you can add any custom property, like title, job ...

- `id` - This is an id that can be referenced in the event `data`
- `name` - The name of the resource that will be printed at the top of the respective column
- `color` - The color controls the default event color of the resource. Event colors can be specified on top of this. If the color is omitted the underlying events will inherit the default calendar color
- `eventCreation` - This controls if events can be created or dropped onto this resource
- `children` - Array of resource objects which will render as a child of the specified resource
- `collapsed` - Defines the displayed state of the child resource group
- `eventDragBetweenResources` - Specifies whether the events in the specified resource are movable across resources. If set to `false` has precedence over `dragBetweenResources` option of the calendar.
- `eventDragInTime` - Specifies whether the events in the specified resource are movable in time. If set to `false` has precedence over `dragInTime` option of the calendar.
- `eventResize` - Specifies whether the events in the specified resource are resizable. If set to `false` has precedence over `dragToResize` option of the calendar.
- `eventOverlap` - Specifies whether the events in the specified resource are allowed to overlap. If set to `false` has precedence over `eventOverlap` option of the calendar.
- `fixed` - Specifies whether the resource is fixed to the top. If set to `true`, the specified resource will stick to the top when scrolling.
- `reorder` - Specifies whether the resource can be dragged and reordered. If set to `false` and the `resourceReorder` property of the `view` option is enabled, the specified resource cannot be dragged and reordered.

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day view.
- Define one parent group resource in `resources` (`id: 'team'`, `name: 'Team 1'`, `eventCreation: false`) with 6 child resources in `children`. Each child uses the standard base properties (`id`, `name`, `color`) plus two custom properties — `title` (job title) and `job` (project name) — demonstrating that arbitrary fields can be added to any resource object. Custom properties are passed through to the render layer and accessible in templates. The `job` is only in the data, it is not displayed.
- `eventCreation: false` says that no event can be created in the row of the group, moved to it or dropped onto it. It also makes the empty row lower than the others. The demo turns on none of `dragToCreate`, `clickToCreate`, `dragToMove` and `externalDrop`, so only the lower row can be seen in it.
- The children, with the `id`s 1 to 6: Ryan (`#e20000`, "UX Designer", "Apollo Project"), Kate (`#60e81a`, "Product Developer", "Yorick Project"), John (`#3ba7ff`, "Data Analyst", "Titus Project"), Mark (`#e25dd2`, "Network Administrator", "Yorick Project"), Sharon (`#f1e920`, "Data Quality Manager", "Apollo Project") and Emma (`#1ac38d`, "Product Tactics Agent", "Titus Project").
- Add 3 events for today in `data`, each with the `id` of its row in `resource`: "General orientation" for Ryan (3 PM to 4 PM), "Stakeholder mtg." for Kate (9 AM to 10 AM) and "Lunch @ Butcher's" for Sharon (1:30 PM to 2:30 PM). They have no `color`, so they get the one of their resource.
- Render the row of each resource with `renderResource`, a function that gets the `resource` and returns JSX: `resource.name`, and below it `resource.title`, but only for the rows that are no parent.
- Use the `resource.isParent` boolean — set by Mobiscroll, `true` for a resource with `children` — to distinguish the group header row from individual member rows.
- Style the job title smaller and dimmed: `font-size: 13px` and `opacity: 0.7`.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and a group of resources is arranged vertically on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, with the current date highlighted. The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** The left side shows one resource group, "Team 1", which can be collapsed and expanded with the arrow in front of its name. It is expanded at the start.
- **Resource hierarchy** Six people are nested under Team 1: `Ryan`, `Kate`, `John`, `Mark`, `Sharon` and `Emma`.
- **Resource template** Each person's row shows the name in bold with the job title below in a muted style. The row of the group shows only its name.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title and the time range below it. Each event has the color of its resource.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Resource-based schedules** Showing separate schedules for people, rooms, equipment, or other bookable resources in the same day view.
- **Team planning** Comparing each resource's assigned events row by row, on the time axis that all rows share.
- **Role-aware scheduling** Displaying extra resource details, such as job title or responsibility, directly in the row of the resource.
- **Resource-specific colors** Giving each resource a `color` that its events take over, so it is clear at a glance who an event belongs to.
- **Custom resource data** Extending resource objects with custom fields and rendering those fields in the resource column of the timeline.
