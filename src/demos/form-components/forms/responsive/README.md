To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/responsive#).

## Demo description

Build in responsiveness into your form using the grid layout. Define how the form elements behave across multiple screen sizes.

- The column widths will adapt to the screen size based on the predefined **.mbsc-col-{breakpoint}-{size}** classes.
- The examples are using the **.mbsc-col-12**, **.mbsc-col-md-6**, **.mbsc-col-md-12**, **.mbsc-col-lg-6** and **.mbsc-col-lg-3** classes.

## Implementation instructions

- The layout uses Mobiscroll's grid CSS classes, not a component option: one element with the classes `mbsc-grid mbsc-form-grid` contains three `mbsc-row` elements, each holding column `<div>`s. `mbsc-form-grid` takes the padding from the columns and gives the fields a margin instead, so that they line up.
- Column width per breakpoint is set with `mbsc-col-{breakpoint}-{size}` classes (size out of 12), stacked per element: `mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3` renders full width below the `md` breakpoint (768px), half width at `md`, and quarter width at `lg` (992px) and above.
- A field keeps its base `mbsc-col-12` width (full row) at every viewport size until a class for a wider breakpoint overrides it: `mbsc-col-12 mbsc-col-lg-6` stays full width until `lg`, then it is half width.
- The first row has Email and Password (`mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3`) and Address (`mbsc-col-12 mbsc-col-lg-6`), the second one Town, State, Zip, and Country (all `mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3`), the third one the button (`mbsc-col-12 mbsc-col-md-12 mbsc-col-lg-3`).
- The same markup is reused across breakpoints: only the grid classes decide the layout; there is no separate mobile vs. desktop form definition.
- The input style `box` and the label style `floating` are set on each field for the boxed-input-with-floating-label appearance used throughout the grid. With a floating label the placeholder shows only while the field has the focus.
- The placeholders, in the order of the fields: "Enter your email address", "Set a password", "What is your address?", "Enter your town", "Select your state", "What is your zip code", "Select your country". State and Country are text inputs too, no selects.
- Markup: `<Input label="Email" inputStyle="box" labelStyle="floating" placeholder="Enter your email address" />` inside `<div className="mbsc-col-12 mbsc-col-md-6 mbsc-col-lg-3">`, everything inside a `Page`.
- `type="password"` with `passwordToggle={true}` adds the show/hide toggle to the password field.
- The button is a `<Button color="success">Create account</Button>` in its own row and column like any other grid item, inside an element with the `mbsc-button-group-block` class, which makes it as wide as the column. There is no form element, and the button has no handler: add `onClick` to send the data.

## What this demo shows

- Shows a responsive form grid which adapts the form layout to different viewport widths.
- **Breakpoint behavior** Changes fields from a single-column layout to multiple columns as more horizontal space becomes available: one field in a row on screens narrower than 768 pixels, two from there on, and up to four from 992 pixels.
- **Column spans** Uses different column widths to control how much horizontal space each field occupies at each breakpoint. "Address" always takes twice the width of the other fields when these stand next to each other.
- **Screen sizes** Uses the same form configuration to create layouts suited to mobile, tablet, and desktop screens.
- **Form controls** Includes text inputs ("Email", "Address", "Town", "State", "Zip", "Country"), a password input with an eye icon that shows or hides the typed text, and a green "Create account" button.
- **Grid classes** Uses Mobiscroll grid classes to build one responsive form instead of maintaining separate layouts for each screen size.

## Best for

- **Account registration** Arrange sign-up fields clearly across phones, tablets, and desktop screens.
- **Checkout forms** Reflow customer, shipping, and payment fields as the available width changes.
- **Profile and settings forms** Present related fields in columns on wider screens while keeping them readable on smaller devices.
- **Contact and application forms** Support forms that need to work across a range of devices without separate layouts.
