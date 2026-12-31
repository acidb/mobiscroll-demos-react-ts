To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/desktop#).

## Demo description

Use the grid layout to create single and multiple column forms suited for medium and large screens. Don't go overboard with too many columns but make use of the available horizontal space on bigger screens.

Use the [global options](https://mobiscroll.com/docs/react/core-concepts/global-options) for setting the theme, localization options and everything that should be consistent across your app.

- **Looking for mobile forms?** [Learn how to create full width, single column forms →](https://demo.mobiscroll.com/react/forms/mobile#)

## Related demos

- [Learn how to create full width, single column forms →](https://demo.mobiscroll.com/react/forms/mobile#)

## Implementation instructions

- The multi-column layout uses Mobiscroll's grid CSS classes on plain wrapper `<div>`s, not a component option: an element with the classes `mbsc-grid mbsc-grid-fixed` contains `mbsc-row` elements with `mbsc-col-{breakpoint}-{size}` columns (size out of 12). The breakpoints of the demo are `sm` (from 576px), `md` (from 768px), and `xl` (from 1200px).
- `mbsc-grid-fixed` gives the grid a maximum width that depends on the screen: 540px from 576px, 720px from 768px, 960px from 992px, and 1140px from 1200px.
- In the grid stands an element with the `mbsc-form-group` class, in it an outer row with the classes `mbsc-row mbsc-justify-content-center`, and in this row one column with the classes `mbsc-col-md-10 mbsc-col-xl-8 mbsc-form-grid`. The width of this column limits the form on large screens instead of letting it fill the grid, and the class of the row centers it.
- `mbsc-form-grid` on that column makes the inner columns and the title line up: it takes the padding from them and gives the fields a margin instead. The title (`mbsc-form-group-title`), the three rows of the form, and the button stand in this column.
- Column spans stack per breakpoint: `mbsc-col-md-6 mbsc-col-12` is full width below `md` and half width from `md` up (Email, Password, City); `mbsc-col-md-4 mbsc-col-6` is half width by default and a third at `md` (State), `mbsc-col-md-2 mbsc-col-6` a sixth (Zip). Address has `mbsc-col-12`, full width everywhere.
- The single-column variant uses the same grid classes with no multi-column split: one centered column with the classes `mbsc-col-sm-9 mbsc-col-md-7 mbsc-col-xl-5` in a row with `mbsc-justify-content-center`. The five fields stand directly in a form group in this column, without rows and columns of their own, so each takes the full width of it.
- The input style `box` and the label style `floating` are set on each field of the multi-column example, also on the dropdown; the single-column example omits them, so its fields have the default style of the theme (in the iOS theme underlined, with the label in the same line).
- Every input field has a placeholder, the dropdown has none. In the multi-column form the placeholder is the same as the label ("Email"), in the single-column form the last two are "Company Name" and "Email Address". With a floating label the placeholder shows only while the field has the focus.
- A field of the multi-column form: `<Input type="text" label="Email" placeholder="Email" inputStyle="box" labelStyle="floating" />` in its column `<div className="mbsc-col-md-6 mbsc-col-12">`.
- `type="password"` with `passwordToggle={true}` adds the show/hide control to the password field.
- The select field is a `Dropdown` with plain `<option>` children for the states: `<Dropdown label="State" inputStyle="box" labelStyle="floating"><option value="Alabama">Alabama</option> ... </Dropdown>`. The first option is selected at the start.
- The titles are "Multiple columns grid" and "Single column grid". Both forms stand in the same `mbsc-grid mbsc-grid-fixed` element, the second one in a form group of its own, and everything is inside a `Page`, which gives the titles the look of the theme. The "Sign in" button is a `Button` without a handler.

## What this demo shows

- Shows two grid layouts for forms on medium and large screens, one below the other: a form with several columns and a form with a single column.
- **Responsive grid** Fields spanning different column widths to use the available horizontal space without overcrowding the form.
- **Multi-column form** Text, password, and select inputs arranged within the same grid layout: "Email" and "Password" in the first row, "Address" alone in the second, "City", "State", and "Zip" in the third, and a "Sign in" button below them. On screens narrower than 768 pixels each field has a row of its own, only "State" and "Zip" share one.
- **Password field** A visibility toggle, an eye icon, for showing or hiding the entered password.
- **Select field** A dropdown for choosing from a set of options, the states of the USA. "Alabama" is selected at the start.
- **Single-column form** A compact, centered layout with consistently aligned labels and inputs: "First Name", "Last Name", "User Name", "Company", and "Email".
- **Field organization** Form grids used to arrange related fields in a clear, structured layout.

## Best for

- **Account and profile forms** Arrange related user details side by side on wider screens.
- **Checkout and billing forms** Group contact, address, and payment-related fields in a compact desktop layout.
- **Admin and data-entry forms** Make forms with many fields easier to scan and complete without excessive vertical scrolling.
- **Settings forms** Organize related configuration fields into clear rows and columns.
- **Registration and onboarding forms** Present related information in logical groups while adapting the layout to the available width.
