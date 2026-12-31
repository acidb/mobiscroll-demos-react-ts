To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/radio-button#).

## Demo description

Set up radio-button lists for mutually exclusive value selection. Different color presets are available.

## Implementation instructions

- Build two form groups: elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class ("Radio buttons" and "Radio button colors") and one radio group under it.
- Put the form groups inside a `Page` component: it gives them and their titles the look of the theme.
- Group the radios with `RadioGroup`; an individual option is a `Radio`.
- Mutual exclusivity within a group comes from a shared `name`, set on the group: `<RadioGroup name="group">` and `<RadioGroup name="colors">`.
- `label` sets an option's primary text; `description` adds secondary explanatory text beneath the label.
- Mark the initially selected option with `defaultChecked={true}` ("Radio Option 1" and "Success"): `<Radio label="Radio Option 1" description="This is description for radio 1" defaultChecked={true} />`.
- `disabled` makes a single option non-selectable: `<Radio label="Disabled" disabled={true} />`.
- `color` sets a preset color per option. The demo shows six: `primary`, `secondary`, `success`, `danger`, `warning`, `info`; `light` and `dark` are available too.

## What this demo shows

- This demo shows different examples for radio buttons, in two groups: "Radio buttons" and "Radio button colors".
- **Single selection** Radio button groups for selecting one option from a set of mutually exclusive choices: a click on another option moves the selection there.
- **Option content** Radio buttons with labels and optional descriptive text: "Radio Option 1" and "Radio Option 2" have a description under the label, the others don't.
- **States** Selected ("Radio Option 1" and "Success" at the start), unselected, and disabled ("Disabled") radio button states.
- **Color presets** Primary, secondary, success, danger, warning, and info radio button colors. An option shows its color when it is selected.
- **Selection indicator** In the iOS theme a checkmark at the end of the row identifies the currently selected option. In the Material and Windows themes every option has a circle before its label, and the selected one is filled with a dot.

## Best for

- **Settings and preferences** Choosing one value from a small set of configuration options.
- **Forms and questionnaires** Presenting mutually exclusive answers that remain visible for quick comparison.
- **Plans and service levels** Selecting one option when labels and supporting descriptions help explain the differences.
- **Availability constraints** Showing choices that are currently unavailable with a disabled state.
- **Status-based choices** Using color presets to distinguish options with different meanings or levels of importance.
