To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/display-multiple-days-weeks#).

## Demo description

The scheduler has three types: `day`, `week` and `month`. Use the `size` property of the configuration object to set the length of the range.

Multiples of days, weeks and months are supported. The reference date, controlled through the `refDate` option, is today by default, but it can be set to any date, like the first day of the month, or the first day of the year. The `refDate` serves as the start of the reference range. From that point on you can navigate forward and backward.

A couple of examples:

- **Rolling two weeks** - use `type: 'day'` and `size: 14`
- **Rolling ten days** - use `type: 'day'` and `size: 10`
- **Two weeks (starting with Sun/Mon)** - use `type: 'week'` and `size: 2`
- **Quarter view, starting from January** - use `type: 'month'` and `size: 3` with `refDate: '2021-01-01'`
- **Rolling three months** - use `type: 'month'` and `size: 3`
- **Year view** - use `type: 'month'` and `size: 12` with `refDate: '2021-01-01'`

## Implementation instructions

- Use `view: { scheduler: { type: 'week', size: 2 } }` — a two-week scheduler, which starts with the first day of the current week. The `size` property multiplies the base `type` unit: `type: 'day'` + `size: 14` = 14 days starting today, `type: 'month'` + `size: 3` = three months starting with the current month.
- `refDate` sets the reference point from which the pages are calculated. The demo doesn't set it, so it is today: the first page is the one with the current date, and the arrows move from there in steps of the whole range. With `type: 'day'` the pages start exactly at the reference date, with `'week'` and `'month'` at the start of its week or month.
- Set `refDate` to a fixed date to keep the pages on calendar boundaries. For example, `type: 'month'` + `size: 3` with `refDate: '2024-01-01'` always shows full quarters. The calendar still opens on the page with the current date: `refDate` doesn't navigate.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop scheduler layout that shows two weeks at once: the current week and the next one, with their date range in the header, a fixed all-day row below the days, and a vertically scrollable time grid.
- **Header navigation** The date range on the left, such as `Dec 27, 2026 - Jan 9, 2027`, opens a small calendar for picking another date. The previous and next arrows on the right move by two weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Custom range view** The fixed strip below the header displays the 14 days of the range. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Horizontal scrolling** Where the 14 day columns don't fit, the scheduler scrolls horizontally as well. It opens with the current day in view.
- **All-day events** All-day events appear in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler grid shows the 24 hours of the days and scrolls vertically. It opens at the current time.
- **Timed events** Timed events are displayed in the scheduler grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Events over several days** A timed event over several days shows only its start time on the first day, `All-day` on the days between, and only its end time on the last day.
- **Event overlapping** Overlapping events are displayed side by side so every event remains visible.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Event planning** Planning projects, releases, or roadmaps that span multiple weeks or months.
- **Team management** Managing teams that need visibility into schedules beyond a single week.
- **Planning ahead** Pages where the next week has to be seen together with the current one.
- **Busy periods** Comparing how full the days are across a larger date range.
