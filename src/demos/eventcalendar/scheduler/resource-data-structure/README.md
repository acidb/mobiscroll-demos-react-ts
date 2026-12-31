To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/resource-data-structure#).

## Demo description

The resource data structure for the scheduler is straightforward with a couple of base properties that the component understands and uses to render the UI. Besides the base properties you can add any custom property, like title, job ...

- `id` - This is an id that can be referenced in the event `data`
- `name` - The name of the resource that will be printed at the top of the respective column
- `color` - The color controls the default event color of the resource. Event colors can be specified on top of this. If the color is omitted the underlying events will inherit the default calendar color
- `eventCreation` - This controls if events can be created or dropped onto this resource
- `eventDragBetweenResources` - Specifies whether the events in the specified resource are movable across resources. If set to `false` has precedence over `dragBetweenResources` option of the calendar.
- `eventDragInTime` - Specifies whether the events in the specified resource are movable in time. If set to `false` has precedence over `dragInTime` option of the calendar.
- `eventResize` - Specifies whether the events in the specified resource are resizable. If set to `false` has precedence over `dragToResize` option of the calendar.
- `eventOverlap` - Specifies whether the events in the specified resource are allowed to overlap. If set to `false` has precedence over `eventOverlap` option of the calendar.

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`.
- Define 3 resources in `resources`. Each uses standard base properties (`id`, `name`, `color`, `eventCreation: true`) plus two custom properties — `title` (job title) and `job` (project name) — demonstrating that arbitrary fields can be added to any resource object and passed through to the render layer.
- The resources: Ryan (`#ca4747`, "UX Designer", "Apollo Project"), Kate (`#cc9900`, "Product Developer", "Yorick Project") and John (`#01adff`, "Network Administrator", "Titus Project"). The `job` is only in the data, it is not displayed.
- `eventCreation` says whether events can be created on the resource, moved to it or dropped onto it; `true` is the default. The demo turns on none of these (`dragToCreate`, `clickToCreate`, `dragToMove`, `externalDrop`), so no event can be created in it.
- Add 3 events for today in `data`, one for each resource, with the id of the resource in `resource`: "General orientation" for Ryan (3 PM to 6 PM), "Stakeholder mtg." for Kate (9 AM to 11 AM) and "Lunch @ Butcher's" for John (1:30 PM to 3 PM). They have no `color`, so they get the one of their resource.
- Render the header of each resource with `renderResource`, a function that gets the `resource` and returns JSX: `resource.name`, and below it `resource.title`.
- Style the job title smaller and dimmed: `font-size: 13px` and `opacity: 0.7`.

## What this demo shows

- A desktop daily scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day.
- **Day header** The short weekday name and the selected date are shown below the main navigation.
- **All-day row** The row for all-day events stays fixed above the time grid. The events of this demo all have a time, so it is empty.
- **Resource strip** Three resources are displayed across the scheduler: `Ryan UX Designer`, `Kate Product Developer`, and `John Network Administrator`.
- **Resource template** Each resource header shows the resource name in bold with the role shown below in a muted style.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected day.
- **Timed events** Timed events are displayed in the scheduler grid as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title. Each event has the color of its resource.
- **Current time** A horizontal blue line marks the current time across the scheduler.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Resource-based schedules** Showing separate schedules for people, rooms, equipment, or other bookable resources in the same day view.
- **Team planning** Comparing each resource's assigned events side by side while keeping the time axis shared across the scheduler.
- **Role-aware scheduling** Displaying extra resource details, such as job title or responsibility, directly in the resource header.
- **Resource-specific colors** Giving each resource a `color` that its events take over, so it is clear at a glance who an event belongs to.
- **Custom resource data** Extending resource objects with custom fields and rendering those fields in the scheduler header.
