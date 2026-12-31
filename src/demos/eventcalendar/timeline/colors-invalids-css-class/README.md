To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/colors-invalids-css-class#).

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

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, startTime: '09:00', endTime: '18:00' } }` — a Mon–Fri work week view with the 9am–6pm time range.
- Define 5 resources in the `resources` option, each with `id` (1 to 5), `name`, and `color`: Resource A (`#ff0101`), Resource B (`#239a21`), Resource C (`#8f1ed6`), Resource D (`#01adff`), Resource E (`#d8ca1a`). The events take the color of their resource.
- Load the events once, from `https://node.mobiscroll.com/trial/timeline-events/` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- **Invalid block** — pass one entry to the `invalid` array: `start: '12:00'`, `end: '13:00'`, `recurring: { repeat: 'weekly', weekDays: 'MO,TU,WE,TH,FR' }`, `title: 'Lunch break'` and `cssClass: 'md-lunch-break-class mbsc-flex'`. It has no `resource`, so it blocks the lunch slot across all resources. The class `mbsc-flex` comes from Mobiscroll, it is needed for the title in the center.
- **Color overlays** — pass 12 entries to the `colors` array, each with a `resource` (its `id`), `start`, `end`, a `recurring` rule for one weekday (such as `{ repeat: 'weekly', weekDays: 'MO' }`) and one of three CSS classes as `cssClass`. No `background` is needed.
- `cssClass: 'md-rect-bg'`: resource 2, Monday 09:00–11:00; resource 1, Wednesday 10:00–12:00; resource 3, Thursday 14:00–17:00; resource 4, Monday 13:00–18:00.
- `cssClass: 'md-stripes-bg'`: resource 1, Friday 09:00–12:00; resource 3, Tuesday 09:00–12:00; resource 5, Monday 10:00–12:00; resource 5, Tuesday 13:00–17:00.
- `cssClass: 'md-dots-bg'`: resource 1, Thursday 09:00–12:00; resource 2, Tuesday 06:00–12:00; resource 4, Friday 15:00–17:00; resource 4, Wednesday 14:00–18:00.
- CSS of the lunch break: `.md-lunch-break-class.mbsc-schedule-invalid { text-align: center; align-items: center; font-weight: bold; background: repeating-linear-gradient(-45deg, #f3f3f3, #f3f3f3 11px, #e5e5e5 11px, #e5e5e5 22px); }`
- CSS of the stripes: `.md-stripes-bg { background: repeating-linear-gradient(-45deg, #fcfffc, #fcfffc 10px, #eefbec 10px, #eefbec 20px); }`, a subtle diagonal pattern in green and white.
- CSS of the dots: `.md-dots-bg { background-image: radial-gradient(#a7a7a7 20%, transparent 20%); background-color: #f9f9f9; background-position: 0 0, 10px 10px; background-size: 20px 20px; }`, gray dots on a light gray background.
- CSS of the checkerboard: `.md-rect-bg { opacity: 0.8; background-image: repeating-linear-gradient(45deg, #ffd6d6 25%, transparent 25%, transparent 75%, #ffd6d6 75%, #ffd6d6), repeating-linear-gradient(45deg, #ffd6d6 25%, #ffefef 25%, #ffefef 75%, #ffd6d6 75%, #ffd6d6); background-position: 0 0, 10px 10px; background-size: 20px 20px; }`, in pink.
- Load this CSS after the CSS of Mobiscroll. The rule of the lunch break is as strong as the one of the theme, so the last one wins.
- Put the CSS into a file, and import the file in the component.
- The timeline fills the height that it gets, and its rows share it. When the rows don't fit, they scroll inside it, and the header stays in place. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the timeline is only as high as its rows.

## What this demo shows

- A desktop weekly timeline where days are arranged horizontally and resources are listed as rows on the left.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current date. The arrows are blue in the iOS theme.
- **Week view** The strip below the header shows the selected week from Monday to Friday, with the current date highlighted.
- **Time grid** The timeline displays hourly columns from 9 AM to 6 PM. It opens at the current time.
- **Resources** Five resources, Resource A to Resource E, are shown as separate timeline rows.
- **Current time** A vertical line marks the current time, and the time stands above it in the header.
- **Colored time ranges** Twelve time ranges have a pattern as their background, without blocking event labels: the `colors` option is customized with CSS. Each of them stands in the row of one resource, on one weekday: four with a pink checkerboard, four with pale green stripes, and four with gray dots.
- **Lunch marker** Weekdays from Monday to Friday show gray diagonal stripes in two shades from 12 PM to 1 PM in every row, with a bold Lunch break title in the center of the marked cell. These time periods are disabled: the `invalid` option is customized with CSS.
- **Event cards** Events appear as colored cards in the color of their resource, with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Hovering over an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally through the days, and vertically when the rows don't fit.

## Best for

- **Recurring marked hours** Highlighting repeated time ranges such as lunch breaks, maintenance windows, or blocked working hours in a weekly timeline.
- **Special dates and observances** Marking public holidays, company observances, or other notable dates directly in the timeline background.
- **Timeline overview screens** Adding background cues that help people scan important hours while keeping event cards visible and readable.
- **Availability context** Showing non-event time markers alongside scheduled events without turning those markers into regular event cards.
