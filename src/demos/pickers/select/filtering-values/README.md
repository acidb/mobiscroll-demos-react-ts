To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/filtering-values#).

## Demo description

Enable filtering by setting the filter option to `true`. Filtering happens on the client side by default, however remote filtering can be implemented using the onFilter event.

## Implementation instructions

- `filter: true` turns on the search box in the picker header for both selects shown in this demo.
- **Local filtering** (left picker): `data` is a static in-memory array of `{ text, value }` objects; with only `filter: true` set and no filter handler, the component filters that array client-side by matching `text` against the typed query — no extra wiring is needed.
- **Remote filtering** (right picker): a handler of the filter event intercepts the built-in filtering and returns `false` to suppress it, then issues its own request and repopulates `data` from the response (`{ text: item.name, value: item.code }` per record) once results arrive. The address is `'https://node.mobiscroll.com/trial/airports/' + encodeURIComponent(filterText)`.
- The handler receives an event object exposing `filterText` (the current search-box value); returning `false` from the handler is what stops the component from also running its own client-side match against `data`.
- Pass the handler as the `onFilter` prop of `<Select>`. It loads the results with `getJson(url, callback)`, and the callback saves them in the state that `data` is bound to.
- The remote example also calls the same fetch-and-populate function once at the start with an empty `filterText`, so the picker has an initial option list before the user types anything. It keeps this whole list for the next step.
- Set the whole list back as `data` in `onClose`, because the search box is empty again when the picker opens the next time. The first load is in a `useEffect`.
- `display: 'anchored'` (both examples) is independent of filtering — it only controls that the picker opens as an anchored dropdown.

## What this demo shows

- Two select examples displayed side by side demonstrate filtering with local and remote data.
- **Select inputs** Clicking either input opens its picker next to the input, below it if there is enough space. On touch devices, focusing the input opens it too, over a darkened backdrop.
- **Input behavior** Clicking outside an open picker closes it.
- **Filtering** Entering a name in the search field filters the available options, and shows `No results` when nothing matches. The left example filters local data, while the right example filters remote data.
- **Picker content** Each picker displays a predefined list of options in a popup, with a mouse as a list, on touch devices as a wheel: the option in the middle, on a gray band, is the selected one.
- **Hover state** Hovering over an option highlights it.
- **Selection** With a mouse, the selected option is marked with a checkmark. On touch devices, scrolling or tapping brings an option to the middle.
- **Scrolling** Users can scroll through the available options.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The input shows the text of the selected option.

## Best for

- **Local reference lists** Filter a fixed list of countries, languages, departments, or categories stored in the application.
- **Product and service selection** Help users find an item quickly in a predefined catalog or service list.
- **Remote directories** Search customer, employee, or location records loaded from a remote data source.
- **Large or frequently updated datasets** Retrieve matching options remotely when loading and filtering the complete dataset in the browser is impractical.
