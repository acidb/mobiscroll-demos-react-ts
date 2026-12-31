To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/display-resource-information-on-hover#).

## Demo description

Displaying information in a tooltip can come in handy when space is tight but information matters. When hovering over a resource cell, the `onResourceHoverIn` and `onResourceHoverOut` [lifecycle events](https://demo.mobiscroll.com/react/timeline/event-hooks#) are triggered, which can be used to show/hide rich tooltips. Information and actions shown here won't clutter the main view, keep the timeline clean while still giving quick access to content that helps.

- **Do you want to learn more about customizing the resource header?** [Take a look at this example &#8594;](https://demo.mobiscroll.com/react/scheduler/custom-resource-header-template#)

## Related demos

- [Take a look at this example &#8594;](https://demo.mobiscroll.com/react/scheduler/custom-resource-header-template#)

## Implementation instructions

- Use `view: { timeline: { type: 'day', startTime: '07:00', endTime: '22:00' } }` — a single-day view showing 7am–10pm.
- Define 8 worker resources, each with `id`, `name`, `color`, `profession`, `avatar` (image URL), and `cost` ($/hour).
- Add task events for yesterday, today and tomorrow, with start and end times on the hour. Each has `start`, `end`, `title`, and `resource`, the `id` of its worker.
- **Custom resource row** (`renderResource`): renders the worker's avatar image alongside their name and profession. The function receives the resource object.
- **Hover tooltip** — implemented with debounced open/close timers to avoid flickering and to allow the cursor to travel from the resource row into the popup without dismissal, as the next steps say.
- `onResourceHoverIn`: cancel both timers, start a 100ms open timer. When it fires: compute total scheduled hours for the resource (see below), keep `args.target` in a ref and add a CSS highlight class of your own to it, set the state of the tooltip (avatar, name, hourly rate, formatted date, total hours + total cost), call `position()` of the popup, through a `ref` on the `Popup`, then open the popup by setting its `isOpen` to `true`.
- `onResourceHoverOut`: remove the highlight class from `args.target`, cancel the open timer, start a 200ms close timer that sets `isOpen` to `false`.
- On an element around the content of the popup: `onMouseOver` cancels the close timer (keeps popup open); `onMouseLeave` starts the close timer again.
- **Popup**: `display: 'anchored'`, `showOverlay: false`, `touchUi: false`, `width: 280`. Content: avatar + name + a "Pay" button (outline, in the `success` color) in the header row; below that, the hourly rate and a line showing the selected day, its total hours and total cost (`hours * rate`), such as "30 Wed Dec 2026" and "8h, $176".
- **Custom popup positioning** (`onPosition` of the popup): read the hovered resource element's `getBoundingClientRect()`, and set `style.left` and `style.top` of the `.mbsc-popup` element in `args.target`: 10px to the right of the resource element (`rect.right + 10`) and 10px above its top (`rect.top - 10`). For RTL, set `style.right` to `window.innerWidth - rect.left + 10` in place of `left`. Return `false` to suppress Mobiscroll's default positioning.
- **Total hours**: call `getEvents()` of the calendar, through a `ref` on the `Eventcalendar`. Without arguments it returns the events of the day in view. Filter them by resource id, and sum `(end - start) / (1000 * 60 * 60)`, with `start` and `end` turned into dates by `new Date()`.
- **Date display**: track the visible date via `onPageChange` (`args.firstDay`), starting with today; format it with `formatDate('D DDD MMM YYYY', date)` for the tooltip.
- **"Pay" button**: closes the tooltip and shows a `Toast` with "NAME paid", the name of the worker.
- When the tooltip and the toast close, set their `isOpen` back to `false`.
- **CSS**: the avatar is `40px` wide and high. In the row the name and the profession stand beside it with `margin: 0 8px`; the name has `line-height: 24px`, the profession `font-size: 12px`, `line-height: 18px` and `opacity: .5`. The highlight is `text-decoration: underline`, with the selector `.my-hover.mbsc-timeline-resource`, because `args.target` is the `.mbsc-timeline-resource` element. In the popup the header row is `35px` high, the name `18px` with `padding: 16px 10px`. The "Pay" button is small: it has the class `mbsc-button-xs` and one of your own, `.my-pay.mbsc-button { margin: 0; padding: 0 10px; line-height: 24px }`, with a text of `12px`. The lines below the header row begin `23px` under it, in `14px` with `line-height: 22px`; the values stand on the right with `float: right` (`left` in RTL).

## What this demo shows

- A desktop resource timeline with hours arranged horizontally and worker resources listed as rows on the left.
- **Header navigation** The month and year label opens date navigation, the previous and next arrows move between days, and the Today button returns to the current date.
- **Day view** The day strip shows the selected day, with the current date highlighted. The timeline displays hourly columns from 7 AM to 10 PM.
- **Resources** Each of the 8 workers appears as a separate resource row with an avatar, name, and profession in the resource column.
- **Resource hover** Hovering over a resource cell underlines the name and the profession, and opens a custom popup with additional worker details to the right of the cell.
- **Resource popup** The popup shows the worker avatar, name, hourly rate, scheduled hours for the selected day, estimated earnings, and a Pay action button. For example, Daniel Wilson has "Hourly rate $22", and the date with "8h, $176".
- **Popup closing** The popup stays open while the pointer is over the cell or over the popup, and closes shortly after it left both.
- **Payment** Clicking Pay closes the popup and shows a toast, such as "Daniel Wilson paid".
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with a left color stripe, a bold title, and the exact start and end time below the title. They have the color of their worker.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range. There are tasks for yesterday, today and tomorrow.
- **Event interaction** Events highlight on hover. Creating, moving, resizing and deleting events is not turned on.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline supports horizontal and vertical scrolling for navigating through time and resources.

## Best for

- **Workforce management** Showing employee schedules together with role, cost, and daily workload details.
- **Field service scheduling** Reviewing technician assignments while keeping profile details and pay-related actions close to the schedule.
- **Construction and maintenance planning** Coordinating resource-based work across a day timeline with quick access to worker information.
- **Healthcare staffing** Comparing staff assignments by time and resource while showing contextual staff details only when needed.
- **Payroll-aware scheduling** Displaying scheduled hours, hourly rates, estimated earnings, and payment actions alongside planned work.
- **Resource-heavy operations** Keeping the timeline readable while making worker metadata available from the resource column.
