To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/assign-unassign-work-orders-fixed-top-row#).

## Demo description

The process of assigning and unassigning work orders with a large number of employees can get overly complicated.
The `timeline` with a row fixed to the top, containing the
unassigned work orders, can be of great help to create a work planner.

This will contain all scheduled but unassigned work and by vertically scrolling the content of the
timeline, the row will allways be visible and stuck to the top. The following resources are the employees themselves, where `eventOverlap` is not allowed to avoid double scheduling.

For more strict validation, the `dragInTime` and `dragToResize` options are set to `false` rendering the workorders fixed in time and only allowing vertical movement between and to resources for re-assignment and assignment.

## Implementation instructions

- Define ten `resources` with an `id`, a `name` and a `color`: "Unassigned" (`#c8cdcf`) first, then the employees James (`#76e083`), Joseph (`#4981d6`), David (`#d6d145`), Daniel (`#e25dd2`), Thomas (`#4caf00`), Michael and Samuel (both `#843100`), Benjamin (`#42bcf5`) and John (`#f542ef`).
- Set `fixed: true` on the "Unassigned" resource so its row stays pinned at the top of the timeline while the employee rows scroll beneath it. Fixed resources have to be the first ones in the array.
- Give each work order in `data` a `start`, an `end`, a `title` and the `id` of its row as `resource`. It needs no `color`: it takes the one of its resource.
- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, startTime: '06:00', endTime: '18:00', resolutionHorizontal: 'hour' } }` for a Mon–Fri hourly view.
- Set `dragToMove: true` so work orders can be dragged between the Unassigned row and employee rows.
- Set `dragInTime: false` to restrict dragging to vertical (resource) movement only — the time slot of a work order cannot change, only its assigned resource.
- Set `dragToResize: false` to keep work order durations fixed.
- Use the `min` option to prevent navigating or dropping events before the earliest allowed date. The demo sets it to today at 6 AM, the start of the visible hours.
- The calendar needs a height, on the elements around it: with it, the rows scroll inside the calendar, under the fixed row.

## What this demo shows

- A desktop timeline view for assigning and unassigning work orders across multiple resources in a Monday-to-Friday work week.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day. In the current week the previous arrow is off.
- **Week view** The date strip shows the selected Monday-to-Friday work week, with dates such as "30 Wed Dec 2026" and the current date highlighted.
- **Invalid periods** The days before today are gray. Earlier weeks can't be opened.
- **Time grid** The timeline displays working hours from 6 AM to 6 PM with hourly columns under each day.
- **Resources** The Unassigned resource row stays fixed at the top and holds work orders that are waiting to be assigned to a technician.
- **Employee rows** The timeline lists 9 employee resources below the fixed Unassigned row, from James to John.
- **Current time** The current time is marked with a vertical line and a time label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event cards** Work orders are displayed as cards in the color of their row, with a title such as "Work order #40352" and the exact start and end time below it.
- **Unassigned events** Work orders in the Unassigned row appear in gray until they are assigned to an employee resource.
- **Assignment behavior** Work orders can be dragged between employee resources, assigned from the Unassigned row, or moved back to the Unassigned row.
- **Time locking** Work orders are fixed in time, so dragging changes the assigned resource but does not change the work order's start time, end time, or duration.
- **Resource colors** Assigned work orders take the color of the resource, so work orders for the same employee share the same color, and a work order changes its color when it gets to another row.
- **Event overlapping** Overlapping work orders stack within the resource row so each one remains visible, with the row height increasing as needed. A work order can also be dropped on an employee who is busy at that time.
- **Event interaction** Work orders highlight on hover and can be dragged vertically between resources. They can't be resized, created or deleted.
- **Event selection** Clicking a work order selects and highlights it.
- **Vertical scrolling** The resource area scrolls vertically while the Unassigned row remains fixed at the top.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating the visible date and time grid.

## Best for

- **Field service management** Tracking scheduled work orders before and after they are assigned to available technicians.
- **Technician dispatching** Assigning jobs to employee resources while keeping unassigned work visible at the top of the schedule.
- **Maintenance scheduling** Planning maintenance tasks across a fixed work week, starting from today.
- **Repair planning** Managing repair jobs with fixed start times, end times, and durations.
- **Work order assignment** Reassigning jobs between resources without allowing the scheduled time or duration to change.
