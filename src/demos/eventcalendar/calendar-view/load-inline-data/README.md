To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/load-inline-data#).

## Demo description

What is an event calendar without any events in it? To populate it with events all you have to do is pass the event array to the `data` option.

In a real-world scenario you would probably [load the events from a remote resource](https://demo.mobiscroll.com/react/eventcalendar/load-events-from-remote-api#) or, even better, [load them on demand](https://demo.mobiscroll.com/react/eventcalendar/load-events-on-demand#). However the point of this example is to understand how easy it is to add events to the event calendar.

- **Do you want to learn about the event data structure?** [See how the event object is built &#8594;](https://demo.mobiscroll.com/react/eventcalendar/event-data-structure#)

## Implementation instructions

- Use `view: { calendar: { labels: true } }`.
- Define a static event array and pass it directly to the `data` option — no remote fetch. Include a variety of event shapes: timed events (`start`, `end`, `title`, `color`), multi-day events, all-day events (`allDay: true`), and recurring events (e.g., `{ recurring: { repeat: 'yearly', month: 12, day: 25 }, allDay: true, title: 'Christmas Day', color: '#ff0066' }`).
- Calculate the dates of most events from the current date, so that events always land near the current month regardless of when the demo is opened: for example today from 08:00 to 09:00 (`Product team mtg.`), from today at 09:00 to three days later at 18:00 (`Business of Software Conference`), or all-day from the 10th to the 15th of the current month (`Sam OFF`).
- No change of `data` or async loading is needed after the calendar is created — the event array is fully static.
- The calendar fills the height that it gets. The height decides how many labels fit into a day cell before the `X more` link appears.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A month view event calendar with event labels in the day cells.
- **Month grid** Days with events display event labels directly in the month cells with different visual styles based on the event type or event data.
- **Overflow handling** The number of visible event labels depends on the available height in each day cell. Additional events are collapsed behind an `X more` link.
- **Popover** Clicking the `X more` link opens a popover that shows all events of that day, also those that are visible in the cell.
- **Event interaction** Hovering over or selecting an event label highlights it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** You can move between months by clicking and dragging the calendar left or right.
- **Calendar header** The header shows the current month and year on the left, and blue month navigation arrows with a `Today` button (for jumping back to the current date) between them on the right.

## Best for

- **Monthly event overview** Showing a full month of events in a compact calendar layout.
