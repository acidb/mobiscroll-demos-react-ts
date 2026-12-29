To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/themes-ios-material-windows#).

## Demo description

The look and feel of the select can be deeply customized. There are four levels of customization:

- **Base themes:** Choose between **iOS**, **Material** and **Windows**.
- **Light or dark:** Every theme has a `light` and `dark` variant. Setting the `themeVariant` to `'auto'` will switch based on system settings.
- **Custom themes:** Use the [theme builder](https://mobiscroll.com/themebuilder) to customize the colors and make it match your brand.
- **Custom CSS:** If you need further customization, the sky is the limit with CSS overrides.

You can also see every example in another theme by changing the `theme` and `themeVariant` options.

## Implementation instructions

- `display: 'inline'` renders the option list directly on the page (no separate trigger input), so the theme is visible immediately without opening a popup.
- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list.
- Set `theme` to pick the base theme. The demo uses `'material'`. The other values are `'ios'`, `'windows'`, and `'auto'`, which chooses the theme based on the platform.
- Set `themeVariant` to pick the variant of the theme. The demo uses `'dark'`. The other values are `'light'` and `'auto'`, which follows the light or dark setting of the system.
- Pass both as props: `theme="material"` and `themeVariant="dark"`.
- **Also possible, not in this demo: a custom theme.** Create it from a base theme, with the [theme builder](https://mobiscroll.com/themebuilder) or with the Sass function `mbsc-custom-theme`. A theme made with Sass has to be registered before you use it, with `createCustomTheme('my-theme', 'material')`. Pass its name as `theme`. For a dark variant, create a second theme with the same name and `-dark` at the end (`'my-theme-dark'`), and `themeVariant` switches between the two.
- **Also possible, not in this demo: changing the theme later.** Keep `theme` and `themeVariant` in state and pass them as props. The select follows the state.
- Colors and spacing beyond the themes are not options of the select. Change them with a custom theme or with CSS.

## What this demo shows

- An inline, single-value select in the dark variant of the Material theme.
- **Theme:** The select uses the `Material` base theme on every platform.
- **Theme variant:** The dark variant shows light text on a dark gray background, with blue as the highlight color.
- **Inline select:** The picker is embedded directly in the page without an input by using inline display mode.
- **Picker content:** Nine cities are displayed directly on the page. With a mouse, they are a list that shows five of them at a time and scrolls through the rest. On touch devices they are a wheel, with the selected one in the middle on a blue band.
- **Hover state:** Hovering over an option highlights it with a lighter gray background.
- **Selection:** Selecting an option gives it a blue background to indicate the current value. The Material theme shows no checkmark.

## Best for

- **Theme comparison:** Comparing the same select component across the `iOS`, `Material`, and `Windows` base themes.
- **Light and dark theme previews:** Checking the select's appearance with light and dark theme variants.
- **Branded select experiences:** Exploring how Theme Builder, Sass, or custom CSS can extend a base theme to match a product's visual style.
