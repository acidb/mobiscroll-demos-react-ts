To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/responsive#).

## Demo description

The range picker has a liquid layout, which means it nicely adapts to its surroundings. There are times however when you would like to set up the component responsively.

Use the responsive option to configure the picker and change the options based on the available width. There are five predefined breakpoints:

- `xsmall` - min-width: 0px
- `small` - min-width: 576px
- `medium` - min-width: 768px
- `large` - min-width: 992px
- `xlarge` - min-width: 1200px
- use `custom` for setting a custom `breakpoint`

It is a good idea to change the `display` or `controls` option to tailor the UX. This way you can have a **bottom positioned calendar on mobile** and a **popover anchored to the input on bigger screens**. With the `pages` option you can also show two months there.

## Implementation instructions

- Set `controls: ['calendar']`, `select: 'range'`, and `showRangeLabels: true` on the picker. `showRangeLabels` is `true` by default too, it shows the `Start` and `End` fields above the calendar.
- Set `inputStyle: 'box'` and `placeholder` for the input that the picker renders.
- Pass a `responsive` object with one entry for each breakpoint. The demo has `xsmall: { display: 'bottom', touchUi: true }`, `small: { display: 'anchored', touchUi: true }`, and `custom: { breakpoint: 800, display: 'anchored', touchUi: false }`: a bottom sheet on mobile, a popover anchored to the input on tablet, and from 800px an anchored popover in the pointer-optimized layout.
- Predefined breakpoint keys are `xsmall` (min-width 0px), `small` (576px), `medium` (768px), `large` (992px), and `xlarge` (1200px). Any other key, such as `custom`, needs its own `breakpoint` (a pixel number).
- The breakpoints are compared with the width of the window, or of the `context` element if it is set. For an inline picker, it is the width of the picker's own place on the page. The options of the highest breakpoint that fits apply, and they follow the width when it changes.
- The options of the matching entry are merged with the base options — set shared options (like `controls` and `select`) once at the top level and only the values that change per breakpoint inside each `responsive` entry. Only one entry applies at a time, so repeat a value in each entry that needs it.
- `touchUi: true` in the first two entries forces the touch-optimized layout below 800px, with a mouse too, and `touchUi: false` in the last entry the pointer-optimized one from 800px, also on touch devices. Without `touchUi`, the device decides.
- **Also possible, not in this demo: more months.** Set `pages` (month count) in the entries too, to show one month on small screens and two on larger ones: `pages: 2` next to `breakpoint: 800`.
- Pass the object to the `responsive` prop. The demo creates it with `useMemo`, so it stays the same object between renders.

## What this demo shows

- A date range picker example for selecting a start and an end date. Its position and layout follow the width of the screen.
- **Small screen layout** Below `576px`, the range picker opens at the bottom of the screen.
- **Medium screen layout** From `576px`, the range picker opens in a popover anchored to the input.
- **Large screen layout** From `800px`, a custom breakpoint, the range picker is anchored to the input too, and it has the desktop layout on touch devices as well. Below that width it has the touch layout, with a mouse too.
- **Month count** The range picker shows one month at every width.
- **Range picker input** Clicking the input opens the picker. On touch devices, focusing the input opens it too.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** Below `800px`, the picker has a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date range. Until a start and an end are selected, the `Set` button remains inactive. From `800px` there are no buttons: a selection goes into the input at once, and selecting the end closes the picker.
- **Input value** The selected range appears in the input, with the start and the end in a month, day, and year format.

## Best for

- **Appointment booking** Letting users choose an appointment date range from phones, tablets, or desktop computers.
- **Travel and accommodation forms** Providing a date range picker that adapts to the available screen size when selecting departure, arrival, or check-in dates.
