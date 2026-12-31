To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/colored-cell-background#).

## Demo description

Color the background of the days with the `colors` option.
You can specify backgrounds as `exact dates`, `ranges` or set up `recurring rules`. The `recurring` object works the [same way as for the events](https://demo.mobiscroll.com/react/eventcalendar/recurring-events#).

Use the `onPageLoading` lifecycle event to color backgrounds at runtime. You can [learn about lifecycle events](https://demo.mobiscroll.com/react/eventcalendar/event-hooks#) and places where to drop logic to customize the experience.

- **Want to color time ranges & days in the scheduler?** [Learn how to do it &#8594;](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#)

## Related demos

- [Learn how to do it &#8594;](https://demo.mobiscroll.com/react/scheduler/colored-cell-background#)

## Implementation instructions

- The demo sets no `view`: a month view with event labels is the default.
- Pass an array to the `colors` option of the calendar. Each entry sets a `background` color value and targets days using one of three shapes:
- Single day: `{ date: '2026-01-29', background: '#ffdbdb80' }`
- Date range: `{ start: '2026-01-17', end: '2026-01-20', background: '#d5f1ea80' }`. The day of `end` is colored too.
- Recurring rule: `{ background: '#d6e81e1a', recurring: { repeat: 'monthly', day: -1 } }` — this example colors the last day of every month; the `recurring` object follows the same recurrence structure as event data.
- The demo has six entries: the last day of the previous month to the 1st of the current one (`#fde4c880`), the 17th to the 20th (`#d5f1ea80`), the 29th (`#ffdbdb80`), the 3rd and the 10th of the next month (`#fbedd080` for both), and the recurring rule above.
- The last two digits of each color make it transparent, so the colors stay pale. Where two entries meet on a day, the colors don't mix: the entry that comes first in the array gives the color. In the demo this is the last day of the previous month, which is `#fde4c880`.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets, and its weeks share it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the weeks keep their minimum height. More labels fit into a higher week.

## What this demo shows

- A desktop month-view event calendar where predefined day cells have pale colored backgrounds behind the events.
- **Colored day cells** Day backgrounds are used as visual markers while keeping event labels readable on top. In the current month, the 1st is pale orange, the 17th to the 20th are pale green, the 29th is pale red, and the last day is pale yellow. The last day of the previous month and the 3rd and 10th of the next month are colored too.
- **Event labels** Days with events display labels directly inside the month cells. Labels use different styles and colors to distinguish all-day events, multi-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When a day has more events than fit, an `X more` label takes the place of the rest, where `X` is their number. Clicking it opens a popover that lists all the events of that day.
- **Label interaction** Hovering over an event label highlights it, and clicking it selects it.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Header** The top-left side shows the current month and year, while the top-right side includes previous and next navigation arrows with a `Today` button between them.

## Best for

- **Holidays and observances** Highlighting public holidays, company holidays, and other special dates directly in the month grid.
- **Marked dates** Calling attention to predefined days that need visual emphasis without blocking event readability.
- **Calendar overview screens** Month views where background cues help people scan for important days while still keeping event labels visible.
