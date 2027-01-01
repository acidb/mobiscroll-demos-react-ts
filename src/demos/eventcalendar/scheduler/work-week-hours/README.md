To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/work-week-hours#).

## Demo description

Customize the scheduler by not only [disabling certain hours](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#) but also hiding them by setting the `startTime` and `endTime` properties of the `view.scheduler` option. Quickly set up a work calendar that goes from Monday through Friday with the `startDay` and `endDay` properties and renders the schedule from 9AM to 6PM.

You can easily add breaks - like a "Lunch break" - or disable times with the invalid option.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, startTime: '09:00', endTime: '18:00' } }` to restrict the scheduler to Mon–Fri working hours only.
- Define the lunch break as an `invalid` entry with `start: '12:00'`, `end: '13:00'`, `title: 'Lunch break'`, a custom `type: 'lunch'` property for identification, and `recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' }` so it blocks the slot on every weekday.
- Set `dragToCreate: true` and `dragToMove: true`, so that events can be created and moved directly on the calendar. The demo doesn't set `dragToResize` or `clickToCreate`. `dragToCreate` also lets users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- `onEventCreateFailed` and `onEventUpdateFailed` fire when the calendar blocks an action. In both, check that `args.invalid` exists and that `args.invalid.type` is `'lunch'`, and show a toast with a descriptive message only then.
- Keep the text of the toast in state. `onEventCreateFailed` sets it to `"Can't create this task on lunch break."`, `onEventUpdateFailed` to `"Can't schedule this task on lunch break."`. Each of them also sets a second state that opens the toast.
- Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- Load the events once, from `https://node.mobiscroll.com/trial/workday-events/?vers=5` as JSON.
- The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its nine hours need, and the header scrolls away with the page.

## What this demo shows

- A desktop-style work-week scheduler with a fixed Monday-to-Friday header, a fixed all-day row, and a time grid for the working hours of the selected week.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Work-week layout** The scheduler shows Monday through Friday and hides weekends. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day row** The dedicated row for all-day events stays fixed above the time grid. The data has no all-day events, so it is empty at the start.
- **Time grid** The scheduler grid shows working hours from 9 AM to 6 PM. When there is enough room, the nine hours stretch to the height of the scheduler; otherwise the grid scrolls vertically.
- **Lunch break** The 12 PM to 1 PM segment is disabled across the whole work week.
- **Invalid time range** Disabled lunch-break segments appear with a gray background and a Lunch break title in each day column.
- **Invalid event creation** Events cannot be created on lunch-break segments, or across them.
- **Invalid event moves** Events cannot be moved so they overlap the lunch-break segments.
- **Create error feedback** Trying to create an event during lunch break shows a bottom-centered toast with the message: `Can't create this task on lunch break.`
- **Update error feedback** Trying to move an event so it overlaps lunch break shows a toast with the message: `Can't schedule this task on lunch break.`
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** From Monday to Friday, between 9 AM and 6 PM, a blue line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date. Outside of the visible days and hours there is no line.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over an event highlights it, and it can be dragged to another time or day. Its duration can't be changed.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key then deletes it at once, without a question.
- **Event creation** Clicking and dragging on the time grid creates a new event with the title `New event`. A double click creates none.
- **All-day events** The lunch break doesn't block the all-day row: an all-day event can be created there by dragging.

## Best for

- **Team calendars and meeting management** Plan meetings, workshops, training sessions, and collaborative work across a Monday-to-Friday schedule.
- **Consulting and professional services** Schedule client meetings, discovery calls, presentations, and project work with clear weekly availability.
- **Healthcare appointments** Manage consultations, treatments, and follow-up visits in a familiar calendar layout.
- **Service-based businesses** Schedule hourly appointments for salons, fitness trainers, therapists, coaches, and similar service providers.
