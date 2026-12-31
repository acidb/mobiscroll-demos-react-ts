To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/event-data-structure#).

## Demo description

The event data structure for the scheduler is straightforward with a couple of base properties that the component understands and uses to render the UI. Besides the base properties you can add any custom property, like location, description ...

- `id` - A unique ID for the event. If not specified a unique id will be generated
- `title` - Defines the event text. This can be plaintext or HTML
- `tooltip` - Defines the text for the tooltip which appears on mouse hover. If not specified, it will show the title and the start/end times of the event.
- `color` - Defines the event color
- `start` - Sets the start date and time for the event. It can be a js date object, ISO date string or moment.js object. [Learn about date formats](https://demo.mobiscroll.com/react/scheduler/date-object-ISO-8601-moment#)
- `end` - Sets the end date and time for the event. The same formats are supported as for `start`
- `allDay` - Configures the event as a full-day event
- `recurring` - Configures the recurring rules for the event. [Learn about recurring events](https://demo.mobiscroll.com/react/scheduler/recurring-events#)
- `recurringException` - Represents the exceptions of a recurring event, when specific dates need to be skipped from the rule.
- `recurringExceptionRule` - Represents the exception rule of a recurring event, when recurring dates need to be skipped from the rule.
- `resource` - Links the event to one or more resources. Expects an ID or a list of IDs from the resources array
- `timezone` - The timezone where the event takes place. If specified, it takes precedence over the calendar's specified `dataTimezone`.
- `dragBetweenResources` - Specifies whether the event is movable across resources. If set to `false` has precedence over `eventDragBetweenResources` property in `resources` and the `dragBetweenResources` option  of the calendar.
- `dragInTime` - Specifies whether the event is movable in time. If set to `false` has precedence over `eventDragInTime` property in `resources` and the `dragInTime` option of the calendar.
- `resize` - Specifies whether the event is resizable. If set to `false` has precedence over `eventResize` property in `resources` and the `dragToResize` option of the calendar.
- `overlap` - Specifies whether overlap is allowed on the event. If set to `false` has precedence over `eventOverlap` property in `resources` and the `eventOverlap` option of the calendar.
- `editable` - Denotes if the event is editable. If set `false`, the event cannot be dragged, resized or deleted even if globally enabled
- `cssClass` - A custom css class for the event. Useful for quick styling adjustments of the event container.
- `bufferBefore` - Defines a buffer time in minutes that will be rendered before the start of the event. This buffer area can help you visualise delays or added minutes for tasks. For example travel time for meetings/appointments, check in before a flight.
- `bufferAfter` - Defines a buffer time in minutes that will be rendered after the end of the event. This buffer area can help you visualise delays or added minutes for tasks. For example travel time after meetings/appointments, check out after flights, inspection, cleaning after certain tasks.
- `order` - Specifies the order of the event in the event array. Has precedence over the default ordering rules.

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`.
- Pre-load one event in `data`, for today, from 1 PM to 2 PM (`title: 'General orientation'`, `color: '#35bb5a'`), with `bufferBefore: 20` and `bufferAfter: 30` (values in minutes). The buffer zones render as shaded areas before the event start and after the event end.
- The new event combines base properties (`title: 'Product planning'`, `color: '#56ca70'`, `start`, `end`, `bufferBefore: 20`, `bufferAfter: 30`) with any custom fields of the application, here `busy: true`, `description: 'Weekly meeting with team'` and `location: 'Office'`.
- Its `start` and `end` are on December 21, 2018, from 1 PM to 2 PM.
- On a click on "Add event to calendar", append the new event to the events in the state, as a new array, then call `calInst.current.navigateToEvent(newEvent)`. `calInst` is a ref on the `Eventcalendar`.
- Show the toast "Event added" with the `Toast` component (`message`, `isOpen`). Set `isOpen` back to `false` in `onClose`, or the next click shows no toast.
- Layout: a page with `height: 100%`, and in it a column (class `mbsc-flex-col`, also `height: 100%`) with the button in a `mbsc-flex-none` row and the calendar below it. Without the heights the calendar doesn't fill the page.
- The page is the `Page` component. Put the `Eventcalendar` into a `div` with the class `mbsc-flex-1-1` and `overflow: hidden`, so that it takes the rest of the height. The button is a `Button` with `startIcon="plus"` and `onClick`.

## What this demo shows

- A desktop daily scheduler layout with a fixed week strip at the top, a fixed all-day event row below it, and a scrollable time grid for the selected day.
- **Add event action** An "Add event to calendar" button with a plus icon stands above the scheduler. It adds the event "Product planning", on December 21, 2018, from 1 PM to 2 PM.
- **Add event feedback** Hovering the button highlights it, and clicking it adds the event to the scheduler, moves the scheduler to it and shows the toast "Event added" at the bottom center.
- **Header navigation** The month and year label in the top left opens date navigation, while the blue previous and next arrows and the Today button on the right make it easy to move between dates and jump back to the current day.
- **Week view** The fixed week strip below the header shows the surrounding dates for quick day switching. Dates highlight on hover, and the selected day is marked with a blue circle.
- **All-day row** The row for all-day events stays fixed above the time grid. The events of this demo all have a time, so it is empty.
- **Time grid** The scheduler below the all-day row scrolls vertically through the hours of the selected day.
- **Event rendering** Events appear as colored cards with a colored stripe on the left, the event title in bold, and the exact start and end time displayed below the title. Also shows buffer times before and after the event. The demo starts with one event, "General orientation", today from 1 PM to 2 PM.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interactions** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Current time** A blue line across the scheduler indicates the current time.

## Best for

- **Understanding event data** Showing how Mobiscroll event objects are structured, with built-in properties and custom fields.
- **Daily team scheduling** Showing meetings, check-ins, and work blocks in a day-based scheduler with quick access to nearby dates.
- **Schedules with preparation time** Showing the time needed before and after an event, such as travel, setup or cleaning, with the event itself.
