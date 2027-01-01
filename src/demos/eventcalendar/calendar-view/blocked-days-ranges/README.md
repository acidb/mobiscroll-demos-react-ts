To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/blocked-days-ranges#).

## Demo description

Entire days and ranges can be blocked out to manage event creation and editing more efficiently.

To disable specific or recurring days you can pass an array to the `invalid` option. A couple of examples:

- To disable weekends, use the [recurring object](https://demo.mobiscroll.com/react/eventcalendar/recurring-events#) - `recurring: { repeat: 'weekly', weekDays: 'SA,SU' }`
- Disable a specific range - `{ allDay: true, start: new Date(2020, 11, 19), end: new Date(2020, 11, 20) }`

When dragging events onto disabled days, they will automatically be denied and `onEventCreateFailed` / `onEventUpdateFailed` events will be triggered, from which custom logic can be executed to show a toast or maybe a modal for data correction. The built-in logic of how the calendar handles validation on user interaction can be controlled through the `invalidateEvent` option:

- `'strict'` - Strict being the default, no event overlap is allowed with invalid ranges.
- `'start-end'` - With start-end validation the calendar checks if the start or end of the event coincides with any invalid range. Other overlaps are allowed.

If you're interested in invalids for a given range (including recurring occurrences), you can use the `getInvalids` function.

## Implementation instructions

- Set `view: { calendar: { labels: true } }`. Enable `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true` so users can create and edit events interactively. `dragToCreate: true` also lets users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- Pass an `invalid` array to block days. Use a recurring rule for recurring days — for example weekends: `{ recurring: { repeat: 'weekly', weekDays: 'SA,SU' } }`. Block specific date ranges with `{ allDay: true, start: '...', end: '...' }`: with `allDay: true`, the day of `end` is blocked too. The demo has two such ranges, from the 19th to the 20th and from the 26th to the 27th of the current month.
- Set `invalidateEvent` to control how strictly new, moved and resized events interact with invalid ranges: `'strict'` (the default, which the demo sets) blocks any overlap with an invalid range; `'start-end'` allows overlap but prevents the event start or end from landing on an invalid range. The events in the data are not checked.
- `onEventCreateFailed` fires when the calendar blocks a new event due to an invalid date, `onEventUpdateFailed` when it blocks a move or a resize. The calendar puts the event back by itself. Tell the user why with a toast.
- Keep the text of the toast in state. `onEventCreateFailed` sets it to `"Can't create event on this date"`, `onEventUpdateFailed` to `"Can't add event on this date"`. Each of them also sets a second state that opens the toast.
- Render a `Toast` next to the calendar with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- Load the events once, from `https://node.mobiscroll.com/trial/work-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets, and its weeks share it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the weeks keep their minimum height.

## What this demo shows

- A desktop month view event calendar shows a full month grid with event labels displayed directly inside the day cells.
- **Invalid days** Weekends are disabled through a recurring invalid rule. Two more ranges are disabled separately: the 19th and 20th, and the 26th and 27th of the current month.
- **Disabled cell styling** Invalid day cells have a gray background that indicates that events cannot be created on those days. Their day numbers are gray too.
- **Month grid** Day cells display the events. Each event label has the color of the event on the left (a line in the iOS theme, a dot in the Material theme), the event title, and the start time of the event on the right. In the Windows theme the start time stands before the title.
- **Existing events** Events that are already on a disabled day remain visible there.
- **Event interaction** Hovering over an event label highlights it and shows resize handles on both sides, indicating that the event can be resized by clicking and dragging. An event can also be dragged to another day.
- **Event selection** Clicking an event label selects and highlights it. The Delete or Backspace key then deletes the event at once, without a question.
- **Validation mode** The demo sets the strict mode: a new, moved or resized event cannot overlap invalid days at all. The loaded events are not checked, so they can stand on a disabled day.
- **Event creation** Clicking and dragging on the empty part of a day cell, or across several cells, creates a new all-day event with the title `New event`. A double click creates none.
- **Validation during creation** Dragging from a free day across a disabled one creates nothing, and a toast at the bottom center of the page says `Can't create event on this date`. A drag that starts on a disabled day creates nothing either, and shows no message.
- **Validation during editing** When an event is dropped on a disabled day, or resized over one, it goes back to where it was, and the toast says `Can't add event on this date`.
- **Day cell states** Hovering the cell of a free day highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background. A disabled day has no hover effect and can't be selected.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right. The arrows are blue in the iOS theme.

## Best for

- **Booking and availability rules** Useful when certain days must stay unavailable for booking, scheduling, or reservation creation.
- **Office closures and non-working days** A good fit for workflows where weekends, holidays, or blackout dates should not accept new events.
- **Operational scheduling** Works well for teams that need to enforce date-based scheduling restrictions while still allowing users to view existing events.
