To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/printing-the-view#).

## Demo description

The event calendar includes print optimized styling through the print add-on. This needs to be added to the download package or installed separately from a dedicated NPM package.

Print styling is applied when someone prints the page that contains the calendar. In addition to that, you can call the `print` method on the instance which grabs only the markup of the calendar, places it onto a temporary page and calls the browser's printing function. This is especially useful when you want to add a button to only print the calendar rather than the whole page.

Besides printing, PDF export is possible through the print dialog of the browser.

> **Warning:** The **print module** is not available in the trial. You can try the live demo to see how it looks.

## Implementation instructions

- The event calendar needs no `view` option: its default is the month view with event labels, like `view: { calendar: { labels: true } }`.
- The print module is a separate package, `@mobiscroll/print`, which is not included in the trial. Install it next to the full package from npm, and load its stylesheet, `@mobiscroll/print/dist/css/mobiscroll.min.css`. In a package from the download page, choose the print module there: then it is part of that package, and its styles are in the same file as the others.
- Import `print` from `@mobiscroll/print`. Pass `[print]` to the `modules` option of the `Eventcalendar`, as a constant outside of the component. Get the instance with `ref`, and call `print()` on it in the `onClick` of a `Button` with the text `Print calendar`.
- `print()` opens a new window with only the calendar in it, copies the styles of the page there, and starts the print function of the browser. A popup blocker can stop this window. When the user prints the page itself, the print styles of the calendar work as well.
- PDF export requires no extra configuration: users can choose "Save as PDF" in the print dialog of the browser.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.
- The calendar fills the height that it gets. The height decides how many labels fit into a day cell before the `X more` label appears. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page.

## What this demo shows

- A full month event calendar with multiple color-coded event labels rendered directly inside the day cells and the standard header controls for month and year navigation, previous and next arrows, and a Today button.
- **Overflow and more events** The number of visible labels per day depends on the available space in the cell. When there are more, the cell shows an `X more` label, where `X` is the number of hidden events. Clicking the `X more` label opens a popover that lists all events of that day.
- **Event selection** Hovering over an event label highlights it, and clicking it selects it.
- **Cell hover state** Hovering over a day cell highlights the day number with a gray background.
- **Day selection** Clicking the empty area of a day cell selects the day and highlights the day number with a blue background.
- **Month navigation** The calendar supports changing months by clicking and dragging the view left or right.
- **Printing** A `Print calendar` button at the top left, above the calendar, prints only the calendar, with its own print styling, and not the page around it. The print dialog of the browser can also save it as a PDF.

## Best for

- **Printable calendars** Creating printable event calendars that can be shared or posted.
- **Schedules and planning** Preparing printed schedules, planning overviews, and event-based calendars for review or distribution.
- **Archiving and reporting** Printing or exporting calendar views for record-keeping, handouts, or browser-based PDF generation.
