To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/button-segmented-stepper-colors#).

## Demo description

Use presets with pre-defined colors on top of the theme colors. Every theme ships with eight customizable presets that can be used across various components including buttons, segmented and steppers:

- Primary
- Secondary
- Success
- Danger
- Warning
- Info
- Light
- Dark

- **Customize the colors or use your own colors:** [Learn how to change the Sass variables for the presets →](https://mobiscroll.com/docs/react/theming/sass-variables)

## Related demos

- [Learn how to change the Sass variables for the presets →](https://mobiscroll.com/docs/react/theming/sass-variables)

## Implementation instructions

- `color` accepts eight presets on a button: `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark`.
- The same `color` option applies to segmented controls and to steppers. They accept the same eight presets; the demo shows six of them there: `primary`, `secondary`, `success`, `danger`, `warning`, `info`.
- The three segments of each segmented control have an icon before their text: `home` for "Desktop" (selected at the start), `mobile` for "Mobile", and `cloud-upload` for "Cloud".
- The steppers also take `label`, `min`, `max`, and `step`; this demo sets `min: -500`, `max: 500`, `step: 100` with an initial value of `100`. The label is the name of the color ("Primary").
- The three groups are elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class. Put the buttons in an element with the `mbsc-button-group` class: it gives them the margin that lines them up with the title.
- Buttons: `<Button color="primary">Primary</Button>`.
- Segmented controls: `<SegmentedGroup name="groupPrimary" color="primary"><Segmented value="desktop" icon="home" defaultChecked={true}>Desktop</Segmented> ... </SegmentedGroup>`. The color is set once, on the group; `defaultChecked` marks the initially selected segment. Each group has its own `name`.
- Steppers: `<Stepper label="Primary" color="primary" defaultValue={100} min={-500} max={500} step={100} />`.
- Put the three form groups inside a `Page` component: it gives them and their titles the look of the theme.

## What this demo shows

- This example demonstrates the available preset colors (primary, secondary, success, danger, warning, info, light, and dark) in three groups: "Button colors", "Segmented colors", and "Stepper colors".
- **Buttons** Shows each of the eight preset colors applied to a button that has the name of its color as its text.
- **Segmented controls** Applies six of the preset colors, all but light and dark, to segmented controls with text and icons: "Desktop", "Mobile", and "Cloud" in each.
- **Selection** Keeps the selected segment visually distinct in every color variant: in the Material and Windows themes it has the color, in the iOS theme it is white and the rest of the control has the color. "Desktop" is selected at the start.
- **Steppers** Demonstrates primary, secondary, success, danger, warning, and info color variants for steppers. The color is on the two buttons and on the border; each stepper starts at 100.
- **Consistent styling** Shows how preset colors provide consistent styling across buttons, segmented controls, and steppers.

## Best for

- **Action hierarchy** Distinguishing primary actions from secondary or lower-priority actions.
- **Outcome-based actions** Using success, danger, or warning colors for confirm, delete, and caution-related buttons.
- **Informational actions** Applying the info preset to actions that open help, details, or supporting information.
- **Contrasting controls** Using light and dark presets where controls need to stand out against different backgrounds.
- **Consistent control states** Carrying the same color meaning across buttons, segmented controls, and steppers.
