To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/book-rental-months-ahead#).

## Demo description

Use the multiple month view of the date picker for building an availability calendar for a vacation rental. The [colored backgrounds and labels](https://demo.mobiscroll.com/react/range/dots-colors-labels#) can be used to display season and pricing information and [half-day styling](https://demo.mobiscroll.com/react/range/half-day-styling#) to show check-in and check-out dates.

Booked dates are [disabled](https://demo.mobiscroll.com/react/range/disabled-invalid-values#) and validation on check-in and check-out dates is automatic based on the data as a range for a new booking is applied.

## Implementation instructions

- Set `select: 'range'`, `controls: ['calendar']`, `display: 'inline'`, `calendarType: 'month'`, and `calendarSize: 6` on the datepicker to render six consecutive months of an inline range calendar. `showRangeLabels: false` hides the start and end fields above the calendar.
- `min` restricts selection to today or later (e.g. `min: <today's date>`).
- Load the prices and the bookings once, at the start, and then set `labels`, `invalid`, and `colors`. The demo's data comes from `https://node.mobiscroll.com/trial/getrentals/`, with the current `year` and `month` (0 to 11) in the query string. It has a `prices` array of `{ date, text, textColor }` objects, one for each day, and a `bookings` array of `{ checkIn, checkOut }` objects.
- Load the data in a `useEffect` with `getJson(url, callback)`, and keep `labels`, `invalid`, and `colors` in state.
- Seasonal/pricing backgrounds are supplied through the `colors` option as an array of `{ background, cellCssClass, start, end, recurring: { repeat: 'yearly', month, day: 1 } }` entries — one entry per month, from its first to its last day, recurring yearly, and one more for February 29. Each season has its own background color and cell class: `#a3cdff80` and `md-book-rental-bg-pre` for the pre-season (March to May), `#f7f7bb80` and `md-book-rental-bg-in` for the in-season (June to October), `#b2f1c080` and `md-book-rental-bg-off` for the off-season (November to February).
- Daily rates are shown via the `labels` option as an array of `{ date, title, textColor }` (or `{ start, end, title, textColor }` for a booked span) entries, one per date/range, rendering the price or "booked" text inside each cell. The booked span goes from the check-in day to the day before the check-out.
- Convert the `date` of a price for its label. The data has dates like `2027-1-1` and `2027-10-10`, so `new Date(price.date)` isn't enough: it reads the second one, a complete ISO date, as midnight in UTC, which is the day before in America.
- `parseDate('YYYY-M-D', price.date)` reads all of them as local dates. In TypeScript, pass `{}` as the third parameter.
- Leave out the prices of the booked days, from the check-in day to the day before the check-out: the data has a price for these days too, and with two labels on a day, the cell shows `2 more` instead of `booked`.
- Existing bookings are excluded from selection through `invalid`, passed as an array of `{ start, end }` date-range objects, from the check-in day to the day before the check-out. The check-out day stays free for the next check-in.
- `inRangeInvalid: false` (default) keeps a selected range from including invalid dates: the end can't be later than the next booking. `rangeEndInvalid: true` additionally allows the first invalid date after the start as the end of the range, so a new stay can end on the check-in day of the next booking.
- Each booking also adds three entries to `colors`: `{ date: checkIn, cellCssClass: 'vacation-check-in' }`, `{ date: checkOut, cellCssClass: 'vacation-check-out' }`, and `{ start, end, background: '#ffbaba80', cellCssClass: 'vacation-booked' }` for the days between them. Put them before the season entries in the array: on a day with several entries, the background of the first one counts.
- The half-colored check-in and check-out days are `linear-gradient` backgrounds in CSS, from the color of the season to the color of the booking, for example `.mbsc-datepicker .md-book-rental-bg-off.vacation-check-in.mbsc-ltr { background: linear-gradient(to left top, #ffbaba80 50%, #b2f1c080 50%) no-repeat; }`. There is one rule for each season, for check-in and check-out, and for both directions (`.mbsc-ltr`, and `.mbsc-rtl` with `to right bottom`).
- The empty cells before and after the days of a month get the check-in and check-out classes too. Clear them after these rules, with `background: transparent` for `.mbsc-datepicker .vacation-check-in.mbsc-calendar-cell.mbsc-calendar-day-empty` and `.mbsc-datepicker .vacation-check-out.mbsc-calendar-cell.mbsc-calendar-day-empty`.
- The calendar header (season legend plus nav/prev/today/next controls) is a custom renderer: use the `renderCalendarHeader` prop, a function returning custom markup with `CalendarNav`, the legend, `CalendarPrev`, `CalendarToday`, and `CalendarNext`.
- The legend is four elements with the texts `pre-season`, `in-season`, `off-season`, and `booked`, each with the background color of its days (`#ffbaba80` for `booked`). The element around them needs `display: flex` in CSS, so that they are in one row.

## What this demo shows

- Displays availability across six consecutive months in a multi-month range booking calendar, starting with the current month.
- **Seasonal pricing** Uses distinct date-cell backgrounds to identify pre-season (blue), in-season (yellow), and off-season (green) pricing periods. A legend in the header explains the colors.
- **Daily rates** Shows the price inside each available date cell for at-a-glance rate comparison, such as `$375`.
- **Booked dates** Displays existing bookings in the calendar with a light red background and a `booked` label, and distinguishes them from available dates. The check-in and the check-out day of a booking are half colored, with a diagonal split.
- **Range selection** Highlights the check-in and check-out dates and the selected period between them.
- **Availability validation** Prevents users from selecting a range that conflicts with an existing booking. A new stay can end on the check-in day of the next booking, and start on the check-out day of the previous one.
- **Unavailable dates** Uses subdued styling for disabled dates while keeping the surrounding pricing and availability context visible. Past dates are disabled too.
- **Navigation** Supports moving between calendar periods, six months at a time, and returning to the current date with the `Today` button.

## Best for

- **Accommodation booking** Showing long-term availability and seasonal rates for hotels, apartments, and other lodging.
- **Vacation rentals** Comparing daily prices and selecting stays around existing bookings.
- **Vehicle rentals** Presenting availability and rates across an extended booking window.
- **Seasonal pricing** Communicating rate changes across pre-season, in-season, and off-season periods.
- **Availability-based reservations** Preventing range selections that overlap unavailable or booked dates.
