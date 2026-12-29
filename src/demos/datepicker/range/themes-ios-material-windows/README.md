To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/themes-ios-material-windows#).

## Demo description

The look and feel of the date picker can be deeply customized. There are four levels of customization:

- **Base themes:** Choose between **iOS**, **Material** and **Windows**.
- **Light or dark:** Every theme has a `light` and `dark` variant. Setting the `themeVariant` to `'auto'` will switch based on system settings.
- **Custom themes:** Use the [theme builder](https://mobiscroll.com/themebuilder) to customize the colors and make it match your brand.
- **Custom CSS:** If you need further customization, the sky is the limit with CSS overrides.

You can also see every example in another theme by changing the `theme` and `themeVariant` options.

## Implementation instructions

- Use a datepicker with `controls: ['calendar']`, `select: 'range'`, and `display: 'inline'`.
- Set `theme` to pick the base theme. The demo uses `'material'`. The other values are `'ios'`, `'windows'`, and `'auto'`, which chooses the theme based on the platform.
- Set `themeVariant` to pick the variant of the theme. The demo uses `'dark'`. The other values are `'light'` and `'auto'`, which follows the light or dark setting of the system.
- Pass both as props: `theme="material"` and `themeVariant="dark"`.
- **Also possible, not in this demo: a custom theme.** Create it from a base theme, with the [theme builder](https://mobiscroll.com/themebuilder) or with the Sass function `mbsc-custom-theme`. A theme made with Sass has to be registered before you use it, with `createCustomTheme('my-theme', 'material')`. Pass its name as `theme`. For a dark variant, create a second theme with the same name and `-dark` at the end (`'my-theme-dark'`), and `themeVariant` switches between the two.
- **Also possible, not in this demo: changing the theme later.** Keep `theme` and `themeVariant` in state and pass them as props. The picker follows the state.

## What this demo shows

- An inline month-view date range picker calendar in the dark variant of the Material theme.
- **Theme** The picker uses the `Material` base theme on every platform.
- **Theme variant** The dark variant shows light text on a dark gray background, with light and dark blue as the highlight colors.
- **Inline date range picker** The date range picker is directly in the page without an input, by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a dark blue background, while the inactive field has only an outline. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner has a small arrow and opens month and year selection controls. The previous and next arrow buttons on the right move between months.
- **Month view** A fixed weekday header shows one-letter day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Users can also change the displayed month by dragging the calendar left or right.
- **Day cell states** Hovering over a day gives its number a lighter gray background. The first selected day becomes the range start, and the second becomes the range end. Both have a light blue background, with a dark blue band between them. The current date has a light blue outline.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.

## Best for

- **Theme comparison** Evaluating how the same date range picker looks with the `iOS`, `Material`, and `Windows` base themes, by changing one option.
- **Light and dark mode previewing** Checking how a date range picker setup behaves across light and dark theme variants.
- **Branded calendar experiences** Exploring how a base theme can be extended with theme builder, Sass, or custom CSS to match a product's visual style.
