To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/shift-template#).

## Demo description

Use the `renderSlot` option for rendering a custom time slot header. Customize how the time slots look and what they show. Utilize properties passed in the slots array.

## Implementation instructions

- Use `view: { timeline: { type: 'week', eventDisplay: 'fill', startDay: 1, endDay: 5 } }` — a Mon–Fri week view where events fill the full width of their slot.
- Define 3 staff `resources`: 1 Ryan (`#e20000`), 2 Kate (`#60e81a`) and 3 John (`#3ba7ff`), each with `id`, `name` and `color`. The demo's data also has a `title` (job title) and an `img` (avatar URL), which this demo doesn't show.
- Define 2 `slots`: `{ id: 1, name: 'Morning' }` and `{ id: 2, name: 'Afternoon' }`. Each event carries a `slot` property (1 or 2) matching one of these IDs. Morning shift covers 7:00–13:00; afternoon covers 12:00–18:00. Event `title` is the formatted time range (e.g. `'07:00 - 13:00'`).
- Use the `colors` array to apply a semi-transparent background to each slot column across all weekdays. Each entry specifies `background`, `slot` (the slot ID), and `recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' }`: `'#a5ceff4d'` for slot 1 and `'#f7f7bb4d'` for slot 2.
- Use `renderSlot` to render a custom slot header. The function receives `args` with `args.slot` — the slot object from the `slots` array (has `args.slot.id` and `args.slot.name`). Render the slot name and its time range string derived from `args.slot.id`.
- Give the element of the slot header the same background color as its column, with `padding: 4px`.
- Use `extendDefaultEvent` to set correct defaults when a new event is created via click-to-create. The function receives the new event, with its `start` and `slot`. Compute `start` and `end` Date objects using the slot's hours (slot 1 → 7:00–13:00, slot 2 → 12:00–18:00), then return `{ title, start, end }` where `title` is the time range, such as `'07:00 - 13:00'`.
- Format this title with `formatDate('HH:mm', start) + ' - ' + formatDate('HH:mm', end)`.
- Handle `onEventUpdate`: when a drag-to-move moves an event to a different slot, replace the event in a copy of the state by `{ ...args.event, title }`, with the time range of the new slot as `title`, and return `false`, because your state has the change already. The calendar changes only the `slot` and the day: when your app uses the times, set `start` and `end` to the hours of the new slot in the same step.
- Set `clickToCreate: true` (a double click creates a shift), `dragToMove: true`, `dragToResize: false`.
- In `onEventCreated`, add the new shift to the state that is bound to `data`: `setShifts((prevShifts) => [...prevShifts, args.event])`. Without it, the calendar shows a new shift only until `data` changes the next time.
- In `onEventDeleted`, take the shift out of the same state, with `filter((shift) => shift.id !== args.event.id)`. Otherwise a deleted shift comes back when `data` changes.
- **CSS for the calendar**, with a class of your own on it, here `md-shift-template`: `.md-shift-template .mbsc-timeline-slots { height: 48px; text-align: center }` makes place for the two lines of the headers, `.md-shift-template .mbsc-timeline-slot-title { padding: 0 }` lets their color reach the edges, and `.md-shift-template .mbsc-schedule-event { display: flex; align-items: center; justify-content: center; height: 36px }` centers the text of the shifts.
- **CSS for the slot headers**: both lines have `line-height: 20px`, the name is `15px`, the time `13px` with `opacity: .5`.

## What this demo shows

- A desktop timeline configured as a Monday-to-Friday week view where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between weeks, and the Today button returns to the current date.
- **Week view** The date strip shows the selected work week from Monday to Friday, with the current date highlighted.
- **Resources** Three employees, Ryan, Kate and John, are listed as separate timeline rows on the left, with their names.
- **Shift slots** Each day is divided into Morning and Afternoon slots instead of standard hourly intervals.
- **Custom slot headers** The slot headers show business-specific shift names with their time ranges below them, "Morning" with "7am - 1pm" and "Afternoon" with "12pm - 6pm".
- **Slot background** Morning slots have a blue background while afternoon slots have a yellow background color, in the headers and in the rows.
- **Event duration** Shift events fill the width of their slot instead of representing individual appointment lengths.
- **Event styling** The shifts have the color of their employee, so both shift types of one person look the same.
- **Event labels** Events appear as colored labels with the start and end time in the middle, such as "07:00 - 13:00".
- **Date positioning** Events are placed by assigned employee, day, and shift slot.
- **Event interaction** Events highlight on hover. They can be dragged to another slot, day or employee, and show the times of the new slot then.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key removes the selected shift.
- **Event creation** New shift events can be created by double-clicking the timeline. They get the times of the slot.
- **Scrolling** The timeline scrolls horizontally when the ten slots of the week don't fit on the screen.

## Best for

- **Employee shift planning** Assigning employees to predefined shifts across consecutive workdays.
- **Coverage review** Seeing which Morning and Afternoon shifts of the week are taken, and by whom.
- **Workforce scheduling** Building scheduling interfaces for manufacturing, healthcare, retail, hospitality, field service, and similar operations.
- **Shift-based timelines** Showing scheduled work blocks where the important unit is the shift, not an individual hourly appointment.
- **Business-specific time slots** Replacing standard time intervals with custom slot labels that match the organization's scheduling model.
