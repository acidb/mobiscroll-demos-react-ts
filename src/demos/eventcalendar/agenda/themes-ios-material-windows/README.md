To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/themes-ios-material-windows#).

## Demo description

The look and feel of the agenda can be deeply customized. There are four levels of customization:

- Base themes: Choose between `iOS`, `Material` and `Windows`.
- Light or dark: Every theme has a `light` and `dark` variant. Setting the `themeVariant` to `'auto'` will switch based on system settings.
- Custom themes: Use the [theme builder](https://mobiscroll.com/themebuilder) to customize the colors and make it match your brand.
- Custom CSS: If you need further customization, the sky is the limit with CSS overrides.

You can also see every example in another theme by changing the `theme` and `themeVariant` options.

## Implementation instructions

- Use `view: { agenda: { type: 'month' } }`.
- `theme` picks the base theme: `'ios'`, `'material'`, `'windows'`, or `'auto'`, which chooses it based on the platform. `themeVariant` picks its variant: `'light'`, `'dark'`, or `'auto'`, which follows the light or dark setting of the system. Both work as `'auto'` when they are not set.
- The two dropdowns have these values as their options. The texts are `Auto`, `iOS`, `Material`, and `Windows` for the theme, and `Auto`, `Light`, and `Dark` for the variant.
- Render two `Dropdown` components with `label="Theme"` and `label="Theme variant"`, both with `inputStyle="box"` and `labelStyle="stacked"`. Keep the two chosen values in state, and set them in `onChange` from `ev.target.value`.
- Pass the two states to the calendar as `theme` and `themeVariant`. The calendar follows them.
- The options are set on the calendar only, so the dropdowns and the page around it keep their own theme.
- Put everything into a `Page` component, and in it into a flex column, an element with the class `mbsc-flex-col`. Both get `height: 100%`, and so does every element around them, up to the page (`html` and `body`). The demo does it with a class: `.mds-full-height { height: 100%; }`, set on the `Page` with `className`.
- First in the flex column come the two dropdowns, in a grid with two columns: an element with the class `mbsc-grid`, in it `mbsc-row`, and in that two elements with the class `mbsc-col-sm-6`. They stand side by side from a width of 576px, and below each other on narrower screens.
- Below it in the flex column, put the calendar into an element with the class `mbsc-flex-1-1`, so that it fills the rest of the height. This element needs `overflow: hidden` too. Without it, it can grow with its content, beyond the height of the page.
- Load the events once, from `https://node.mobiscroll.com/trial/events/?vers=5` as JSON. The answer is an array of events, which can be passed on as it is.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- A monthly agenda view with events listed and grouped by date, and two dropdowns above it that change its look.
- **Theme dropdown** The first dropdown changes the theme of the calendar: `Auto`, `iOS`, `Material`, or `Windows`. `Auto` chooses the theme based on the platform.
- **Theme variant dropdown** The second dropdown changes the variant of the theme: `Auto`, `Light`, or `Dark`. `Auto` follows the light or dark setting of the system.
- **First look** Both dropdowns are set to `Auto` at the start.
- **What changes** Only the calendar follows the dropdowns. The dropdowns themselves and the page around the calendar keep their look.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between months and jump back to the current date.
- **Agenda list** The area below the header lists events for the selected month. Events in the agenda are grouped by date.
- **Sticky day headers** As the agenda scrolls vertically, each day stays visible with a sticky date header while its events appear underneath.
- **Events** Events appear as agenda cards with the color of the event on the left, the event title, and the start and end time. All-day events show the all-day label in place of the times. The arrangement depends on the theme. In `iOS`, the color is a strip with the title next to it, and the two times are stacked on the right. In `Material`, the color is a round dot with the title next to it, and the times are on the right in one line, such as `8:30 AM - 9:30 AM`. In `Windows`, the color is a strip with the stacked times next to it, and the title comes after them.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.

## Best for

- **Theme comparison** Evaluating how the same agenda view looks with the `iOS`, `Material`, and `Windows` base themes.
- **Light and dark mode previewing** Checking how an agenda setup behaves across light and dark theme variants.
- **Branded calendar experiences** Choosing the base theme and the variant that come closest to a product's visual style.
