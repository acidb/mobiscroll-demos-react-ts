To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/loading-big-data-sets#).

## Demo description

The timeline supports virtual horizontal and vertical scrolling. The view virtualization makes it possible to work with many resources across long date ranges.

The following example shows that navigating 200 resources across a whole year with 10,000 events doesn't pose any problems for the browser, neither on mobile nor on desktop.

View virtualization is enabled by default and doesn't need to be turned on explicitly. The `virtualScroll` option turns it off.

## Implementation instructions

- Use `view: { timeline: { type: 'year', eventDisplay: 'fill' } }` — a full-year view where events fill the width of their date cells.
- Programmatically generate 200 resources once, before the calendar is created: loop `i = 1..200`, push `{ id: i, name: 'Resource ' + i }`. Pass them to the `resources` option.
- View virtualization is enabled by default — no explicit configuration needed. Only `virtualScroll: false` in `view: { timeline: { ... } }` turns it off.
- Handle `onPageLoading`: it regenerates 10,000 random events for the currently visible year on the initial load and on every page navigation.
- Extract the current year from `args.firstDay.getFullYear()`.
- Wrap the entire event-generation loop in `setTimeout` (no delay) to defer heavy computation off the current render cycle and avoid UI blocking.
- Generate 10,000 events. For each, pick random values for `month` (0–11), `day` (1–30), `length` (2–4 days), `resource` (1–200), and `color` (from a fixed palette: `#ff0101`, `#239a21`, `#8f1ed6`, `#01adff`, `#d8ca1a`). `start` is `new Date(year, month, day)`, `end` is `new Date(year, month, day + length)`, and `title` is `'Event ' + i`.
- After the loop, inside the `setTimeout` callback, set the events state to the new array. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Without a height it grows to its full height and renders all 200 rows.
- Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A desktop year timeline with the days of the year arranged horizontally and resources listed as rows on the left.
- **Header navigation** The year label opens date navigation, the previous and next arrows move between years, and the Today button returns to the current date.
- **Year view** The strip below the header shows the month and year and below the days, with the current date highlighted, when the current year is shown. The timeline opens scrolled to the current date.
- **Resources** 200 resources are shown as separate timeline rows.
- **Event labels** Events appear as colored labels with event title in bold, without times.
- **Date positioning** Events are positioned by their assigned resource and exact date range.
- **Event interaction** Events highlight on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Large event datasets** Showing thousands of events at once, while only the visible part of the timeline is rendered.
- **Resource scheduling** Showing many resources in a timeline where users need to scroll vertically through rows and horizontally through dates.
- **Long-range planning views** Keeping year-based timeline navigation responsive while users move across a wider date range.
- **Performance-sensitive scheduling apps** Keeping the page responsive when a whole year of events and hundreds of resources are in memory.
