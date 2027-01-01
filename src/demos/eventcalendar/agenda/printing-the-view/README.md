To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/printing-the-view#).

## Demo description

The agenda includes print optimized styling through the print add-on. This needs to be added to the download package or installed separately from a dedicated NPM package.

Print styling is applied when someone prints the page that contains the agenda. In addition to that, you can call the `print` method on the instance which grabs only the markup of the agenda, places it onto a temporary page, and calls the browser's printing function. This is especially useful when you want to add a button to only print the agenda rather than the whole page.

Besides printing, PDF export is possible through the print dialog of the browser.

> **Warning:** The **print module** is not available in the trial. You can try the live demo to see how it looks.

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`.
- The print module is a separate package, `@mobiscroll/print`, which is not included in the trial. Install it next to the full package from npm, and load its stylesheet, `@mobiscroll/print/dist/css/mobiscroll.min.css`. In a package from the download page, choose the print module there: then it is part of that package, and its styles are in the same file as the others.
- Import `print` from `@mobiscroll/print`. Pass `[print]` to the `modules` option of the `Eventcalendar`, as a constant outside of the component. Get the instance with `ref`, and call `print()` on it in the `onClick` of a `Button` with `startIcon: 'print'` with the text `Print agenda`.
- `print()` opens a new window with only the calendar in it, copies the styles of the page there, and starts the print function of the browser. A popup blocker can stop this window. When the user prints the page itself, the print styles of the calendar work as well.
- PDF export requires no extra configuration: users can choose "Save as PDF" in the print dialog of the browser.
- The button stands above the agenda, and the agenda fills the rest of the height. Put both into a page component with the class `mds-full-height`, and in it into a `div` with the classes `mds-full-height` and `mbsc-flex-col`. The button is in a `div` with the class `mbsc-flex-none`.
- The page component is `Page`. Put the `Eventcalendar` into a `div` with the classes `mds-overflow-hidden` and `mbsc-flex-1-1`.
- The CSS: `.mds-full-height { height: 100%; }`. It works only when every element around the page component has a height, too. Otherwise the agenda is as tall as its events.
- `.mds-overflow-hidden { overflow: hidden; }` keeps the agenda inside the rest of the height, where it scrolls.
- The demo loads its events once, as JSON, from `https://node.mobiscroll.com/trial/events/?vers=5`. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- Shows a monthly agenda view with events listed and grouped by date.
- **Printing** A `Print agenda` button with a printer icon at the top left, above the agenda, prints only the agenda, with its own print styling, and not the page around it. The print dialog of the browser can also save it as a PDF.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Each event is an agenda card with its color at the left edge: a strip in the iOS and Windows themes, a dot in the Material theme. In the iOS and Material themes, the title stands next to it, and the start and end times are on the right side: stacked in the iOS theme, in one line in the Material theme. In the Windows theme, the times stand before the title. All-day events show the all-day label instead of the times. A timed event over several days shows its start time on the first day, and `End` with the end time on the last day.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Printable agendas** Creating printable agendas that can be shared or posted.
- **Schedules and planning** Preparing printed schedules, planning overviews, and event-based agendas for review or distribution.
- **Archiving and reporting** Printing or exporting agenda views for record-keeping, handouts, or browser-based PDF generation.
