To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/select/disabled-invalid-values#).

## Demo description

Enforcing validation is essential to a great UX. It supports the following: You can set an option to invalid through the disabled property: ` data: [ ... { text: 'Chicago', value: 'chi', disabled: true }] `

Having invalids set up correctly not just enhances the UX, but improves performance.

## Implementation instructions

- An option is disabled in the place where it is defined. It stays in the list, so the order and the full set of options are preserved.
- Add `disabled: true` to its object in the `data` array: `{ text: 'Chicago', value: 'chi', disabled: true }`. The others are plain `{ text, value }` objects.
- `display: 'inline'` renders the picker directly in the page (no separate input, no popup), so both enabled and disabled options are visible at once.
- Disabled entries are pale and cannot be selected. Enabled entries remain fully interactive, and the current value is marked with a checkmark as usual.
- **Also possible, not in this demo: `invalid`.** It is an array of values to disable, such as `invalid: ['chi', 'lon']`, without touching the options themselves. It is the simpler way when the disabled values change often, or depend on another field. The Select has no `valid` option.
- To change `invalid` later, set it to a new array.

## What this demo shows

- A single-value Select with nine cities, two of them disabled: `Chicago` and `London`.
- **Inline select** Embeds the picker directly in the page without an input by using the inline display mode.
- **Picker options** Displays enabled and disabled options together, with disabled values shown in pale gray. The list shows seven options at a time, and scrolls through the rest.
- **Hover state** Highlights an enabled option with a blue background. Over a disabled one there is no highlight, and the mouse pointer becomes a "not allowed" sign.
- **Selection** Marks the current value with a checkmark and allows selection only from enabled options. Clicking a disabled one does nothing.
- **Touch devices** The options are a wheel, with the selected one in the middle. When it stops at a disabled option, it moves on to an enabled one.

## Best for

- **Temporary unavailability** Keeping unavailable products, services, locations, or time slots visible while preventing users from selecting them.
- **Eligibility rules** Showing choices that are unavailable because of permissions, account settings, or other requirements.
- **Dependent selections** Disabling choices that conflict with a value selected in another field.
- **Inventory or capacity limits** Indicating sold-out, fully booked, or out-of-stock choices without removing them from the list.
- **Fixed option lists** Preserving the full list and its order while clearly distinguishing valid choices from disabled ones.
