To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/show-task-progress-on-event#).

## Demo description

Showing percentage progress, or even having a visual overlay that indicates the progress of a task is sometimes necessary, not just for full fledged Gantt charts. Although being usually associated with Gantt charts, having a clear overview of progress with tools that enable live update is useful in a lot of situations.

Using the event templating capabilities, it is possible to render a live slider that reacts on hover and enables updating the progress inline. Use the [renderTimelineEvent](https://mobiscroll.com/docs/react/eventcalendar/timeline#renderer-renderTimelineEvent)
function to customize the template and adjust it to your needs.

Besides being able to update progress right on the event, it is also possible to add a slider that controls task progression - saved in a custom property of the event - inside an add/edit dialog.

## Implementation instructions

- Use `view: { timeline: { type: 'month', eventDisplay: 'fill' } }` for a month-level Gantt-style view where tasks span multiple days.
- Give each event a custom `progress` property (0–100) representing task completion percentage.
- Define `resources` as a two-level tree of team groups (`eventCreation: false`, members in `children`) and individual members with a `color` and a custom `title` (job role).
- Use `renderResource` to show the member name and role beneath it.
- Use `renderTimelineEvent` to render the progress bar layout: a container styled with the resource color (`event.color`), a progress fill div with `width` set to the progress in percent, a draggable arrow handle element in it with the event's id in a `data-event-id` attribute, the task title, and a percentage label. The function receives `event`, where `event.original` is your event. Give the label the progress as its `key`, because the drag below writes into its text.
- Implement inline progress dragging by attaching `onMouseDownCapture` on an element around the calendar. On mousedown on the arrow handle, call `stopPropagation` to prevent Mobiscroll from treating it as an event click or drag, then attach `mousemove`/`mouseup` listeners to the document.
- On mousemove, compute the new progress from the x-offset relative to the event container width, keep it between 0 and 100, and show it in the width of the fill and in the label. On mouseup, remove the listeners.
- On mouseup, write the new value to the event in your data, but only when the mouse was moved: without a mousemove there is no new value.
- Track the drag in a ref (`isDraggingProgress`). In `onEventClick`, return early if `isDraggingProgress.current` is true so the edit popup does not open when the user finishes dragging the handle. Use a short `setTimeout` (100 ms) before resetting the ref to prevent the mouseup from immediately triggering a click.
- Enable `clickToCreate: true` and `dragToCreate: true` for event creation, `dragToMove: true` for moving, and `dragToResize: true` for changing the duration.
- Use `onEventCreated` to open the add popup with `args.target` as the anchor, and `onEventClick` to open the edit popup with `args.domEvent.target` as the anchor. Set the anchor before `isOpen`, or with it. Use `onEventUpdated` to persist drag-to-move and drag-to-resize changes: replace the event in a copy of the state. Use `onEventDeleted` to take an event that is deleted by the Delete key out of the state.
- Build the popup with the `Popup` component and open it with `isOpen`, from state. Set `isOpen` back to `false` in its `onClose`.
- Default the popup to a full-screen bottom sheet on mobile (`display: 'bottom'`, `fullScreen: true`) and switch to an anchored 400px popup at the medium breakpoint: `responsive: { medium: { display: 'anchored', width: 400, fullScreen: false, touchUi: false } }`.
- Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed. `contentPadding: false` lets the fields reach the sides.
- Set `headerText` to "New Event" or "Edit event".
- Set `buttons: ['cancel', { text: 'Add', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]`, with "Save" as the text for editing.
- Include a date picker with `select: 'range'`, `showRangeLabels: false` and `responsive: { medium: { touchUi: false } }` for editing the task date range, connected to two inputs, "Starts" and "Ends", via `startInput` and `endInput`, and a native `<input type="range">` (0–100) with its value beside it for updating the progress value directly in the form. Turn this value into a number before you save it.
- Set `touchUi: true` on the date picker: on screens narrower than 768px it opens at the bottom, with the buttons Cancel and Set.
- Lay out the form with three elements with the class `mbsc-form-group`: the title, the two dates, and the progress. The word "Progress", the slider and its value stand side by side in an element with the classes `mbsc-flex mbsc-align-items-center mbsc-padding`. The slider has the class `mbsc-flex-1-0` and `margin: 0 10px`, the value `width: 50px`, `margin-left: 10px` and `text-align: right`.
- On save, when only one of the two dates is set, use it for both `start` and `end`. When the user emptied both, the value of the date picker is `null`: keep the event's own `start` and `end`.
- Save an edited event by replacing it in a copy of the array, and a new one by adding it to a copy. Then close the popup.
- On popup close when the add form is canceled, refresh the events list with a copy of the array to remove the temporary placeholder event.
- **CSS for the calendar**, with a class of your own on it, here `mds-progress-calendar`: `.mds-progress-calendar .mbsc-timeline-row-gutter { height: 6px }` and `.mds-progress-calendar .mbsc-timeline-parent { height: 34px }` for lower rows.
- **CSS for the resources**: the name is `14px`, the job title `12px` with `font-weight: 400` and `margin-top: 5px`.
- **CSS for the cards**: the container has `position: relative`, `overflow: hidden`, `border-radius: 4px` and `line-height: 19px`. The fill is `position: absolute; top: 0; height: 100%` with `rgba(0, 0, 0, .4)`. The title is white, `14px`, on one line with an ellipsis, in an element with `padding: 10px 0` and `margin-right: 50px`, and has `position: relative` to stand above the fill, and `padding: 0 10px`. The label is `position: absolute; right: 5px; top: 50%; margin-top: -10px`, white, bold, `14px`.
- **CSS for the handle**: a triangle at the bottom end of the fill, `position: absolute; right: -9px; bottom: 0; border-style: solid; border-width: 0 9px 9px; border-color: transparent transparent rgba(255, 255, 255, .5); cursor: ew-resize`. On hover it is white, with `12px` in place of `9px`.

## What this demo shows

- A desktop monthly timeline for project planning and progress tracking, with days arranged horizontally and resources listed vertically on the left.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows and the Today button move between months and return to the current day.
- **Timeline header** The fixed date strip shows the days of the selected month, such as "30 Wed", with the current date highlighted.
- **Resources** Hierarchical resource groups organize seven team members into three departments: Designer Team, Development Team, and QA Team.
- **Resource details** Individual resources show the team member's name and, below it, the job title, such as "Frontend Developer".
- **Event colors** Events for the same team member keep a consistent color in the timeline.
- **Event cards** Events are rendered as colored cards with the project name, a progress percentage at the right, and a darker layer that covers the finished part from the left.
- **Inline progress** A small arrow stands at the end of the darker layer. It gets bigger on hover, and dragging it left or right updates the completion directly on the event.
- **Event positioning** Events are placed by assigned resource and by start and end date.
- **Event creation** Users can create events by double-clicking the row of a team member or by clicking and dragging across a date range. The rows of the departments take none.
- **Add form** Creating an event opens a form with title, start date, end date, and progress slider fields, plus Cancel and Add actions. Cancel removes the new event again.
- **Event editing** Clicking an event selects it and opens a popup, "Edit event", for modifying the same fields, with Cancel and Save.
- **Popup size** The popup points to the event. On screens narrower than 768px it stands at the bottom and takes nearly the full height. A click outside doesn't close it.
- **Drag and resize** Events show resize handles on hover for changing their duration, and can be dragged to other days or team members.
- **Vertical scrolling** The resource area scrolls vertically so the timeline can display more resources in the same view.

## Best for

- **Project management** Tracking tasks, ownership, timing, and completion progress in a single timeline.
- **Sprint planning** Planning work across team members and date ranges while keeping progress visible.
- **Software development teams** Coordinating designers, developers, and QA resources across overlapping project tasks.
- **Task tracking** Updating task progress directly from the timeline without opening a separate detail view.
- **Team workload management** Reviewing who is assigned to what, when each task runs, and how far along the work is.
- **Gantt-style planning** Showing project spans and completion percentages without requiring a full Gantt chart implementation.
