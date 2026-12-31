To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/custom-range-view#).

## Demo description

The scheduler comes with [built-in support for day, week and month views](https://demo.mobiscroll.com/react/scheduler/display-multiple-days-weeks#). For those situations where a custom range makes more sense, it is possible to override the calendar navigation component with a [range picker](https://demo.mobiscroll.com/react/range/date-filtering-with-predefined-ranges#).

The calendar header can be easily customized and a two-way synchronization needs to be kept between the scheduler and range picker.

## Implementation instructions

- Use `view: { scheduler: { type: 'day', size: 14 } }`, a multi-day scheduler where `size` is the number of days shown at the same time. The initial value is 14; it is updated whenever the user selects a new range.
- The header has two parts: on the left the label of the visible range, which opens the range picker, and on the right a `div` with the class `md-custom-range-view-controls` around the previous button, the `Today` button, and the next button. Its CSS puts the three to the right end: `.md-custom-range-view-controls { display: flex; flex: 1 0 auto; justify-content: flex-end; align-items: center; }`.
- The range picker is a date picker with `select: 'range'`, `display: 'anchored'`, `showOverlay: false`, `touchUi: true`, and `buttons: []`. Without buttons, it closes by itself when the end date is chosen.
- The label has the look of the title of the calendar: a button with `variant: 'flat'` and the class `mbsc-calendar-button`, and in it a `span` with the class `mbsc-calendar-title`.
- When the visible days change, `args.firstDay` is the first visible day, and `args.lastDay` is the day after the last visible one, so the end of the range is one day before it: `new Date(end.getFullYear(), end.getMonth(), end.getDate() - 1)`. Write both into the label and into the picker, which keeps the picker in sync when the user moves with the arrows.
- Store the start and the end as the last complete range: each time the visible days change, and each time the user chooses a new range. Otherwise, closing the picker after an arrow click can bring back an older range.
- The text of the label is `MMM D, YYYY` for one day, and two dates with ` - ` between them for several, such as `Dec 30, 2026 - Jan 12, 2027`.
- When the picker closes with a start and an end, count the days: `Math.round(Math.abs((end.setHours(0) - start.setHours(0)) / (24 * 60 * 60 * 1000))) + 1`. Set the view to `{ scheduler: { type: 'day', size: ... } }` with this `size`, set `refDate` to the start, and navigate to the start. `refDate` makes the page begin on the chosen day. When the end is missing, put the last complete range back into the picker.
- Build the header in `renderHeader`, with a `Datepicker` in a `div`, and the `CalendarPrev`, `CalendarToday`, and `CalendarNext` in the other. Set `inputComponent={Button}` on the `Datepicker`, and pass the look and the content of the label in `inputProps`: `variant`, `className`, and the `span` as `children`.
- Keep the view, the `refDate`, the `selectedDate`, the label, and the `value` of the picker in state, and the stored start and end in refs. In `onChange` of the picker, set the `value` to `args.value`, and set the refs when it has a start and an end. In its `onClose`, set the view, the `refDate`, and the `selectedDate` from the refs, and the `value` to the start and the end in the refs.
- Read the visible days in `onPageLoading`. Set the refs there too, and then, in a `setTimeout`, the label, the `value`, and the `selectedDate`, which gets the first visible day. Set the `selectedDate` also in `onSelectedDateChange`, from `args.date`. Format the dates with `formatDate('MMM D, YYYY', date)`.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- A desktop scheduler layout with a custom date range in the header, an all-day row below it, and a time grid for the selected range.
- **Header** The header shows the visible date range on the left, at the start the 14 days from the current day, such as `Dec 30, 2026 - Jan 12, 2027`. Clicking it opens a range picker below it, where users choose a custom range instead of using only fixed day, week, month, or year views. The picker closes when the end date is chosen, and the scheduler shows exactly the chosen days. For a range of one day, the header shows one date.
- **Header navigation** The previous and next arrows move the scheduler by the number of days in the range. The `Today` button between them goes back to the days around the current date, and keeps the length of the range.
- **Custom range view** The strip below the header displays the days in the selected range, with the current date highlighted. For a range of one day, the strip shows the whole week around it, and the chosen day is highlighted.
- **All-day events** All-day events appear in a dedicated row above the time grid.
- **Time grid** The scheduler grid shows all hours of the days in the range. When the height of the scheduler is limited, the grid scrolls vertically, and the strip and the all-day row stay in place.
- **Timed events** Timed events appear as colored cards in the scheduler grid, showing the start and end time below the event title. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme.
- **Event overlapping** Overlapping events are displayed side by side so every event remains visible.
- **Current time** A current-time indicator appears across the scheduler grid.
- **Event interaction** Hovering over events highlights them, and clicking an event selects it.

## Best for

- **Conference and event planning** Coordinate multi-day conferences, trade shows, workshops, festivals, corporate events, meetings, and sessions.
- **Project and program management** Track project phases, milestones, launches, deadlines, and team activities across several weeks in a single scheduler view.
- **Business travel and itineraries** Plan business trips, tours, client visits, training programs, and travel schedules while keeping appointments visible.
- **Marketing and campaign planning** Manage campaigns, content schedules, product launches, promotional events, and key milestones over extended periods.
