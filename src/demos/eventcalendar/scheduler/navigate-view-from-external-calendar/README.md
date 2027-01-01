To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/navigate-view-from-external-calendar#).

## Demo description

This example demonstrates how the Scheduler can be navigated externally. Here we have a two-pane layout with a Datepicker on the left and a Scheduler on the right. Changing the date on the Datepicker will trigger the date change on the Scheduler.

The Datepicker updates the `selectedDate` option of the Scheduler in its `onChange` event, while the Scheduler updates the datepicker value from its `onSelectedDateChange` event.

## Implementation instructions

- Use `view: { scheduler: { type: 'day' } }`.
- Put two panes next to each other: a `div` with the class `mds-external-nav-scheduler` and `mbsc-flex` around a `div` with the class `mds-external-nav-dp` for the date picker, and a `div` with the classes `mds-external-nav-ec` and `mbsc-flex-1-1` for the calendar. The date picker keeps its own width, about 280 pixels, and the calendar takes the rest.
- The CSS of the layout: `.mds-external-nav-scheduler { height: 100%; }`, `.mds-external-nav-dp .mbsc-datepicker-inline { height: auto; }`, and `.mds-external-nav-ec { border-left: 1px solid #ccc; }`. With `@media screen and (max-width: 700px) { .mds-external-nav-scheduler { display: block; } }`, the panes stand below each other on small screens.
- `height: 100%` works only when every element around the layout has a height, too. Without a height, the scheduler shows all 24 hours below each other, and the page scrolls.
- The date picker needs only `display: 'inline'`, which shows its calendar on the page, without an input. Both components work with the same selected date.
- Keep the date in state, starting with `new Date()`. Pass it to the `value` of the `Datepicker` and to the `selectedDate` of the `Eventcalendar`. Set it from `args.value` in `onChange` of the date picker, when there is a value, and from `args.date` in `onSelectedDateChange` of the calendar.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- This demo shows external navigation between an inline Datepicker and a daily Scheduler view in a two-pane desktop layout.
- **Layout** The Datepicker is displayed in a left sidebar, while the daily Scheduler fills the main area on the right. On screens up to 700 pixels wide, the Datepicker stands above the Scheduler.
- **External navigation** Selecting a date in the Datepicker navigates the Scheduler to the selected date. When the Scheduler moves to another day, the Datepicker selects that day.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day.
- **Week view** The week strip below the header shows the surrounding dates for quick day switching. Dates highlight on hover, and the selected day is marked: with a blue circle in the iOS and Material themes, with a blue line above it in the Windows theme.
- **All-day events** All-day events are displayed in a dedicated row above the time grid.
- **Time grid** The scheduler below the all-day row shows the hours of the selected day. When its height is limited, it scrolls vertically, and the strip and the all-day row stay in place.
- **Event rendering** Events appear as colored cards with the event title and, below it, the exact start and end time. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interactions** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Current time** When the current date is shown, a blue line across the scheduler indicates the current time.

## Best for

- **External calendar controls** Apps where users navigate the Scheduler from a separate calendar control.
- **Desktop scheduling layouts** Interfaces that use a two-pane layout to keep date navigation and the daily schedule visible at the same time.
- **Selection-driven workflows** Scheduling and planning experiences that need clear hover, selection, and active-event states while users browse the calendar.
- **Custom navigation patterns** Products that need to keep multiple calendar components in sync when the visible date changes.
