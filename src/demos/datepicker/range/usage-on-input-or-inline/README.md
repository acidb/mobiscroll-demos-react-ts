To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/range/usage-on-input-or-inline#).

## Demo description

The range component generates a Mobiscroll input that inherits the theme and overall styling rules. It can however be overridden by setting the relevant options for the component.

There are four ways to use the range picker:

- Use it on an existing input by using the `inputComponent` prop. A great example is usage with an `IonInput`
- Let the component generate the Mobiscroll input. Give it the extra styling and overrides through options
- Use it with two separate inputs of any type, one for `start` and another for `end`
- Embed the picker without an input. This can be the page itself or a more complex popup

Set the inlineStyle option to match the embedded picker to the outline or box inputs of a form, and try the three styles with the Standard, Outline and Box switch in the demo.

## Implementation instructions

- Set `select: 'range'` to enable range selection. The demo has four separate pickers, all with `controls: ['calendar']`, which is the default.
- **On an existing or custom input**: set `inputComponent` to `"input"` (or to any custom input component, such as `IonInput`), so the picker renders that instead of the Mobiscroll input. Pass attributes like `placeholder` in `inputProps`.
- **On a generated Mobiscroll input**: leave out `inputComponent`, and the picker renders its own Mobiscroll input. Set `label` (`Range`), `labelStyle: 'stacked'`, `inputStyle`, and `placeholder` for it in `inputProps`.
- **Two inputs**: render two `Input` components, and pass them to the picker as `startInput` and `endInput`. Keep them in state, with the setter as the `ref`: `const [start, startRef] = useState(null)`, `<Input ref={startRef} />`, and `<Datepicker select="range" startInput={start} endInput={end} />`.
- The two inputs, Start and End, stand side by side: an element with `mbsc-grid mbsc-no-padding`, in it one with `mbsc-row`, and in that two columns with the class `mbsc-col-6`, one for each input.
- With `startInput` and `endInput`, the picker renders no input of its own. Clicking either one opens the same picker, which starts with the start of the range, and each input shows its own part of the range.
- The pickers open when an input is clicked, and on touch devices also when it gets the focus. The formatted value is written into it.
- `display` is not set on the pickers with an input. With a mouse they open next to the input (`'anchored'`). On touch devices the theme decides: `'bottom'` in the iOS theme, `'center'` in the others. Set `display: 'anchored'` to open them next to the input there too.
- **Inline, no input**: use `controls: ['calendar']` with `display: 'inline'` to embed the picker in the page. It has no input.
- `showRangeLabels` is `true` by default. It displays the clickable `Start` and `End` fields above the calendar header when using range selection.
- **Inline style**: `inlineStyle` (`'standard'`, `'outline'` or `'box'`, new in 6.4.0) sets the look of an inline picker to match the inputs: `'outline'` adds a border, rounded corners and margins, `'box'` the rounded corners and margins without the border (in the Windows theme the two look the same). The demo starts with `'outline'` and switches it with a segmented control, together with the `inputStyle` of the range, start, and end inputs (`'underline'` for Standard).
- Keep the style in state (`useState('outline')`). Pass it to the `SegmentedGroup` as `value`, and update it in `onChange` from `event.target.value`. Pass it to the inline picker as `inlineStyle`.
- Pass the input style to the range picker in its `inputProps`, and to the start and end `Input` components as `inputStyle`, with `'underline'` instead of `'standard'`.

## What this demo shows

- Four date range picker examples for selecting a date range: on a standard input, on a Mobiscroll input, on separate start and end inputs, and inline.
- **Date range picker with inputs** The first example is on a standard input (`External input`), the second one on a Mobiscroll input (`Range`). The third uses two separate inputs, `Start` for the range start and `End` for the range end. Both open the same picker.
- **Input behavior** Clicking an input opens its range picker, with a mouse in a popup next to the input. On touch devices focusing the input opens it too, at the bottom of the screen over a darkened backdrop (in the iOS theme). Clicking outside the picker closes it.
- **Inline date picker** The fourth example embeds the date range picker directly in the page without an input by using inline display mode.
- **Start and end fields** Clickable `Start` and `End` fields appear above the calendar header. The active field has a white background, while the inactive field has a gray background. A clear button appears in the active field when it has a value.
- **Header navigation** The month and year label in the upper-left corner opens the month and year picker. The previous and next arrow buttons on the right navigate between months.
- **Month view** A fixed weekday header shows abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Drag the calendar left or right to move between months.
- **Day cell states** Hovering over a day highlights its number with a gray background. The first selected day becomes the range start, and the second becomes the range end. Both are highlighted in blue, with a light blue band between them. The number of the current date is blue.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Footer actions** On touch devices, the input-based pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date range. Until a start and an end are selected, the `Set` button remains inactive. With a mouse there are no buttons: a selection goes into the input at once, and selecting the end closes the picker.
- **Input value** With one input, the selected range appears in it, with the start and the end in a month, day, and year format. With two inputs, each one shows its own date.
- **Inline style** A `Standard`, `Outline`, and `Box` segmented control switches the look of the inline picker: `Outline` gives it a border, rounded corners and margins that match the outline inputs, `Box` the rounded corners and margins without the border, and `Standard` the theme's default look. It also switches the style of the Mobiscroll range, start, and end inputs (`Standard` uses the underline input style). It starts with `Outline`.

## Best for

- **Booking and reservations** Selecting start and end dates for hotels, rentals, appointments, or other reservation flows.
- **Travel planning** Choosing arrival and departure dates for trips and accommodation.
- **Date-based filtering** Filtering reports, analytics, or other data by a specific date range.
- **Separate date inputs** Forms that require dedicated inputs for the start and end dates.
- **Inline date selection** Interfaces where the date range picker needs to remain permanently visible on the page.
- **Forms with outline or box inputs** Embedding an always-visible picker that matches the style of the inputs around it.
