To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/searching-events-in-sidebar#).

## Demo description

Inline search can be easily implemented with the help of a separate [agenda](https://demo.mobiscroll.com/react/agenda/#) instance.
This example is relying on a single API endpoint for getting the data onto the primary calendar view and also for getting the filtered data based on the search terms.

[Events can be filtered in real time](https://demo.mobiscroll.com/react/eventcalendar/resource-filtering-in-header#) so using an agenda view for the search results is an easy choice.
It provides all the necessary styling and advanced features that you might need to customize the experience.

Alternatively, search can be implemented in the header of the event calendar using a similar search box with an
[agenda listed in a popup](https://demo.mobiscroll.com/react/eventcalendar/searching-events-in-popup#) instead of rendered inline.

## Implementation instructions

- Use a two-panel layout in a Mobiscroll page, which gives the sidebar the background of the theme: a sidebar on the left with the search input and the results, and a panel on the right with the main calendar, which fills the remaining width.
- The page is the `Page` component.
- CSS: the page and the `mbsc-flex` element in it have `height: 100%`. The sidebar (`mbsc-flex-col mbsc-flex-none`) has `width: 350px`. The panel (`mbsc-flex-1-1`) has `border-left: 1px solid #ccc` and `overflow: hidden`. Margins above and below the input align it with the header of the calendar: 27px and 26px in the iOS theme, 26px in Material, 35px in Windows (40px from a page width of 1135px).
- Use two calendars. The **main calendar** has `view: { calendar: { labels: true } }` and `selectMultipleEvents: true`, and `clickToCreate`, `dragToCreate`, `dragToMove` and `dragToResize` set to `false`. The **search results** have `view: { agenda: { type: 'year', size: 5 } }` and `showControls: false`, which renders a flat event list for five years, starting with the current one, without a header.
- **Page-level data loading**: handle `onPageLoading` on the main calendar. Format `args.viewStart` and `args.viewEnd` as `'YYYY-MM-DD'` with `formatDate`, then load the events of this range as JSON from `https://node.mobiscroll.com/trial/searchevents/?start=<start>&end=<end>`.
- Call `getJson(url, callback)` in a `setTimeout` without a delay, so that the request starts after the calendar has rendered. Set the state that is passed as `data` in the callback.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- The search input at the top of the sidebar has the `material-search` icon, the outline style, the placeholder "Search events", and `autocomplete` turned off.
- It is an `Input` with `startIcon="material-search"`, `inputStyle="outline"` and `autoComplete="off"`.
- **Debounced search**: on each input change, clear the pending timeout and start a new one of 200ms. When it fires and the text is not empty, load the matching events as JSON from `https://node.mobiscroll.com/trial/searchevents/?text=<searchText>`, pass them to the results, and show the results. When the text is empty, hide the results without a request.
- Handle `onChange` of the input, and keep the timer in a ref. Load with `getJson(url, callback)`. In the callback, set the `data` of the results and a flag in state. Render the results only while the flag is `true`.
- Skip the answer to a search when the text was changed since that search was started: count the changes of the text. Otherwise older results can replace the newer ones, or show again after the text was emptied.
- **Navigating on result click**: handle `onEventClick` on the results. Call `navigateToEvent(args.event)` on the instance of the main calendar to jump to the date of the event, and set the event as the selection to highlight it.
- Get the instance with a ref: `calInst.current.navigateToEvent(args.event)`. Set the state that is passed as `selectedEvents` to `[args.event]`.

## What this demo shows

- A full month event calendar with event labels rendered directly inside the day cells and a search sidebar on the left of it.
- **Event labels** Labels use different visual styles for all-day events, multi-day events, and timed events, with different colors representing different events.
- **Event selection** Hovering over an event label highlights it, and clicking it selects it. Several events can be selected with `CTRL`/`SHIFT`/`CMD` + click.
- **Day cells** Hovering over a day cell highlights the day number in the top-right corner with a gray background.
- **Date selection** Clicking the empty area of a day cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Header layout** The header shows the current month and year on the left and previous, next, and `Today` controls on the right.
- **Search sidebar** The sidebar is 350px wide. It contains a search field with a search icon and the `Search events` placeholder text.
- **Search results** Typing in the search field displays matching events in an agenda-style list below the input.
- **Agenda result** Search results are grouped by date, and each event row shows a colored marker, the event title, and the start and end time, or `All-day`.
- **Result selection** Clicking an event in the agenda list navigates the month view to the date that contains the event, and selects the event there.
- **Empty state** When the search returns no matches, a `No events` message is shown below the search box. When the search field is emptied, the results disappear.

## Best for

- **Busy event calendars** Interfaces where users need to find specific events quickly without leaving the main month view.
- **Employee scheduling** Workforce and shift planning tools where users search for people, absences, or schedule entries across a larger calendar.
- **Project and team planning** Planning tools where users search by keyword, event type, or participant while keeping the broader schedule visible.
