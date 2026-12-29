To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/event-hooks#).

## Demo description

The date picker ships with different event hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onChange`, `onOpen`, `onInit` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events →

## Related demos

- See available lifecycle events →

## Implementation instructions

- Use an input-based datepicker with `controls: ['calendar']`, which is also the default.
- Give the picker a stacked label and a box-style input: `label: 'Calendar'`, `labelStyle: 'stacked'`, `inputStyle: 'box'`, and a `placeholder`.
- Wire the lifecycle hooks as props: `onCancel`, `onCellClick`, `onCellHoverIn`, `onCellHoverOut`, `onChange`, `onClose`, `onDestroy`, `onInit`, `onLabelClick`, `onOpen`, `onPageChange`, `onPageLoaded`, `onPageLoading`, and `onTempChange`. Each handler receives `(args, inst)`: the data of the event, and the instance of the picker.
- `onInit` fires when the picker is created, and `onDestroy` when it is removed. `onOpen` fires when it opens, and `onClose` when it closes. `onCancel` fires too when it is closed with the `Cancel` button or by a click outside.
- Note the distinction between `onChange` (the value changes) and `onTempChange` (the selection in the picker changes). With a `Set` button, the default on touch devices, `onTempChange` fires at each selection, and `onChange` only when `Set` confirms it. With a mouse there is no `Set` button, so both fire at each selection.
- `onTempChange` also fires when a new date is set from code, and on touch devices when the picker is created. `onChange` doesn't fire then.
- `onCellClick`, `onCellHoverIn`, and `onCellHoverOut` fire for the days of the calendar. The hover events need a mouse.
- `onPageLoading` and `onPageLoaded` fire when the calendar opens and each time the month changes. `onPageChange` fires only when the month changes.
- `onLabelClick` fires only when the calendar has `labels`. This demo has none.

## What this demo shows

- Shows an input-based date picker for selecting a single date from a calendar, with a handler for each of its lifecycle events.
- **Event handlers** The demo has a handler for each event, as a place for your own code. The handlers are empty, so nothing is displayed when an event fires.
- **Date picker with inputs** This example opens the picker when the user clicks the input. The label of the input is `Calendar`.
- **Input behavior** The calendar opens in a popup next to the input. With a mouse, selecting a day puts it into the input and closes the popup. Clicking outside the popup closes it too.
- **Header navigation** The month and year label in the top left opens a month and year picker. The blue previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with the dates arranged in a grid below it.
- **Month navigation** The month can be changed by clicking and dragging the calendar left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default and remains blue when the user selects another date.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms the selected date. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected date appears in the input in a month, day, and year format, such as `12/18/2026`.

## Best for

- **Lifecycle event discovery** Understanding which date picker lifecycle hooks fire during common user interactions.
