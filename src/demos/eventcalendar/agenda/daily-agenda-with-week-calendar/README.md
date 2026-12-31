To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/daily-agenda-with-week-calendar#).

## Demo description

With the agenda you can list out events for any range grouped by days. Use it as a stand alone UI component or combine it with a [calendar week view](https://demo.mobiscroll.com/react/eventcalendar/month-week-view#) to make navigation easier.

You can add the components - like the calendar and agenda - and configure them in the `view` option.

With the [swipe](https://mobiscroll.com/docs/react/eventcalendar/agenda#view-agenda-swipe) property of the agenda view set to `true`, the daily agenda can be swiped left or right on touch devices. The swipe selects the previous or next day, and the week calendar goes to the previous or next week when needed.

- **Interested to learn about the calendar view?** [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/#)

## Related demos

- [Check out the event calendar →](https://demo.mobiscroll.com/react/eventcalendar/#)

## Implementation instructions

- Use `view: { calendar: { type: 'week' }, agenda: { type: 'day', swipe: true } }` — the week calendar grid and the daily agenda list are rendered together as a single component; clicking a day in the calendar shows the events of that day in the agenda.
- `swipe: true` on the agenda view (new in 6.3.0, `false` by default) enables swiping between days on touch devices. With the calendar view it has effect only when the agenda shows one day or the same page as the calendar; the previous and next days are rendered during the swipe.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- In `onEventClick`, keep `args.event.title` in state, and open a `Toast` with it as the `message`. Its `isOpen` is a state too, which `onClose` sets back to `false`.

## What this demo shows

- Shows a mobile-friendly week calendar paired with a daily agenda list in a single view.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between weeks and jump back to the current date.
- **Week view** A week calendar is displayed at the top of the view.
- **Week navigation** The week strip can be changed by clicking and dragging left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default.
- **Event markers** Days with events show a small dot marker inside the day cell.
- **Agenda list** The area below the calendar lists events for the selected day.
- **Date selection** Selecting a day in the week calendar updates the agenda to show events for that date.
- **Swipe navigation** On touch devices, swiping the agenda left or right selects the previous or next day, and the week calendar follows to the previous or next week when needed.
- **Events** Events are displayed as agenda cards with a colored strip on the left, the event title next to it, and the start and end time stacked on the right. All-day events show the all-day label there.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it, then shows a toast message with the event title.

## Best for

- **Mobile agendas** Combining compact week navigation with a focused list of events for the selected day.
- **Daily schedules** Showing appointments, tasks, shifts, or bookings one day at a time while keeping nearby dates visible.
- **Personal planning** Letting users move quickly between days and review the events scheduled for each date.
- **Field or service teams** Supporting mobile-friendly daily schedules where users need fast access to the current week and selected day.
- **Booking and appointment apps** Displaying a selected day’s events below a week calendar without switching to a separate screen.
- **Lightweight planning views** Giving users a simple week-at-a-glance control with a detailed agenda below it.
