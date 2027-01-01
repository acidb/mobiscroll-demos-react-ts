To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#).

## Demo description

Entire days and time ranges can be blocked out to manage event creation and editing more efficiently.

To disable specific times, ranges, days or recurring days and times you can pass an array to the `invalid` option. A couple of examples:

- To disable weekends, use the [recurring object](https://demo.mobiscroll.com/react/scheduler/recurring-events#) - `recurring: { repeat: 'weekly', weekDays: 'SA,SU' }`
- Lunch break between 12 PM and 1 PM with `title` - `{ start: '12:00', end: '13:00', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`

When dragging events onto disabled days or time-slots, they will automatically be denied and `onEventCreateFailed` / `onEventUpdateFailed` events will be triggered, from which custom logic can be executed to show a toast or maybe a modal for data correction. The built-in logic of how the calendar handles validation on user interaction can be controlled through the `invalidateEvent` option:

- `'strict'` - Strict being the default, no event overlap is allowed with invalid ranges.
- `'start-end'` - With start-end validation the calendar checks if the start or end of the event coincides with any invalid range. Other overlaps are allowed.

If you're interested in invalids for a given range (including recurring occurrences), you can use the `getInvalids` function.

- **Want to prevent double booking?** [Learn how to manage event overlaps &#8594;](https://demo.mobiscroll.com/react/scheduler/prevent-double-booking-events#)

## Related demos

- [Learn how to manage event overlaps &#8594;](https://demo.mobiscroll.com/react/scheduler/prevent-double-booking-events#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }`. Enable `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`. The first one also lets users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- Set `invalidateEvent: 'strict'` (this is also the default): a new, moved or resized event can't overlap an invalid range at all. With `'start-end'`, only the start and the end of such an event have to be outside of the invalid ranges. The events in the data are not checked.
- Load the events once, from `https://node.mobiscroll.com/trial/workday-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- Pass an `invalid` array with four recurring ranges:
- Weekends: `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`
- Lunch break: `{ start: '12:00', end: '13:00', title: 'Lunch break', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`
- Before-hours: `{ start: '00:00', end: '08:00', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`
- After-hours: `{ start: '17:00', end: '23:59', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`
- `onEventCreateFailed` fires when a create is blocked by an invalid range; `onEventUpdateFailed` fires when a move/resize is blocked. The calendar rejects the action by itself. Tell the user why with a toast.
- Keep the text of the toast in state. `onEventCreateFailed` sets it to `"Can't create event on this date"`, `onEventUpdateFailed` to `"Can't add event on this date"`. Each of them also sets a second state that opens the toast.
- Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, Sunday to Saturday. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day row** The dedicated row for all-day events stays fixed above the time grid. The data has no all-day events, so it is empty at the start.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Invalid days** Weekends are disabled with a recurring invalid rule, in the time grid and in the all-day row.
- **Invalid hours** Additional recurring invalid ranges disable weekday lunch breaks from 12 PM to 1 PM, and the time outside of the working hours: before 8 AM and after 5 PM.
- **Disabled cell styling** Invalid cells use a gray background to indicate that events cannot be created there. The lunch breaks also have a `Lunch break` title.
- **Validation mode** The demo sets the strict mode: a new, moved or resized event cannot overlap invalid ranges at all. The loaded events are not checked, so they can stand over a disabled range.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Event interaction** Hovering over an event highlights it and shows resize handles for changing its duration. It can be dragged to another time.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key then deletes it at once, without a question.
- **Event creation** Clicking and dragging on the time grid creates a new event with the title `New event`. A double click creates none.
- **Blocked actions** When a new event would overlap a disabled range, it isn't created, and a toast at the bottom center of the page says `Can't create event on this date`. When an event is dropped on a disabled range, or resized into one, it goes back to where it was, and the toast says `Can't add event on this date`.
- **All-day events on weekdays** The disabled hours don't block the all-day row: from Monday to Friday, an all-day event can still be created there by dragging.

## Best for

- **Booking and availability rules** Useful when specific days or time ranges must remain unavailable for booking, scheduling, or reservation creation.
- **Office closures and non-working time** A good fit for workflows where weekends, holidays, lunch breaks, or blackout periods should not accept new events.
- **Operational scheduling** Works well for teams that need to enforce scheduling restrictions while still showing existing events in context.
