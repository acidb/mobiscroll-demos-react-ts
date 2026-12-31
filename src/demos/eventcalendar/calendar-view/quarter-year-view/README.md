To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/quarter-year-view#).

## Demo description

Besides the single month view, the calendar can be configured to render multiple months or a year. Controlled through the `calendar.type` and `calendar.size` properties of the `view` option.

Depending on the height of the parent container the calendar is rendered in, the header that can be used for navigation is sticky at the top while the months are vertically scrollable.

The events are shown as labels (`calendar.labels`), and they can be moved, resized and created with drag and drop, also from one month to another, enabled by the `dragToMove`, `dragToResize` and `dragToCreate` options. When an event is dragged to the top or bottom edge, the months scroll.

## Implementation instructions

- Switch between two configurations: the quarter uses `view: { calendar: { type: 'month', size: 3, labels: true } }` with `height: 'auto'`, and the year uses `view: { calendar: { type: 'year', labels: true } }` with `height: '100%'`, so the year grid fills the container and scrolls in it. The container needs a height for that.
- Set `refDate` to the first day of a quarter, here `'1970-01-01'`: the pages are counted from it, so the three months are always a calendar quarter. Without it, the first of them is the current month.
- Build the header in `renderHeader`: a `CalendarNav`, a `div` with the class `quarter-year-header-picker` and the segmented control in it, then `CalendarPrev`, `CalendarToday` and `CalendarNext`. The segmented control is a `SegmentedGroup` with two `Segmented` items, `Quarter` (`value="quarter"`) and `Year` (`value="year"`).
- Keep the selected value in state: pass it as the `value` of the `SegmentedGroup`, and set it in its `onChange` from `event.target.value`. Choose the `view` and the `height` by this state.
- Two CSS rules keep the segmented control in the center of the header: `.quarter-year-header-picker { flex: 1 1 auto; min-width: 0; }` and `.mbsc-calendar .quarter-year-header-picker .mbsc-segmented { max-width: 200px; margin: 0 auto; }`.
- Set `dragToCreate`, `dragToMove` and `dragToResize` to `true` to create, move and resize the events with drag and drop. The drag works only with the labels shown, and without `labels: true` these two views show dots.
- The demo loads its events as JSON from `https://node.mobiscroll.com/trial/events/?vers=5`.
- Load the events once, in `useEffect`, with `getJson(url, callback)`. Keep them in state, and pass them as `data`.

## What this demo shows

- An event calendar with a segmented control in the header that lets the user switch between quarter view and year view.
- **Header and segmented control** A segmented control with `Quarter` and `Year` options is positioned in the center of the header, between the year navigation label (quick navigation picker) on the left and the prev/next arrows with a `Today` button on the right.
- **Quarter view** This is the view at the start, and when the `Quarter` option is selected. It renders the three months of the current quarter as a compact multi-month grid, for example January to March. The arrows move it by a quarter.
- **Year view** When the `Year` option is selected from the segmented control, that renders all twelve months of the current year in a single scrollable layout.
- **Sticky header** In the year view, the navigation bar and segmented control stay fixed at the top while the calendar months scroll vertically beneath it.
- **Event labels** The events are shown as labels in the day cells, a multi-day event spans the days it covers.
- **More events popover** When a day has more events than fit in the cell, a `N more` label opens a popover next to the day cell that lists all the events for that date.
- **Popover event styling** Each listed event has a colored vertical marker on the left to help distinguish event categories.
- **Hover state** Hovering a date highlights the day number with a gray background.
- **Selection state** Clicking a date selects it and highlights the day number with a blue background.
- **Drag and drop between months** Dragging a label moves the event to another day, also into another month of the quarter or the year.
- **Resize** Dragging the start or the end of a label changes the length of the event.
- **Create** Dragging over the days creates a new event that spans them.
- **Scroll while dragging** When an event is dragged to the top or bottom edge of the year view, the months scroll so the event can reach any month.

## Best for

- **High-level event overviews** Giving users a bird's-eye view of activity across a quarter or full year, where the exact time of each event matters less than seeing which days are busy.
- **Dashboards and reports** Pages where users need to scan the events of a large date range at once.
- **Planning and scheduling workflows** Letting users spot free stretches or busy periods across a quarter or year before drilling into a specific day or week.
- **Long-range rescheduling** Moving or extending events across weeks and months with drag and drop, without switching to a smaller view.
