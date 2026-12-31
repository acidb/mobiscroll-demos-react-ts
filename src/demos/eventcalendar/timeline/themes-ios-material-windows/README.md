To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/timeline/themes-ios-material-windows#).

## Demo description

The look and feel of the timeline can be deeply customized. There are four levels of customization:

- **Base themes:** Choose between **iOS**, **Material** and **Windows**.
- **Light or dark:** Every theme has a `light` and `dark` variant. Setting the `themeVariant` to `'auto'` will switch based on system settings.
- **Custom themes:** Use the [theme builder](https://mobiscroll.com/themebuilder) to customize the colors and make it match your brand.
- **Custom CSS:** If you need further customization, the sky is the limit with CSS overrides.

You can also see every example in another theme by changing the `theme` and `themeVariant` options.

## Implementation instructions

- Use `view: { timeline: { type: 'day' } }` — a single-day timeline view.
- Define 6 named resources with the ids 1 to 6: Ryan (yellow `#fdf500`), Kate (orange `#ff4600`), John (red `#ff0101`), Mark (green `#239a21`), Sharon (purple `#8f1ed6`), Ashley (blue `#01adff`). Pass them to the `resources` option.
- `theme` picks the base theme: `'ios'`, `'material'`, `'windows'`, or `'auto'`, which chooses it based on the platform. `themeVariant` picks its variant: `'light'`, `'dark'`, or `'auto'`, which follows the light or dark setting of the system. Both work as `'auto'` when they are not set.
- The two dropdowns have these values as their options. The texts are `Auto`, `iOS`, `Material`, and `Windows` for the theme, and `Auto`, `Light`, and `Dark` for the variant.
- Render two `Dropdown` components with `label="Theme"` and `label="Theme variant"`, both with `inputStyle="box"` and `labelStyle="stacked"`. Keep the two chosen values in state, and set them in `onChange` from `ev.target.value`.
- Pass the two states to the calendar as `theme` and `themeVariant`. The calendar follows them.
- The options are set on the calendar only, so the dropdowns and the page around it keep their own theme.
- Put everything into a `Page` component, and in it into a flex column, an element with the class `mbsc-flex-col`. Both get `height: 100%`, and so does every element around them, up to the page (`html` and `body`). The demo does it with a class: `.mds-full-height { height: 100%; }`, set on the `Page` with `className`.
- First in the flex column come the two dropdowns, in a grid with two columns: an element with the class `mbsc-grid`, in it `mbsc-row`, and in that two elements with the class `mbsc-col-sm-6`. They stand side by side from a width of 576px, and below each other on narrower screens.
- Below it in the flex column, put the calendar into an element with the class `mbsc-flex-1-1`, so that it fills the rest of the height. This element needs `overflow: hidden` too. Without it, it can grow with its content, beyond the height of the page.
- Load the events once, from `https://node.mobiscroll.com/trial/timeline-events/` as JSON. The answer is an array of events, which can be passed on as it is. The `resource` of an event is the id of its resource.
- Call `getJson(url, callback)` in a `useEffect` with an empty dependency array, and set the events state in the callback. Pass the state to the `data` option.

## What this demo shows

- A desktop daily timeline where hours are arranged horizontally and resources arranged vertically on the left, and two dropdowns above it that change its look.
- **Theme dropdown** The first dropdown changes the theme of the calendar: `Auto`, `iOS`, `Material`, or `Windows`. `Auto` chooses the theme based on the platform.
- **Theme variant dropdown** The second dropdown changes the variant of the theme: `Auto`, `Light`, or `Dark`. `Auto` follows the light or dark setting of the system.
- **First look** Both dropdowns are set to `Auto` at the start.
- **What changes** Only the calendar follows the dropdowns. The dropdowns themselves and the page around the calendar keep their look.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between days and jump back to the current date.
- **Day view** The strip below the header shows one day, highlighted when it is the current date. The timeline displays 24 hourly columns, from 12 AM to 11 PM, and opens at the current time.
- **Resources** Six people are shown as separate timeline rows.
- **Current time** A vertical line with a time label marks the current time.
- **Event cards** Events are shown as colored cards with the event title, and the exact start and end time displayed below the title.
- **Date positioning** Events are positioned by their assigned resource and exact date and time range.
- **Event interaction** Hovering an event highlights it.
- **Event selection** Clicking an event selects and highlights it.
- **Scrolling** The timeline scrolls horizontally for navigating through time. It scrolls vertically too when the resources need more height than there is.

## Best for

- **Theme comparison** Evaluating how the timeline looks with the `iOS`, `Material`, and `Windows` base themes.
- **Light and dark mode previewing** Checking how a timeline setup behaves across light and dark theme variants.
- **Branded calendar experiences** Choosing the base theme and the variant that come closest to a product's visual style.
