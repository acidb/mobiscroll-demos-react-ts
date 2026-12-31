To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/meal-planner#).

## Demo description

Use the [timeline summary mode/event listing](https://demo.mobiscroll.com/react/timeline/event-listing#) to create a weekly meal planner. Meal types are represented as resources with a [custom template](https://demo.mobiscroll.com/react/scheduler/custom-resource-header-template#). Events are the actual meals with custom properties, like calories or notes.

The add/edit form shows up in a custom popover that opens on double click for meal creation and on click for editing.

The popover header is customized with a custom header renderer function using the `renderHeader` option.

By default the second dimension of the timeline (vertical axis) is reserved for resources, however it can be configured and used as "time slots" if the times are not relevant.

## Implementation instructions

- Use `view: { timeline: { type: 'week', eventDisplay: 'fill' } }` so each meal event fills the full width of the timeline cell for its day.
- Define resources for each meal type with an `id`, a `name`, a `color`, a recommended `kcal` range, and an emoji `icon`: 1 Breakfast (`#e20f0f`, "300 - 400 kcal", 🍳), 2 Elevenses (`#157d13`, "100 - 200 kcal", 🍌), 3 Lunch (`#32a6de`, "500 - 700 kcal", 🍜), 4 Dinner (`#e29d1d`, "400 - 600 kcal", 🥙), 5 Snack (`#68169c`, "100 - 200 kcal", 🥨). Resources serve as the vertical axis; no time grid is shown.
- Load the meals as JSON from `https://node.mobiscroll.com/trial/meal-planner/`. Each has `start`, `end`, `title`, `resource`, `calories` and `allDay: true`. They have no `color`, so they get the one of their resource.
- Call `getJson(url, callback)` in `useEffect`, and set the state that is passed as `data` in the callback.
- Use `renderResource` to display the meal type icon, name (in the resource color), and recommended calorie range in each resource row header.
- Use `renderTimelineEventContent` to render a custom event body showing the meal title and, when there is one, the calorie count ("Calories 370 kcal") inside the timeline cell. The function receives `args`, where `args.original` is the event.
- Enable `clickToCreate: true` so a double click on an empty cell creates a new meal (`'single'` would do it with one click). Set `dragToMove: true` to allow moving meals to different days or resource rows. Set `dragToCreate: false` and `dragToResize: false`.
- Use `extendDefaultEvent` to pre-populate newly created events with a default title and `allDay: true`: it returns `{ title: 'New meal', allDay: true }`.
- Use `onEventCreated` to open the add popup. Keep `args.event` in state as the meal in progress, fill the form from it, and set the popup header date and the meal type from its `start` and `resource`. The new meal isn't in your `data` yet: until you add it, the calendar only shows it temporarily.
- Use `onEventClick` to open the edit popup. Keep a copy of `args.event`, fill the form from it, and read `args.resourceObj.name` and format `args.date`, the day under which the meal stands, with `formatDate('DDDD, DD MMMM YYYY', args.date)` to populate the popup header. Don't take the date from `args.event.start` here: in the loaded meals it is a UTC time, such as `2026-12-28T23:00:00.000Z`, and `new Date()` turns it into the next day in Central Europe and east of it.
- Use `onEventDeleted` to handle keyboard-triggered deletions by calling the same delete helper as the Delete button in the popup.
- Build the popup with the `Popup` component and open it with `isOpen`, from state. Set `isOpen` back to `false` in its `onClose`.
- Default the popup to `display: 'bottom'` with `fullScreen: true` on mobile (its width stays at 600px or less by itself), and use the `responsive` option to switch at the medium breakpoint: `responsive: { medium: { display: 'center', width: 400, fullScreen: false, touchUi: false } }`. Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed. Set `contentPadding: false`, so that the form fields reach the sides of the popup.
- Render a custom two-line popup header via the popup's `renderHeader` — the popup's own renderer, distinct from the calendar's header renderer: a primary line showing the meal type name or "New meal", and a secondary line with the formatted date.
- Include a `SegmentedGroup` with one `Segmented` per meal type, with the `id` of the type as its `value` and the name of the type as its text, so users can change the category from within the popup. Pass the `id` of the selected type as `value` of the group. In the change event of the group, turn `ev.target.value` into a number, and set it as the `resource` of the in-progress event.
- Add `Input` fields for name and calories and a `Textarea` for notes, in an element with the class `mbsc-form-group`, with their values in state.
- Show a "Save" button in edit mode and an "Add" button in create mode, both alongside a Cancel action: `buttons: ['cancel', { text: 'Add', keyCode: 'enter', handler, cssClass: 'mbsc-popup-button-primary' }]`. `keyCode: 'enter'` lets the Enter key do the same.
- **Saving**: build the event from the form and from the `id`, `start`, `end` and `resource` of the meal in progress, with `allDay: true`. Add it to a copy of the array in create mode, or replace the old one in the copy in edit mode. Then close the popup.
- On popup close when the add form was canceled, set the events state to a copy of the array, to remove the temporary placeholder event that was added to the timeline.
- Show a "Delete meal" button (`color="danger"`, `variant="outline"`) in edit mode only. For deletion, clicking it removes the event from state, closes the popup, and shows a `Snackbar` with an Undo action, `button={{ text: 'Undo', action }}`, that adds the deleted meal to the state again. Keep the deleted meal in a state of its own for it: the meal in progress is another one as soon as the next meal is clicked. Its text is "Event deleted". Set its `isOpen` back to `false` in its `onClose`.
- **CSS for the rows**: the resource template has `position: relative` and `padding-left: 34px`, with the emoji at `position: absolute; left: 0`. The name is `20px`, the calorie range `#929292`.
- **CSS for the events**: `.mbsc-schedule-event-all-day-inner` in the calendar has `height: 40px`, `display: flex` and `align-items: center`, so that both lines fit. Title and calories have `line-height: 18px`, the title `font-size: 12px`, the calories `opacity: 0.6`.
- **CSS for the popup**: the first line of the header is `16px`, the date `14px` with `font-weight: 600` and `opacity: .6`, both with `line-height: 20px`. The selected segment has a light shade of the meal's color: set `--mbsc-segmented-selected-color` and `--mbsc-segmented-selected-bg-color` on `.mbsc-segmented-item:nth-child(1)` to `(5)`: `#f08786`, `#8abe89`, `#99d3ef`, `#f0ce8e`, `#b48bce`.

## What this demo shows

- Displays a weekly timeline-based meal planner where days, Sunday to Saturday, are shown horizontally and meal types are shown as resource rows. The columns are whole days, without hours.
- **Header navigation** The month and year label opens date navigation. The previous and next arrows and the Today button move between weeks and jump back to the current one.
- **Resources** Each resource row represents a meal type, and each meal type has its own color so related events are easy to distinguish. The five rows are Breakfast, Elevenses, Lunch, Dinner and Snack, each with an emoji, the name in its color, and a recommended range in gray, such as "300 - 400 kcal".
- **Events** Events represent the planned food item for a specific day and meal, using the resource color across the timeline cell. Each shows the name of the meal and its calories. The meals of the current week are loaded from a server.
- **Editing** Clicking an existing meal opens a popup with an edit form for updating the meal name, calories, and notes, and for choosing another meal type from a row of five buttons with the names of the types. The header of the popup shows the meal type and the date.
- **Deleting** The edit popup includes a "Delete meal" button that removes the selected meal immediately, then shows a snackbar confirmation at the bottom with an Undo action to restore it.
- **Deleting with the keyboard** The Delete or Backspace key removes the meal that has the focus, with the same snackbar.
- **Creating** Double-clicking an empty timeline cell opens a popup for creating a new meal for the selected day and meal row. Its header says "New meal" and shows the date.
- **Form behavior** The create popup lets users enter the meal name, calories, and notes before saving the new event with "Add" or the Enter key. The name starts as "New meal". Cancel removes the new meal again, and a click outside the popup doesn't close it.
- **Moving** A meal can be dragged to another day or to the row of another meal type.
- **Popup size** The popup stands in the center of the screen, 400px wide. On screens narrower than 768px it stands at the bottom and takes nearly the full height. There it is as wide as the screen, but at most 600px, so on a screen 700px wide some space stays free on both sides.

## Best for

- **Meal planning** Weekly meal planning workflows for restaurants, schools, kindergartens, nursing homes, and similar institutions.
- **Day-based planning** Scenarios where items need to be planned by day without showing exact start and end times.
- **Resource-based organization** Setups where color-coded meal categories or resource rows make planned items easier to scan.
- **Direct calendar editing** Applications that need users to add, edit, delete, and restore planned items directly from the calendar UI.
