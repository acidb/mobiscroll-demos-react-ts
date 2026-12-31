To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/prevent-double-booking-events#).

## Demo description

Sometimes it is necessary to guarantee that events don't overlap - eg. when scheduling workorders, interacting with a work calendar.
You can reject the updates or additions and let the user know about it.

The event overlap can be turned on/off on an event basis, per resource or globally on the instance.

- On an [event](https://demo.mobiscroll.com/react/timeline/event-data-structure#) basis - by setting the `overlap` property to `false` the specified event cannot overlap.
- Per [resource](https://demo.mobiscroll.com/react/timeline/resource-data-structure#) - by setting the `eventOverlap` property to `false` the events in the specified resource cannot overlap.
- Globally on the instance - by setting `eventOverlap` option to `false` overlap is disbled globally.

If set to `false`, the [resource](https://demo.mobiscroll.com/react/timeline/resource-data-structure#) and the [event](https://demo.mobiscroll.com/react/timeline/event-data-structure#) settings have precedence over the global calendar  `eventOverlap` option.

Give feedback to the user - optionally, a toast can be displayed to explain why an event cannot be dropped, moved or created. For this we can use the `onEventCreateFailed` and `onEventUpdateFailed` lifecycle events.

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day view.
- Set `eventOverlap: true` globally (this is also the default), so overlap is permitted; individual events and resources selectively restrict it.
- Define 4 resources in the `resources` option, with `id` (1 to 4) and `name`. Resources 1–3 have no overlap restriction at the resource level. Resource 4 has `eventOverlap: false` — no event on this resource may overlap with another, regardless of per-event settings.
- Add 6 events to the `data` option (all `new Date(y, m, d, hour)` for today): "Event 1" (11–13) and "Event 2 (no event overlap)" (16–17) on Resource 1, "Event 3" (14–16) and "Event 4 (no event overlap)" (8–10) on Resource 2, "Event 5" (10–13) on Resource 3, "Event 6" (11–16) on Resource 4. Two events carry `overlap: false` to restrict them individually: the two that say "no event overlap" in their title. The remaining events have no `overlap` property.
- Enable all interactions: `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`. The first two also let users delete the selected event with the Delete or Backspace key; `eventDelete: false` turns that off.
- `onEventCreateFailed` fires when a new event (click/drag-to-create) would violate the overlap rule; `onEventUpdateFailed` fires when a drag or resize would cause overlap. In both cases the calendar automatically rejects and reverts the action — no manual revert is needed.
- Handle `onEventCreateFailed` and `onEventUpdateFailed` with the same function: it sets a state that opens the toast.
- Render a `Toast` next to the calendar with `message` (`"Make sure not to double book"`), `isOpen` and `onClose`. In `onClose`, set the open state back to `false`, or the next message doesn't show.
- **Precedence**: per-event `overlap: false` and per-resource `eventOverlap: false` both override a global `eventOverlap: true`. It doesn't work the other way round: with a global `eventOverlap: false`, nothing can overlap.
- The timeline fills the height that it gets, and its rows share it. When the rows don't fit, they scroll inside it, and the header stays in place. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the timeline is only as high as its rows.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Day view** The strip below the header shows the selected day, with the current date highlighted. The timeline displays 24 hourly columns, from 12 AM to 11 PM, and opens at the current time.
- **Current time** A vertical blue line marks the current time, and the time stands above it in the header.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Resources** Four resources are displayed: Resource 1, Resource 2, Resource 3, and Resource 4 - no event overlap allowed.
- **Event-level restrictions** Resource 1 and Resource 2 contain events with per-event overlap restrictions. The events titled `Event 2 (no event overlap)` on Resource 1 and `Event 4 (no event overlap)` on Resource 2 have `overlap: false`, meaning those specific events cannot overlap with any other event. Other events on the same resources can still overlap.
- **Resource-level restrictions** Resource 4 - no event overlap allowed has `eventOverlap: false`, which applies a no-overlap rule to every event on that resource.
- **No global restriction** The calendar itself allows overlaps (`eventOverlap: true`), so events can overlap on Resource 3, and on Resources 1 and 2 around the other events.
- **Feedback** When a user tries to create an event over a restricted one, or to drop or resize an event there, a `Make sure not to double book` toast appears at the bottom center of the page, and nothing changes.
- **Event cards** Events are shown as blue cards with the event title, and the exact start and end time below it. In the iOS and Windows themes they are light blue, with a blue left stripe.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Hovering over an event highlights it and shows resize handles for changing its duration. It can be dragged to another time or resource.
- **Event selection** Clicking an event selects and highlights it. The Delete or Backspace key then deletes it at once, without a question.
- **Event creation** New events, with the title `New event`, can be created by double-clicking the timeline or by clicking and dragging across a time range.
- **Scrolling** The timeline scrolls horizontally through the hours, and vertically when the rows don't fit.

## Best for

- **Work orders and field service** Preventing technicians, crews, or jobs from being booked into the same time slot.
- **Availability-sensitive booking** Handling internal planning or booking workflows where double booking must be prevented for specific events, resources, or the entire calendar.
- **Shared resource scheduling** Managing rooms, equipment, vehicles, or other resources that can only be assigned to one event at a time.
- **Interactive planning tools** Giving users immediate feedback when an action would create a scheduling conflict.
- **Mixed scheduling policies** Combining global, resource-level, and event-level overlap rules within the same timeline.
