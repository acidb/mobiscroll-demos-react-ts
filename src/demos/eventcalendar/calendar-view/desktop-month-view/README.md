To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/desktop-month-view#).

## Demo description

Desktops or larger screens provide more space, which means you can use not just the horizontal but vertical space as well. Horizontally the calendar grows to fill the full width of the parent container while the height can be adjusted through the `height` option.

The number of visible labels is determined by the available space. When they don't all fit, a label such as `2 more` opens a popover with all the events of the day. To save vertical space you can [show all events in a popover](https://demo.mobiscroll.com/react/eventcalendar/event-popover#).

- **Interested to see how the event calendar looks on smaller screens?** [Check out the previous demo &#8594;](https://demo.mobiscroll.com/react/eventcalendar/mobile-month-view#)

## Related demos

- [Check out the previous demo &#8594;](https://demo.mobiscroll.com/react/eventcalendar/mobile-month-view#)

## Implementation instructions

- Set `view: { calendar: { labels: true } }` to display a month grid with inline event labels in each day cell. When the labels don't fit the available cell height, an `X more` label appears automatically, and opens a popover with all the events of the day.
- Give the container of the calendar a height, for example `height: 100%` when all of its parents have a height too. The calendar fills it, and shows as many labels as fit. Without a height, the weeks keep their minimum height: on a wide screen, a day then has room for two rows only.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.
- In `onEventClick`, keep `args.event.title` in state, and open a `Toast` with it as the `message`. Its `isOpen` is a state too, which `onClose` sets back to `false`.

## What this demo shows

- A desktop month view event calendar is displayed with a full monthly grid and event labels inside the day cells.
- **Responsive layout** The month grid expands horizontally to fill the available width of the parent container as the screen size or browser width changes.
- **Event labels** Days with events display labels directly in the cell, with different label styles and colors to distinguish all-day, multi-day all-day, and timed events.
- **Overflow handling** The number of visible event labels depends on the available vertical space in the day cell. When a day has more events than fit, an `X more` label takes the place of the rest, where `X` is their number.
- **Popover events** Clicking the `X more` label opens a popover that lists all the events of that day.
- **Event selection** Clicking an event label highlights it and shows a toast at the bottom center of the page with the event title.
- **Day hover and selection** Hovering over a day highlights the day number in the top-right corner with a gray background. Clicking an empty area in the cell (or an event) selects the day and changes that highlight to blue.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Header controls** The header shows the current month and year on the left, with blue previous and next arrows plus a `Today` button on the right.
- **Header navigation** Clicking the current month and year opens a popover with month selection and year selection views. The arrow buttons move the calendar backward or forward by month, and the `Today` button returns to the month that contains today's date.

## Best for

- **Desktop scheduling overviews** Showing a full month of events on larger screens where both horizontal and vertical space are available.
- **Event-heavy month grids** Displaying multiple events per day with label styles, colors, and overflow handling that keep the calendar readable.
- **Visual monthly planning** Giving users a quick overview of all-day, multi-day, and timed events in a single desktop calendar view.
- **Responsive embedded calendars** Adding a month view that naturally grows to fit the width of its parent container without custom resizing logic.
