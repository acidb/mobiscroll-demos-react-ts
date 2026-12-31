To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/disable-all-day-events#).

## Demo description

Hide the all-day events section of the scheduler by setting the `allDay` property under the `view.scheduler` option.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false } }` — setting `allDay: false` hides the all-day events row entirely. All-day events in the data are not shown then, so use it where all events have a time.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip and a vertically scrollable time grid for the selected week. There is no all-day row between them.
- **All-day visibility** The all-day section is turned off. The data also has all-day events, such as holidays and birthdays: they don't appear anywhere.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week strip** The fixed strip below the header displays the days of the selected week, Sunday to Saturday. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Shift and appointment planning** Planning scenarios where only timed appointments and shifts are relevant.
- **Service scheduling** Service scheduling applications such as healthcare, field service, or consultations where all events have a specific start and end time.
- **Booking and reservation systems** Booking and reservation systems that do not support all-day appointments.
