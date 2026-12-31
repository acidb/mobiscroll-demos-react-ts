To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/check-list-tasks-within-events#).

## Demo description

When there are subtasks related to work orders, it may be necessary to display them in the context of work order (or event).
Subtasks can be rendered as a list with the possibility of adding new items using the [<code>Prompt</code>](https://demo.mobiscroll.com/react/forms/alert-confirm-prompt#) or more sophisticated modals even. The height of resources will dynamically
increase depending on the height of the events/length of lists.

To allow dynamic changes in heights according to the length of subtask lists, `eventHeight: 'variable'` is used, along with custom event content rendering to maintain the appropriate theme styles.

## Implementation instructions

- Use `view: { timeline: { type: 'week', eventDisplay: 'fill', eventHeight: 'variable' } }` so event rows grow automatically as subtasks are added.
- Define six `resources` with an `id`, a `name`, a `description` and a `color`: 1 "Site Plumbing Squad" (`#01adff`), 2 "Pipeline Builders" (`#239a21`), 3 "Blueprint Plumbers" (`#ff4600`), 4 "Site Supply Specialists" (`#4981d6`), 5 "Infrastructure Installers" (`#f1e920`), 6 "Steel Sinks Squad" (`#f7961e`).
- Load the events as JSON from `https://node.mobiscroll.com/trial/events-check-list-tasks/`. Each has a `start`, an `end`, a `title`, a `resource` and a custom `tasks` array of strings representing the subtask list.
- Call `getJson(url, callback)` in `useEffect`, and set the state that is bound to `data` in the callback.
- Use `extendDefaultEvent` to pre-populate newly created events with a default title and a starter task: it returns `{ title: 'New Event', tasks: ['Default task'] }`.
- Use `renderTimelineEventContent` to render the event body: show the event title, a "Task list" label, the current tasks (`event.original.tasks`) as list items, and a "+ Add task" clickable item at the bottom.
- In the `onClick` of the "+ Add task" item, open a `Prompt` with its `isOpen`, from state, and with a title referencing the event name. Keep the event (`event.original`) in state so the correct event is updated on confirm.
- In the `onClose` of the `Prompt`, set its `isOpen` back to `false`. The function receives the text, or nothing useful after Cancel: only if the user entered a value, add it to the event's `tasks`, replace the event in a copy of the events list, set the state, and show a `Toast` for 3 seconds (`duration={3000}`) confirming the update. Set the `isOpen` of the `Toast` back to `false` in its `onClose`.
- Use `renderResource` to display the resource name and a description line beneath it.
- Enable `clickToCreate`, `dragToCreate`, `dragToMove`, and `dragToResize` for full event management directly on the timeline. `clickToCreate: true` creates an event with a double click.
- In `onEventCreated`, add the new event to the state that is bound to `data`: `(prevEvents) => [...prevEvents, args.event]` in its setter. Without it, the calendar shows a new event only until `data` changes the next time.
- In `onEventDeleted`, take the event out of the same state, with `filter((event) => event.id !== args.event.id)`. Otherwise a deleted event comes back when `data` changes.
- **CSS for the calendar**, with a class of your own on it, here `mds-tasks-calendar`: `.mds-tasks-calendar .mbsc-timeline-row { height: 174px }` for the smallest height of a row, and `.mds-tasks-calendar .mbsc-schedule-event-inner { display: block; height: auto }`, so that the cards grow with their lists.
- **CSS for the cards**: the title is `16px`, bold, with `line-height: 24px` and `padding: 16px 8px 0`, and wraps (`white-space: normal; word-break: normal`). The label is `14px` with `font-weight: 600` and `padding: 8px 8px 0`. The list has `margin: 8px 8px 16px`, `border-radius: 0.25em` and the background `#ffffff69`. Its items are `12px`, `font-weight: 400`, `line-height: 16px`, `color: #000`, with `padding: 8px`, `white-space: normal` and `border-bottom: 1px solid #00000033`. The "+ Add task" item is bold, has `padding-top: 4px` and no border, and gets `#0000ee` and an underline on hover.
- **CSS for the resources**: the name is `16px`, bold, with `line-height: 24px` and `padding: 15px 0 8px`, the description `12px`, `font-weight: 400`, with `line-height: 16px`.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and resources are listed vertically on the left. The columns are whole days, without hours.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The strip below the header shows the selected week from Sunday to Saturday, with dates such as "30 Wed Dec 2026" and the current date highlighted.
- **Resources** The left side shows six resources, such as "Site Plumbing Squad" and "Pipeline Builders", each with a custom description displayed beneath the resource name.
- **Resource rows** Resource row height increases dynamically based on the height of the events and the length of their task lists.
- **Resource colors** Assigned projects use a consistent color per resource, so events for the same team share the same color.
- **Event cards** Events are rendered as large colored cards with the project name in bold, the label "Task list", the tasks below it as a list on a lighter background, and a "+ Add task" action at the bottom.
- **Task entry** Clicking "+ Add task" opens a popup in the center with the title "Add new task to" and the name of the project, an input field for the new task, and Cancel and OK buttons for dismissing or confirming the change. After OK, a toast at the bottom says "Tasks updated for" and the name of the project.
- **Dynamic event height** Event card height updates as tasks are added to the card.
- **Event positioning** Events are positioned by assigned resource and by start and end date.
- **Event creation** New events can be created by double-clicking an individual resource row in the timeline or by clicking and dragging across several days. A new event is called "New Event" and has one task, "Default task".
- **Event interaction** Events are highlighted on hover and show resize handles. They can be dragged to other days or to another resource, and their duration can be changed at the handles.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key removes the selected event.
- **Vertical scrolling** The resource area scrolls vertically so more resources can be displayed in the same timeline.

## Best for

- **Construction project planning** Scheduling resource-based assignments where each project or work order includes its own task list.
- **Installation workflows** Planning team assignments across a week while keeping installation tasks visible inside each scheduled event.
- **Maintenance projects** Managing work orders that need subtasks, changing durations, and resource-specific scheduling.
- **Field operations** Coordinating crews, teams, or resources across time while keeping task details attached to each assignment.
- **Task-driven project management** Using timeline events as containers for task lists that can grow as new tasks are added.
