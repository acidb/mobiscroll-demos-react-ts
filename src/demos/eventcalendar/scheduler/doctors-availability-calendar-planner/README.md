To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/doctors-availability-calendar-planner#).

## Demo description

You can tailor the scheduler to show availability per doctor using visual indicators in each column.
Availability is marked with a green status track on the left side of each doctor's column,
making open slots easy to spot and supporting quick scheduling decisions.

To create the visual indicator, we added extra resource columns with a narrow width, styled using a custom CSS class set via the `cssClass` property in the resource data. The availability track is shown using events placed on these columns, with their content hidden via renderSchedulerEvent option and resized responsively based on the narrow resource column width. Time ranges outside each doctor's working hours are disabled to reflect their actual schedule.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, startTime: '08:00', endTime: '18:00', timeCellStep: 20, timeLabelStep: 20, allDay: false } }`. Set `groupBy: 'date'` so all doctor columns appear side by side under each day heading.
- Define `resources` in interleaved pairs for each doctor: a narrow "bar" resource (even ID, `color: 'rgb(40, 179, 114)'`, `cssClass: 'mds-healthcare-res-col-bar'`) immediately followed by the doctor resource (odd ID, `name`, `img`, `description`, `color`, `cssClass: 'mds-healthcare-res-col'`). The bar column renders as a narrow green availability track to the left of the doctor's appointment column.
- Bar resources 4, 6, 8, 10, 12 also carry `eventCreation: false`; bar resource 2 does not. Set it on all six, so that no appointment can be created on a bar when you turn on creating.
- The doctors, with ID, profession, color, picture (all under `https://img.mobiscroll.com/demos/`) and working hours:
- 1 Dr. James Cole, Injury Recovery Specialist, `rgba(255, 204, 193)`, `m4.png`, 10:00–18:00, bar 2
- 3 Dr. Anna Hayes, Sports Physiotherapist, `rgb(193, 221, 195)`, `f3.png`, 8:00–16:00, bar 4
- 5 Dr. Mark Lewis, Mobility Recovery Expert, `rgb(134, 224, 193)`, `m3.png`, 9:00–17:00, bar 6
- 7 Dr. Emily Carter, Chiropractic Specialist, `rgb(255, 193, 228)`, `f1.png`, 10:00–18:00, bar 8
- 9 Dr. Robert Stone, Orthopedic Surgeon, `rgb(193, 204, 255)`, `m2.png`, 8:00–16:00, bar 10
- 11 Dr. Sophia Miller, Sports Physiotherapist, `rgb(255, 223, 176)`, `f2.png`, 9:00–17:00, bar 12
- Add a `type: 'availability'` event for each bar resource covering the doctor's working hours (`start`/`end` as times, such as `'10:00'` and `'18:00'`), with `recurring: { repeat: 'daily' }`, `editable: false`, and a `tooltip` such as `'Availability: 10:00 - 18:00'`. `type` is a field of your own. These events serve purely as a visual availability indicator.
- Add the appointments of the doctors with `resource`, `title` (the name of the patient), `start`, and `end`, within the working hours. Of the 73 sample appointments, 72 start 8 to 10 days before the current day, and one starts two days after it (Liam Scott, 14:20–15:00, resource 9). They all repeat with `recurring: 'FREQ=DAILY;COUNT=10;INTERVAL=3'`, so every day around today has some. They have no color of their own and get the one of their doctor.
- Define `invalid` entries per doctor pair: apply two recurring entries to both the bar and doctor resource IDs, such as `resource: [1, 2]` — one covering `'00:00'` to the working-hours start and one from the working-hours end to `'24:00'`, each with `recurring: { repeat: 'daily' }`. This greys out off-hours on both the bar and appointment columns simultaneously.
- Pass a function to `renderSchedulerEventContent` for the title of the events: return "Patient: " and `event.title` when `event.original.type` is not set, and `null` for the availability events, to hide their content.
- Pass a function to `renderResource` for the two column types: for doctor columns (`resource.cssClass === 'mds-healthcare-res-col'`), return an avatar image alongside the doctor's name and description; for bar columns, return an empty fragment.
- Put the avatar and the text side by side with the classes `mbsc-flex` on the element around them, `mbsc-flex-none` on the image, and `mbsc-flex-1-1` on the text.
- The code sets `eventOverlap: false` and `dragTimeStep: 20`, but doesn't turn on creating, moving, or resizing. For that, set `clickToCreate: true`, `dragToCreate: true`, `dragToMove: true`, and `dragToResize: true`. Then the appointments snap to 20 minutes, can't overlap, and can't be placed on the disabled hours.
- With creating turned on, a new event has the title "New event". The content function shows "Patient: John Doe" for it, as a placeholder.
- In `onEventCreated`, `onEventUpdated`, and `onEventDeleted`, show a toast with "Appointment created", "Appointment updated", or "Appointment deleted": keep its text and whether it is open in state, and render a `Toast` with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`.
- Give the calendar a class of your own with `cssClass`, such as `mds-healthcare`, and start the CSS rules for the calendar's own elements with it.
- **CSS for the columns**: `.mds-healthcare-res-col` gets `width: 210px` and `border: 0 !important`, `.mds-healthcare-res-col-bar` gets `width: 14px`. `.mds-healthcare .mbsc-schedule-time-col` and `.mds-healthcare .mbsc-schedule-time-wrapper` get `width: 80px`, because the time labels are longer with minutes.
- **CSS for the green line**: `.mds-healthcare-res-col-bar .mbsc-schedule-event-bar` gets `width: 4px` and `border-radius: 3px`, `.mds-healthcare-res-col-bar .mbsc-schedule-event-range` gets `display: none`, and `.mds-healthcare-res-col-bar .mbsc-schedule-event` gets `margin-left: 5px`.
- **CSS for the resource header**: `.mds-healthcare .mbsc-schedule-resource-title` gets `padding: 0`. The text has `padding: 10px`, `font-weight: 500` and `text-align: start`, the name is `16px` with `font-weight: 600` and `line-height: 20px`, the profession is `12px` with `line-height: 14px` and `margin-top: 4px`. The avatar is `40px` wide and high with `margin: 10px 0`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the calendar is as high as its whole time grid, and the header scrolls away with the page.

## What this demo shows

- A desktop-style work-week scheduler with a fixed Monday-to-Friday header, repeated doctor resources for each day, and a scrollable 10-hour time grid for the selected week. It opens at the current day and time.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between weeks, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Week view** The fixed strip below the header displays the days of the selected week. The current day is marked by a blue circle in the iOS and Material themes, and by a blue line above it in the Windows theme.
- **Resources** Each day repeats the same six doctors, showing an avatar, the doctor's name in bold, and the doctor's profession below the name.
- **Resource columns** Each resource has its own column inside the day column.
- **Doctor availability** Availability is marked with a narrow green line on the left side of each doctor's column, from the start to the end of the doctor's working hours, making open slots easier to identify. Hovering the line shows the hours as a tooltip, such as `Availability: 10:00 - 18:00`.
- **Time grid** The scheduler displays time from 8 AM to 6 PM, in steps of 20 minutes.
- **Scrolling behavior** The scheduler can be scrolled vertically through the time grid and horizontally across the days of the week and their resource columns. One day with its six doctors is more than 1300px wide.
- **Timed events** The appointments are displayed in the weekly scheduler grid as cards in the light color of their doctor, with a title such as `Patient: Emma Davis` and the exact start and end time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Disabled hours** Each doctor has individual working hours: 10 AM to 6 PM, 8 AM to 4 PM, or 9 AM to 5 PM. Time ranges outside those hours are disabled and shown with a gray background.
- **Event interaction** Hovering an event highlights it, and clicking it selects it.

## Best for

- **Healthcare and medical practices** Schedule patients across doctors, specialists, therapists, nurses, or treatment rooms while keeping provider availability visible.
- **Fitness and wellness centers** Show the appointments of trainers, instructors, physiotherapists, massage therapists, and treatment rooms next to their working hours.
- **Beauty salons and spas** Show the customers of stylists, beauticians, therapists, and service stations throughout the day.
- **Professional services and consulting firms** Schedule client meetings, consultations, coaching sessions, legal appointments, or financial advisory meetings across multiple consultants.
- **Educational institutions and tutoring centers** Coordinate classes, tutoring sessions, instructors, training rooms, and student appointments.
- **Recruitment and HR teams** Show candidate interviews across recruiters, hiring managers, interview panels, and meeting rooms.
- **Field service and maintenance operations** Schedule technicians, inspectors, engineers, or repair specialists and see when each of them is on duty.
- **Customer support and service centers** Plan appointments, consultations, onboarding sessions, or customer meetings across available agents and specialists.
- **Equipment and facility booking systems** Show reservations for meeting rooms, studios, workspaces, vehicles, machinery, or shared equipment with their opening hours.
- **Legal, accounting, and financial firms** Coordinate client appointments, consultations, audits, reviews, and advisory sessions across professionals.
- **Real estate agencies** Schedule property viewings, inspections, appraisals, and client meetings across multiple agents.
- **Creative agencies and production teams** Organize project reviews, design consultations, photo shoots, studio bookings, and production resources.
- **Higher education and research organizations** Schedule faculty office hours, lab sessions, equipment usage, academic advising, and research facilities.
