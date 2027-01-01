To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/dynamically-color-and-invalidate#).

## Demo description

The options of the timeline can be dynamically changed. That applies to both the `colors` and `invalid` options which control the resource track background colors and their valid state.

Based on the type of event someone wants to add or create we can highlight resources that support that type of event and invalidate resources that don't.

In the following example we have two types of tasks/events: **HW** for Hardware and **SW** for Software tasks. We also have two teams or two groups of resources: **HW Team** and **SW Team**. What we want to do is enforce event creation for teams based on the type of event: **HW** for the hardware team and **SW** for the software team.

We'll use the `onEventDragStart` and `onEventDragEnd` lifecycle events to highlight & invalidate and then set everything back to the default state. We have access to the `event.category` through the lifecycle event's `args`.

- **Want to learn about lifecycle events?** [Learn how you can leverage the various events that are triggered &#8594;](https://demo.mobiscroll.com/react/timeline/event-hooks#)

## Implementation instructions

- Build a two-panel layout: a sidebar listing draggable task cards and a timeline panel beside it. The demo uses the grid of Mobiscroll for it: `mbsc-grid mbsc-no-padding` > `mbsc-row` > a `mbsc-col-sm-3` and a `mbsc-col-sm-9` column, so that the sidebar takes a quarter of the width from 576 px up.
- The title of the sidebar, "Available tasks", has the class `mbsc-form-group-title`. The theme styles it only inside a page or a popup.
- So the whole layout is in a `Page` component.
- Define six tasks: "Task 1" to "Task 3" with `category: 'hw'` and `color: '#0e9ea5'`, "Task 4" to "Task 6" with `category: 'sw'` and `color: '#c3b726'`. Each has a `title`, `start: '08:00'` and `end: '12:00'`, which gives the event its length. `category` is a custom property that determines which team the task belongs to. Show the title and the category in the card. All cards look the same, with a gray border and no background: the color of the task is only on its event.
- Make each task card a component of its own. Put a `Draggable` into it, with the full task object (including its `category` field) as `dragData`, and the DOM element of the card as `element`. Get the element with a ref callback that sets a state, so that the `Draggable` is rendered again when the element is there.
- Use `view: { timeline: { type: 'day' } }`. Next to `view`, as options of the calendar itself, set `externalDrop: true` so sidebar cards can be dropped onto the timeline, and `dragToMove: true` so already-scheduled events can be repositioned. The calendar keeps the dropped events by itself, the demo passes no `data`.
- Define resources as two groups with `children` — "HW Team" (`id: 'hwt'`) with `res1`, `res2` and `res3`, and "SW Team" (`id: 'swt'`) with `res4`, `res5` and `res6`. The children are named "Resource 1" to "Resource 6" and have the color of their tasks. Set `eventCreation: false` on the group nodes so events are only placed on individual resource rows.
- Pre-define four constant arrays: `hwInvalids` and `swInvalids` (blocking the incompatible team's resource rows) and `hwColors` and `swColors` (highlighting the compatible team's rows). Each has one entry with `recurring: { repeat: 'daily' }` and a `resource` array to target a whole team. `hwInvalids` has the resources of the SW team, `hwColors` those of the HW team with `background: '#1ad4041a'`, and the other two are the reverse.
- Keep `invalid` and `colors` in state, both empty at the start. In `onEventDragStart`, read `args.event.category`, and set them to `hwInvalids` and `hwColors` when it is `'hw'`, otherwise to `swInvalids` and `swColors`, so incompatible rows are greyed out and valid rows are highlighted while dragging. The event fires for external cards and for events on the timeline.
- In `onEventDragEnd`, set both states back to empty arrays, restoring the default timeline appearance.
- The demo also has `extendDefaultEvent`: a function that returns `{ category: 'hw' }` for the resources `res1` to `res3` and `{ category: 'sw' }` for the others. It is for events that are created on the grid itself, by click or drag, and the demo doesn't turn that on. A dropped task keeps the category of its card. Add the function when you set `clickToCreate` or `dragToCreate`, so that these events belong to a team too.
- Show a toast for each result: "Event created" after a successful drop, "Event moved" after a move, and "Can't create event" or "Can't move event" when a drop or move is blocked by the active `invalid` constraint.
- Use `onEventCreated`, `onEventUpdated`, `onEventCreateFailed` and `onEventUpdateFailed` for the four messages. Each of them sets the text in state, and a second state that opens the toast. Render a `Toast` with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- CSS of the cards: `.dynamically-color-and-invalidate-task { border: 2px solid #888; color: #666; padding: 10px; margin: 20px; border-radius: 8px; font-family: -apple-system, Segoe UI, Roboto, sans-serif; }`, and for the category on their right `.dynamically-color-and-invalidate-task-type { float: right; margin-left: 30px; text-transform: uppercase; }`.
- CSS of the timeline panel, whose column has the class `dynamically-color-and-invalidate-calendar`: `.dynamically-color-and-invalidate-calendar { border-left: 1px solid #ccc; }`, and `.dynamically-color-and-invalidate-calendar .mbsc-timeline-parent { height: 32px; }`, which makes the rows of the two teams lower than those of the resources.
- Without a height, the timeline is as high as its eight rows. To let it fill the page, give the grid, the row and the timeline panel `height: 100%`, and every element around them up to the page (`html` and `body`) too.

## What this demo shows

- A desktop daily timeline with a horizontal 24-hour time grid, a hierarchical resource tree on the left, and an external task list for drag-and-drop scheduling.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Day view** A fixed strip below the header shows the selected day in a form such as `30 Wed Dec 2026`, with the current date highlighted.
- **Time grid** The timeline displays the selected day as hourly columns across a full 24-hour range. It opens at the current time.
- **Resources** The left side shows two expandable and collapsible resource groups, HW Team and SW Team.
- **Resource hierarchy** Resource 1 to Resource 3 are organized under HW Team, Resource 4 to Resource 6 under SW Team.
- **External task list** A left-side panel titled `Available tasks` lists preset tasks: `Task 1 HW`, `Task 2 HW`, `Task 3 HW`, `Task 4 SW`, `Task 5 SW`, and `Task 6 SW`.
- **External drag and drop** Tasks can be dragged from the external list and dropped onto the timeline to create predefined events. Each of them is four hours long and starts where it is dropped. The task stays in the list, so it can be dropped more than once.
- **Drop validation** Tasks ending in HW can only be dropped on HW Team resources, while tasks ending in SW can only be dropped on SW Team resources. Dropping one on the other team creates nothing, and a toast says `Can't create event`. The row of a group itself (HW Team, SW Team) takes no events: over such a row, the event stays on the last resource row that the pointer was over. A task that is dragged straight onto the row of a group, without passing a resource row, creates nothing, and no toast appears.
- **Drag feedback** While dragging a task, or an event that is already on the timeline, the rows of the compatible team are highlighted in green and the rows of the other team are shown in gray. Both colors disappear at the drop.
- **Created and updated event confirmation** Dropping a task on the timeline shows the toast `Event created`, and moving an event shows `Event moved`, at the bottom center of the page.
- **Current time** A vertical blue line marks the current time, and the time stands above it in the header.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** The demo starts with no loaded events. Events are scheduled from the external task list.
- **Event rendering** Events appear as colored cards with the task name, and the exact start and end time below it. HW tasks are teal, SW tasks are dark yellow. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event positioning** Events are positioned by assigned resource, date, start time, and end time.
- **Team constraints** An event can be dragged to another time or resource of its team. Events of one team cannot be moved to the other team: the event goes back to where it was, and a toast says `Can't move event`.
- **Event interaction** Hovering over an event highlights it. Its duration can't be changed.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the full time range, and vertically when the rows don't fit.

## Best for

- **Task assignment** Assigning work items to specific resources through direct drag-and-drop scheduling.
- **Dispatching** Scheduling hardware and software tasks against the correct team or resource group.
- **Field service planning** Matching task types to the people, crews, or equipment that can do them, while preventing invalid assignments.
- **Manufacturing workflows** Scheduling categorized work across grouped production resources.
- **Project scheduling** Planning team-based tasks on a daily timeline from a list of open work.
- **Validation-heavy scheduling** Enforcing resource rules while giving users clear visual feedback during drag and drop.
