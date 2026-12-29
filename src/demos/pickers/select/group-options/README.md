To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/group-options#).

## Demo description

Enable group headers through the `group` property of the options or the `optgroup` of the native select.

Grouping works for both single and multiple select pickers.

## Implementation instructions

- Group headers come from a `group` field on each data item: `{ text: 'Atlanta', group: 'US', value: 'atl' }`. Items are grouped by that field's value and a non-selectable header row showing the group name is inserted above each cluster of matching items.
- `showGroupWheel: true` adds a second, separate wheel to the left of the item list showing only the group names; selecting a group in that wheel scrolls the item wheel to that group's options, while group headers remain in the item list itself.
- `selectMultiple: true` switches the picker to multi-select: selected items are marked with a checkmark in the list and rendered as removable chips inside the input, each with a close icon; grouping (headers and, if enabled, the group wheel) works the same way as in single-select mode.
- Pass the options as props: `data={singleData}`, `showGroupWheel={true}`, and `selectMultiple={true}` on `<Select>`.

## What this demo shows

- Three select examples demonstrate different ways to group options.
- **Select inputs** Each example opens the picker when the user clicks the input. On touch devices, focusing the input opens it too.
- **Input behavior** With a mouse, the picker opens next to the input, below it if there is enough space. On touch devices it opens at the bottom of the screen over a darkened backdrop (in the iOS theme). It closes when the user clicks outside it.
- **Group headers** The first example organizes the option list with group headers and allows a single selection.
- **Group wheel** The second example adds a group wheel to the left of the option list, retains group headers, and allows a single selection. Selecting a group scrolls the option list to it.
- **Multiple selection with group headers** The third example organizes the option list with group headers and allows multiple selections. Selected options appear as chips inside the input, and each selection can be removed using the close icon on its chip.
- **Hover state** Hovering over an option highlights it in the picker.
- **Selection** With a mouse, selected options are marked with a checkmark to indicate the current value. On touch devices the options are wheels: in the first two examples the option in the middle, on a gray band, is the selected one, and scrolling or tapping brings an option there. The third example has checkmarks there too.
- **Scrolling** The picker supports scrolling through the full list of options.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: each selection goes into the input at once.
- **Input value** The input shows the selected value or values.

## Best for

- **Long option lists** Organizing many options into labeled groups so users can scan and find values more easily.
- **Location selection** Grouping countries, regions, cities, or offices by geographic area.
- **People and resources** Grouping employees, team members, rooms, or equipment by department, role, or resource type.
- **Catalog selection** Grouping products, services, or inventory items by category.
- **Multiple-value workflows** Allowing users to select and review several grouped values as removable chips.
