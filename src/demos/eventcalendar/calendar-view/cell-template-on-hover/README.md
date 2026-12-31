To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/cell-template-on-hover#).

## Demo description

Hover-based interactions can be simple yet elegant. Using the `onCellHoverIn` and `onCellHoverOut` events, the calendar dynamically displays an "Add event" button when users hover over day cells, providing an intuitive way to create new events with minimal interface clutter.

For customizing the cell content appearance, the `renderCalendarDayContent` is the perfect candidate, as it holds the basic structure of the day cell.

## Implementation instructions

- Set `view: { calendar: { labels: 2 } }` for a month grid that shows up to 2 event labels per day cell; extra events collapse into an "X more" indicator. A single extra event is shown itself, so a day with 3 events has 3 labels.
- The demo has seven events of the current month in `data`, each with a `start`, an `end`, a `title` and a `color`.
- Track the hovered day in a `hoveredDate` state: `onCellHoverIn` sets it to `args.date`, and `onCellHoverOut` sets it back to `null`.
- Use `renderCalendarDayContent` to add content to each day cell. In the function, compare `args.date` with `hoveredDate` by timestamp (`getTime()`), and return an "Add event" button only for the matching cell, nothing for all other cells. Give the function `hoveredDate` as a dependency when you wrap it in `useCallback`.
- In the `onClick` of the button, append `{ start: hoveredDate, title: 'New Event' }` to the state that is passed as `data`. Then open a `Toast` with the message `'Event added on ' + formatDate('YYYY-MM-DD', hoveredDate)`. Its `isOpen` is a state, which `onClose` sets back to `false`.
- CSS: `.my-calendar .mbsc-calendar-cell { min-height: 145px; }` leaves room for the labels and the button in each cell, with a class of your own on the calendar.
- The button has `position: absolute; left: 10px; right: 10px; bottom: 8px; z-index: 3;`, so that it lies at the bottom of the cell and doesn't move the labels. It also has `padding: 8px; font-size: 10px; text-transform: uppercase; background: transparent; border: 1px solid #5584b5; border-radius: 4px; color: #5584b5; cursor: pointer;`, and on hover `background: #5584b5; color: white;`.
- Give the calendar its class with `cssClass`.

## What this demo shows

- A desktop month view Event Calendar with a full month grid, event labels inside day cells, and a header with month navigation controls.
- **Event labels** Day cells with events display label-style event entries with a colored marker on the left, the event title, and the start time of the event.
- **Event selection** Clicking an event label highlights it to show the selected state, and selects its day.
- **Cell hover state** Hovering a day cell highlights the day number in the top-right corner with a gray background.
- **Add event action** When a day cell is hovered, an `Add event` button (shown in capitals) appears at the bottom of the cell so event creation is available only where the user is interacting.
- **Add event button state** Hovering the `Add event` button fills it with blue before creation.
- **Event creation** Clicking the `Add event` button creates a new event in that day cell with the title `New Event`. It starts at 12 AM.
- **Creation feedback** After a new event is created, a toast appears at the bottom center of the page showing the exact date of the new event, such as `Event added on 2026-12-08`.
- **Day selection** Clicking a day cell, or the button in it, selects that date and highlights the day number with a blue background.
- **Header** The top-left side of the header shows the currently displayed month and year.
- **Navigation** The top-right side of the header includes previous and next month arrows with a `Today` button between them for returning to the current date.

## Best for

- **Desktop month planning** Reviewing and managing events in a full month grid where users need a broad overview of the schedule.
- **Lightweight event creation** Adding events directly from day cells without opening persistent controls in every cell.
- **Dense calendar layouts** Showing multiple event labels with clear visual separation using colored markers, titles, and times.
- **Interactive calendar workflows** Desktop experiences where hover states can reveal contextual actions without adding interface clutter.
- **Click-first scheduling flows** Use cases where users need to select a day, inspect existing events, and create a new event from the same month view.
