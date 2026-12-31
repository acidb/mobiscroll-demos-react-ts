To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/scheduler/custom-event-tooltip#).

## Demo description

There are several approaches to showing a tooltip when hovering events.

**The native tooltip**
By default, the calendar shows the browser native tooltip when hovering over the event. This includes the times and title of the event, which does the job most of the times.
For showing a custom text use the `tooltip` property of the data object. This tooltip is specific to every event.
If you want to hide the native tooltip, you can set the `showEventTooltip` to `false`.

**Fully custom tooltip**

Setting the `showEventTooltip` to false gives room for a fully custom tooltip that can be implemented by using the `onEventHoverIn` and `onEventHoverOut` lifecycle events. With the help of the Mobiscroll popup you can show a custom tooltip that holds details, actions applicable to the event it is anchored to.

**Showing a third party popup**
There are cases when you are using a third party library, something like md-boostrap. For those cases, turn the browser native tooltip off with the
`showEventTooltip` option and use the third-party tooltip accordingly.
In case of md-boostrap, you can add the tooltip directive to the [custom event template](https://demo.mobiscroll.com/react/scheduler/customizing-events#)
so that the library knows where and when to show the tooltip.

## Implementation instructions

- Use `view: { scheduler: { type: 'week', startDay: 1, endDay: 5, startTime: '08:00', endTime: '16:00', allDay: false } }`: Monday to Friday, 8 AM to 4 PM, without a row for all-day events.
- Define 3 doctor resources with `id`, `name`, and `color`: `1` Dr. Breanne Lorinda (`#b33d3d`), `2` Dr. Ryan Melicent (`#309346`), and `3` Dr. Meredith Chantelle (`#c77c0a`). Each appointment event carries custom properties: `age`, `confirmed` (true or false), `reason`, and `location`, in addition to `title`, `start`, `end`, and `resource`.
- Set `dragToMove: true`, and `clickToCreate: false`, `dragToCreate: false`, and `dragToResize: false`.
- Set `showEventTooltip: false`, so that the native tooltip of the browser doesn't appear.
- The tooltip is a popup with `display: 'anchored'`, `touchUi: false`, `showOverlay: false`, `scrollLock: false`, and `contentPadding: false`. Its anchor is the element of the event: `args.domEvent.target.closest('.mbsc-schedule-event')`, set in the same step that opens the popup.
- The texts of the tooltip come from the event: `event.title + ', Age: ' + event.age`, the time as `hh:mm A` for the start and the end, `Confirmed` or `Canceled` by `event.confirmed`, `event.reason`, and `event.location`. The background color of the header is the `color` of the doctor, `args.resourceObj.color`.
- Render a `Popup` next to the `Eventcalendar`, with the options above and `width={400}`. Keep `isOpen`, the `anchor`, the event, and the texts in state, and set the `isOpen` state to `false` in `onClose`. Format the times with `formatDate('hh:mm A', new Date(event.start))`.
- Use the same function for `onEventHoverIn` and `onEventClick`, so that the tooltip also opens on a tap. It clears a waiting close timer and sets it to `null`, fills the state from `args`, and opens the popup.
- Keep the close timer in a `useRef`. `onEventHoverOut` starts it with 200 ms when none is waiting, and it closes the popup. Put the content of the popup into a `div`: its `onMouseOver` clears the timer and sets it to `null`, and its `onMouseLeave` starts it again. This way the pointer can move from the event into the tooltip.
- Content of the tooltip: a header with the name and age on the left and the time on the right (`mbsc-pull-right`), then a `div` with the class `mbsc-padding`. In it, one row each for the status, the reason, and the location, with the value in a `span` with the class `mbsc-light`. The status button is in the row of the status. The buttons `View patient file` and `Delete appointment` stand below the rows.
- The colors of the buttons: `color: 'warning'` for `Cancel appointment` and `color: 'success'` for `Confirm appointment`, both with `variant: 'outline'`; `color: 'secondary'` for `View patient file`; `color: 'danger'` and `variant: 'outline'` for `Delete appointment`. The status and the delete button stand on the right (`mbsc-pull-right`).
- Each button closes the tooltip and shows a toast: `Appointment confirmed` or `Appointment canceled`, `View file`, `Appointment deleted`.
- Use `Button`s, and one `Toast` with `isOpen`, `message`, and `onClose`. The status button sets the events state to a new array, in which the appointment has the other `confirmed` value; the delete button leaves the appointment out. Find it by its `id`: the calendar gives one to every event that has none.
- The CSS of the tooltip: `.mds-tooltip { font-size: 15px; font-weight: 600; }` on the element around the content, `.mds-tooltip-header { padding: 12px 16px; color: #eee; }` on the header, and `.mds-tooltip-label { line-height: 32px; }` on each row, which also has the class `mbsc-margin`.
- The CSS of the three buttons, which have the class `mds-tooltip-button`: `.mds-tooltip-button.mbsc-button { font-size: 16px; margin: 0; line-height: 32px; padding-top: 0; padding-bottom: 0; }` and `.mds-tooltip-button .mbsc-button-txt { font-size: 14px; padding-left: 0; padding-right: 0; }`. Without it, the buttons are larger in the iOS and Material themes.
- Close the tooltip at once in `onEventDragStart`.
- The calendar fills the height that it gets and scrolls inside it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page. Without a height, the calendar is as tall as its content, and the page scrolls.

## What this demo shows

- A desktop weekly scheduler from Monday to Friday, with the resources and the days of the week in a strip at the top, the same days repeated for each resource, and a time grid from 8 AM to 4 PM.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between weeks and jump back to the current day.
- **Resources with week view** The strip below the header displays the three doctors, and below each of them the days of the selected week. When the columns don't fit next to each other, the scheduler scrolls horizontally.
- **Time grid** The scheduler shows an 8-hour range from 8 AM to 4 PM. When its height is limited, the grid scrolls vertically, and the strip stays in place.
- **Timed events** Timed events are displayed in the weekly scheduler grid as colored cards in the color of their doctor, with the event title and, below it, the exact start and end time. In the iOS and Windows themes, a card is a light shade of its color, with a stripe in the full color on the left. In the Material theme, the whole card has the full color. The title is bold only in the iOS theme.
- **Current time** Between 8 AM and 4 PM, a blue current-time line appears across the time grid.
- **Hover behavior** Hovering over the time grid shows a time indicator that follows the cursor in 15-minute increments.
- **Moving events** An event can be dragged to another time, day, or doctor. The tooltip closes when the dragging starts. Events cannot be resized or created.
- **Custom event tooltip** Hovering over an event, or clicking it, opens a custom tooltip below the event, or above it when there is no room below. It stays open while the pointer is over the event or over the tooltip, and closes 200 milliseconds after the pointer has left both.
- **Tooltip header** The tooltip header uses the doctor's color and shows the patient name and age, such as `Jude Chester, Age: 69`, and the start and end time of the event, each with two digits for the hours, such as `08:00 AM`.
- **Tooltip details** The tooltip body shows `Status`, `Reason for visit`, and `Location` rows.
- **Appointment status** The `Status` row shows `Confirmed` or `Canceled`. Every appointment that is not confirmed is `Canceled`.
- **Status action** The tooltip shows either an outlined green `Confirm appointment` or an outlined orange `Cancel appointment` button, based on the current appointment status.
- **Status feedback** Clicking the status action changes the appointment status, closes the tooltip, and shows the toast message `Appointment confirmed` or `Appointment canceled`.
- **Reason for visit** The tooltip includes a short description of why the patient is visiting, such as `Headaches morning & afternoon`.
- **Location** The tooltip shows the appointment location, such as `Topmed, Building A, Room 203`.
- **Footer actions** The footer includes a gray `View patient file` button on the left and an outlined red `Delete appointment` button on the right.
- **View patient action** Clicking `View patient file` closes the tooltip and shows a toast message with the `View file` text. It opens no file.
- **Delete action** Clicking `Delete appointment` removes the event, closes the tooltip, and shows the toast message `Appointment deleted`.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Appointment schedulers** Showing patient appointments with status, reason, location, and event-specific actions.
- **Healthcare scheduling** Building scheduler views where users need quick access to appointment details without opening a separate page.
- **Desktop workflows** Presenting a weekly scheduler layout with hover states, selection states, and header navigation.
- **Event detail previews** Displaying structured event information in a custom tooltip anchored to the hovered event.
- **Inline appointment actions** Letting users confirm, cancel, or delete appointments directly from the scheduler.
