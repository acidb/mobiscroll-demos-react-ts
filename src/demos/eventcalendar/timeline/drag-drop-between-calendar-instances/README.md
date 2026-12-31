To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/drag-drop-between-calendar-instances#).

## Demo description

There are certain cases when moving the events between calendars can come in handy.

Dragging and dropping events between two timeline instances can be enabled by turning on the
`externalDrag` and
`externalDrop` options.

- **Want to learn about how you can configure the horizontal and vertical resolution?** [Check out how to build a synchronized flight scheduling dashboard &#8594;](https://demo.mobiscroll.com/react/timeline/flight-scheduling-two-synchronized-timelines#)

## Related demos

- [Check out how to build a synchronized flight scheduling dashboard &#8594;](https://demo.mobiscroll.com/react/timeline/flight-scheduling-two-synchronized-timelines#)

## Implementation instructions

- Render two independent Eventcalendar instances on the same page, one below the other, each with `view: { timeline: { type: 'month' } }` and `height: 420`. Above each calendar stands a `div` with the class `mbsc-form-group-title` and the title "Calendar 1" or "Calendar 2".
- Each instance has its own separate dataset: 5 resources (`id` 1 to 5, `name` Resource A to Resource E) and 10 events spread across the current month, "Event 1" to "Event 10", two for each resource, with `start`, `end`, `title`, `color` and `resource`. They last three to seven days.
- The dates of the events have no time, so each card shows "12:00 AM - 12:00 AM". A dropped event keeps its length and starts at the time where it is dropped, in steps of 15 minutes.
- Enable on both instances: `dragToMove: true`, `eventDelete: true`, `externalDrag: true`, `externalDrop: true`. Both `externalDrag` and `externalDrop` must be set on both calendars for bidirectional transfer — `externalDrag` permits dragging an event out, `externalDrop` permits receiving a drop from another instance. `dragToMove` enables dragging within each calendar, and `eventDelete` allows deleting with the keyboard. Events can't be created or resized by the user: `dragToCreate`, `clickToCreate` and `dragToResize` are not set.
- The calendars move the event themselves: the drop adds it to the receiving calendar and removes it from the other one. To store the change, handle the created event of the one and the deleted event of the other.
- Handle `onEventCreated` on each instance. Inside the handler, check `args.action === 'externalDrop'` to distinguish a cross-calendar drop from a regular create. When it is true, show a message with one `Toast` component for both calendars: keep `message`, `context` and `isOpen` in state, set all three in the handler, and set `isOpen` back to `false` in its `onClose`.
- Scope the message to its calendar with the `context` of the `Toast`: a CSS selector of the receiving calendar (`.md-drag-drop-first-calendar`, `.md-drag-drop-second-calendar`), so that it appears at the bottom of the correct calendar and not at the bottom of the page. Give each calendar its class with `cssClass`.
- The texts of the messages are "Event dropped to Calendar 1" and "Event dropped to Calendar 2".
- Put everything into Mobiscroll's `Page` component: only inside of it the titles get the look of the theme.

## What this demo shows

- Two separate monthly timeline instances are displayed one below the other, with `Calendar 1` above `Calendar 2`. Days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between months and the Today button returns to the current date.
- **Month view** The strip below the header shows the days of the selected month, with the current date highlighted. The timeline opens scrolled to the current day.
- **Resources** Five resources, `Resource A` to `Resource E`, are shown as separate timeline rows in both timelines.
- **Event cards** Events are shown as colored cards with the title, and the start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **External drag and drop** Events can be dragged from one timeline instance and dropped into the other to move them between the two timelines, onto any resource. They can also be moved within their own timeline.
- **Message on drop** A toast at the bottom center of the receiving calendar says `Event dropped to Calendar 1` or `Event dropped to Calendar 2`.
- **Event deletion** The selected event can be deleted with the Delete or Backspace key.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Multi-timeline planning** Moving events between separate team, department, or location calendars.
- **Resource reassignment** Reassigning appointments, tasks, or shifts from one timeline to another with direct drag and drop.
- **Parallel timeline review** Comparing two monthly timelines and adjusting event placement between them.
