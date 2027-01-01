To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/searching-events-in-popup#).

## Demo description

Use the available real estate in the calendar header to add event search. With the [templating capabilities of the header](https://demo.mobiscroll.com/react/eventcalendar/customizing-header#)
you can easily add a search box and use a separate [agenda](https://demo.mobiscroll.com/react/agenda/#) instance to show the search results.
This example is relying on a single API endpoint for getting the data onto the primary calendar view and also for getting the filtered data based on the search terms.

[Events can be filtered in real time](https://demo.mobiscroll.com/react/eventcalendar/resource-filtering-in-header#) so using an agenda view for the search results is an easy choice.
It provides all the necessary styling and advanced features that you might need to customize the experience.

Alternatively, search can be implemented in a sidebar next to the event calendar using a similar search box with an
[inline agenda](https://demo.mobiscroll.com/react/eventcalendar/searching-events-in-sidebar#) instead of a dropdown.

## Implementation instructions

- Use two calendars. The **main calendar** has `view: { calendar: { labels: true } }` and `selectMultipleEvents: true`, and `clickToCreate`, `dragToCreate`, `dragToMove` and `dragToResize` set to `false`. The **search results** have `view: { agenda: { type: 'year', size: 5 } }` and `showControls: false`, which renders a flat event list for five years, starting with the current one, without a header.
- **Page-level data loading**: handle `onPageLoading` on the main calendar. Format `args.viewStart` and `args.viewEnd` as `'YYYY-MM-DD'` with `formatDate`, then load the events of this range as JSON from `https://node.mobiscroll.com/trial/searchevents/?start=<start>&end=<end>`.
- Call `getJson(url, callback)` in a `setTimeout` without a delay, so that the request starts after the calendar has rendered. Set the state that is passed as `data` in the callback.
- Use only the answer to the last request: count the requests, and skip an answer when a newer request was sent since then, so that no older events replace the newer ones.
- Build a custom header. The header has the month and year label on the left, the search input in the center, in an element with `mbsc-flex-1-0`, which takes the free space, and the previous, today and next buttons on the right. The input has the `material-search` icon, the box style, the placeholder "Search events", and `autocomplete` turned off.
- Pass the header as `renderHeader`: `CalendarNav`, an `Input` with `startIcon="material-search"`, `inputStyle="box"` and `autoComplete="off"`, `CalendarPrev`, `CalendarToday` and `CalendarNext`. Wrap the function in `useCallback`, so that the input isn't created anew while the user types.
- CSS: the `.mbsc-textfield-wrapper` in the header has `max-width: 400px` and `margin: 8px auto`, which centers the input. In the dark iOS theme, the field has the background `#313131`. The `.mbsc-calendar-wrapper` of the results has `margin-top: -1px`, which hides the line above the first date.
- **Debounced search**: on each input change, clear the pending timeout and start a new one of 200ms. When it fires and the text is not empty, load the matching events as JSON from `https://node.mobiscroll.com/trial/searchevents/?text=<searchText>`, pass them to the results, and open the popup. When the text is empty, close the popup without a request.
- Handle `onChange` of the input, and keep the timer in a ref. Load with `getJson(url, callback)`. In the callback, set the `data` of the results and the `isOpen` state of the popup.
- Skip the answer to a search when the text was changed since that search was started: count the changes of the text. Otherwise older results can replace the newer ones, or show again after the text was emptied.
- Wrap the results in a popup that stands under the search input: `display: 'anchored'`, with the element of the input as `anchor`. Set the same element as `focusElm`, and `focusOnOpen: false`, `focusOnClose: false` and `scrollLock: false`, so that the user can go on typing while the popup is open. `contentPadding: false`, `showArrow: false` and `showOverlay: false` make it look like a dropdown. It has `width: 400`.
- Get the element of the input in a callback ref, `input.nativeElement`, and keep it in state. Open and close the popup with `isOpen`, and set it to `false` in `onClose`.
- When the input gets the focus (`onFocus`) and is not empty, open the popup again.
- **Navigating on result click**: handle `onEventClick` on the results. Call `navigateToEvent(args.event)` on the instance of the main calendar to jump to the date of the event, and set the event as the selection to highlight it. Then close the popup.
- Get the instance with a ref: `calInst.current.navigateToEvent(args.event)`. Set the state that is passed as `selectedEvents` to `[args.event]`.

## What this demo shows

- A full month event calendar with event labels rendered directly inside the day cells.
- **Event labels** Labels use different visual styles for all-day events, multi-day events, and timed events, with different colors representing different events.
- **Event selection** Hovering over an event label highlights it, and clicking it selects it. Several events can be selected with `CTRL`/`SHIFT`/`CMD` + click.
- **Day cells** Hovering over a day cell highlights the day number in the top-right corner with a gray background.
- **Date selection** Clicking the empty area of a day cell selects the day and highlights the day number with a blue background.
- **Month navigation** The month view can be changed by clicking and dragging the calendar left or right.
- **Header layout** The header shows the current month and year on the left, a centered search input, and previous, next, and `Today` controls on the right.
- **Search input** The search field includes a search icon and the `Search events` placeholder text.
- **Search results popup** Typing into the search field opens a popup below the input with matching events in an agenda-style list.
- **Empty state** When the search returns no matches, a `No events` message is shown in the popup. When the search field is emptied, the popup closes.
- **Agenda results** Search results are grouped by date, and each event row shows a colored marker, the event title, and the start and end time, or `All-day`. The popup is 400px wide and at most 500px high, and a longer list scrolls in it.
- **Result selection** Clicking an event in the agenda list closes the popup, navigates the month view to the date that contains the event, and selects the event there.

## Best for

- **Search-heavy calendars** Interfaces where users need to quickly find events by a word in their title, such as a person, a keyword, or an event type.
- **Admin and operations tools** Admin dashboards, employee scheduling tools, and internal planning interfaces where users review and search event-heavy calendars.
- **Enterprise planning** Multi-day planning scenarios where users need to move between calendar context and filtered event results without leaving the month view.
