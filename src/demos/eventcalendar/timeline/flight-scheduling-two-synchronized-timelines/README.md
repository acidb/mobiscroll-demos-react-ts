To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/flight-scheduling-two-synchronized-timelines#).

## Demo description

For creating complex dashboards like for managing jet bookings sometimes two separate timeline instances are necessary.

Sticking two instances together with synchronized horizontal scrolling allows for a setup where the top timeline is a list of bookings with one passenger per row and the bottom timeline holds the available aircraft.

Events can be dragged from the top timeline to the bottom one (`externalDrag`, `externalDrop`) and then between aircraft (`dragToMove`), but they are fixed in time (`dragInTime: false`), meaning the start and end cannot be changed. Things like `eventOverlap` is set to `false` to avoid overlapping events.

## Implementation instructions

- Render two Eventcalendar instances stacked vertically in one container (`mbsc-flex-col`): the top shows passenger bookings (one row per passenger; drag-out and delete only) and the bottom shows jet aircraft grouped by operator.
- Use `view: { timeline: { type: 'day', size: 1 } }` on both calendars so they show the same single day.
- **Resources of the top calendar**: 12 passengers, each with an `id` (1 to 12) and a `name`: Alison Reyes, Shauna Perry, Jan Whitney, Freddie Durham, William Dillon, Tyrell Edwards, Caitlyn Riddle, Liam Mays, Frank Medina, Calvin Larsen, Heather Walsh, Conner Paul.
- **Data of the top calendar**: the bookings, each with `start`, `end`, a route as `title` ("Budapest - Ljubljana") and the passenger's `id` as `resource`. Two for each passenger on the current day, such as 6:00–10:00 and 15:00–18:00, and nine on the next day. They have no `color`, so they get the default blue.
- **Data of the bottom calendar**: a separate array with the scheduled flights, where `resource` is the `id` of a jet: Barcelona - Dubai (10:00–17:00, jet 4), Toronto - Rome (7:30–16:00, jet 8), Ljubljana - Budapest (4:00–8:00, jet 1), Paris - Washington, D.C. (2:00–10:00, jet 2), New York - Istanbul (12:00–23:00, jet 7), Moscow - Tokyo (15:00–23:00, jet 3).
- On the top calendar, set `externalDrag: true` so bookings can be dragged out onto the bottom calendar. Set `eventDelete: true` to allow deleting bookings directly with the Delete or Backspace key. Disable `dragToMove`, `dragToCreate`, and `dragToResize`.
- On the bottom calendar, set `externalDrop: true` to accept dropped bookings, `dragToMove: true` to allow reassignment, `dragInTime: false` to prevent time changes, and `eventDelete: true`. Disable `dragToCreate` and `dragToResize`. Set `eventOverlap: false` to prevent double-booking a jet.
- Set `showControls: false` on the bottom calendar so only the top calendar shows the navigation header, and keep both on the same date:
- Keep the date in state, with `new Date()` at the start, and pass it as `selectedDate` to the bottom calendar. In `onPageLoading` of the top calendar, set it to `args.firstDay` in a `setTimeout` (the demo waits 100 ms), once the bottom calendar is there. In `onSelectedDateChange` of the bottom calendar, set it to `args.date`.
- Synchronize horizontal scrolling: in `onPageLoaded` for each calendar, locate its `.mbsc-timeline-grid-scroll` scroll container and attach a scroll listener, only the first time. Each listener copies `scrollLeft` to the other container. Use two boolean skip-flags to prevent infinite scroll loops. Remove the listeners in `onDestroy`.
- Define the bottom calendar's resources as a two-level tree: operator groups with `eventCreation: false`, so their own rows take no flights, and in their `children` the individual jet leaf nodes with custom `img`, `code`, and `crew` properties. All jets have `color: '#1dab2f'`, which makes the scheduled flights green.
- The jets, with `id`, `name`, `code` and `crew`. **Prestige Air**: 1 Red Bolt `#AF 7703` 52, 2 Skyroar `#BQ 4718` 47, 3 Agile Raven `#ZM 8430` 24. **Elite Wings**: 4 Monsterbolt `#XG 5500` 43, 5 Airrise `#FL 2531` 22, 6 Starblast `#PA 6487` 84, 7 Ebonfire `#PP 9812` 28. **Luxury Skies**: 8 Dark Bee `#DN 3191` 36, 9 Keen Sparrow `#ZW 2328` 76, 10 Jagged Bolt `#RX 9898` 37. The photos are `https://img.mobiscroll.com/demos/jet-1.jpg` to `jet-10.jpg`, by `id`.
- Use `renderResource` on the bottom calendar to show a jet photo, name, tail code, and crew count for leaf nodes, and just the operator name for group nodes, which are the ones with `children`.
- Use `onEventDragStart` on the bottom calendar to compute availability. It fires for its own flights and also when a booking of the top calendar is dragged. Find all scheduled flights that overlap the dragged event's time window, except the dragged event itself (compare the `id`), and collect their jet resource IDs.
- Set these IDs as the `resource` array of one `invalid` item with `recurring: { repeat: 'daily' }` and `cssClass: 'md-drag-drop-invalid'`: the whole row of each of these jets is closed and gets the stripes. Also set `cssClass: 'md-drag-drop-faded'` on every scheduled flight of these jets to visually grey them out.
- Keep `invalid` in state, and pass it to the bottom calendar.
- Use `onEventDragEnd` to clear the `invalid` array and remove the fade class from all flights.
- Use `onEventCreated` and `onEventDeleted` of the bottom calendar to update the scheduled flights state: add `args.event` to a copy of the array, or filter it out by its `id`. Use `onEventCreateFailed` and `onEventUpdateFailed` when a booking cannot be placed due to a conflict.
- Show the messages with the `Toast` component with `display="center"`: keep `message` and `isOpen` in state, set both in the handlers, and set `isOpen` back to `false` in its `onClose`. The texts are "Flight scheduled" for a new flight and "There's already a flight on this date" for a conflict.
- Give each calendar a class of its own with `cssClass`, to find its scroll container and for the CSS.
- **CSS for both calendars**: `.mbsc-eventcalendar` has `height: 500px`, so each one scrolls vertically by itself, and their container `min-height: 500px` and `height: 100%`. The top one has `border-bottom: 5px solid #ccc`. `.mbsc-timeline-row-gutter` has `height: 6px`, `.mbsc-timeline-resource` has `padding-left: 5px !important`.
- **CSS for the bottom calendar**: `.mbsc-timeline-header` and `.mbsc-timeline-header-sticky` get `display: none`. The rows of the groups, `.mbsc-timeline-parent`, have `height: 32px`, and `.mbsc-timeline-resource-depth-step` has `width: 0`, so the jets aren't indented.
- **CSS for the jets**: the photo has `max-width: 55px`, `max-height: 55px` and rounded corners of `4px`. The texts next to it have `font-size: 12px` and `margin-left: 16px`, the tail code and the crew count are `#939995`.
- **CSS for dragging**: `.md-drag-drop-faded` has `opacity: 0.3`, and `.md-drag-drop-invalid.mbsc-schedule-invalid` the background `repeating-linear-gradient(-45deg, #f3f3f3, #f3f3f3 11px, #e5e5e5 11px, #e5e5e5 22px)`.

## What this demo shows

- Two stacked daily timeline views are synchronized horizontally so flights can be planned across two resource types on the same 24-hour time scale.
- **Header navigation** The month and year label in the top left opens date navigation, while the previous and next arrows and the Today button on the right make it easy to move between days and jump back to the current day. The second timeline follows the day of the first one.
- **Date strip** The strip below the header shows the selected day with its weekday, month and year, such as "13 Wed Jan 2027", with the current date highlighted.
- **Time grid** The timeline uses hourly columns across a 24-hour day.
- **Current time** A vertical line with a time label marks the current time.
- **Start position** Both timelines open at the current time.
- **Top timeline** The first timeline shows the booked flights of 12 passengers, one row for each passenger: 24 flights on the current day and nine on the next one.
- **Bottom timeline** The second timeline hides its own day and hour header while keeping the aircraft resources visible. It starts with six scheduled flights on the current day.
- **Aircraft resources** The bottom timeline uses expandable and collapsible resource groups with aircraft resources inside each group: Prestige Air with three aircraft, Elite Wings with four and Luxury Skies with three. All groups are open at the start.
- **Custom resource rendering** Aircraft rows show a photo on the left, the aircraft name with the aircraft number in gray below it, and a pilot emoji with the crew number in the bottom-right corner.
- **Event cards** Events are rendered as cards with a left accent stripe, blue in the first timeline and green in the second one, with the flight route in bold, and the exact start and end time below the title.
- **Event positioning** Events are positioned by assigned resource and by start and end time.
- **Event movement** Events keep their original time range while they are dragged. Scheduled flights can be moved to another aircraft, but the flights of the first timeline can't be moved from one passenger to another.
- **Cross-timeline drag and drop** Flights can be dragged from the first timeline to the second timeline to assign them to aircraft. A flight that was dropped there disappears from the first one.
- **Availability while dragging** While a flight is dragged, the row of every aircraft that already has a flight in the same time gets a striped gray background, and the flights in these rows are faded.
- **Scheduled state** After a flight is dropped onto the aircraft timeline, the event changes to green and a confirmation toast, "Flight scheduled", appears in the middle of the screen.
- **Drop restrictions** Scheduled flights cannot be dragged back to the first timeline, and the rows of the groups take no flights. A flight that is let go over the row of a group counts as dropped on the last aircraft it passed on the way, or stays where it was when it passed none.
- **Overlap prevention** Flights cannot overlap on the same aircraft resource during the same time period.
- **Conflict feedback** When a flight is dropped on an occupied aircraft, it goes back to its place and a toast message indicates the conflict: "There's already a flight on this date".
- **Deleting** The Delete or Backspace key removes the selected flight, in both timelines.
- **Event interaction** Events are highlighted on hover.
- **Event selection** Clicking an event selects and highlights it.
- **Vertical scrolling** The resource area scrolls vertically so more resources can be displayed within each timeline.

## Best for

- **Airline operations** Planning flights across passenger bookings and aircraft resources on a shared time scale.
- **Flight scheduling** Assigning scheduled flights to available aircraft without changing their time range.
- **Charter bookings** Reviewing the booked flights of each passenger alongside aircraft availability.
- **Fleet planning** Managing aircraft availability and scheduling conflicts in a timeline layout.
- **Transportation scheduling** Coordinating different resource types where assignments need to move between planning stages.
- **Conflict-aware planning** Preventing overlapping assignments on the same resource while giving immediate visual feedback.
