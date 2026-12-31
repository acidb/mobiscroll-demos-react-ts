To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/load-inline-data#).

## Demo description

What is an agenda without any events in it? To populate it with events all you have to do is pass the event array to the data option.

In a real-world scenario you would probably [load the events from a remote resource](https://demo.mobiscroll.com/react/agenda/load-events-from-remote-api#) or, even better, [load them on demand](https://demo.mobiscroll.com/react/agenda/load-events-on-demand#). However the point of this example is to understand how easy it is to add events to the agenda.

- **Do you want to learn about the event data structure?** [See how the event object is built →](https://demo.mobiscroll.com/react/agenda/event-data-structure#)

## Related demos

- [See how the event object is built →](https://demo.mobiscroll.com/react/agenda/event-data-structure#)

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`. Pass a static event array directly to the `data` option — no remote loading.
- The array demonstrates the three main event types in one place. Each event has a `title` and a `color`.
- **Timed events**: `start` and `end` set to specific times, calculated from the current date, so that the demo always shows events around today: for example today from 08:00 to 09:00 (`Product team mtg.`), tomorrow from 07:00 to 08:00 (`Green box to post office`), or from today at 09:00 to three days later at 18:00 (`Business of Software Conference`).
- **All-day multi-day events**: `allDay: true` with `start`/`end` as the first and the last day, without a time: for example from the 10th to the 15th of the current month (`Sam OFF`).
- **Recurring events**: `recurring: { repeat: 'yearly', month: ..., day: ... }` for annual events; `recurring: { repeat: 'weekly', weekDays: 'WE' }` for weekly events. Recurring events have no `start`/`end` — only the `recurring` rule and `allDay: true`. The `month` counts from 1: `12` is December.
- The calendar fills the height that it gets and scrolls inside it.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Events appear as agenda cards with a colored strip on the left and the event title next to it. Start and end times are stacked on the right side of timed events. All-day events show the all-day label on the right. A timed event over several days shows its start time on the first day, the all-day label on the days between, and `End` with the end time on the last day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Monthly event overview** Showing a full month of events in a compact agenda layout.
