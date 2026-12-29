To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/responsive#).

## Demo description

The date & time has a liquid layout, which means it nicely adapts to its surroundings. There are times however when you would like to set up the component responsively.

Use the responsive option to configure the picker and change the options based on the viewport width. There are five predefined breakpoints:

- `xsmall` - min-width: 0px
- `small` - min-width: 576px
- `medium` - min-width: 768px
- `large` - min-width: 992px
- `xlarge` - min-width: 1200px
- use `custom` for setting a custom `breakpoint`

It is a good idea to change the `display` or `controls` option to tailor the UX. This way you can have a **bottom positioned calendar on mobile**, a **popover anchored to the input on tablet** and **desktop display on large screens**.

## Implementation instructions

- Use the `responsive` option to configure per-breakpoint overrides. The demo has two date pickers with a `responsive` object each.
- Set `inputStyle: 'box'` and `placeholder` for the input that each picker renders.
- **First picker**: set `controls: ['date']` once, and `xsmall: { display: 'bottom' }`, `small: { display: 'anchored' }`, and `custom: { breakpoint: 800, display: 'anchored', touchUi: false }` in `responsive`. The date is on wheels at every width.
- **Second picker**: set `controls` in each entry, to change the control too: `xsmall: { controls: ['date'], display: 'bottom', touchUi: true }`, `small: { controls: ['date'], display: 'anchored', touchUi: true }`, and `custom: { breakpoint: 800, controls: ['calendar'], display: 'anchored', touchUi: false }` — a bottom sheet with wheels on mobile, an anchored popover with wheels on tablet, and an anchored calendar above the custom breakpoint.
- Predefined breakpoint keys are `xsmall` (min-width 0px), `small` (576px), `medium` (768px), `large` (992px), and `xlarge` (1200px). Any other key, such as `custom`, needs its own `breakpoint` (a pixel number).
- Each breakpoint entry is a partial options object — commonly `display` (e.g. `'bottom'`, `'anchored'`, `'center'`) and `controls` (e.g. `['date']`, `['calendar']`) — plus `touchUi` to force the touch-optimized layout (`true`) or the pointer-optimized one (`false`) whatever the device is. Without `touchUi`, the device decides.
- The breakpoints are compared with the width of the window, or of the `context` element if it is set. For an inline picker, it is the width of the picker's own place on the page. The options of the highest breakpoint that fits apply, and they follow the width when it changes.
- The options of the matching entry are merged with the base options. Only one entry applies at a time, so repeat a value in each entry that needs it.
- Pass the object to the `responsive` prop. The demo creates it with `useMemo`, so it stays the same object between renders.

## What this demo shows

- Two input-based date picker examples for selecting a single date. Their position and layout follow the width of the screen.
- **First picker** It shows date wheels at every width.
- **Second picker** It shows date wheels in the touch-optimized layout below `800px`, with a mouse too, and a monthly calendar from `800px`.
- **Small screen layout** Below `576px`, the picker opens at the bottom of the screen.
- **Medium screen layout** From `576px`, the picker opens in a popover anchored to the input.
- **Large screen layout** From `800px`, a custom breakpoint, the picker is anchored to the input too, and it has the desktop layout on touch devices as well.
- **Date picker input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Date selection** Separate scrollable wheels let users select the month, day, and year. The selected values appear in a central selection area, with the neighboring values above and below them.
- **Scrolling behavior** Users can scroll vertically through neighboring values to move between dates, including dates in other months or years.
- **Calendar** From `800px`, the second picker shows a month with the month and year label in the top left, the previous and next arrow buttons on the right, and the dates in a grid below. Selecting a date closes it.
- **Footer actions** Below `576px`, both pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. From `576px` up to `800px`, the second picker has them too, and the first one only on touch devices. From `800px` there are no buttons, and a selection goes into the input at once.
- **Input value** The selected date appears in the input in a month, day, and year format.

## Best for

- **Appointment booking** Letting users choose an appointment date from phones, tablets, or desktop computers.
- **Travel and accommodation forms** Providing a date picker that adapts to the available screen size when selecting departure, arrival, or check-in dates.
- **Responsive business applications** Using a bottom-positioned date picker on small screens and an input-anchored popover when more space is available.
