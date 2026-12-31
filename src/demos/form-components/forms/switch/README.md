To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/switch#).

## Demo description

Use the switch for turning options and setting fields on/off. Different color presets are available.

## Implementation instructions

- `label` sets the switch's title text.
- `description` sets secondary helper text shown under the label.
- `disabled` renders the switch non-interactive in either the on or off state.
- `color` applies a preset accent color to the track when the switch is on. The demo shows six: `primary`, `secondary`, `success`, `danger`, `warning`, and `info`; `light` and `dark` are available too.
- Set the initial on/off state with `defaultChecked`, as the demo does: the switch then keeps its own state (uncontrolled). To keep the state in your component, use `checked` together with `onChange` (controlled).
- Combine `disabled` with `defaultChecked` to show a disabled-on switch.
- Markup of a switch: `<Switch label="Switch On" description="This is description for Switch 2" defaultChecked={true} />`, disabled and on: `<Switch label="Disabled Switch On" disabled={true} defaultChecked={true} />`, and with a color: `<Switch label="Primary" color="primary" defaultChecked={true} />`.
- Grouping switches under a shared `mbsc-form-group` with an `mbsc-form-group-title` (CSS classes; the titles are "Switch" and "Switch colors") is a layout convention for the demo, not a switch option — each switch instance is independently configured.
- Put the groups inside a `Page` component: it gives the groups and their titles the look of the theme.

## What this demo shows

- This demo shows examples for the switch component, in two groups: "Switch", with "Switch Off", "Switch On", "Disabled Switch Off", and "Disabled Switch On" in this order, and "Switch colors".
- **Switch states** Switch controls displayed in both on ("Switch On") and off ("Switch Off") states. A click on the switch or on its text turns it on or off.
- **Labels and descriptions** Switches paired with titles, the first two also with descriptive text under the title: "This is description for Switch" and "This is description for Switch 2".
- **Disabled states** Disabled switches displayed in both on ("Disabled Switch On") and off ("Disabled Switch Off") states. They look faded and a click doesn't change them.
- **Color presets** Switches using the primary, secondary, success, danger, warning, and info color presets, one switch for each. All six are on at the start.

## Best for

- **Settings and preferences** Let users enable or disable configurable options.
- **Feature controls** Turn individual features or modes on and off.
- **Notification preferences** Manage binary choices for notification categories such as email, push, or reminders.
- **Privacy and permissions** Present clear on/off choices for consent, visibility, or access settings.
