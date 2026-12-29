To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/multiple-lines#).

## Demo description

Sometimes, the items of the select can get very long and they won't fit a single line. For those cases you can use the [custom item templating](https://demo.mobiscroll.com/react/select/item-templating#) and `itemHeight` to solve the rendering problems.

## Implementation instructions

- `data` is an array of `{ value, text }` objects. The long `text` strings are what forces the wrapped, multi-line rendering shown in this demo.
- The select renders its own Mobiscroll input: set `label: 'Multiline'`, `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and a `placeholder` on it.
- `display: 'anchored'` opens the picker next to the input on every device.
- `itemHeight` (number, px) sets a fixed row height for every option in the popup list. It must be increased from the default single-line height (here to `60`) so a multi-line custom item template has room to render without clipping or overlapping neighboring rows.
- Pass a `renderItem` function that returns the JSX of an option: a `<div>` with a `<span>` that contains `item.display`.
- `item.display` is the text of the option. The item also has its `value`, and in `data` the original object of the `data` array, for further fields such as a description.
- The custom item wrapper needs its own CSS to use the extra `itemHeight`. In the demo it is a flex container with `white-space: initial`, `line-height: normal`, `font-size: 14px`, and `height: 60px`, the same as `itemHeight`. `margin-top: auto` and `margin-bottom: auto` on the text center it vertically. This is regular page CSS, not a Select option.
- **Also possible, not in this demo: `maxWidth`.** It caps the popup's width (number, px), e.g. `maxWidth: 400`, so long option texts wrap within a readable column on large screens too, instead of widening the popup.

## What this demo shows

- Shows a single-value select with a custom item template, for option texts that are too long for one line. The label of the input is `Multiline`.
- **Opening and closing** Clicking the input opens the picker next to it, below it if there is enough space. On touch devices, focusing the input opens it too. Clicking outside the picker closes it.
- **Picker content** 14 long options, such as `Percentage of assets covered by systematic risk assessments (>99)`. Each one has a row that is `60px` high. In a narrow popup, as on a phone, the text wraps into several lines. When there is space, the popup is as wide as the longest text, and each text fits in one line.
- **Touch devices** The options are a wheel: the option in the middle, on a gray band, is the selected one, and the others are muted.
- **Hover state** Hovering over an option highlights it with a blue background.
- **Selection** With a mouse, selecting an option marks it with a checkmark and closes the picker. On touch devices, scrolling or tapping brings an option to the middle.
- **Scrolling** The picker supports scrolling through the full list of options.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The input shows the text of the selected option.

## Best for

- **Descriptive choices** Options that combine a primary label with supporting details or explanatory text.
- **People and account selection** Names that need secondary information, such as a role, team, email address, or account identifier.
- **Product and service selection** Items that include a name together with a variant, specification, or short description.
- **Location selection** Long place names or addresses that are easier to scan when displayed across multiple lines.
