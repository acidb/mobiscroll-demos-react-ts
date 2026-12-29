To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/responsive#).

## Demo description

The select has a liquid layout, which means it nicely adapts to its surroundings. There are times however when you would like to set up the component responsively.

Use the responsive option to configure the picker and change the options based on the viewport width. There are five predefined breakpoints:

- `xsmall` - min-width: 0px
- `small` - min-width: 576px
- `medium` - min-width: 768px
- `large` - min-width: 992px
- `xlarge` - min-width: 1200px
- use `custom` for setting a custom `breakpoint`

It is a good idea to change the `display` or `controls` option to tailor the UX. This way you can have a **bottom positioned picker on mobile**, a **popover anchored to the input on tablet** and **desktop display on large screens**.

## Implementation instructions

- `responsive` is an object keyed by breakpoint name, where each value is a partial options object applied when the available width matches that breakpoint. This demo overrides `display` and `touchUi` per breakpoint, but other options can be set the same way.
- The five predefined breakpoint keys are `xsmall` (min-width 0px), `small` (min-width 576px), `medium` (min-width 768px), `large` (min-width 992px), and `xlarge` (min-width 1200px). Any other key, such as `custom`, is an arbitrary threshold.
- A custom key requires its own `breakpoint` field with a pixel value (e.g. `custom: { breakpoint: 800, display: 'anchored', touchUi: false }`). The five predefined breakpoints have built-in widths.
- In this demo, `xsmall` sets `{ display: 'bottom' }`, `small` sets `{ display: 'anchored' }`, and the `custom` (800px) breakpoint sets `display: 'anchored'` and `touchUi: false`. So the picker moves from a bottom-sheet, to an anchored popover, to a pointer-optimized anchored popover as the viewport widens. Below 800px, `touchUi` has its default, `'auto'`: the touch-optimized wheel on touch devices, and the list with a mouse. Set `touchUi: true` in the first two entries to show the wheel with a mouse too.
- The options of the highest breakpoint that fits apply, together with the options set on the select itself. Only one entry applies at a time, so repeat a value in each entry that needs it.
- `responsive` resolves at runtime as the window width (or the width of the `context` element, if it is set) crosses a breakpoint, also while the picker is open. No resize handler is needed.
- Pass the object to the `responsive` prop. The demo creates it with `useMemo`, so it stays the same object between renders.
- `data` is an array of `{ text, value }` objects (e.g. `{ text: 'Atlanta', value: 'atl' }`) that defines the option list. The demo has nine cities.
- The select renders its own Mobiscroll input: set `label: 'Select'`, `labelStyle: 'stacked'`, `inputStyle: 'outline'`, and a `placeholder` on it.
- `responsive` is only needed when the picker's interaction pattern should change across breakpoints, e.g. `display` and `touchUi` together. The size of the picker adapts to the screen by itself.

## What this demo shows

- Shows a single-value select with nine cities. Its position and layout follow the width of the screen.
- **Small screen layout** Below `576px`, the picker opens at the bottom of the screen, with a gray `Cancel` button that discards changes and a blue `Set` button that confirms the selection.
- **Medium screen layout** From `576px`, the picker opens in a popover anchored to the input. On touch devices it has the `Cancel` and `Set` buttons too.
- **Touch devices** On both, the options are a wheel-style scroller. Users can scroll or drag through the options, and the current value appears in a centered gray selection band while the other options use muted text. The page behind the picker is darkened. With a mouse, the options are a list instead.
- **Large screen layout** From `800px`, a custom breakpoint, the picker is anchored to the input too, and it has the desktop layout on touch devices as well: a list without buttons. Hovering highlights an option. Selecting it puts it into the input at once and closes the picker, and a checkmark identifies the current value.
- **Opening the picker** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Dismissal** Clicking outside the picker closes it.
- **Input value** The input shows the text of the selected option.

## Best for

- **Cross-device forms** Select controls that need to remain usable across mobile, tablet, and desktop layouts.
- **Mobile data entry** Touch-first forms where a bottom-positioned wheel scroller makes options easier to browse and select on a small screen.
- **Tablet forms** Interfaces where an input-anchored popover keeps the picker close to its field while providing touch-friendly scrolling.
- **Desktop workflows** Larger-screen forms where a compact desktop picker supports mouse-based option highlighting and selection.
- **Responsive product interfaces** Applications that need the same select field to adopt different display modes at predefined or custom breakpoints.
