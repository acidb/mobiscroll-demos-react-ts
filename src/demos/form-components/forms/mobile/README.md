To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/mobile#).

## Demo description

Easily create single column layouts and render mobile forms using the various form elements like [buttons](https://demo.mobiscroll.com/react/forms/buttons#),
[inputs](https://demo.mobiscroll.com/react/forms/inputs-text-areas-date-fields#), [radio buttons](https://demo.mobiscroll.com/react/forms/radio-button#) and more.

Use the [global options](https://mobiscroll.com/docs/react/core-concepts/global-options) for setting the theme, localization options and everything that should be consistent across your app.

- **Building for larger screens?** [See how to make forms for tablets & desktops →](https://demo.mobiscroll.com/react/forms/desktop#)

## Related demos

- [See how to make forms for tablets & desktops →](https://demo.mobiscroll.com/react/forms/desktop#)

## Implementation instructions

- The single-column layout needs no grid classes: the input fields are stacked directly inside an element with the `mbsc-form-group` class and take the full width by default, which is what makes the layout mobile-friendly without any breakpoint-specific markup.
- Related fields are grouped into separate `mbsc-form-group` elements, each with an `mbsc-form-group-title` (a plain `<div>`) labeling the section: "User Data" and "Phone Number" as two adjacent groups.
- "User Data" has the fields "First name", "Last name", "User name", "Company", and "Email", with the placeholders "First Name", "Last Name", "User Name", "Company Name", and "Email Address". "Phone Number" has "Home", "Business", and "Fax", with the same words as placeholders. All are plain text fields.
- `label` sets each field's title text; `placeholder` sets the empty-state hint text shown inside the input.
- The checkbox comes after the two groups, outside of them. Its `label` is the title "Deduct Product/Consumable From Store", and its `description` the explanatory text below the title, "Remove the Product/Consumable from your store by work order product". Both are options of the checkbox, no elements of their own.
- Markup: `<Input label="First name" placeholder="First Name" />` for a field and `<Checkbox label="..." description="..." defaultChecked={true} />` for the checkbox. `defaultChecked` checks it at the start. Put everything inside a `Page` component: it gives the groups and their titles the look of the theme.
- The five fields of "User Data" are also the single-column form of the [desktop demo](https://demo.mobiscroll.com/react/forms/desktop#), there in one centered grid column that limits their width. The other form of that demo uses the `mbsc-col-*` grid classes to put several fields into a row on wider screens.

## What this demo shows

- Shows a clean, single-column form designed for touch-friendly data entry on mobile devices.
- **Form sections** Related fields are organized into separate "User Data" and "Phone Number" sections.
- **Text inputs** Fields collect a first name, last name, user name, company, email address, and three phone numbers ("Home", "Business", "Fax").
- **Placeholder text** Descriptive placeholders indicate the expected value for each field.
- **Checkbox** A checkbox is paired with additional explanatory text. It stands below the two sections and is checked at the start.
- **Combined controls** Text inputs and a checkbox are presented together in one consistent mobile form.

## Best for

- **Account registration** Collecting identity, username, company, and contact details during mobile sign-up.
- **User profiles** Creating or editing personal and business contact information from a phone.
- **Customer onboarding** Gathering user and phone details in a clear mobile form, one field below the other.
- **Contact management** Adding or updating records that include email addresses and multiple phone numbers.
- **Forms with acknowledgments** Combining contact fields with a checkbox and supporting explanatory text.
