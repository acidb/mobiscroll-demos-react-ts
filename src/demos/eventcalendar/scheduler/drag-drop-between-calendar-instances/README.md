To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/drag-drop-between-calendar-instances#).

## Demo description

There are certain cases when moving the events between calendars can come in handy.

Dragging and dropping events between two scheduler instances can be enabled by turning on the
`externalDrag` and
`externalDrop` options.

## Implementation instructions

- Render two independent Eventcalendar instances on the same page, one below the other, each with `view: { scheduler: { type: 'week' } }` and `height: 450`. Above each calendar stands a `div` with the class `mbsc-form-group-title` and the title "Calendar 1" or "Calendar 2".
- Each instance has its own separate dataset: 12 events, "Event 1" to "Event 12", with `start`, `end`, `title` and `color`. They last one to four hours, at most one on a day, from 5 days before to 10 days after the current day.
- Enable on both instances: `dragToMove: true`, `eventDelete: true`, `externalDrag: true`, `externalDrop: true`. Both `externalDrag` and `externalDrop` must be set on both calendars for bidirectional transfer — `externalDrag` permits dragging an event out, `externalDrop` permits receiving a drop from another instance. `dragToMove` enables dragging within each calendar, and `eventDelete` allows deleting with the keyboard. Events can't be created or resized by the user: `dragToCreate`, `clickToCreate` and `dragToResize` are not set.
- The calendars move the event themselves: the drop adds it to the receiving calendar and removes it from the other one. To store the change, handle the created event of the one and the deleted event of the other.
- Handle `onEventCreated` on each instance. Inside the handler, check `args.action === 'externalDrop'` to distinguish a cross-calendar drop from a regular create. When it is true, show a message with one `Toast` component for both calendars: keep `message`, `context` and `isOpen` in state, set all three in the handler, and set `isOpen` back to `false` in its `onClose`.
- Scope the message to its calendar with the `context` of the `Toast`: a CSS selector of the receiving calendar (`.md-drag-drop-first-calendar`, `.md-drag-drop-second-calendar`), so that it appears at the bottom of the correct calendar and not at the bottom of the page. Give each calendar its class with `cssClass`.
- The texts of the messages are "Event dropped to Calendar 1" and "Event dropped to Calendar 2".
- Put everything into Mobiscroll's `Page` component: only inside of it the titles get the look of the theme.

## What this demo shows

- Two separate scheduler instances are displayed one below the other, with `Calendar 1` above `Calendar 2`.
- **Scheduler layout** Each instance uses a desktop weekly scheduler layout with a fixed week strip, a fixed all-day row, and a vertically scrollable time grid.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day. They are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, with the current date highlighted, in the iOS and Material themes by a blue circle.
- **Time grid** The scheduler grid scrolls vertically through the hours of the selected week.
- **Timed events** Events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS theme adds a colored stripe on the left side of the card and shows the title in bold.
- **External drag and drop** Events can be dragged from one scheduler instance and dropped into the other to move them between the two schedulers. They can also be dragged to another time of the same scheduler.
- **Message on drop** A toast at the bottom center of the receiving calendar says `Event dropped to Calendar 1` or `Event dropped to Calendar 2`.
- **Event deletion** The selected event can be deleted with the Delete or Backspace key.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. A small blue dot on the line marks the current day.
- **Hover feedback** Hovering over the time grid shows the time at the pointer, in 15-minute increments.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Multi-scheduler planning** Moving events between separate team, department, or location calendars.
- **Resource reassignment** Reassigning appointments, tasks, or shifts from one scheduler to another with direct drag and drop.
- **Parallel scheduler review** Comparing two weekly schedulers and adjusting event placement between them.
