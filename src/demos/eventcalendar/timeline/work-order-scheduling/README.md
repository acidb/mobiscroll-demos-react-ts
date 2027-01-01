To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/work-order-scheduling#).

## Demo description

When scheduling work orders and synchronizing them across various assets, the timeline can be of enormous value.
Resources of the same type can be grouped and arranged in multi-depth hierarchies.
The list of various assets, employees, contractors can be added and organized under it.

For add/edit a custom form with the necessary fields (including resources) can be built.
Resources linked to a work order can be of various categories, eg. drivers, trucks, contractors and will show up in their respective rows.

You can use the
[date header template](https://demo.mobiscroll.com/react/timeline/hour-day-week-month-quarter-year-header-footer-template#)
and add a simple
[event template](https://demo.mobiscroll.com/react/timeline/timeline-custom-event-rendering#)
to show the $ value and print the total daily revenue below every day in the header.

## Implementation instructions

- Use the timeline view with `view: { timeline: { type: 'week', startDay: 1, endDay: 5 } }` to show a Mon–Fri planning week. `startTime` and `endTime` would show only a part of the 24 hours.
- Define a three-level resource tree: top-level groups → subcategory groups → individual leaf resources, with `children`. Set `eventCreation: false` on all group and subgroup nodes so events are only associated with individual resources, not with the category rows themselves.
- Set `collapsed: true` on top-level groups that should start folded, such as Contractors and Equipment.
- Assign a work order to multiple resources by setting its `resource` property to an array of leaf resource IDs. The event will appear in every row whose ID is included in the array. Next to it, an event has a `title`, a `color`, and the custom `location`, `cost` (a number) and `notes`.
- Set `clickToCreate: 'double'` for double-click creation (`true` does the same) and `dragToCreate: true` for drag-based creation. Set `dragToMove: true` and `dragToResize: true` to allow repositioning and resizing. Use `dragTimeStep: 30` to snap all drag operations to 30-minute increments.
- Use `extendDefaultEvent` to pre-populate sensible defaults on every newly created work order event: `{ title: 'Work order', location: '', cost: 0 }`. Without a `cost`, the templates below fail.
- Use `renderTimelineEventContent` to display a custom event body that shows the work order title alongside a cost badge. The function receives `event`, where `event.original.cost` is the amount.
- Use `renderTimelineDay` to render a custom column header for each day, with the date label, `formatDate('DD DDD MMM YYYY', args.date)`, and the total daily revenue below it.
- Calculate the total daily revenue by summing the `cost` field from the `events` array that the day header receives. This array holds a work order once for each of its resources: add each `id` only once, or an order with seven resources counts seven times.
- Use `onEventCreated` to intercept newly created events and open the add popup. Use `onEventClick` to open the edit popup for existing events. Pass `args.target` from `onEventCreated`, and `args.domEvent.target` from `onEventClick`, as the popup `anchor` so the anchored popover positions itself relative to the event.
- Build the popup with the `Popup` component, and open it with `isOpen`, from state. Set `isOpen` back to `false` in its `onClose`.
- Set `display: 'bottom'` and `fullScreen: true`, and use the `responsive` option to switch from this full-screen bottom sheet on mobile to a fixed-width anchored popover on larger screens: `responsive: { medium: { display: 'anchored', width: 520, fullScreen: false, touchUi: false } }`.
- Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed. Set `contentPadding: false`, so that the fields reach the sides.
- Set `headerText` to "New work order" or "Edit work order", and `buttons: ['cancel', { text: 'Add', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]`, with "Save" as the text for editing.
- Lay out the form with elements with the class `mbsc-form-group`: one for the fields "Title", "Location", "Bill to customer ($)" and "Notes" (a text area), one for the two times, and one for the resources. The button "Delete work order", which only the edit form shows, has the class `mbsc-button-block` and stands in an element with the class `mbsc-button-group`.
- Add a date picker with `controls: ['time']`, `select: 'range'` and `showRangeLabels: false`, connected to the inputs "Starts" and "Ends" via `startInput` and `endInput`.
- On the date picker, `touchUi: true` opens it with wheels and the buttons Cancel and Set. `stepMinute: 30`, `minTime` and `maxTime` would limit the times.
- Include a resource assignment section in the popup using checkboxes for each leaf resource, grouped visually by subcategory, in three columns (`mbsc-grid mbsc-no-padding`, `mbsc-row` and `mbsc-col-sm-4`), with the name of the subcategory above its checkboxes (`mbsc-form-group-title`). Initialize the checked state from the event's `resource` and write the checked IDs back on save so the work order is reassigned across the correct rows. The `resource` of a new event is one ID, not an array.
- On save, when only one of the two times is set, use it for both `start` and `end`. When the user emptied both, the value of the date picker is `null`: keep the event's own `start` and `end`. Turn the amount into a number.
- Save an edited event by replacing it in a copy of the array, and a new one by adding it to a copy. When the popup closes after the add form was canceled, set a copy of the array, to remove the temporary event.
- Keep what is typed in the form until Save, and don't write it into the event before: then Cancel has nothing to put back.
- After saving, call `navigateToEvent(event)` on the calendar instance, from a `ref`, to scroll the timeline to the updated or newly created work order.
- For deletion, remove the event immediately from the data array and show a `Snackbar` with an Undo action, `button={{ text: 'Undo', action }}`, that restores it if the user reverses the action. Keep the deleted event in a state of its own for it: the event in progress is another one as soon as the next event is clicked. Open the `Snackbar` with `isOpen`, with `message="Event deleted"`, and set `isOpen` back to `false` in its `onClose`. Call the same function in `onEventDeleted`, for the Delete key.
- **CSS for the calendar**, with a class of your own on it, here `md-work-order-scheduling`: `.md-work-order-scheduling .mbsc-timeline-parent { height: 32px }` for low group rows.
- **CSS for the header and the badge**: the date is `14px`, the revenue `13px` with `line-height: 18px` and `opacity: .6`, both with `padding: 5px 10px`, and a line between them (`border-bottom: 1px solid #ccc` on the date). The badge is an `inline-block` with `font-size: 11px`, `line-height: 16px`, `border: 1px solid currentColor`, `border-radius: 5px`, `margin: 0 10px`, `padding: 0 5px`, `vertical-align: middle` and `opacity: .6`.
- **CSS for the checkboxes**, with a class of your own on them, here `md-work-order-checkbox-label`: `.md-work-order-checkbox-label.mbsc-checkbox { padding-top: 5px; padding-bottom: 5px }`. They have the Material look in every theme, `theme: 'material'` on each.

## What this demo shows

- A desktop weekly timeline for work order scheduling, with Monday to Friday working days arranged horizontally and a hierarchical resource tree arranged vertically on the left.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The fixed strip below the header shows the selected work week from Monday to Friday, with dates such as "30 Wed Dec 2026".
- **Daily totals** A summary row below the date labels displays a daily revenue in dollars, "Total revenue: $" and the sum.
- **Time grid** The timeline shows all 24 hours of the days with hourly columns.
- **Resources** The left side shows expandable and collapsible resource groups: Contractors, Employees, and Equipment. Contractors and Equipment start collapsed.
- **Resource hierarchy** Nested resources are grouped by department or category, such as Cement masons and Drivers, before listing individual team members.
- **Current time** Demonstrates a current time indicator, shown as a vertical line with the current time label.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 30-minute increments.
- **Event cards** Events are rendered as colored cards with the project name, the project value shown as a badge next to the title, such as "$62,000.00", and the exact start and end time below the title.
- **Event positioning** Events are positioned by assigned resource, date, start time, and end time.
- **Multi-resource assignments** The same project can be assigned to multiple resources at the same time and appears in each assigned resource row.
- **Resource utilization** Different projects can be assigned to different employees during the same day, making resource usage visible across the timeline.
- **Event creation** New events can be created by double-clicking an individual resource row in the timeline or by clicking and dragging across a time range.
- **New event dialog** Creating an event opens a dialog, "New work order", with fields for Title, Location, Bill to customer ($), and Notes. The title starts as "Work order", the amount as 0.
- **Resource assignment** The event dialog includes start and end time selection and a checklist for choosing the resources where the event should appear.
- **Time selection** The start and end inputs open a time picker with range selection.
- **Event editing** Clicking or tapping an existing event opens the same dialog in edit mode, "Edit work order", with the current values prefilled.
- **Editable properties** In edit mode, event details can be changed before saving.
- **Save and close behavior** Pressing Cancel or Escape closes the editor without saving, while Save updates the event. A new event is removed again by Cancel. A click outside the dialog keeps it open with what was typed.
- **Delete flow** The edit dialog includes a "Delete work order" action that removes the event from the timeline. The Delete or Backspace key does the same for the selected event.
- **Undo feedback** After deletion, a centered bottom message, "Event deleted", appears with an Undo action so the deleted event can be restored.
- **Event interaction** Events are highlighted on hover and show resize handles for changing their duration. They can be dragged to other times and resources, in steps of 30 minutes.
- **Event selection** Clicking an event selects and highlights it.
- **Vertical scrolling** The resource area scrolls vertically so many resources can be displayed in one timeline.
- **Horizontal scrolling** The timeline supports horizontal scrolling for navigating a larger date range.

## Best for

- **Work order scheduling** Planning jobs across employees, contractors, equipment, and other assets in a single timeline.
- **Construction and field service planning** Assigning crews, vehicles, tools, and subcontractors to project work by day and hour.
- **Multi-resource dispatching** Scheduling the same job across several resource types when one work order requires multiple people or assets.
- **Revenue-aware scheduling** Showing a daily revenue and per-project values directly in the timeline while planning work.
- **Hierarchical resource management** Organizing large resource lists by group, department, role, or asset type without losing the time-based scheduling context.
- **Interactive schedule editing** Supporting create, edit, delete, drag, resize, and undo flows for teams that need to adjust work orders directly from the calendar UI.
