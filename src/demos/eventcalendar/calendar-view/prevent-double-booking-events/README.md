To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/prevent-double-booking-events#).

## Demo description

Sometimes it is necessary to guarantee that events don't overlap - eg. when scheduling workorders, interacting with a work calendar.
You can reject the updates or additions and let the user know about it.

The event overlap can be turned on/off on an event basis or globally on the instance.

- On an [event](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#) basis - by setting the `overlap` property to `false` the specified event cannot overlap.
- Globally on the instance - by setting `eventOverlap` option to `false` overlap is disbled globally.

If set to `false`, the [event](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#) settings have precedence over the global calendar  `eventOverlap` option.

Give feedback to the user - optionally, a toast can be displayed to explain why an event cannot be dropped, moved or created. For this we can use the `onEventCreateFailed` and `onEventUpdateFailed` lifecycle events.

- **Looking to implement time off or block out ranges?** [Learn how to add lunch breaks, working hours and disable weekends &#8594;](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#)

## Implementation instructions

- Set `view: { calendar: { type: 'month', labels: 'all' } }`. Enable `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true` so users can create and edit events interactively. `clickToCreate` and `dragToCreate` also let users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- Set `exclusiveEndDates: true`, so that events touching at a boundary are not treated as overlapping. The events of the demo end at midnight: without this option, an event that ends at midnight couldn't stand right before an event that starts at that moment.
- Set `eventOverlap: false` on the calendar to prevent any two events from overlapping across the whole instance. To prevent a specific event from overlapping regardless of the global setting, set `overlap: false` directly on that event data object.
- Pass four events as `data`, with dates counted from today, each starting and ending at midnight: "Event 1" from 3 days before today to the day before today, "Event 2 (no event overlap)" from today to 2 days later, "Event 3" from 3 to 5 days later, "Event 4 (no event overlap)" from 5 to 7 days later. Event 2 and Event 4 have `overlap: false`.
- `onEventCreateFailed` and `onEventUpdateFailed` fire whenever the calendar blocks a creation, or a move or resize, due to an overlap. The calendar puts the event back by itself. Show the same toast in both.
- Handle `onEventCreateFailed` and `onEventUpdateFailed` with the same function: it sets a state that opens the toast.
- Render a `Toast` next to the calendar with `message` (`"Make sure not to double book"`), `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- The calendar fills the height that it gets, and its weeks share it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the weeks keep their minimum height.

## What this demo shows

- A desktop month view event calendar where events can't overlap each other.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right. The arrows are blue in the iOS theme.
- **Month grid** Day cells display events. The demo has four blue events around the current day, each of them two days long, with a free day between the first three. Each label has the event title and, at its end, the end time (`end 11:59 PM`). In the iOS and Windows themes the background is a paler blue, with a blue line on the left.
- **Event interaction** Hovering over an event label highlights it and shows resize handles on both sides, indicating that the event can be resized by clicking and dragging. An event can also be dragged to another day.
- **Event selection** Clicking an event label selects and highlights it. The Delete or Backspace key then deletes the event at once, without a question.
- **Overlap prevention** No event can be created on, moved to, or resized over a day that already has an event.
- **Per-event setting** The events titled `Event 2 (no event overlap)` and `Event 4 (no event overlap)` also carry the setting on their own. They would block their days even if overlap were allowed for the rest of the calendar.
- **Feedback** When a user tries to create an event on an occupied day, or to move or resize one onto it, a `Make sure not to double book` toast appears at the bottom center of the page, and nothing changes.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Event creation** Double-clicking or clicking and dragging on the empty area of a day cell creates a new event.

## Best for

- **Work orders and field service** Preventing technicians, crews, or jobs from being booked into the same days when overlap is not allowed.
- **Availability-sensitive booking** Handling internal planning or booking flows where double booking needs to be blocked for some events or for the whole calendar.
- **Interactive planning UIs** Showing users immediately when an event cannot be created because it would overbook the selected date.
