To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/item-templating#).

## Demo description

By default the select takes the `item.text` and `item.value` of the data array items and populates the select. Besides the basic text/value interpretation you can write custom render functions for any custom markup printed as a scrollable list.

With the help of the renderItem option you can write a function that returns the custom item markup. Any `data` field can be used for the template. You'll also want to make sure that the `itemHeight` is set accordingly.

## Implementation instructions

- By default the select renders each `data` item using only its `text` field; any custom field on a `data` item (here `year`, `artist`, `img`) is ignored unless a custom item template is supplied.
- `data` items in this demo carry `text`, `value`, plus custom `year`, `artist`, and `img` fields — the custom template reads the title, the year, the artist, and the image off `item.data`.
- Custom templating is the mechanism: a `renderItem` prop takes a function `(item: MbscSelectItemData) => JSX.Element`; the function reads `item.data.text`/`.year`/`.artist`/`.img` and returns markup built from those fields (e.g. an `<img>` sourced from `'https://img.mobiscroll.com/demos/' + item.data.img + '.png'`).
- `itemHeight` (here `64`) must be set to the actual pixel height the custom row renders at — the select does not auto-measure custom template content, so a too small height clips the rows.
- A row takes `itemHeight` as its line height, and the picture has its own size, so the custom row needs CSS: without it, no title can be read. In the demo the row has `position: relative; padding: 10px 10px 10px 54px; text-align: left; line-height: normal`. The picture stands in the room on its left, with `position: absolute; top: 50%; left: 0; width: 44px; height: 44px; margin-top: -22px; border-radius: 4px`.
- The row has two lines below each other. The first one is the title and the year in brackets, with `font-weight: 600; font-size: 15px; line-height: 24px`. The second one is "by" and the artist, with `font-size: 14px; line-height: 20px; opacity: 0.8`.
- The names of the pictures, in the order of the list: `Mercury_Act_1`, `Divide`, `Evolution`, `Future_Nostalgia`, `Blue_Banisters`, `Human`, `Kamikaze`, `Simulation_Theory`, and `Nothing` (for "The Nothing").
- The album artwork itself is not a select feature — it's a plain `<img>` inside the custom template, sourced from a fixed `https://img.mobiscroll.com/demos/<img>.png` naming convention.
- `display: 'anchored'` opens the picker as a dropdown anchored to the input; `inputStyle`/`labelStyle`/`placeholder` are cosmetic input-decoration options independent of templating.

## What this demo shows

- Shows a single-value select with custom item templating.
- **Select input** Clicking the input opens the picker next to it, below it if there is enough space. On touch devices, focusing the input opens it too, over a darkened backdrop.
- **Popup behavior** Clicking outside the picker closes it.
- **Picker content** Each option displays album artwork, the album title, release year, and artist instead of text-only content.
- **Scrolling** The dropdown supports scrolling through the full list of options.
- **Hover state** Hovering over an option highlights it.
- **Selection** With a mouse, the options are a list, and selecting an option marks it with a checkmark to indicate the current value. On touch devices they are a wheel: the option in the middle, on a gray band, is the selected one, and scrolling or tapping brings an option there.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The associated input shows the title of the selected album.

## Best for

- **Media catalogs** Show cover artwork alongside titles, creators, release dates, or other metadata.
- **Product selectors** Pair product thumbnails with names, variants, prices, or availability details.
- **People pickers** Display avatars with names, roles, teams, or other identifying information.
- **Location selectors** Combine place names with flags, icons, addresses, or time zone details.
- **Status and category selectors** Add icons, color indicators, or supporting descriptions to make options easier to distinguish.
