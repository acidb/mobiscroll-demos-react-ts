To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#).

## Demo description

Color the background of time ranges, or of whole days in the all-day row, with the `colors` option.
You can specify backgrounds as `exact dates`, `ranges` or set up `recurring rules`.
The `recurring` object works the [same way as for the events](https://demo.mobiscroll.com/react/scheduler/recurring-events#).
Optionally, you can specify a `title` as well, which will be displayed on the colored block.

Use the `onPageLoading` lifecycle event to color backgrounds at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/scheduler/event-hooks#) and places where to drop logic to customize the experience.

- **Want to use patterns as backgrounds and customize how the invalid cells look?** [Learn how to do it &#8594;](https://demo.mobiscroll.com/react/scheduler/colors-invalids-css-class#)

## Related demos

- [Learn how to do it &#8594;](https://demo.mobiscroll.com/react/scheduler/colors-invalids-css-class#)

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }` and pass an array to the `colors` option of the calendar. Each entry defines a background highlight for a date, time range, or recurring pattern. A color doesn't block anything: for that there is the `invalid` option.
- `start` / `end` (time range): use a time string like `'12:00'` together with `recurring` for a time slot that returns, or a full date and time for a one-off range. A range can go over midnight into the next day.
- `date` (one exact day) or `allDay: true` (with `start` and `end`, for one or more days): colors the cells of the all-day row, not the time grid. To color a day in the time grid, give a `start` and an `end` with times, for example from midnight to the next midnight.
- `background`: the color value, for example a hex color with an opacity at its end (`'#ffdbdb80'`).
- `title`: an optional label displayed on the colored block.
- `recurring`: the same structure as in event recurrence rules, for example `{ repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' }`.
- The lunch marker of the demo: `{ start: '12:00', end: '13:00', background: '#ffdbdb80', title: 'Lunch', recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' } }`.
- The other six entries are counted from today: the day 2 days ago with `date` (`#f3c3d480`); yesterday 7:00–14:00 (`#fde4c880`); tomorrow 12:00 to the next day 20:00 (`#d5f1ea80`); 6 days later 6:00–8:00 (`#d5eaf780`); 10 to 13 days later with `allDay: true` (`#e7ffe280`); 16 days later 10:00 to the next day 8:00 (`#fbedd080`).
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler layout with a fixed week strip at the top, a fixed all-day row below it, and a scrollable scheduler time grid for the selected week, where predefined cells have pale colored backgrounds behind the events.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week, Sunday to Saturday. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Colored time ranges** Predefined background colors mark specific time grid cells without blocking event labels: yesterday from 7 AM to 2 PM in pale orange, and tomorrow from 12 PM to 8 PM on the day after it in pale green.
- **Colored days** The day before yesterday is marked in pink. A color for a whole day shows in the all-day row only, not in the time grid.
- **Later colors** There are more colored ranges 6 days, 10 to 13 days, and 16 to 17 days after the current day. Move to the next weeks to see them.
- **Lunch marker** Weekdays from Monday to Friday show a pale red background from 12 PM to 1 PM, with a Lunch title in the top-left corner of the marked cell.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Recurring marked hours** Highlighting repeated time ranges such as lunch breaks, maintenance windows, or core working hours in a weekly scheduler.
- **Special dates and observances** Marking public holidays, company observances, or other notable dates directly in the scheduler background.
- **Scheduler overview screens** Adding background cues that help people scan important hours while keeping event cards visible and readable.
- **Availability context** Showing non-event time markers alongside scheduled events without turning those markers into regular event cards.
