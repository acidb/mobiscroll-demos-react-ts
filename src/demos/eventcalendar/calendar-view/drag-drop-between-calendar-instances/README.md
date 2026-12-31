To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/drag-drop-between-calendar-instances#).

## Demo description

There are certain cases when moving the events between calendars can come in handy.

Dragging and dropping events between two calendar instances can be enabled by turning on the
`externalDrag` and
`externalDrop` options.

## Implementation instructions

- Render two separate Eventcalendar instances side by side, each with `view: { calendar: { type: 'month' } }` and its own independent events array: 12 events in each, "Event 1" to "Event 12", with `start`, `end`, `title` and `color`. They last one to three days: three in the previous month, six in the current one and three in the next one.
- Set `height: 550` on both calendars.
- Enable on both instances: `dragToMove: true`, `eventDelete: true`, `externalDrag: true`, `externalDrop: true`. Both `externalDrag` and `externalDrop` must be set on both calendars for bidirectional transfer — `externalDrag` permits dragging an event out, `externalDrop` permits receiving a drop from another instance. `dragToMove` enables dragging within each calendar, and `eventDelete` allows deleting with the keyboard. Events can't be created or resized by the user: `dragToCreate`, `clickToCreate` and `dragToResize` are not set.
- The calendars move the event themselves: the drop adds it to the receiving calendar and removes it from the other one. To store the change, handle the created event of the one and the deleted event of the other.
- Handle `onEventCreated` on each instance. Inside the handler, check `args.action === 'externalDrop'` to distinguish a cross-calendar drop from a regular create. When it is true, show a message with one `Toast` component for both calendars: keep `message`, `context` and `isOpen` in state, set all three in the handler, and set `isOpen` back to `false` in its `onClose`.
- Scope the message to its calendar with the `context` of the `Toast`: a CSS selector of the receiving calendar (`.md-drag-drop-first-calendar`, `.md-drag-drop-second-calendar`), so that it appears at the bottom of the correct calendar and not at the bottom of the page. Give each calendar its class with `cssClass`.
- The texts of the messages are "Event dropped to Calendar 1" and "Event dropped to Calendar 2".
- Lay the calendars out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding md-drag-drop-calendar`, in it a `div` with `mbsc-row`, and in this one a `div` with `mbsc-col-sm-6` for each calendar. The first column also gets `md-drag-drop-calendar-border`. Above each calendar stands a `div` with the class `mbsc-form-group-title` and the title "Calendar 1" or "Calendar 2".
- Put everything into Mobiscroll's `Page` component: only inside of it the titles get the look of the theme.
- **CSS**: `.md-drag-drop-calendar-border` has `border-right: 3px dashed #e4e4e4`, `.md-drag-drop-calendar .mbsc-form-group-title` has `font-size: 1em`, and `.md-drag-drop-calendar .mbsc-row` and `.md-drag-drop-calendar .mbsc-col-sm-6` have `height: 100%`.

## What this demo shows

- Two separate event calendar instances are shown side by side in desktop month view, with `Calendar 1` on the left and `Calendar 2` on the right. In a window narrower than 576px they stand below each other.
- **Month grid** Day cells display the events of the calendar as labels with a colored line on the left, in the Material theme a small dot, and the event title.
- **Event interaction** Hovering over or selecting an event label highlights it.
- **External drag and drop** Events can be dragged from one calendar instance and dropped into the other calendar instance to move them between the two separate calendars. They can also be dragged to another day of the same calendar.
- **Message on drop** A toast at the bottom center of the receiving calendar says `Event dropped to Calendar 1` or `Event dropped to Calendar 2`.
- **Event deletion** The selected event can be deleted with the Delete or Backspace key.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right, blue in the iOS theme.
- **Gesture navigation** The visible month can also be changed by clicking and dragging the calendar horizontally.

## Best for

- **Multi-calendar planning** Moving events between separate team, department, or location calendars.
- **Resource reassignment** Reassigning appointments, tasks, or shifts from one schedule to another with direct drag and drop.
- **Comparing parallel schedules** Reviewing two month-based schedules side by side and adjusting event placement between them.
