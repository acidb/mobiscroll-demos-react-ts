To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/event-hooks#).

## Demo description

The select ships with different event hooks for deep customization. Events are triggered through the lifecycle of the component where you can tie in custom functionality and code.

While users interact with the UI events like `onChange`, `onOpen`, `onInit` ... will be triggered.

- **For a complete list of events go to the documentation** See available lifecycle events →

## Related demos

- See available lifecycle events →

## Implementation instructions

- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list. The demo has nine cities.
- The select renders its own Mobiscroll input: set `label: 'Select'`, `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and a `placeholder` on it.
- `filter: true` adds a search field to the top of the picker. Typing into it narrows the visible option list.
- Pass the handlers as props: `onInit`, `onOpen`, `onChange`, `onTempChange`, `onFilter`, `onCancel`, `onClose`, and `onDestroy`. Each one receives `(args, inst)`: the data of the event, and the instance of the select.
- `onInit` fires when the select is created, and `onDestroy` when it is removed. `onOpen` fires when the picker opens, and `onClose` when it closes. `onCancel` fires too when it is closed with the `Cancel` button, by a click outside, or with the Esc key. Closing it by setting `isOpen` to `false` from code fires neither of the two.
- Note the distinction between `onChange` (the value changes) and `onTempChange` (the selection in the picker changes). With a `Set` button, the default on touch devices, `onTempChange` fires at each selection, and `onChange` only when `Set` confirms it. With a mouse there is no `Set` button, so both fire at each selection.
- `onTempChange` also fires once when the select is created. With a mouse its `value` is `null` then, on touch devices it is the first option, because the wheel always stands on one. `onChange` doesn't fire then.
- The data of `onChange` has the selected `value` and its text, `valueText`.
- `onFilter` fires shortly after the user stops typing in the search field, with the text in the `filterText` property of its data. It fires with an empty text when the picker closes and the search field is cleared. On touch devices `onTempChange` fires too when filtering moves the wheel to another option.

## What this demo shows

- Shows a single-value select with nine cities, with a handler for each of its events. The label of the input is `Select`.
- **Event handlers** The handlers are empty, as a place for your own code, so nothing is displayed when an event fires.
- **Select input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Input behavior** With a mouse, the picker opens next to the input, below it if there is enough space. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Filtering** At the top of the picker there is a search field, with the placeholder `Search`. Entering a text keeps only the options that contain it. When there is none, `No results` appears.
- **Picker content** With a mouse, the options are a list in a dropdown-style popup. On touch devices they are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark and closes the picker. The checkmark is there again when the picker opens next time. On touch devices, scrolling or tapping brings an option to the middle.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The input shows the text of the selected option.

## Best for

- **Lifecycle event discovery** Understanding which select lifecycle hooks fire during common user interactions.
