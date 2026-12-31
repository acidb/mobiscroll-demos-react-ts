To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/hide-non-working-resources#).

## Demo description

The scheduler can automatically hide non-working resource columns using the `hideInvalidColumns` property of
view option.

The calendar is set to a weekly view (Monday to Friday, 8:00–20:00) and displays multiple doctors as resources, each with unique working days.
Recurring invalids are used to mark specific weekdays when a doctor is unavailable, while static invalids indicate individual days off.
As a result, only the columns for resources who are working on a given day are shown, making the schedule cleaner and easier to read.
This approach is ideal for managing staff with varying shifts and availability.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', allDay: false, startDay: 1, endDay: 5, startTime: '08:00', endTime: '20:00', hideInvalidColumns: true } }` — Mon–Fri, 8am–8pm, no all-day row. Set `groupBy: 'date'`, so the doctors are repeated under each day.
- Define 5 doctor `resources`. Each has `id`, `name`, plus custom fields: `specialty`, `bgColor`, `textColor`, and `img` (avatar URL, all under `https://img.mobiscroll.com/demos/`):
- 1 Dr. Alice Johnson, Neurology, `#d392e780`, `#1b012280`, `f1.png`
- 2 Dr. Brian Smith, Pediatrics, `#69a9ff80`, `#01285c80`, `m1.png`
- 3 Dr. Catherine Lee, Dermatology, `#71c17680`, `#02250580`, `f2.png`
- 4 Dr. Daniel Kim, Cardiology, `#bf4d4d80`, `#15010180`, `m2.png`
- 5 Dr. Eva Martinez, Orthopedics, `#f0eb8980`, `#1c1b0180`, `f1.png`
- Define a large set of inline events (75, 15 for each doctor), each with `title`, `start`, `end`, and the `resource` of a single doctor. Count their dates from the current day, from about six days before to five days after it. An event on a day when its doctor is off is hidden with the column.
- Add a `colors` entry per resource: a daily recurring tint (`start: '08:00'`, `end: '20:00'`, `recurring: { repeat: 'daily' }`) giving each doctor's column a distinct semi-transparent `background`: `#fadaff4d`, `#bfdeff4d`, `#e1ffd64d`, `#fac4c44d`, and `#ffffd04d` for the doctors 1 to 5.
- Add `invalid` entries for the days when a doctor doesn't work. With `hideInvalidColumns: true`, a resource whose whole day is invalid has no column on that day.
- **Recurring weekly non-working days**: one entry per resource with `recurring: { repeat: 'weekly', weekDays: 'MO,WE,FR' }` for doctor 1, `'MO'` for 2, `'TU,TH'` for 3, `'TH,FR'` for 4, and `'MO,WE'` for 5.
- **Specific individual days off**: one entry per resource with `allDay: true`, the day as `start` and `end`, and a `title` like "Dr. Alice Johnson OFF". They are tomorrow for doctor 1, two days ago for 2, three days ago for 3, in two days for 4, and in five days for 5.
- Pass a custom resource renderer to `renderResource`. The function receives the resource and returns JSX.
- In it, render an element with `resource.bgColor` as background, and in it the doctor's avatar and next to it the name, with the specialty below it. Only the specialty has the color `resource.textColor`. Put them side by side with the classes `mbsc-flex` on the outer element, `mbsc-flex-none` on the image, and `mbsc-flex-1-1` on the text.
- Give the calendar a class of your own with `cssClass`, such as `mds-hide-non-working-resources`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the calendar**: `.mds-hide-non-working-resources .mbsc-schedule-col-width` gets `width: 200px`, so the names fit into the columns. `.mds-hide-non-working-resources .mbsc-schedule-resource-title` gets `padding: 0`, so the background fills the header.
- **CSS for the header**: the outer element has `padding: 10px`. The avatar is `40px` wide and high with `margin: 10px 0`. The text has `padding: 10px`, `font-weight: bold` and `text-align: start`, the name is `14px` with `line-height: 20px`, the specialty is `14px` with `line-height: 14px` and `margin-top: 4px`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with a fixed week strip, repeated resources for each day, and a vertically scrollable time grid running from 8 AM to 8 PM.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week strip** The fixed strip below the header displays days from Monday to Friday in the selected week. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **Hidden invalid resources** Resources that are marked as unavailable for a day are hidden from that day's scheduler columns, together with their events. Every doctor has other working days: on Mondays, for example, only Dr. Catherine Lee and Dr. Daniel Kim work, on Tuesdays everybody but Dr. Catherine Lee. In addition, each doctor has a single day off around the current day.
- **Resource grouping** Each visible doctor appears as a separate resource column inside the corresponding day column.
- **Custom resources** Each resource header shows the doctor's picture, name, and specialty on a background in the color of the doctor. The column below is tinted in a lighter shade of it: purple for Dr. Alice Johnson, blue for Dr. Brian Smith, green for Dr. Catherine Lee, red for Dr. Daniel Kim, and yellow for Dr. Eva Martinez.
- **Time grid** The scheduler shows a 12-hour range from 8 AM to 8 PM and can be scrolled vertically. The columns are wide, so it also scrolls horizontally through the days.
- **Timed events** Timed events are displayed in the weekly scheduler grid as blue cards, the same for all doctors, with the event title, and the exact start and end time below it. The iOS and Windows themes add a blue stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** If events overlap, the scheduler places them side by side without hiding any of them or causing other conflicts.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Staff schedules with different working days** Hide unavailable staff from days when they are not scheduled to work.
- **Healthcare appointments** Show only doctors, specialists, nurses, or treatment rooms that are available on the selected day.
- **Consulting and professional services** Display only consultants, advisors, or service providers who are bookable on a given weekday.
- **Education and training** Hide instructors, classrooms, or labs that are unavailable on specific days.
- **Field service scheduling** Show only technicians, crews, or vehicles assigned to work in a specific daily schedule.
- **Shared equipment booking** Keep unavailable machines, rooms, vehicles, or other resources out of the visible schedule.
- **Cleaner resource-heavy schedules** Reduce empty columns in weekly scheduler views where many resources have different availability patterns.
