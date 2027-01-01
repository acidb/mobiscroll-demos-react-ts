To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/navigate-from-external-calendar#).

## Demo description

This example demonstrates how the Agenda can be navigated externally. Here we have a two-pane layout with a Datepicker on the left and an Agenda on the right. Changing the date on the Datepicker will trigger the date change on the Agenda.

The Datepicker updates the `selectedDate` option of the Agenda in its `onChange` event, while the Agenda updates the datepicker value from its `onSelectedDateChange` event.

## Implementation instructions

- Use `view: { agenda: { type: 'day' } }`.
- Put two panes next to each other: a `div` with the class `mds-external-nav-agenda` and `mbsc-flex` around a `div` with the class `mds-external-nav-dp` for the date picker, and a `div` with the classes `mds-external-nav-ec` and `mbsc-flex-1-1` for the calendar. The date picker keeps its own width, about 280 pixels, and the calendar takes the rest.
- The CSS of the layout: `.mds-external-nav-agenda { height: 100%; }`, `.mds-external-nav-dp .mbsc-datepicker-inline { height: auto; }`, and `.mds-external-nav-ec { border-left: 1px solid #ccc; }`. With `@media screen and (max-width: 700px) { .mds-external-nav-agenda { display: block; } }`, the panes stand below each other on small screens.
- `height: 100%` works only when every element around the layout has a height, too. Without a height, the agenda is as tall as its events, and the page scrolls.
- The date picker needs only `display: 'inline'`, which shows its calendar on the page, without an input. Both components work with the same selected date.
- Keep the date in state, starting with `new Date()`. Pass it to the `value` of the `Datepicker` and to the `selectedDate` of the `Eventcalendar`. Set it from `args.value` in `onChange` of the date picker, when there is a value, and from `args.date` in `onSelectedDateChange` of the calendar.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- This demo shows external navigation between a date picker and a daily agenda view in a two-pane desktop layout.
- **Layout** The date picker is displayed in a separate pane on the left, while the agenda day view fills the right side. On screens up to 700 pixels wide, the date picker stands above the agenda.
- **External navigation** Selecting a date in the date picker shows the events of that date in the agenda. When the agenda moves to another day, the date picker selects that day.
- **Header navigation** The date label in the top left of the agenda opens date navigation. The previous and next arrows and the Today button on the right move between days and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected day.
- **Events** Each event is an agenda card with its color at the left edge: a strip in the iOS and Windows themes, a dot in the Material theme. In the iOS and Material themes, the title stands next to it, and the start and end times are on the right side: stacked in the iOS theme, in one line in the Material theme. In the Windows theme, the times stand before the title. All-day events show the all-day label instead of the times. A timed event over several days shows its start time on the first day, and `End` with the end time on the last day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Date picker header** The date picker shows its own month and year with previous and next arrows. They change only the month of the date picker, not the day of the agenda.

## Best for

- **External calendar controls** Apps where users need to navigate the agenda from a secondary navigation surface.
- **Desktop scheduling layouts** Interfaces that use a two-pane layout to keep date navigation and event overview visible at the same time.
- **Selection-driven workflows** Scheduling and planning experiences where users need clear hover, selection, and active-event states while browsing the calendar.
- **Custom navigation patterns** Products that need to keep multiple calendar-related components in sync when the visible date changes.
