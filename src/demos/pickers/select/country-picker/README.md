To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/country-picker#).

## Demo description

Use the select component as a country picker on mobile and desktop. You can add the dropdown to any input or use [Mobiscroll input fields](https://demo.mobiscroll.com/react/forms/inputs-text-areas-date-fields#). If you don't want to make it a dropdown, you can embed the picker inline right into a page.

Search is enabled through the filter option.

In this example the data is loaded from a remote JSON in the following format: `{ "value": "FJ", "group": "F", "text": "Fiji" }` and the flags are loaded from our server. For your implementation you should embed the list and flags into your own page.

For the image & text rendering use a [custom item template](https://demo.mobiscroll.com/react/select/item-templating#).

## Implementation instructions

- `data` takes an array of `{ value, text, group? }` objects; this demo fetches it at runtime from a remote JSON endpoint, `https://node.mobiscroll.com/trial/content/countries.json`, and maps each raw record to `{ text: country.text, value: country.value }` before passing it in. The raw records also have a `group` (the first letter), which would add group headers to the list.
- Fetch the list in a `useEffect` with `getJson(url, callback)`, and save the mapped array in the state that `data` is bound to (`useState([])`).
- `filter: true` enables the built-in client-side search box in the picker header, which filters the `data` array by `text` as the user types; no filter event handler is needed, since filtering stays local.
- `display: 'anchored'` opens the picker as a dropdown anchored to the input instead of a modal/bottom-sheet.
- The flag image per option is rendered through a custom item template, not a `data` field: the template builds each flag's URL from `item.data.value` (the ISO country code) against a fixed `https://img.mobiscroll.com/demos/flags/<value>.png` pattern, and renders `item.display` (the resolved label) next to it.
- Pass the custom item markup as a `renderItem` function prop returning JSX, for `(item: MbscSelectItemData)`.
- `itemHeight` must be set to match the custom template's rendered row height (`40` here) so the scrollable list measures rows correctly.
- The custom row needs CSS, too: without it, the flag is higher than in the demo and pushes the name down. In the demo the row has `position: relative; padding: 10px 0 10px 40px; line-height: 20px`. The flag stands in the room on its left, with `position: absolute; left: 0; height: 20px`.
- `inputStyle` (`'outline'`), `labelStyle` (`'stacked'`), and `placeholder` are cosmetic input-decoration options, not select-specific behavior.
- For production use, the flags and country list should be hosted in the consuming app rather than loaded from the demo's `img.mobiscroll.com`/`node.mobiscroll.com/trial` endpoints.

## What this demo shows

- A searchable country dropdown built with the select component.
- **Select inputs** Clicking the input opens its picker. On touch devices, focusing the input opens it too.
- **Dropdown behavior** The picker opens next to the input, below it if there is enough space, on touch devices over a darkened backdrop. It closes when the user clicks outside it.
- **Filtering** A search bar in the picker header filters the country list by name.
- **Picker content** Each option in the predefined list displays a country flag and country name. With a mouse, the options are a list, on touch devices a wheel: the option in the middle, on a gray band, is the selected one.
- **Hover state** Hovering over an option highlights it in the picker.
- **Selection** With a mouse, selecting an option marks it with a checkmark to indicate the current value. On touch devices, scrolling or tapping brings an option to the middle.
- **Scrolling** The dropdown supports scrolling through the full list of countries.
- **Footer actions** On touch devices, a gray `Cancel` button discards the change, and a blue `Set` button confirms the selection. With a mouse there are no buttons: a selection goes into the input at once.
- **Input value** The associated input shows the name of the selected country.

## Best for

- **Registration and onboarding** Letting users find and select their country when creating an account or profile.
- **Address forms** Adding a searchable country field to billing, shipping, or contact details.
- **Checkout flows** Helping customers choose a destination or billing country from a long list.
- **Regional settings** Selecting a country for locale, market, or account preferences.
- **Mobile and desktop forms** Providing a consistent country selection experience across screen sizes.
