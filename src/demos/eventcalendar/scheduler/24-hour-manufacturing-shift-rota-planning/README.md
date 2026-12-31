To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/24-hour-manufacturing-shift-rota-planning#).

## Demo description

The scheduler can be configured for industrial or service environments requiring 24/7 coverage, such as manufacturing lines or critical infrastructure maintenance.
This setup uses three resources (Crew A, Crew B, Crew C) to demonstrate a cyclical, rotating roster, like the 3-Crew, 3-Shift Rota.

To visualize the continuous operation and manage shifts that span midnight, the scheduler view is configured with a custom, 24-hour cycle, starting at 06:00 and ending at 06:00 the following day.
This is achieved using the custom day-offset feature added to the `startTime` (e.g., '20:00-1') and `endTime` (e.g., '08:00+1') properties under the `view` option, which initiates the view relative to the previous or next calendar day.
Furthermore, to ensure compliance with 8-hour shift lengths and prevent invalid scheduling, the drag-and-drop functionality is constrained by setting the `dragTimeStep` to 8 hours, requiring all events to be moved only in 8-hour increments
and anchoring the alignment with the dragTimeStepBase: 'viewStart' option. The drag-and-drop logic is implemented for automatic conflict resolution: when an event is dragged to a different time or resource column within the same day,
it automatically updates and shifts any conflicting events (those sharing the same time slot or resource column) to maintain scheduling integrity and prevent overlaps.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startTime: '06:00', endTime: '06:00+1', timeCellStep: 120, timeLabelStep: 120 } }`. The `+1` suffix in `endTime` extends the view past midnight into the next calendar day, creating a continuous 24-hour column anchored at 06:00 per day.
- Define 3 `resources` with `id` and `name` (`A` Crew A, `B` Crew B, `C` Crew C) and set `groupBy: 'date'` so all crews appear side by side under each day column.
- Define 3 shift objects each with `startHour`, `endHour`, `title`, and `color`: Morning Shift (06–14, green `#4a8c4d`), Afternoon Shift (14–22, orange `#f87c6b`), Night Shift (22–06 with `nextDay: true`, purple `#8567AD`). Write a `getShiftByHour(hour)` helper that returns the matching shift for any given hour. Since each day column runs from 06:00 to 06:00+1, a time before 06:00 belongs to the previous day's column.
- Set `dragToMove: true`, `dragToCreate: false`, `dragToResize: false`, `clickToCreate: 'single'`, `eventDelete: true`, and `eventOverlap: false`. Set `dragTimeStep: 480` (8 hours in minutes) and `dragTimeStepBase: 'viewStart'` to snap all move operations to exact shift boundaries aligned to the 06:00 view start.
- Generate the sample shifts in `onPageLoading`: inside a `setTimeout`, loop through the visible days (`args.firstDay` to `args.lastDay`) and, for each day not generated before, create the Morning, Afternoon, and Night shift events, each with an `id` of its own. Take the crews of the morning, afternoon, and night from a rotation of three rows, A-B-C, C-A-B, and B-C-A, where each row stays for three days: `rows[Math.floor(dayNr / 3) % 3]`. Calculate `dayNr` from the date, as the days since January 1, 1970 (`Date.UTC(year, month, date) / 864e5`), so a week looks the same whichever week is opened first. Add the new events to the events state and store the visible range in another one. Keep the generated days in a `useRef`.
- Derive the missing shifts from the events instead of tracking them separately, in a `useMemo` that depends on the events and the visible range: for each visible day and crew with no event in that day's 06:00 to 06:00+1 window, set `crewsWithoutShift[resource.id + day.toISOString()]` to `true` and add a red color entry (`background: '#ffdbd280'`) spanning 06:00 to 06:00+1 for that crew. The `colors` option is always these red entries plus the hover slot, if there is one.
- Use `extendDefaultEvent` to snap click-created events to shift boundaries: call `getShiftByHour` with the hour of `args.start` to determine the containing shift, then return `start` and `end` of that shift (for a time before 06:00 the start is on the previous day, and the Night shift ends on the next day), with the `title` and `color` of the shift.
- In `onCellHoverIn`, determine the hovered shift via `getShiftByHour` and the day column it belongs to, and find out which of the 3 shift slots are free for that crew (`args.resource.id`) and day: none when the crew has a shift on the day, otherwise those that no other crew has. If the hovered slot is free, set it as the hover slot: a color entry for the crew with `background: '#c1ffe180'` and `cssClass: 'available-slot mbsc-font-icon mbsc-icon-plus'`, from one millisecond after the start of the shift to one before its end. Otherwise, clear the hover slot. Clear it in `onCellHoverOut` too. Keep a single hover slot that replaces the previous one, so a missed hover-out can't leave a green highlight behind.
- In `onEventCreate`, define the day window as 06:00–06:00+1 and look for a conflict — another event on the same resource or at the same start hour. If found, show an "Already assigned" toast and return `false`. On success, clear the hover slot and add the event with an `id` to the events state.
- In `onEventDelete`, remove the event from the events state and show a toast with the shift name and "deleted".
- Store the original start, end, and resource in state via `onEventDragStart`.
- In `onEventUpdate`, first block cross-day moves (return `false` if the drop day's 06:00 boundary differs from the drag day's). Then find the conflicts within the same day. If one has the same resource and the same start as the dropped event, the position is already occupied: return `false` before you change anything.
- Then resolve the conflicts in copies of the events: one with the same resource gets the dragged event's original resource; one with the same time slot gets the dragged event's original time, and the title and color of that shift. Give the dragged event the title and color of its new shift, and put all of them into the events state.
- In `onEventUpdateFailed`, which runs when the shift is dropped exactly onto another one, show the "Already assigned" toast. It doesn't run when only `onEventUpdate` returned `false`, so a shift that is dropped on a free place of another day goes back without a message. For the toasts, keep the text and whether it is open in state, and render one `Toast` with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`.
- Pass a function to `renderResource` that receives the resource and the day, `(resource, day)`. Return a `div` with the name of the crew. When `crewsWithoutShift[resource.id + day.toISOString()]` is `true`, give it `color: #53000080`, `background: #ffdbd280`, `margin: -0.5em`, and `padding: 0.5em`.
- Give the calendar a class of your own with `cssClass`, such as `mds-24-hour-manufacturing-calendar`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.mds-24-hour-manufacturing-calendar .mbsc-schedule-events` gets `left: 0` and `right: 0`, so the shifts fill the width of the column. `.mds-24-hour-manufacturing-calendar .mbsc-schedule-time-wrapper` and `.mds-24-hour-manufacturing-calendar .mbsc-schedule-item` get `height: 2.5em`.
- **CSS for the hover slot**: `.mds-24-hour-manufacturing-calendar .mbsc-schedule-color.available-slot` gets `z-index: auto`. Its `.mbsc-schedule-color-text` becomes a dark circle in the middle: `position: absolute`, `top: 50%`, `left: 50%`, `transform: translate(-50%, -50%)`, `width: 35px`, `height: 35px`, `box-sizing: border-box`, `border: none`, `border-radius: 50%`, `z-index: 1`, `pointer-events: none` and `background: linear-gradient(135deg, #33333380, #00000080)`.
- **CSS for the plus sign**: `.mds-24-hour-manufacturing-calendar .mbsc-schedule-color.available-slot.mbsc-font-icon:before` gets the same position with `z-index: 2`, `color: #e0fff0`, `font-size: 12px`, `opacity: .8` and `pointer-events: none`, so it stands on the circle.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler for 24-hour shift planning, with a fixed week strip, repeated resources for each day, and a vertically scrollable time grid running from 6 AM to 6 AM the following day. It opens at the current day.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week strip** The fixed strip below the header displays the seven days of the selected week. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **Resources** Each day shows the same three resources: Crew A, Crew B, and Crew C.
- **Resource columns** Each crew has its own column within the day column, keeping resources grouped by date.
- **Time grid** The scheduler uses a custom 24-hour range from 6 AM to 6 AM the next day, in rows of two hours, with midnight marked by a stronger horizontal line.
- **Scrolling behavior** The time grid scrolls vertically through the hours, and horizontally through the days of the selected week.
- **Timed events** Shifts appear as colored event cards with the shift title, and the start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold. The green Morning Shift runs from 6 AM to 2 PM, the orange Afternoon Shift from 2 PM to 10 PM, and the purple Night Shift from 10 PM to 6 AM.
- **Event overlap** Shift events cannot overlap.
- **Shift coverage** By default, every day has a Morning, Afternoon, and Night shift, with the crews rotating every three days. Shifts are generated for each week as it is opened, so every week starts fully staffed. Users can delete, create, or move shifts.
- **Missing shifts** When a crew has no shift on a day, for example after its shift is deleted, the crew's column and name are highlighted in red. The highlight clears as soon as the crew has a shift on that day again.
- **Available shift slots** When a crew has no shift on a day, hovering over an 8-hour shift period that nobody has yet highlights the slot in green, with a plus sign in the middle. A single click creates the shift there. A selected shift is deleted with the Delete key.
- **Shift repositioning** A shift can be moved to another crew or to another shift period of the same day, and the shift that is in the way takes over the old crew or the old time. So every shift of the day stays covered. A shift can't be moved to another day.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 8-hour increments.
- **Event interaction** Hovering over or selecting an event highlights it.
- **Toast messages** Trying to create a shift for a crew or time slot that is already assigned, or dropping a shift exactly onto another shift, shows an "Already assigned" toast at the bottom center of the screen. A shift that is dropped on a free place of another day goes back without a message. Deleting a shift shows a deletion toast with the shift name, such as "Morning Shift deleted".

## Best for

- **Manufacturing and production facilities** Schedule morning, afternoon, and night shifts across production lines, departments, or work crews while maintaining continuous coverage.
- **Warehousing and logistics operations** Coordinate warehouse teams, loading crews, dispatch staff, and distribution personnel across multiple shifts.
- **Construction and field service teams** Manage rotating crews, subcontractors, inspectors, and site personnel working in fixed shifts.
- **Security and monitoring services** Plan guard rotations, patrol schedules, control room operators, and emergency response teams around the clock.
- **Healthcare and care facilities** Organize nurse rotations, support staff schedules, and departmental coverage across day, evening, and overnight shifts.
- **Hospitality and tourism businesses** Schedule hotel staff, front desk teams, housekeeping crews, event staff, and service personnel.
- **Retail operations** Manage store associates, supervisors, cashiers, and department teams in early and late shifts.
- **Transportation and aviation services** Coordinate drivers, dispatchers, ground staff, and maintenance teams.
- **Customer support and contact centers** Plan agent coverage across shifts, and see at once which team has no shift on a day.
- **Public services and emergency organizations** Schedule firefighters, police officers, emergency medical personnel, and municipal service teams.
- **Media, broadcasting, and operations centers** Coordinate production crews, technical operators, studio staff, and live-event teams that require continuous coverage.
- **IT and DevOps teams** Manage on-call rotations, support shifts, and operations coverage for 24/7 systems.
