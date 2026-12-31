To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/property-booking-calendar#).

## Demo description

When keeping records of bookings, the event calendar with exact label displays can come in handy. The labels 
accurately mark the exact start (e.g. 14:00) and end times (e.g. 11:00) of bookings, consolidating all booking 
records in a single, clear view.

By combining the `eventDisplay: 'exact'` setting under the `view` option with customizable `renderCalendarEventContent` , you can tailor the calendar to your specific needs. This allows you to create an efficient and user-friendly booking planning UI, ensuring all your bookings are easily managed and clearly displayed.

A sidebar at the end of each calendar row summarizes the occupancy of the week. It is added with the `renderCalendarSidebarEnd`
option, while its header cell is customized with the
`renderCalendarSidebarEndHeader`
option . The sidebar receives the first and last displayed day of the row together with the events of the row, which are used to calculate the occupancy percentage, the number of booked nights and the number of check-ins for the week. A sidebar can also be added at the start of the rows in the same way.

## Implementation instructions

- Use `view: { calendar: { type: 'month', eventDisplay: 'exact' } }` so each booking renders as a proportional bar spanning its exact check-in-to-check-out date range.
- Give each event a custom `icon` property (platform logo URL), a `title` (guest name), a per-platform `color` (`#fffa61` for Airbnb, `#ff9999` for Booking.com, `#a0efaa` for MakeMyTrip), and `start`/`end` both set to 12:00 to represent noon check-in and noon check-out. The logos are `air-bnb-icon.png`, `booking-icon.png` and `make-my-trip-icon.png` under `https://img.mobiscroll.com/demos/`.
- Use `renderCalendarEventContent` to render each label as the platform icon image followed by the guest name.
- The icon is in `original.icon` of the object it receives, and the name in `title`. A new reservation has no icon: leave the image out then. Set `draggable="false"` on the image, so that the browser doesn't drag the picture in place of the label.
- Use `renderCalendarSidebarEnd` (new in 6.3.0) to render the weekly occupancy summary at the end of each row, and `renderCalendarSidebarEndHeader` for the "Occupancy" header cell.
- The sidebar receives the row data (in TypeScript, the type `MbscCalendarDayData`): `startDate`, `endDate`, `weekNr`, and `events` (every event of the row listed once). For each day of the row, count a booked night when a reservation spans the following midnight; count a check-in for each reservation starting within the row; occupancy is booked nights divided by the nights of the row, rounded to a whole percent, with level thresholds at 70% (high) and 40% (medium). The sidebar is not displayed for multi-month and year views.
- Below the bar, write the two numbers in a line each: the booked and all nights as `4/7 nights`, and the check-ins as `1 check-in`, or `check-ins` for every other number. The `start` and `end` of the events can be strings: create a date from each before you compare them.
- Set `extendDefaultEvent` to snap newly created reservations to noon boundaries: it receives the first day as `args.start`, and returns the title "New reservation", a `start` at 12:00 on that day and an `end` at 12:00 on the following day. When the user drags over more days, the end moves on with them.
- Enable `clickToCreate`, `dragToCreate`, `dragToMove`, and `dragToResize`; set `eventOverlap: false` to prevent bookings from overlapping.
- In `onEventCreateFailed` and `onEventUpdateFailed`, open a `Toast` with the `message` "Reservations cannot overlap". Its `isOpen` is a state, which `onClose` sets back to `false`.
- CSS for the labels: `.my-calendar .mbsc-calendar-day .mbsc-calendar-text { height: 30px; line-height: 30px; margin: 0 0.2em 0.2em 0.3em; }` makes them high enough for the icon, with a class of your own on the calendar. The icon has `width: 24px; height: 24px; margin-right: 8px;`, and the element around the icon and the name has the classes `mbsc-flex mbsc-align-items-center` and `font-size: 16px`.
- CSS for the sidebar: the header and the summary have `text-align: center`, the header also `font-weight: 600`, and the percentage `font-size: 16px; font-weight: 600; line-height: 1.2;`. The bar has `height: 4px; margin: 4px 0 6px 0; border-radius: 2px; background: rgba(128, 128, 128, 0.2); overflow: hidden;`. The element in it has `height: 100%`, the occupancy as its `width` in percent, and the background `#34a853` (high), `#f9a825` (medium) or `#e53935` (low). The two lines below it have `opacity: 0.7; line-height: 1.5;`.
- Give the calendar its class with `cssClass`.

## What this demo shows

- A full month Eventcalendar for reservation tracking, with booking labels rendered directly inside the day cells and positioned by exact check-in and check-out times.
- **Header controls** The calendar includes standard month and year navigation, previous and next arrows, and a Today button.
- **Event labels** Reservation labels use exact timing, so they start and end inside the day cells according to their start and end times: in the demo at noon, so one guest can leave and the next arrive on the same day.
- **Event label content** Each booking label shows the reservation guest name and the logo of the platform where the booking was made, such as Airbnb, Booking.com, or MakeMyTrip.
- **Platform colors** Label colors identify the booking platform: yellow for Airbnb, red for Booking.com, and green for MakeMyTrip.
- **Weekly occupancy sidebar** A sidebar column at the end of each week row, under an "Occupancy" header, shows the percentage of booked nights in bold, a progress bar colored green (70% and above), yellow (40% to 69%) or red (below 40%), the booked nights out of the nights of the week (such as `4/7 nights`), and the number of check-ins for the week (`1 check-in`, `2 check-ins`). It follows every change of the reservations.
- **Event selection** Clicking a reservation label selects it and highlights the selected booking.
- **Cell hover state** Hovering over a day cell highlights the day number in the top-right corner.
- **Day selection** Clicking empty space in a day cell selects that day and highlights the day number with a blue background.
- **Creating reservations** Double-clicking empty space or clicking and dragging across empty space creates a new event with the title "New reservation".
- **Exact-time placement** Newly created events start at 12:00 PM, so they begin in the middle of the clicked or first dragged day, and end at 12:00 PM of the day after the last one. A double-click books one night.
- **Moving and resizing** Reservations can be dragged to other days, and made longer or shorter at their ends.
- **Overlap validation** If a new, moved or resized reservation would overlap an existing one, the change is not made, and the toast "Reservations cannot overlap" appears.

## Best for

- **Single-unit reservation overview** Room, property, and short-stay booking interfaces where users need to see reservations directly in a month grid.
- **Reservation management** Booking systems that need to display reservations with exact time labels instead of all-day occupancy blocks.
- **Multi-platform booking records** Workflows that collect reservations from platforms such as Airbnb, Booking.com, and MakeMyTrip into one calendar view.
- **Operational overview** Monthly planning screens where users need to review existing bookings, spot availability, and keep reservation records organized.
- **Weekly booking summaries** Month views that show per-week totals, such as occupancy, booked nights, or check-ins, next to each calendar row.
