To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/data-sources#).

## Demo description

The select component takes care of rendering data in a scrollable and consumable way for the user. The date can be passed a couple of different ways:

- **Inline HTML**, embedded in the markup - This is good if you only have a couple of static options.
- With the **`data` option** - If you want to load model data this is the way to do it. This is the way to populate the select if you want to create a [custom item template](https://demo.mobiscroll.com/react/select/item-templating#).
- **Remote data** - Load it through the `data` option from a remote api/data source.

## Implementation instructions

- Always populate the options through the `data` prop, a small static list too — there is no inline-markup path.
- **Data object** populates the picker from an array of `{ text, value }` objects passed to `data`: `data={myData}` on `<Select>`.
- **Remote data** loads the same `{ text, value }` shape asynchronously and assigns it after the initial render: fetch inside a `useEffect` with `getJson(url, callback)` and store the response in state (`useState([])`), then bind `data={remoteData}` — the picker re-renders once the state updates.
- The select renders its own input, which opens the picker and shows the selected value. Its label comes from the `label` option.
- The address of the remote list is `https://node.mobiscroll.com/trial/content/languages.json`. It returns an array of `{ text, value }` objects, so the response needs no mapping.
- The static examples use string `value`s (e.g. `'atl'`, `'ber'`); `text` is the label shown in the option list and, once selected, in the input.

## What this demo shows

- Two single-value select examples using different data population methods.
- **Data object** Passes model data to the `data` option, which also supports custom item templates.
- **Remote data** Passes data loaded from a remote API or data source to the `data` option.
- **Select inputs** Opens the picker when the user clicks the associated input. On touch devices, focusing the input opens it too.
- **Input behavior** With a mouse, displays the picker next to the input, below it if there is enough space. On touch devices, displays it at the bottom of the screen over a darkened backdrop (in the iOS theme). A click outside the picker closes it.
- **Picker content** Presents a predefined list of options in a popup, with a mouse as a list, on touch devices as a wheel: the option in the middle, on a gray band, is the selected one.
- **Hover state** Highlights an option when the user hovers over it.
- **Selection** With a mouse, marks the selected option with a checkmark to indicate the current value. On touch devices, scrolling or tapping brings an option to the middle.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** Updates the associated input with the selected value.

## Best for

- **Small static lists** Pass a few fixed options as an array to the `data` option.
- **Model-driven options** Populate the select through the `data` option when values come from application data.
- **Custom item layouts** Use the `data` option when select items need custom templates.
- **Remote datasets** Load options from a remote API or data source and pass the results to the `data` option.
