To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/doctors-appointment#).

## Demo description

The scheduler can be set up for scheduling/unscheduling booked appointments.
Simply set up a daily schedule view with multiple resources representing dentists or doctors.
Next to the calendar you can render a list of unscheduled appointments.

Enabling [advanced validation](https://demo.mobiscroll.com/react/scheduler/time-off-blocked-ranges#) and combining that with the
[drag & drop between the calendar and external list](https://demo.mobiscroll.com/react/scheduler/external-drag-drop-sortable-dragula#)
on a resource to resource basis you got a pretty nice working base for appointment scheduling that can be further customized.

## Implementation instructions

- Use `view: { scheduler: { type: 'day', startTime: '08:00', endTime: '20:00', allDay: false } }`.
- Define `resources` as a flat list of doctors, each with an `id` and `name`: 1 Dr. Keila Delores, 2 Dr. Gene Cortez, 3 Dr. Paula Bush, 4 Dr. Pete Nichols, 5 Dr. Jean Pearson, 6 Dr. Thelma Cain.
- Build the page with the grid classes: an element with `mbsc-grid mbsc-no-padding`, in it a `mbsc-row` with two columns, the calendar in `mbsc-col-sm-9` and the list in `mbsc-col-sm-3`. They stand side by side from 576px. The list begins with a title, `Unscheduled appointments`, with the class `mbsc-form-group-title`.
- Render the grid in a `Page`, which gives the title its font, color and padding.
- Define the scheduled events of the current day, each with `id`, `start`, `end`, `resource`, `title` (the patient), `color`, and `job`, a field of your own:
- `job1` 14:00–16:00 Myla Bennett, Wisdom tooth removal, 1, `#334ab9`
- `job2` 17:00–18:30 Beatrix Foley, Braces, 1, `#177e70`
- `job3` 8:00–9:30 Frank Watson, Teeth whitening, 3, `#d1891f`
- `job4` 10:00–12:30 Jaime Joyce, Root canal treatment, 3, `#cb3939`
- `job5` 13:00–14:00 Corey Shepard, Tooth extraction, 3, `#aba343`
- `job6` 14:00–16:00 Callie Leonard, Crown and bridge, 4, `#1ca11a`
- `job7` 17:00–18:00 Harley Thomson, Tartar removal, 4, `#a446b5`
- `job8` 9:00–11:00 Ricky Welch, Wisdom tooth removal, 6, `#334ab9`
- Block past time with two `invalid` entries: a `recurring: { repeat: 'daily', until: yesterday }` entry for all days before today, and a `{ start: yesterday, end: today }` entry where `today` is `new Date()`, the current time, and `yesterday` is midnight at the start of the previous day.
- Before the events go into the calendar, set `editable` of each one to `true` when its `start` is after `today`, and to `false` when not. This locks past appointments in place.
- Set `dragToMove: true`, `dragToCreate: true`, `eventOverlap: false`, `externalDrop: true`, and `externalDrag: true` on the calendar to enable full bidirectional drag between the calendar and the external list.
- Define the unscheduled appointments, each with `id`, `title`, `job`, `color`, `start`, `end`, and `unscheduled: true`. Only the length between `start` and `end` counts: the drop gives the event its real time and doctor.
- 8:00–9:30 Winfred Lesley, Teeth whitening, `#d1891f`. 8:00–10:00 Rosalin Delice, Crown and bridge, `#1ca11a`. 10:00–12:30 Macy Steven, Root canal treatment, `#cb3939`. 12:00–13:00 Lavern Cameron, Tartar removal, `#a446b5`.
- Render each unscheduled appointment as a component of its own: a card with the title, the length in hours below it, and the `color` as background. Get the DOM element of the card with a callback in `ref`, keep it in state, and render a `Draggable` in the card with `dragData={event}` and `element={elem}`.
- Render a `Dropcontainer` around the content of the list. Get the DOM element of the list column with a callback in `ref`, keep it in state, and pass it as `element`.
- In `onItemDragEnter`, give the column a green background (`#d0e7d2cc`) only when `args.data.unscheduled` is missing or `false` (a calendar event being dragged back). Clear the background in `onItemDragLeave` and in `onItemDrop`.
- In `onEventCreate`, set `unscheduled` of `args.event` to `false` and empty the `colors` state. In `onEventCreated`, add the event to the state with the scheduled events, remove it from the unscheduled ones by its `id`, and show a toast with `args.event.title + ' added'`.
- In `onEventDelete`, which fires for the Delete key and also when an appointment is dragged onto the list, show a toast with `args.event.title + ' unscheduled'`, remove the event from the state with the scheduled events, set its `unscheduled` to `true`, and add it to the state with the unscheduled appointments.
- In `onEventDragEnter` (fires when an external item enters the calendar), set the `colors` state to one entry: `{ background: '#f1fff24d', start: '08:00', end: '20:00', recurring: { repeat: 'daily' } }`. Empty it in `onEventDragLeave`.
- In `onEventCreateFailed` and `onEventUpdateFailed`, show a toast: "Can't add event in the past" when `args.event.start <= today`, otherwise "Make sure not to double book".
- For the toasts, keep the text and whether it is open in state, and render one `Toast` with `message`, `isOpen` and `onClose`. In `onClose`, set the open state back to `false`.
- **CSS for the calendar**: `.mbsc-readonly-event` inside the calendar column gets `opacity: .6`, so the locked appointments look paler. The column has `border-right: 1px solid #ccc`.
- **CSS for the list**: the column has `height: 100%` and `overflow: auto`. A card has `color: #fff`, `background: #999`, `padding: 10px`, `margin: 20px`, `border-radius: 8px` and `font-family: -apple-system, Segoe UI, Roboto, sans-serif`. The gray background is for an appointment that has no color of its own.
- **Height**: the `mbsc-grid`, the `mbsc-row` and the calendar column get `height: 100%`, and so does every element around them up to the page (`html` and `body`). Without it, the calendar is as high as its whole time grid.

## What this demo shows

- A desktop daily scheduler for doctor or dentist appointments, with date navigation, multiple resources, a scrollable time grid, and an external list of unscheduled appointments.
- **Header navigation** The month and year label in the top left opens a small calendar for picking another date. The previous and next arrows on the right move between days, and the Today button between them jumps back to the current day. The arrows are blue in the iOS theme.
- **Day header** The current or selected date and short weekday name are shown below the main navigation.
- **Resource strip** Six resources are shown below the date header, representing dentists or doctors, from Dr. Keila Delores to Dr. Thelma Cain.
- **Time grid** The scheduler displays a vertical day grid from 8 AM to 8 PM for the selected day.
- **Current time** A line across the time grid marks the current time, which stands at its left end: in blue, and in the iOS theme in white on a blue label.
- **Past hours** Time ranges before the current time are disabled and shown with a gray background.
- **Disabled past interactions** Disabled past hours block event creation and drag-and-drop interactions in those time ranges.
- **Past events** Appointments that have already started remain visible, but they are paler than the others and cannot be moved.
- **Failed drops in the past** When a user drops an appointment from the list on a past time, or drags on past hours to create one, a bottom-center toast appears with the message: `Can't add event in the past`.
- **External task list** A panel on the right titled `Unscheduled appointments` shows four unscheduled appointments by default, each with its length below: `Winfred Lesley - Teeth whitening` 1.5 hours - ochre, `Rosalin Delice - Crown and bridge` 2 hours - green, `Macy Steven - Root canal treatment` 2.5 hours - red, `Lavern Cameron - Tartar removal` 1 hour - purple.
- **External drag and drop** Appointments can be dragged from the external list onto the scheduler to add appointments. They keep their length, and disappear from the list. While an appointment is over the scheduler, the time grid is tinted in a very light green.
- **Unscheduling events** Scheduled appointments that have not started yet can be dragged from the scheduler and dropped back onto the external list. Selecting one and pressing Delete moves it there too.
- **Confirmation messages** When an appointment is scheduled from the external list, a bottom-center toast confirms that the client was added, such as `Lavern Cameron added`. When an appointment is moved back to the external list, a toast confirms that the client was unscheduled, such as `Myla Bennett unscheduled`.
- **External task list state** When a scheduled event is dragged over the external list, the panel background changes to light green.
- **Event rendering** Events appear as colored cards with the patient name as title, and the event time below it. The iOS and Windows themes add a colored stripe on the left side of the card, and the iOS theme shows the title in bold.
- **Event overlapping** Events cannot overlap. If a user tries to create or move an event and it overlaps another scheduled event, a bottom-center toast appears with the message: `Make sure not to double book`.
- **Hover behavior** Hovering the time grid shows a time indicator that follows the pointer in 15-minute increments.
- **Event interactions** Hovering over a future event highlights it. It can be dragged to another time or to another doctor, but its length can't be changed.
- **Event creation** On future hours, clicking and dragging on the time grid creates a new event and shows a bottom-center toast with the message: `New event added`. A click or a double-click alone creates nothing.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Dental clinics and dental practices** Schedule patients with specific dentists or hygienists while keeping new or unconfirmed appointments in an unscheduled queue until a resource becomes available.
- **Medical offices and healthcare providers** Manage consultations, treatments, examinations, and follow-up visits across multiple doctors, nurses, or specialists.
- **Veterinary clinics** Coordinate appointments across veterinarians, treatment rooms, and support staff while tracking patients waiting to be scheduled.
- **Beauty salons and spas** Assign customers to stylists, therapists, or treatment rooms and drag unscheduled bookings into available time slots.
- **Physical therapy and rehabilitation centers** Schedule therapists, treatment sessions, and equipment while maintaining visibility into pending appointments.
- **Automotive service centers** Organize repair jobs, inspections, and maintenance appointments across service technicians and service bays.
- **Professional service businesses** Manage consultations, assessments, interviews, or client meetings across multiple specialists or advisors.
- **Home services and field operations** Schedule technicians, installers, inspectors, or maintenance crews and assign incoming jobs from a backlog.
- **Call centers and customer appointment teams** Coordinate customer appointments across available agents while tracking unassigned requests.
- **Educational and tutoring services** Match students with instructors, classrooms, or training resources and schedule sessions as availability opens up.
