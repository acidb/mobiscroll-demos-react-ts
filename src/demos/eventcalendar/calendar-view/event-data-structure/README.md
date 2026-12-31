To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#).

## Demo description

The event data structure for the calendar is straightforward with a couple of base properties that the component understands and uses to render the UI. Besides the base properties you can add any custom property, like location, description ...

- `id` - A unique ID for the event. If not specified a unique id will be generated
- `title` - Defines the event text. This can be plaintext or HTML
- `tooltip` - Defines the text for the tooltip which appears on mouse hover. If not specified, it will show the title of the event.
- `color` - Defines the event color
- `start` - Sets the start date and time for the event. It can be a js date object, ISO date string or moment.js object. [Learn about date formats](https://demo.mobiscroll.com/react/eventcalendar/date-object-ISO-8601-moment#)
- `end` - Sets the end date and time for the event. The same formats are supported as for `start`
- `allDay` - Configures the event as a full-day event
- `recurring` - Configures the recurring rules for the event. [Learn about recurring events](https://demo.mobiscroll.com/react/eventcalendar/recurring-events#)
- `recurringException` - Represents the exceptions of a recurring event, when specific dates need to be skipped from the rule.
- `recurringExceptionRule` - Represents the exception rule of a recurring event, when recurring dates need to be skipped from the rule.
- `resource` - Links the event to one or more resources. Expects an ID or a list of IDs from the resources array.
- `timezone` - The timezone where the event takes place. If specified, it takes precedence over the calendar's specified `dataTimezone`.
- `dragInTime` - Specifies whether the event is movable in time. If set to `false` has precedence over the `dragInTime` option of the calendar.
- `resize` - Specifies whether the event is resizable. If set to `false` has precedence over the `dragToResize` option of the calendar.
- `overlap` - Specifies whether overlap is allowed on the event. If set to `false` has precedence over the `eventOverlap` option of the calendar.
- `editable` - Denotes if the event is editable. If set `false`, the event cannot be dragged, resized or deleted even if globally enabled
- `cssClass` - A custom css class for the event. Useful for quick styling adjustments of the event container.
- `bufferBefore` - Defines a buffer time in minutes that happens before the start of the event. This buffer area can help you visualise delays or added minutes for tasks. It is not automatically rendered in case of the calendar view, but can be used in the custom template.
- `bufferAfter` - Defines a buffer time in minutes that happens after the end of the event. It is not automatically rendered in case of the calendar view, but can be used in the custom template.
- `order` - Specifies the order of the event in the event array. Has precedence over the default ordering rules.

## Implementation instructions

- Set `view: { calendar: { labels: true } }`. Initialize `data` with one event for today's date to show the calendar populated on load: `title: 'General orientation'`, `color: '#35bb5a'`, from 1 PM to 2 PM.
- An event object needs a date: a `start` value, a `date` or a `recurring` rule; `title`, `color`, and `end` are the most commonly used display properties. Beyond the built-in properties, any custom field (e.g. `busy`, `description`, `location`) can be added to the event object — Mobiscroll passes custom fields through transparently so they remain accessible in event handlers and templates.
- The new event combines base properties (`title: 'Product planning'`, `color: '#56ca70'`, `start`, `end`) with any custom fields of the application, here `busy: true`, `description: 'Weekly meeting with team'` and `location: 'Office'`.
- Its `start` and `end` are on December 21, 2018, from 1 PM to 2 PM.
- On a click on "Add event to calendar", append the new event to the events in the state, as a new array, then call `calInst.current.navigateToEvent(newEvent)`. `calInst` is a ref on the `Eventcalendar`.
- Show the toast "Event added" with the `Toast` component (`message`, `isOpen`). Set `isOpen` back to `false` in `onClose`, or the next click shows no toast.
- Layout: a page with `height: 100%`, and in it a column (class `mbsc-flex-col`, also `height: 100%`) with the button in a `mbsc-flex-none` row and the calendar below it. Without the heights the calendar doesn't fill the page.
- The page is the `Page` component. Put the `Eventcalendar` into a `div` with the class `mbsc-flex-1-1` and `overflow: hidden`, so that it takes the rest of the height. The button is a `Button` with `startIcon="plus"` and `onClick`.

## What this demo shows

- A desktop month view event calendar with a button above it that adds an event with built-in and custom properties.
- **Add event action** An "Add event to calendar" button with a plus icon stands above the calendar. It adds the event "Product planning", on December 21, 2018, from 1 PM to 2 PM.
- **Add event feedback** Hovering the button highlights it, and clicking it adds the event to the calendar, moves the calendar to it and shows the toast "Event added" at the bottom center.
- **Event labels** Day cells that contain events render labels inside the month grid.
- **Initial event state** The demo starts with a single event added to today's date, "General orientation", from 1 PM to 2 PM.
- **Event interaction** Hovering over or selecting an event label highlights it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** Months can be changed by clicking and dragging the calendar left or right.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button between them on the right.

## Best for

- **Understanding event data** Showing how Mobiscroll event objects are structured and which built-in properties affect calendar rendering and behavior.
