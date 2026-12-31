To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/colors-invalids-css-class#).

## Demo description

Besides [customizing the background color](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#)
of cells and
[setting up invalid/blocked out times](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#)
you can customize how these blocks and disabled times look by passing a `cssClass` to the
`colors` and
`invalid` array elements.

The output could be a custom pattern, custom styling for the labels or anything that you'd like to render as the background.
This is a great way for adding special meaning to certain days and time ranges.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, allDay: false } }` — a Mon–Fri work week with no all-day row.
- Load the events once, from `https://node.mobiscroll.com/trial/workday-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- **Invalid block** — pass one entry to the `invalid` array: `start: '12:00'`, `end: '13:00'`, `recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' }`, `title: 'Lunch break'` and `cssClass: 'md-lunch-break-class mbsc-flex'`. This blocks the lunch slot with a custom visual pattern. The class `mbsc-flex` comes from Mobiscroll, it is needed for the title in the center.
- **Color overlays** — pass six entries to the `colors` array, each with `start`, `end`, a `recurring` rule for one weekday (such as `{ repeat: 'weekly', weekDays: 'MO' }`) and a `cssClass`. The `cssClass` on a `colors` entry works the same way as on `invalid` entries — Mobiscroll applies it to the colored block element so the class can define any background pattern via CSS. No `background` is needed.
- `cssClass: 'md-rect-bg'`: Monday 03:00–10:00, Thursday 16:00–22:00.
- `cssClass: 'md-stripes-bg'`: Monday 15:00–21:00, Friday 04:00–10:00.
- `cssClass: 'md-dots-bg'`: Tuesday 02:00–09:00, Wednesday 14:00–20:00.
- The demo marks weekly hours only. To mark one date, such as a public holiday, leave out `recurring` and give the entry a `start` and an `end` with times, for example `start: '2027-01-13T00:00'` and `end: '2027-01-14T00:00'` for the whole day. A `colors` entry with `date` or `allDay: true` is drawn only in the all-day row, so with `allDay: false` in the view it isn't shown.
- CSS of the lunch break: `.md-lunch-break-class.mbsc-schedule-invalid { justify-content: center; align-items: center; font-weight: bold; background: repeating-linear-gradient(-45deg, #f3f3f3, #f3f3f3 10px, #e5e5e5 10px, #e5e5e5 20px); }`
- CSS of the stripes: `.md-stripes-bg { background: repeating-linear-gradient(-45deg, #fcfffc, #fcfffc 10px, #eefbec 10px, #eefbec 20px); }`, a subtle diagonal pattern in green and white.
- CSS of the dots: `.md-dots-bg { background-image: radial-gradient(#a7a7a7 20%, transparent 20%); background-color: #f9f9f9; background-position: 0 0, 10px 10px; background-size: 20px 20px; }`, gray dots on a light gray background.
- CSS of the checkerboard: `.md-rect-bg { opacity: 0.8; background-image: repeating-linear-gradient(45deg, #ffd6d6 25%, transparent 25%, transparent 75%, #ffd6d6 75%, #ffd6d6), repeating-linear-gradient(45deg, #ffd6d6 25%, #ffefef 25%, #ffefef 75%, #ffd6d6 75%, #ffd6d6); background-position: 0 0, 10px 10px; background-size: 20px 20px; }`, in pink.
- Load this CSS after the CSS of Mobiscroll. The rule of the lunch break is as strong as the one of the theme, so the last one wins.
- Put the CSS into a file, and import the file in the component.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed week strip at the top, and a scrollable scheduler time grid for the selected week. It has no all-day row.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week strip** The fixed strip below the header displays days from Monday to Friday in the selected week. The current date is highlighted with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Time grid** The scheduler grid scrolls vertically through the 24 hours of the selected week. It opens at the current time.
- **Colored time ranges** Six time ranges have a pattern as their background, without blocking event labels: the `colors` option is customized with CSS. A pink checkerboard is on Monday from 3 AM to 10 AM and on Thursday from 4 PM to 10 PM, pale green stripes are on Monday from 3 PM to 9 PM and on Friday from 4 AM to 10 AM, gray dots are on Tuesday from 2 AM to 9 AM and on Wednesday from 2 PM to 8 PM.
- **Lunch marker** Weekdays from Monday to Friday show gray diagonal stripes in two shades from 12 PM to 1 PM, with a bold Lunch break title in the center of the marked cell. These time periods are disabled: the `invalid` option is customized with CSS.
- **Timed events** Timed events are displayed as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts. The events of the demo don't overlap.
- **Current time** A blue line across the time grid marks the current time. The time stands at its left end, and a small blue dot on the line marks the current date.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Recurring marked hours** Highlighting repeated time ranges such as lunch breaks, maintenance windows, or blocked working hours in a weekly scheduler.
- **Special dates and observances** Marking public holidays, company observances, or other notable dates directly in the scheduler background, as a time range on that date.
- **Scheduler overview screens** Adding background cues that help people scan important hours while keeping event cards visible and readable.
- **Availability context** Showing non-event time markers alongside scheduled events without turning those markers into regular event cards.
