To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/role-based-views-with-different-permission#).

## Demo description

The following example demonstrates how to implement role-based permissions in a calendar by simulating a logged in user. The selected user determines which role and permissions are applied:

- **Project manager (Full access)** - can manage all tasks
- **Employees (Limited access)** - can only edit their own tasks
- **Clients (Read-only)** - can view the schedule without making changes

The demo simulates the login with a user object that has an `id`, a `name` and a `role`. Based on the chosen role, the calendar applies the corresponding permissions conditionally.

This approach shows how you could pass the logged in user's role from your authentication system and dynamically configure what actions are allowed in the timeline.

## Implementation instructions

- Use `view: { timeline: { type: 'week', startTime: '08:00', endTime: '20:00' } }` to show a week view restricted to business hours.
- Define 5 named employee resources, each with a distinct `color`: 1 Jude Chester (`#af2ec3`), 2 Willis Cane (`#cccc39`), 3 Derek Austyn (`#56ca2c`), 4 Merv Kenny (`#af2424`), 5 Fred Waldez (`#256ebc`).
- Prepare 15 tasks, "Task 1" to "Task 15", spread across yesterday, today, and tomorrow. Each task has a `start`, an `end`, a `title` and a single `resource` ID. Store them as the initial (unmodified) event array.
- Represent the current user as an object with `id`, `name`, and `role` (`'full'` / `'limited'` / `'readonly'`). The demo hard-codes `{ id: 2, name: 'Willis Cane', role: 'limited' }` as the default logged-in user. In your app it comes from your authentication system. The server has to check the permissions too: these options only change what the page offers.
- **Derive the events and resources from the user**, with `useMemo`, as copies of the initial arrays with copied objects, so the originals aren't mutated:
- `'readonly'`: Set `editable: false` and `color: '#af2ec3'` on every event.
- `'limited'`: For each event, if `task.resource !== user.id` set `editable: false` and `color: '#6a6a6a'`; otherwise set `color: '#af2424'` (the color of the user's own tasks). For each resource other than the user's own, set `eventCreation: false` to block creating events on foreign rows and moving events there.
- `'full'`: Leave all events and resources unmodified.
- Derive one boolean from the role: `true` for `'full'` and `'limited'`, `false` for `'readonly'`. Pass this single value to `clickToCreate`, `dragToCreate`, `dragToMove`, `dragToResize`, and `eventDelete` simultaneously.
- Pass `extendDefaultEvent` returning `{ color }`, which is `'#af2424'` for `'limited'` and `''` for the other roles. This ensures newly created events have the color of the user's own tasks in limited mode.
- Show the login message with a `Toast`. Set its `isOpen` state to `true` in a `setTimeout` in `useEffect`, and back to `false` in its `onClose`.
- Texts of the message: "Client with read-only access logged in", "User Willis Cane with limited access logged in" and "User with full access logged in".
- **CSS**, with a class of your own on the calendar, here `mds-role-based-timeline`: `.mds-role-based-timeline .mbsc-schedule-event:not(.mbsc-readonly-event) .mbsc-schedule-event-background { border: 2px solid currentColor }` marks the tasks that can be edited, and `.mds-role-based-timeline .mbsc-schedule-event .mbsc-schedule-event-background::after { content: ''; position: absolute; inset: 0; background: rgba(255, 255, 255, .6) }` makes all of them lighter.

## What this demo shows

- A desktop weekly timeline for role-based access control, with days arranged horizontally and resources listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between weeks and the Today button returns to the current date.
- **Week view** The strip below the header shows the selected week from Sunday to Saturday, with the current date highlighted.
- **Logged-in user** The code simulates a login with a user object, and starts with the employee Willis Cane, who has limited access. The object can be replaced in the code by a client with read-only access or by a project manager with full access, to show how permissions change by role.
- **Login message** At the start, a toast at the bottom says who logged in: "User Willis Cane with limited access logged in".
- **Limited access role** Employees can view the full schedule but can only modify tasks assigned to themselves. Their own tasks are red (`#af2424`), all the others are gray. New tasks can be created only in their own row.
- **Full access role** The Project manager can create, drag, resize, and delete tasks across all resources. The tasks have the colors of their resources.
- **Read-only role** Clients can browse the full schedule but cannot create, move, resize, or delete tasks. All tasks have the same color, purple (`#af2ec3`).
- **Permission handling** Editing capabilities are enabled or disabled automatically according to the active user role.
- **Shared timeline data** The same tasks at the same times are shown with different interaction levels.
- **Time grid** The timeline displays hourly columns from 8 AM to 8 PM.
- **Resources** Five employees are shown as separate timeline rows.
- **Current time** A vertical line with a time label marks the current time.
- **Hover behavior** When the active role can edit, hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Events are shown as colored cards with a title, such as "Task 6", and the time range below it. A lighter layer covers their color, and the editable ones have a border in the full color.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range. The fifteen tasks are on the day before today, today and the day after.
- **Event interaction** Events highlight on hover, and the editable ones show resize handles for changing their duration and can be dragged.
- **Event selection** Clicking an event selects and highlights it.
- **Event creation** New events can be created by double-clicking the timeline or by clicking and dragging across a time range when the active role allows it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Frontend permission handling** Demonstrating how to apply role-based editing rules while keeping a shared timeline interface visible to every user.
- **Project management tools** Showing different task management permissions for managers, team members, and external clients.
- **Workforce scheduling** Letting employees view the full team timeline while limiting edits to their own assigned work.
- **Team collaboration apps** Supporting shared planning views where each role has a different level of control over the same timeline.
- **Client-facing timeline** Providing read-only access to project timelines without exposing editing actions.
- **Permission testing** Previewing how the same timeline behaves for full access, limited access, and read-only users.
- **Resource-based timelines** Managing tasks across multiple people or resources in a weekly business-hours timeline.
