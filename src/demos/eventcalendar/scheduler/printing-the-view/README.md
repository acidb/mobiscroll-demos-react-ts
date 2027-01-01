To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/printing-the-view#).

## Demo description

The scheduler includes print optimized styling through the print add-on. This needs to be added to the download package or installed separately from a dedicated NPM package.

Print styling is applied when someone prints the page that contains the scheduler. In addition to that, you can call the `print` method on the instance which grabs only the markup of the scheduler, places it onto a temporary page and calls the browser's printing function. This is especially useful when you want to add a button to only print the scheduler rather than the whole page.

Besides printing, PDF export is possible through the print dialog of the browser.

> **Warning:** The **print module** is not available in the trial. You can try the live demo to see how it looks.

## Implementation instructions

- Use `view: { scheduler: { type: 'week' } }`.
- The print module is a separate package, `@mobiscroll/print`, which is not included in the trial. Install it next to the full package from npm, and load its stylesheet, `@mobiscroll/print/dist/css/mobiscroll.min.css`. In a package from the download page, choose the print module there: then it is part of that package, and its styles are in the same file as the others.
- Import `print` from `@mobiscroll/print`. Pass `[print]` to the `modules` option of the `Eventcalendar`, as a constant outside of the component. Get the instance with `ref`, and call `print()` on it in the `onClick` of a `Button` with the text `Print scheduler`.
- `print()` opens a new window with only the calendar in it, copies the styles of the page there, and starts the print function of the browser. A popup blocker can stop this window. When the user prints the page itself, the print styles of the calendar work as well.
- PDF export requires no extra configuration: users can choose "Save as PDF" in the print dialog of the browser.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- A desktop weekly scheduler layout with a week strip at the top, an all-day row below it, and a scheduler time grid for the selected week.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Week view** The strip below the header displays the days of the selected week, Sunday to Saturday, with the current date highlighted: by a blue circle in the iOS and Material themes, by a bold number and a blue line above the day in the Windows theme.
- **All-day events** All-day events appear in a dedicated row above the time grid.
- **Time grid** The scheduler grid shows all hours of the day. When the height of the scheduler is limited, the grid scrolls vertically, and the strip and the all-day row stay in place.
- **Timed events** Timed events are displayed in the scheduler grid as colored cards with the event title and, below it, the exact start and end time. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A blue current-time line appears across the time grid, with a small blue dot at the start of the current day.
- **Event interaction** Hovering over events highlights them.
- **Event selection** Clicking an event highlights the selected event.
- **Printing** A `Print scheduler` button at the top left, above the scheduler, prints only the scheduler, with its own print styling, and not the page around it. The print dialog of the browser can also save it as a PDF.

## Best for

- **Printable schedulers** Creating a printable schedule that can be shared or posted.
- **Schedules and planning** Preparing printed schedules and planning overviews for review or distribution.
- **Archiving and reporting** Printing or exporting scheduler views for record-keeping, handouts, or browser-based PDF generation.
