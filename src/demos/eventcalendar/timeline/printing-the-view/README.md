To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/printing-the-view#).

## Demo description

The timeline includes print optimized styling through the print add-on. This needs to be added to the download package or installed separately from a dedicated NPM package.

Print styling is applied when someone prints the page that contains the timeline. In addition to that, you can call the `print` method on the instance which grabs only the markup of the timeline, places it onto a temporary page and calls the browser's printing function. This is especially useful when you want to add a button to only print the timeline rather than the whole page.

Besides printing, PDF export is possible through the print dialog of the browser.

> **Warning:** The **print module** is not available in the trial. You can try the live demo to see how it looks.

## Implementation instructions

- Use `view: { timeline: { type: 'week', startDay: 1, endDay: 5, eventDisplay: 'fill' } }`, so that the printed view shows a compact Monday to Friday work week, with events that fill the full width of their day.
- Define six rooms and venues as resources with `id`, `name`, and `color`: `1` Flatiron Room (`#fdf500`), `2` The Capital City (`#ff0101`), `3` Heroes Square (`#01adff`), `4` Thunderdome (`#ff4600`), `5` King’s Landing (`#239a21`), and `6` Gathering Field (`#8f1ed6`).
- The print module is a separate package, `@mobiscroll/print`, which is not included in the trial. Install it next to the full package from npm, and load its stylesheet, `@mobiscroll/print/dist/css/mobiscroll.min.css`. In a package from the download page, choose the print module there: then it is part of that package, and its styles are in the same file as the others.
- Import `print` from `@mobiscroll/print`. Pass `[print]` to the `modules` option of the `Eventcalendar`, as a constant outside of the component. Get the instance with `ref`, and call `print()` on it in the `onClick` of a `Button` with the text `Print timeline`.
- `print()` opens a new window with only the calendar in it, copies the styles of the page there, and starts the print function of the browser. A popup blocker can stop this window. When the user prints the page itself, the print styles of the calendar work as well.
- PDF export requires no extra configuration: users can choose "Save as PDF" in the print dialog of the browser.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/daily-weekly-events/`. The answer is an array of events, which can be passed on as it is. The `resource` of an event is the id of its resource.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets: the rows stretch, or scroll inside it when there are more than fit. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its rows.

## What this demo shows

- A desktop weekly timeline for Monday through Friday, with days arranged horizontally and resources arranged vertically on the left.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The strip below the header shows the selected work week from Monday to Friday, with the current date highlighted.
- **Resources** Shows six rooms and venues vertically on the left side of the timeline as individual rows.
- **Event labels** Renders events as labels in the color of their resource inside the day cells, with the event title.
- **Date positioning** Positions events according to both their assigned resource and their days. Each event fills the full width of its day, also when it takes only a few hours.
- **Event interaction** Highlights events on hover.
- **Event selection** Selects and highlights an event when it is clicked.
- **Printing** A `Print timeline` button at the top left, above the timeline, prints only the timeline, with its own print styling, and not the page around it. The print dialog of the browser can also save it as a PDF.

## Best for

- **Printable timelines** Creating printable timelines that can be shared or posted.
- **Schedules and planning** Preparing printed schedules, planning overviews, and event-based timelines for review or distribution.
- **Archiving and reporting** Printing or exporting timeline views for record-keeping, handouts, or browser-based PDF generation.
