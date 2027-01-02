To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/resource-management-with-dynamic-team-creation#).

## Demo description

By combining the `resourceReorder` feature with external resource drag-and-drop, you can easily organize, group, and adjust resources by dragging them into or out of the timeline view.

**Dragging resources onto the timeline**

Resources can be created by dragging and dropping an external element onto the timeline. In order for that to work you will need to have two things set up:

- Enable the timeline to receive external resources by setting `externalResourceDrop` to `true`.
- Initialize the external resources (containers) as `draggable` components.

Use the `Draggable` component with its `type` option set to `'resource'`, specify the resource through its `dragData` option, and reference the draggable container in the `element` option. The `dragData` accepts a full resource definition that will be added to the timeline on drop.

Use the `onResourceCreate` for triggering a custom logic on drop like showing a toast.

**Dragging resources off the timeline**

Additionally resource can be removed by dragging them out from the timeline and dropping them
onto an external drop container. To activate this, you will need to:

- Enable the timeline to allow dragging resources out by setting `externalResourceDrag` to `true`.

- Initialize the `dropcontainer`.

Use the `dropcontainer` component and its `onItemDrop` event to handle dropped resources.

Resources can also be dropped on another timeline with `externalResourceDrop` enabled.

When a resource is dropped into an external drop container or another timeline, it will be deleted from the original calendar and the `onResourceDelete` will be fired.

You can also use the `onResourceDragLeave` and `onResourceDragEnter`, and the drop container's `onItemDragEnter` and `onItemDragLeave` events to provide visual feedback or running custom logic during drag.

- **Looking for external event drag & drop?** [Check out this example &#8594;](https://demo.mobiscroll.com/react/timeline/external-drag-drop-sortable-dragula#)

## Implementation instructions

- Use `view: { timeline: { type: 'day', startTime: '07:00', endTime: '18:00', resourceReorder: true } }`. `resourceReorder: true` allows drag-reordering of resources within the timeline, with a drag handle in each row.
- Set `externalResourceDrop: true` to allow resources dragged from the sidebar to be added to the timeline, and `externalResourceDrag: true` to allow timeline resources to be dragged back out.
- Set `dragBetweenResources: false` to prevent events from being reassigned across team members. It counts as soon as events can be moved, with `dragToMove: true`, which the demo doesn't set.
- Define the timeline resources as a two-level tree of team groups (`eventCreation: false`, `reorder: false`) with installer leaf nodes in `children` (`id`, `name`, `color`, and a custom `title`). When a team has no members, give it a single placeholder child (`placeholder: true`, `reorder: false`) with a descriptive name like "Drag Technicians here".
- Add two tasks of the day for each technician, also for those in the list: `resource` is the `id` of the technician, so the tasks appear as soon as the technician is in a team.
- Lay out the page with the grid classes: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that the list with `mbsc-col-sm-3` and the timeline with `mbsc-col-sm-9`. From a width of 576px they stand side by side.
- Build a separate state for the available installers in the sidebar list. Render each available installer as a card component that uses a ref callback to obtain its DOM element, keeps it in state, and mounts a `Draggable` with `element` set to it, `dragData` set to the resource object and `type: 'resource'`.
- Put a `Dropcontainer` around the sidebar list, with the DOM element of the column passed via a ref callback and state to its `element`. In `onItemDrop`, check that `args.dataType === 'resource'` and add `args.data` back to the available installers. After adding, call `scrollIntoView()` on the last card, in an effect, to bring the returned installer into view.
- In `onResourceCreate`, remove the dropped installer from the available installers by ID, and show a `Toast` announcing that the person was added to `args.parent.name`.
- In `onResourceDelete`, show a `Toast` announcing the removal from `args.parent.name`.
- In `onResourceOrderUpdate`, show a `Toast` when `args.parent` and `args.oldParent` both exist (a move to another team, or to another place in the same team). It also comes when a technician is added or removed: then only one of the two exists. Remove the placeholder child from the destination team (`args.parent.children`) and, if the source team is now empty, push a new placeholder child onto its `children` array.
- Use `renderResourceHeader` to render a "Set up teams" label alongside an "Add team" `Button` (`variant="outline"`).
- Use `renderResource` to handle three cases: parent/group nodes (they have `children`) render just the team name; placeholder nodes render a styled placeholder label; leaf nodes render a colored avatar (first letter of the name), the installer's name, and their job title.
- In the Add team handler, set the state that is passed as `resources` to a new array with a new group at its end, with a placeholder child, then call `navigateToEvent({ start: new Date(), resource })` of the calendar, through a `ref` on the `Eventcalendar`, with the new resource ID to scroll the timeline to the newly added team.
- When the toast closes, set its `isOpen` back to `false`.
- The toasts say "NAME added to TEAM" and "NAME removed from TEAM".
- The toast after a move to another team says "NAME moved to TEAM".
- **CSS for the timeline**, with the class of the element around it in front: `.mbsc-timeline-resource-col { width: 250px }`, `.mbsc-timeline-row { height: 50px }`, after it `.mbsc-timeline-parent { height: 32px }` for the rows of the teams, `.mbsc-timeline-row-gutter { height: 8px }`, and `align-items: center` and `align-content: center` for `.mbsc-timeline-resource`, so that the drag handle and the text stand in the middle of the row. The "Add team" button gets a class of its own with `margin: 0`, also with the class of the element around the timeline in front, or the button is cut off at the bottom of the header.
- **CSS for the page**: the grid, the row, the list and the element around the timeline have `height: 100%`, and the list has `overflow: auto`, so that it scrolls by itself. The element around the timeline has `border-left: 1px solid #ccc`.
- **CSS for the cards**: `padding: 10px`, `margin: 16px`, `border-radius: 8px`, on `rgba(128, 128, 128, .6)`. The avatar is a circle of `36px` in the color of the technician, with a white letter of `22px`. The name is `14px` with `font-weight: 600`, the job title `12px` with `line-height: 16px` and `font-weight: 400`; the rows of the timeline use the same classes. The placeholder is in italics with `opacity: 0.4`.

## What this demo shows

- A desktop day timeline for dynamic resource management, with the selected day arranged horizontally and a hierarchical installer team resource tree arranged vertically on the left.
- **External technician list** An external list on the left of the timeline, "Available technicians", shows 11 technicians that can be dragged into installer teams.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows and the Today button move between days or return to the current day.
- **Day strip** The fixed strip below the header shows the selected day using the `D DDD MMM YYYY` date format, such as "30 Wed Dec 2026", with the current date highlighted.
- **Time grid** The timeline shows working hours from 7 AM to 6 PM with hourly columns.
- **Resources** The resource column shows expandable and collapsible installer teams with technician child resources: 6 teams with one or two technicians each.
- **Resource rendering** Technician rows display a drag handle, a colored avatar with the first letter of the name, the technician name, and the job title or specialization. The cards of the list look the same, on a gray background.
- **Adding teams** The resource header, "Set up teams", includes an Add team button for creating new empty installer teams. The timeline scrolls to the new team.
- **Empty teams** Empty teams display a "Drag Technicians here" placeholder to indicate valid drop targets. A team whose last technician leaves gets it too.
- **Team assignment** Technicians can be dragged from the external list into installer teams. Their tasks of the day appear in the new row.
- **Team reorganization** Technicians can be dragged between teams to update team composition, or back to the list on the left.
- **Drag-and-drop feedback** The place where the technician lands is shown in the timeline while the technician is being dragged.
- **Confirmation feedback** A toast notification confirms each change, such as "Isabella Martinez added to Installer team 2", "Alexander Roberts moved to Installer team 7", or "Daniel Wilson removed from Installer team 3".
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events appear as colored cards with a left color stripe, job name, and exact start and end time.
- **Event positioning** Events are placed by assigned resource, date, start time, and end time.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** Horizontal and vertical scrolling support larger technician lists, multiple installer teams, and extended schedules.

## Best for

- **Construction workforce planning** Organizing installers into teams and seeing their scheduled work in the same timeline interface.
- **Field service dispatching** Managing technician availability, team assignments, and time-based jobs in a resource timeline.
- **Installer team management** Creating empty teams, filling them by drag and drop, and reorganizing team composition as plans change.
- **Crew scheduling** Coordinating multiple teams and technicians across a single workday with visible job timing.
- **Operational scheduling tools** Building scheduling interfaces where resource grouping, external resource drag and drop, and a timeline of the jobs need to work together.
