To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/multiple-months#).

## Demo description

Showing multiple months helps when people need to be looking at longer stretches of times. When the `calendarType` is set to `'month'` the month count can be set through the `pages` option.
By setting `pages: 1`, `pages: 2`, the calendar will render the exact number of months regardless of the `width` of the parent container. Passing `pages: 'auto'` renders as many months as fit in the parent container, from one to three.

You can dynamically change the number of months or [switch between month and week view](https://demo.mobiscroll.com/react/calendar/week-to-month#) without the need for recycling the whole component.

## Implementation instructions

- Use `controls: ['calendar']`, `calendarType: 'month'`, and `display: 'inline'`. The demo has four separate calendars, which differ only in `pages`.
- Set `pages` to a number (`1`, `2`, and `3` in the demo) to show that many months side by side, or to `'auto'` to follow the width available to the calendar: one month for about every 296px, from 1 to 3.
- A number shows that many months whatever the width is, so 2 or 3 months become very narrow on a phone. `'auto'` avoids this.
- **Also possible, not in this demo: changing `pages` later.** Keep it in state and pass it as a prop. The calendar follows it, there is no need to create it again.

## What this demo shows

- Four inline calendars below each other for date selection. They show one, two, and three months, and as many months as fit, up to three.
- **Month counts** The first calendar shows one month, the second two, and the third three months next to each other.
- **Automatic month count** The fourth calendar uses `pages: 'auto'`. The number of its months follows the available width, from one to three.
- **Header navigation** The month and year label above each month opens a month and year picker. The blue previous and next arrow buttons navigate between months. With one month they are both on the right, with more months there is one on each side.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday above each month, with the dates arranged in a grid below it.
- **Month navigation** The months can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default and remains blue when the user selects another date.
- **Adjacent months** When one month is visible, dates from the previous and next months appear with a muted style. With more months they are left out.

## Best for

- **Travel planning** Comparing dates across adjacent months when choosing a departure or return date.
- **Accommodation and rental bookings** Choosing a booking date from a longer window without moving through one month at a time.
- **Appointment planning** Giving users a broader view when available dates are spread across several months.
- **Long-range date selection** Helping users choose deadlines, renewal dates, or future milestones without navigating one month at a time.
- **Responsive date pickers** Automatically displaying the number of months that fit the available space.
