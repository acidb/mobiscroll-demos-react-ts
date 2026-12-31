To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/responsive-day-week-schedule#).

## Demo description

The scheduler is fully responsive, it adapts to the available space and fills the screen to look good everywhere.

Use the `responsive` option to configure how the scheduler behaves on different sized screens. You can set it up as a daily schedule view on small screens and a weekly schedule on bigger screens.

The `responsive` option is equipped with five breakpoints - `xsmall`, `small`, `medium`, `large`, `xlarge` - and custom values can be added for a perfect fine-tune.

## Implementation instructions

- Use the `responsive` option instead of `view` to define breakpoint-specific view configurations. Each key is the name of a breakpoint with its own options: `responsive: { xsmall: { view: ... }, custom: { breakpoint: 600, view: ... } }`.
- **`xsmall`** uses `view: { scheduler: { type: 'day' } }` — a day scheduler on the smallest screens. As the demo has no `small`, it stays in use up to 599px.
- **`custom`** uses `breakpoint: 600` and `view: { scheduler: { type: 'week' } }` — a week scheduler at 600px and above.
- The five built-in breakpoint keys are `xsmall` (from 0px), `small` (from 576px), `medium` (from 768px), `large` (from 992px), and `xlarge` (from 1200px). Custom numeric breakpoints can be added under any other key using the `breakpoint` property.
- The width that counts is the width of the calendar's container, not of the browser window as in CSS media queries.
- Since `xsmall` starts at 0px, every container width is covered and no top-level `view` is needed. Each breakpoint entry can override any option of the calendar, not just `view`.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its 24 hours, and the header scrolls away with the page.

## What this demo shows

- A responsive scheduler setup that changes its layout with the width of the calendar's container.
- **Small screen layout** When less than 600px are available, a daily scheduler is displayed.
- **Week view on small screen layout** The fixed week strip below the header shows the days of the week for quick day switching. Dates highlight on hover, and clicking one shows that day. The selected day is marked with a blue circle in the iOS and Material themes, and with a blue line above it in the Windows theme.
- **Larger screen layout** From 600px, the layout switches to a weekly scheduler.
- **Week view on larger screen layout** The fixed week strip below the header shows the days of the week, with the current date highlighted in the same way.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between days or weeks, depending on the layout, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **All-day events** All-day events are displayed in a dedicated row that stays fixed above the time grid.
- **Time grid** The scheduler below the all-day row shows the 24 hours of the selected day or week, depending on the width, and scrolls vertically. It opens at the current time.
- **Timed events** Timed events are displayed in the time grid as colored cards with the event title, and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label. In the week view, a small blue dot on the line marks the current date.

## Best for

- **Responsive event planning UIs** Interfaces that need to present scheduler data clearly across mobile, tablet, and desktop screen sizes.
- **Adaptive embedded views** Product areas where the scheduler needs to work well inside containers, panels, or sections of a larger page.
- **Breakpoint-based calendar setups** Use cases where different scheduler views should be shown at different widths.
