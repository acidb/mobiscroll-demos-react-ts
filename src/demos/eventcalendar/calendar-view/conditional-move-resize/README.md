To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/conditional-move-resize-drag-drop-fixed-event-length-fixed-to-resource#).

## Demo description

The drag & drop interactions can be fine-tuned depending on the requirements and situations. Maybe controlled by roles, event types or resources, the move and resize can be turned on globally on the instance, and turned off on an event basis.

- **Events can be fixed in length (cannot be resized)** - by setting  `dragToResize` option to `false` the events cannot be resized.
- **Events can be fixed in time (cannot be moved)** - by setting `dragInTime` option to `false` the events cannot be moved in time. Take in consideration that `dragToMove` must be set to `true`

To control this on an event basis, allow the interaction on the calendar and set [the appropriate property](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#) of the event to `false`.

## Implementation instructions

- Set `view: { calendar: { type: 'month' } }`. Enable `dragToMove: true` and `dragToResize: true` at the calendar level to allow moving and resizing by default across all events.
- Define 5 events with `title`, `color`, `start` and `end`, with dates relative to the current day: Event 1 (`cyan`) from 6 to 5 days ago, Event 2 (`blue`) from 4 days ago to yesterday, Event 3 (`brown`) from today to 3 days later, Event 4 (`teal`) from 3 to 4 days later, Event 5 (`yellow`) from 5 to 6 days later.
- To prevent an individual event from being moved in time, set `dragInTime: false` on the event data object — the event can still be resized. In the demo this is Event 2, with the title "Event 2 (cannot be moved in time)".
- To prevent an individual event from being resized, set `resize: false` on the event data object — the event can still be moved. In the demo this is Event 3, with the title "Event 3 (cannot be resized)".
- Allow an interaction on the calendar, and take it away on single events: a `false` blocks it wherever it stands, and a `true` on an event doesn't bring back what the calendar forbids.
- To apply restrictions globally, set `dragToResize: false` on the calendar to block resizing for all events, or set `dragInTime: false` on the calendar to block time-based moving for all events. When using `dragInTime: false` globally, `dragToMove` must remain `true`. The demo doesn't use these two.
- The calendar fills the height that it gets, and the height of the cells decides how many labels fit into a day. Give every element around the calendar, up to the page, a height, for example `height: 100%`.

## What this demo shows

- A desktop month view event calendar is displayed with event labels rendered inside the day cells.
- **Month grid** Day cells display five events, `Event 1` to `Event 5`, around the current day. Each label has a colored line on the left, a background in a light shade of the same color, the event title, and an `end` value that shows the event end time. In the Material theme a small dot takes the place of the line, and the background has the full color.
- **Per-event permissions** The blue `Event 2 (cannot be moved in time)` can be resized but cannot be moved in time.
- **Per-event permissions** The brown `Event 3 (cannot be resized)` can be moved in time but cannot be resized.
- **No restrictions** `Event 1`, `Event 4` and `Event 5` can be moved and resized.
- **Event interaction** Hovering over or selecting an event label highlights it and shows resize handles on both ends (except where resizing is disabled), indicating that the event can be resized by clicking and dragging.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The visible month can be changed by clicking and dragging the calendar left or right.
- **Calendar header** The header shows the current month and year on the left, and month navigation arrows with a `Today` button between them on the right, blue in the iOS theme.

## Best for

- **Mixed editing rules** Calendars where some events can be moved, some can be resized, and others need to stay fixed in one dimension.
- **Event-type restrictions** Scheduling setups where different event categories need different drag and drop behavior.
- **Role- or policy-driven control** Use cases where interaction rules depend on business logic, permissions, or approval requirements.
