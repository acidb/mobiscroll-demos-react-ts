To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/prevent-double-booking-events#).

## Demo description

Sometimes it is necessary to guarantee that events don't overlap - eg. when scheduling workorders, interacting with a work calendar.
You can reject the updates or additions and let the user know about it.

The event overlap can be turned on/off on an event basis, per resource or globally on the instance.

- On an [event](https://demo.mobiscroll.com/react/scheduler/event-data-structure#) basis - by setting the `overlap` property to `false` the specified event cannot overlap.
- Per [resource](https://demo.mobiscroll.com/react/scheduler/resource-data-structure#) - by setting the `eventOverlap` property to `false` the events in the specified resource cannot overlap.
- Globally on the instance - by setting `eventOverlap` option to `false` overlap is disbled globally.

If set to `false`, the [resource](https://demo.mobiscroll.com/react/scheduler/resource-data-structure#) and the [event](https://demo.mobiscroll.com/react/scheduler/event-data-structure#) settings have precedence over the global calendar  `eventOverlap` option.

Give feedback to the user - optionally, a toast can be displayed to explain why an event cannot be dropped, moved or created. For this we can use the `onEventCreateFailed` and `onEventUpdateFailed` lifecycle events.

- **Looking to implement time off or block out ranges?** [Learn how to add lunch breaks, working hours and disable weekends &#8594;](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#)

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`. Set `eventOverlap: true` globally (this is also the default), so overlap is permitted; individual events and resources selectively restrict it.
- Define 4 resources in the `resources` option, with `id` (1 to 4) and `name`. Resource 4 has `eventOverlap: false` — no event on this resource may overlap with another, regardless of per-event settings.
- Add 6 events for today to the `data` option, using `new Date(y, m, d, hour)`: "Event 1" (11–13) and "Event 2 (no event overlap)" (16–17) on Resource 1, "Event 3" (14–16) and "Event 4 (no event overlap)" (8–10) on Resource 2, "Event 5" (10–13) on Resource 3, "Event 6" (11–16) on Resource 4. Two events carry `overlap: false`, the two that say "no event overlap" in their title; the rest can overlap freely unless their resource blocks it.
- Enable all interactions: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`. The first two also let users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- Handle both `onEventCreateFailed` and `onEventUpdateFailed` to react to a blocked overlap. The calendar automatically rejects and reverts the action.
- Handle `onEventCreateFailed` and `onEventUpdateFailed` with the same function: it sets a state that opens the toast.
- Render a `Toast` next to the calendar with `message` (`"Make sure not to double book"`), `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- **Precedence**: per-event `overlap: false` and per-resource `eventOverlap: false` both override a global `eventOverlap: true`. It doesn't work the other way round: with a global `eventOverlap: false`, nothing can overlap.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop day scheduler with date navigation, multiple resources, and a vertically scrollable time grid for the selected day.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Day header** The short weekday name and the selected date are shown below the main navigation.
- **Resource strip** Four resources are displayed across the scheduler: Resource 1, Resource 2, Resource 3, and Resource 4 - no event overlap allowed.
- **Event-level restrictions** Resource 1 and Resource 2 contain events with per-event overlap restrictions. The events titled `Event 2 (no event overlap)` on Resource 1 and `Event 4 (no event overlap)` on Resource 2 have `overlap: false`, meaning those specific events cannot overlap with any other event. Other events on the same resources can still overlap.
- **Resource-level restrictions** Resource 4 - no event overlap allowed has `eventOverlap: false`, which applies a no-overlap rule to every event on that resource.
- **No global restriction** The calendar itself allows overlaps (`eventOverlap: true`), so events can overlap on Resource 3, and on Resources 1 and 2 around the other events. They are then placed side by side.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected day. It opens at the current time.
- **Current time** A horizontal blue line marks the current time across the scheduler, and the time stands at its left end.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Timed events** Events are displayed as blue cards with the event title, and the exact start and end time below it. In the iOS and Windows themes they are light blue, with a blue left stripe.
- **Event interaction** Hovering over an event highlights it and shows resize handles for changing its duration. It can be dragged to another time or resource.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key then deletes it at once, without a question.
- **Event creation** Double-clicking the time grid or clicking and dragging on it creates a new event with the title `New event`.
- **Feedback** When a user tries to create an event over a restricted one, or to drop or resize an event there, a `Make sure not to double book` toast appears at the bottom center of the page, and nothing changes.

## Best for

- **Work orders and field service** Preventing technicians, crews, or jobs from being booked into the same time slot.
- **Availability-sensitive booking** Handling internal planning or booking workflows where double booking must be prevented for specific events, resources, or the entire calendar.
- **Shared resource scheduling** Managing rooms, equipment, vehicles, or other resources that can only be assigned to one event at a time.
- **Interactive planning tools** Giving users immediate feedback when an action would create a scheduling conflict.
- **Mixed scheduling policies** Combining global, resource-level, and event-level overlap rules within the same scheduler.
