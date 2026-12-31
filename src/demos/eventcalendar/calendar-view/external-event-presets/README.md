To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/external-event-presets#).

## Demo description

Use external draggable events to create preset tasks that people can quickly copy and spawn events from. A great example is a car wrapping shop where different jobs need to be set up depending on the type of vehicle.

Print a list of predefined tasks and initialize them as `draggable` elements.
Enable `externalDrop` for the calendar and set up the predefined event skeletons for the
`draggable` component.

Whenever there is more information to be captured, like detailed task notes, customer information, the name of the technician... you can trigger a `popup` with the task form in the `onEventCreate` lifecycle event. For failed drops (trying to schedule a task during lunch breaks or weekends) the `onEventCreateFailed` event will be triggered.

- **Want to see how external presets look & feel for a scheduler?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/scheduler/external-event-presets#)

## Implementation instructions

- Set `view: { calendar: { labels: true } }`. Enable `externalDrop: true` to accept drops from outside the calendar and `dragToMove: true` to allow moving already-placed events. The calendar starts with no events. Block weekends with `invalid: [{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }]`.
- Define 6 preset tasks, each an object with `title`, `color`, `start`, and `end`. The start is today, and the end is one to four days later: together they set how many days the event takes, and the drop decides on which day it starts. The list also shows the length as a text.
- The tasks: Small wrap (`#637e57`, "2 days", ends tomorrow), Full-size wrap (`#50789d`, "3 days", ends in 2 days), Mid-size wrap (`#6c5d45`, "3 days"), Roadster wrap (`#9da721`, "3 days"), SUV wrap (`#cd6957`, "4 days", ends in 3 days) and Hypercar wrap (`#7a5886`, "5 days", ends in 4 days).
- Lay the page out with the grid classes: a `div` with `mbsc-grid mbsc-no-padding`, in it a `div` with `mbsc-row`, and in this one two columns: `mbsc-col-sm-9 external-event-calendar` for the calendar and `mbsc-col-sm-3` for the list. The title of the list is a `div` with the class `mbsc-form-group-title` and the text "Available tasks".
- Put everything into Mobiscroll's `Page` component: only inside of it the title gets the look of the theme.
- Render each task as a `div` with the class `external-event-task` and the color of the task as its background, with the title and the length below each other. Make it draggable, with the task object as its drag data. Tasks remain in the list after dropping — they are presets, not consumed items.
- Make a task draggable with the `Draggable` component inside it: `dragData`, and `element`, the DOM element of the task. Keep the element in the state (`ref={setDraggable}`), so that the component gets it after the first render. Use a component of its own for the task, so that each has its own state.
- Define the popup with `display: 'anchored'`, `width: 400`, `headerText: 'Assign task'`, `buttons: ['ok']`, `contentPadding: false` and `touchUi: false`. Set `closeOnOverlayClick: false`, so that a click outside doesn't close the form and lose what was typed.
- The popup contains, in a `div` with the class `mbsc-form-group`: a read-only input ("Task") with the title of the event, a text area ("Details", placeholder "Add description..."), and a select ("Technician", placeholder "Please select...", `display: 'anchored'`, `touchUi: false`) with seven names: Roly Chester, Tucker Wayne, Baker Brielle, Jami Walter, Patrick Toby, Tranter Logan and Payton Sinclair, with the values 1 to 7.
- After a successful drop, open the popup in `onEventCreated`: fill the form from `args.event`, set the `anchor` state to `args.target`, the element of the new event, and set `isOpen` to `true`. In `onClose` of the popup set `isOpen` back to `false` and show the message "New task added".
- Show the messages with the `Toast` component: keep `message` and `isOpen` in state, set both in the handlers, and set `isOpen` back to `false` in its `onClose`.
- The messages stand at the bottom center of the page. The demo doesn't store the details and the technician: to keep them, copy the values into the event when the popup closes.
- In `onEventCreateFailed` and `onEventUpdateFailed`, show the message "Can't create event on this date". The second one fires when an event that is already there is dragged onto a blocked day.
- **CSS**: `.external-event-calendar` has `border-right: 1px solid #ccc`. `.external-event-task` has `color: #fff`, `padding: 10px`, `margin: 20px`, `border-radius: 8px` and the `font-family` `-apple-system, Segoe UI, Roboto, sans-serif`.
- Give the grid, the row and the column of the calendar `height: 100%`, and every element around them up to the page a height, so that the calendar fills the page.

## What this demo shows

- A desktop month view event calendar paired with an external list of predefined tasks that can be dragged onto the calendar.
- **Calendar layout** The main view shows a full month grid with no events.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right, blue in the iOS theme.
- **Invalid dates** Weekend days are disabled, so they cannot be used as drop targets for new tasks. When a user tries to drop a task on a weekend day, or so that it would reach into a weekend, no event is created and a `Can't create event on this date` toast appears at the bottom center of the page.
- **External task list** A right-side panel titled `Available tasks` displays preset items: `Small wrap 2 days`, `Full-size wrap 3 days`, `Mid-size wrap 3 days`, `Roadster wrap 3 days`, `SUV wrap 4 days`, and `Hypercar wrap 5 days`.
- **External drag & drop** Tasks can be dragged from the external list and dropped onto a calendar day to schedule predefined events. The task stays in the list and can be used again.
- **Created event display** Dropping the task creates the event and opens a popup next to it with the title `Assign task`.
- **Popup form** The popup includes a read-only `Task` text field prefilled with the task title, a `Details` text field with the `Add description...` placeholder, and a `Technician` select with the `Please select...` placeholder.
- **Popup confirmation** The popup footer contains an `Ok` button in the bottom-right corner that closes the form, blue in the iOS theme. A click outside the popup doesn't close it.
- **Scheduled task** After a successful drop the task label appears in the day cells, over as many days as the task takes. When the form is closed, a confirmation toast appears at the bottom center of the page with this message: `New task added`.
- **Event movement** A scheduled task can be dragged to another day. Dragged onto a weekend, it goes back to its place, and a `Can't add event on this date` toast appears.
- **Day cell states** Hovering the cell of a weekday highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Gesture navigation** The month view can also be changed by clicking and dragging the calendar left or right.

## Best for

- **Service scheduling** Planning repeatable job types, such as vehicle wrapping tasks, from predefined task templates.
- **Template-based booking** Letting teams create new calendar events by dragging standard task presets onto available dates.
- **Technician assignment workflows** Asking for extra scheduling details, such as notes and a technician, at the moment a task is placed.
