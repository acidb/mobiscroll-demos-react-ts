To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/restaurant-shift-management#).

## Demo description

With the combination of the [timeline summary mode/event listing](https://demo.mobiscroll.com/react/timeline/event-listing#), time slots and the [time slot templating](https://demo.mobiscroll.com/react/timeline/shift-template#) features along with [hierarchical resources](https://demo.mobiscroll.com/react/timeline/resource-grouping-hierarchy#) you can create a restaurant shift planning UI.

The example features templating, dynamic occupancy count (how many employees are working on a specific shift), dynamically turning shifts on/off, switching between week and day view and much more. The [header features custom components](https://demo.mobiscroll.com/react/scheduler/customizing-header#) for filtering the view.

Try signing someone up for work by double clicking on an empty shift position.

## Implementation instructions

- Use the timeline view in summary mode, `view: { timeline: { type: 'week', eventDisplay: 'fill', startDay: 1, endDay: 5 } }`. `startDay` and `endDay` show only working days. Support switching to `view: { timeline: { type: 'day', eventDisplay: 'fill' } }` via a select control in the header.
- Define the named shift buckets with the `slots` option. Each slot object needs an `id`, a `name`, and a custom `time` string for display: 1 Night (`'2AM - 10AM'`), 2 Breakfast (`'8AM - 12PM'`), 3 Lunch (`'11AM - 3PM'`), 4 Dinner (`'4PM - 11PM'`), 5 After hours (`'11PM - 1AM'`). Each event references its slot via the `slot` field.
- Give each event a `start` and an `end` too, on the day of the shift, with hours of its slot, such as 2:00 to 10:00 for Night. The two must differ: `getEvents()`, which is used below, doesn't return an event that starts and ends at midnight of the same day. Let After hours end on the same day, at 23:59: a shift that ends on the next day is shown on both days. A shift that is created by a double click goes from 0:00 to 23:59, and a shift that is dragged to another slot keeps its hours: when your app uses the times, set them to the hours of the slot, for a new shift in `extendDefaultEvent`, for a dragged one in the step for a drag below.
- Structure `resources` as a two-level tree: role groups (Barista, Bartenders, Chefs, etc.) at the top level, with an emoji as `icon`, and individual employee leaf nodes beneath them in `children`. Set `eventCreation: false` on every group node so shifts are only created on employee rows. Give each employee a `color` property that Mobiscroll automatically applies to their events, the same for the whole group. The `id` of an employee starts with the number of the group (11, 12 and 13 in group 1), which the count below uses.
- Use `renderResource` to differentiate group and leaf rows — show the role icon and a colored label for group nodes (with the `color` of their first child), and just the employee name for leaf nodes.
- Use `renderSlot` to render a custom slot column header showing the slot name and time range, followed by a live occupancy count per role category (icon + number of assigned employees) for that slot and date. The function receives `args` with `args.slot` and `args.date`. Show a "😶 empty..." fallback when no shifts are assigned.
- Calculate occupancy counts by iterating over the current events array and counting how many employees per role category have a shift matching the given slot ID and date string (`formatDate('YYYY-MM-DD', date)`).
- Use `renderHeader` to render a custom toolbar combining `CalendarNav`, `CalendarPrev`, `CalendarToday` and `CalendarNext` with `Checkbox` components for toggling each slot's visibility and a `Select` (`inputStyle="box"`) for switching between day and week views.
- The checkboxes have the Material look in every theme: `theme: 'material'` on each.
- The checkboxes stand at the right in an element with the classes `mbsc-flex mbsc-flex-1-0 mbsc-justify-content-end`, after the month and year label. The select comes after this element, and then the previous, Today and next buttons.
- Toggle slot visibility by maintaining a filtered `slots` array: uncheck a checkbox to remove the slot, check it to add it back, in the original order. When only one slot remains checked, disable its checkbox so at least one slot is always visible.
- Enable `clickToCreate: true` so users can sign an employee up for a shift by double-clicking an empty cell. Set `dragToMove: true` to allow repositioning shifts by dragging.
- Use `extendDefaultEvent` to pre-populate the newly created event's `title` with the employee's first name, looked up from the resource data using the event's `resource` ID.
- For the check of the next steps, `getEvents(date)` returns the events of the 24 hours from `date` on, not those of a calendar day. So pass the start of the day, as a new date: `new Date(d.getFullYear(), d.getMonth(), d.getDate())`, where `d` is the `start` of the event. Don't call `setHours(0)` on this `start` itself: it changes the shift.
- Use `onEventCreate` to validate new shifts before saving: call `inst.getEvents(date)` (`inst` is the second parameter) to check whether the same resource already has a shift in the same slot on the same day, and return `false` to cancel the creation if a duplicate is found. Otherwise add `args.event` to a copy of the events in state, in a `setTimeout`.
- Use `onEventUpdate` to apply the same duplicate check after a drag. Return `false` to revert if the target cell is already occupied. Otherwise replace the event in a copy of the state by `{ ...args.event, title }`, with the first name of the new employee as `title`. Take `args.event` for it: it has the new employee, slot and day, the event in your state still has the old ones. When your app uses the times, set `start` and `end` to the hours of the new slot in the same step.
- Use `onEventDeleted` to remove the deleted shift from the events array in state.
- **CSS for the calendar**, with a class of your own on it, here `md-shift-management-calendar`. These rules make place for the slot headers and keep both sides of the timeline in line: `.md-shift-management-calendar .mbsc-timeline-slots { height: 94px }`, `.md-shift-management-calendar .mbsc-timeline-slot { width: 200px }`, `.md-shift-management-calendar .mbsc-timeline-parent { height: 40px }`, `.md-shift-management-calendar .mbsc-timeline-resource { display: flex; align-items: center }`.
- **CSS for the shifts**: `.md-shift-management-calendar .mbsc-schedule-event { display: flex; align-items: center; justify-content: center; height: 36px }`.
- **CSS for the toolbar**: `.md-shift-management-calendar .mbsc-checkbox { padding: 18px 0 18px 45px }`, `.md-shift-management-calendar .mbsc-textfield-wrapper { margin: 12px 12px 12px 28px }`, `.md-shift-management-calendar .mbsc-select.mbsc-textfield { height: 32px; width: 120px }`, `.md-shift-management-calendar .mbsc-icon.mbsc-select-icon { width: 20px; height: 20px; top: 7px }`.
- **CSS for the slot headers and groups**: the header has `margin: 3px 6px`, the name `15px`, the time `12px` with `opacity: .5` and `margin-left: 5px`. Each count is an `inline-block`, `26px` wide and `20px` high, with `margin: 6px 12px 0 0`, and a line break follows the fourth count that is shown. Role groups without people in this shift have no count, so don't count them. The names of the groups are `18px`, their icon has `margin-right: 10px`.

## What this demo shows

- A desktop weekly timeline for restaurant shift scheduling, with Monday to Friday working days arranged horizontally and a hierarchical resource tree on the left.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Header filters:** Five checkboxes in the header, Night, Breakfast, Lunch, Dinner and After hours, let users show or hide individual shift types. The last one that is checked can't be unchecked.
- **View switching:** A header select control lets users switch between Day and Week timeline views. It starts with Week. Changing the view updates the timeline layout.
- **Week view:** The fixed date strip shows the selected work week from Monday to Friday, with dates such as "30 Wed Dec 2026" and the current date highlighted.
- **Shift columns:** The timeline is divided into named work shifts instead of standard hourly intervals.
- **Shift structure:** Each day repeats the same shift columns: Night (2AM - 10AM), Breakfast (8AM - 12PM), Lunch (11AM - 3PM), Dinner (4PM - 11PM), and After hours (11PM - 1AM).
- **Shift headers:** Each shift header shows the shift name, time range, and occupancy indicators with icons and counts for how many people from each resource category are assigned to that shift. The counts change when a shift is created, moved or deleted. A shift without people says "😶 empty...".
- **Resources:** The left side shows expandable and collapsible resource groups for Barista, Bartenders, Chefs, Cleaners, Cooks, Hosts, Managers, Servers, and Sommeliers.
- **Resource styling:** Each parent resource group has its own color and representative icon.
- **Resource hierarchy:** Individual staff members are organized under their corresponding job categories.
- **Event cards:** Shift assignments appear as events in the matching shift column for each employee row, with the first name of the employee as their text.
- **Event colors:** Event colors visually distinguish assignments across resource groups.
- **Event creation:** Users can create new shift assignments by double-clicking an empty shift position on an individual employee row. The rows of the groups take none.
- **Moving and deleting:** A shift can be dragged to another shift column, day or employee, and gets the first name of the new employee. When this employee already has that shift, it goes back. The Delete or Backspace key removes the selected shift.
- **Event interaction:** Events are highlighted on hover.
- **Event selection:** Clicking an event selects and highlights it.
- **Vertical scrolling:** The resource list scrolls vertically so many employees can be shown in the same timeline.
- **Horizontal scrolling:** The timeline supports horizontal scrolling for navigating across multiple days and shift columns.

## Best for

- **Restaurant scheduling:** Planning staff coverage across predefined restaurant shifts.
- **Hospitality workforce planning:** Assigning employees to structured service periods such as breakfast, lunch, dinner, and after-hours work.
- **Retail staffing:** Managing teams where employees are scheduled into named shift blocks rather than arbitrary time slots.
- **Shift-based resource planning:** Showing role groups, individual employees, and occupancy counts in the same scheduling view.
- **Dense team schedules:** Working with many employees in a hierarchical timeline that supports both vertical and horizontal scrolling.
