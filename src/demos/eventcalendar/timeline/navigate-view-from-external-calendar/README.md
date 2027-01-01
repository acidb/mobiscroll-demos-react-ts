To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/navigate-view-from-external-calendar#).

## Demo description

This example demonstrates how the Timeline can be navigated externally. Here we have a two-pane layout with a Datepicker on the left and a Timeline on the right. Changing the date on the Datepicker will trigger the date change on the Timeline.

The Datepicker updates the `selectedDate` option of the Timeline in its `onChange` event, while the Timeline updates the datepicker value from its `onSelectedDateChange` event.

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }`, and 3 resources with `id`, `name`, and a named color: `1` Resource 1 (`red`), `2` Resource 2 (`orange`), and `3` Resource 3 (`blue`).
- Put two panes next to each other: a `div` with the class `mds-external-nav-timeline` and `mbsc-flex` around a `div` with the class `mds-external-nav-dp` for the date picker, and a `div` with the classes `mds-external-nav-ec` and `mbsc-flex-1-1` for the calendar. The date picker keeps its own width, about 280 pixels, and the calendar takes the rest.
- The CSS of the layout: `.mds-external-nav-timeline { height: 100%; }`, `.mds-external-nav-dp .mbsc-datepicker-inline { height: auto; }`, and `.mds-external-nav-ec { border-left: 1px solid #ccc; overflow: hidden; }`. With `@media screen and (max-width: 700px) { .mds-external-nav-timeline { display: block; } }`, the panes stand below each other on small screens. `overflow: hidden` keeps the wide timeline inside its pane, where it scrolls.
- `height: 100%` works only when every element around the layout has a height, too. Without a height, the timeline is as tall as its rows.
- The date picker needs only `display: 'inline'`, which shows its calendar on the page, without an input. Both components work with the same selected date.
- Keep the date in state, starting with `new Date()`. Pass it to the `value` of the `Datepicker` and to the `selectedDate` of the `Eventcalendar`. Set it from `args.value` in `onChange` of the date picker, when there is a value, and from `args.date` in `onSelectedDateChange` of the calendar.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/filter-resource-events/`. The answer is an array of events, which can be passed on as it is. The `resource` of an event is the id of its resource.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources are listed as rows on the left, next to a separate datepicker.
- **Layout** The datepicker is displayed in a left sidebar, while the daily timeline fills the main area on the right. On screens up to 700 pixels wide, the datepicker stands above the timeline.
- **External navigation** Selecting a date in the datepicker navigates the timeline to the selected date. When the timeline moves to another day, the datepicker selects that day.
- **Header navigation** The month and year label opens date navigation, while the previous and next arrows move between days and the Today button returns to the current date.
- **Day view** The strip below the header shows the selected day, highlighted when it is the current date. The timeline displays 24 hourly columns, from 12 AM to 11 PM.
- **Resources** Three resources, `Resource 1`, `Resource 2`, and `Resource 3`, are shown as separate timeline rows.
- **Current time** A vertical blue line with a time label marks the current time.
- **Event cards** Events are shown as cards in the color of their resource, with the title and, below it, the exact time range. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme. An all-day event fills the whole day.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the hours, and vertically when the rows don't fit.

## Best for

- **External calendar controls** Apps where users navigate the timeline from a separate calendar control.
- **Desktop timeline layouts** Interfaces that use a two-pane layout to keep date navigation and the daily timeline visible at the same time.
- **Selection-driven workflows** Scheduling and planning experiences that need clear hover, selection, and active-event states while users browse the calendar.
- **Custom navigation patterns** Products that need to keep multiple calendar components in sync when the visible date changes.
