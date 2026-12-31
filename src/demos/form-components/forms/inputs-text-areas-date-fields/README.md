To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/inputs-text-areas-date-fields#).

## Demo description

Use the input styling in desktop and mobile forms. The inputs feature three styles:

- Underline
- Box
- Outline

Besides that, you can pick from three label types: `inline`, `stacked` and `floating` labels.

Play around and combine different [input types with various label positions](https://demo.mobiscroll.com/react/forms/input-label-types#) to find out what fits you best.

While Mobiscroll doesn't provide built-in validation, it provides styling for error messages, disabled fields, labels and more. See the fields in different themes by changing the `theme` option.

## Implementation instructions

- `Input`, `Textarea`, and `Dropdown` all accept `label`, and `startIcon`/`endIcon` for left/right icons: `<Input label="Password" type="password" placeholder="Password field with icon" startIcon="lock2" />`, `<Textarea label="Label" startIcon="bubble" />`, `<Dropdown endIcon="plus">`.
- Password fields use `type="password"` plus `passwordToggle={true}` to add a show/hide toggle icon.
- Disabled state: `disabled={true}` — supported on `Input`, `Textarea`, and `Dropdown`.
- Error state and message: `error={true} errorMessage="Error message!"` — supported on `Input`, `Textarea`, and `Dropdown`. The message shows only while `error` is `true`; `error` alone gives only the styling.
- File upload is an `Input` with `type="file"` and a `placeholder` ("Select file..."); there is no separate file-upload component, and the upload icon comes by itself.
- Numeric entry is an input with `type="number"`, rendering the browser's native increment/decrement controls.
- Native date entry is an input with `type="date"`, rendering the browser's own date control.
- The calendar-picker date field and the scroller date field are both a date picker on a text input: `controls: ['calendar']`, the default, opens a month-view calendar, `controls: ['date']` opens scroller wheels instead. The demo sets nothing else on them: where they open follows from the device and the theme, not from the width of the screen. On Android, iPhone, and iPad they open with buttons at the bottom (iOS theme) or in the middle of the screen, everywhere else at the field without buttons. The option behind it is `touchUi`, by default `'auto'`: with `touchUi: true` they open with buttons on every device, with `touchUi: false` always at the field.
- The date picker renders its own input, which takes the label and the placeholder from it: `<Datepicker label="Calendar" placeholder="Please Select..." />` and `<Datepicker controls={['date']} label="Date scroller" placeholder="Please Select..." />`.
- Native select uses `Dropdown` with `<option>` children; it supports the same `label`, `startIcon`/`endIcon`, `disabled`, and `error`/`errorMessage` options as `Input`. The first option of each is selected at the start.
- The five groups are elements with the `mbsc-form-group` class, each with a title in an element with the `mbsc-form-group-title` class. Put them inside a `Page` component: it gives the groups and their titles the look of the theme.
- The titles of the groups are "Single-line text", "Multi-line text", "Input fields for date entry", "Input fields for number entry", and "Select".
- The eight single-line fields, in this order: "Label" (with the placeholder "Text field label"), "Password" and "Password Toggle" (both with the left icon `lock2`, the second one with the show/hide icon); four without a label, with the placeholders "Text field with right icon" (the icon is `pencil`), "Text field disabled", "Text field with error style", and "Text field with error style and message"; "File upload" is the last one.
- The five text areas, in this order: "Label", one without a label and with the right icon `pencil`, "Label" with the left icon `bubble`, a disabled one with the placeholder "disabled", and one with error styling and the message.
- The date fields are "Date field" (native), "Calendar", and "Date scroller", the number field is "Number field". All four have the placeholder "Please Select...".
- The five selects, in this order: "Label" with the first option "Select", and four without a label that are named by their first option, "Select with right icon" and "Select with left icon" (the icon is `plus` in both), "Select error" (error styling without a message), and "Select disabled". Four car brands follow in each, in the first one "Volvo", "Saab", "Mercedes", and "Audi".

## What this demo shows

- This demo shows text inputs, text areas, date fields, selects, file uploads, and numeric inputs together, in five groups with a title.
- **Text inputs** Shows single-line fields with labels, placeholders, password entry (one of them with an eye icon that shows or hides the typed text), and left or right icons.
- **Field states** Includes disabled fields and fields with error styling, with or without a message ("Error message!").
- **File upload** Shows a file input with an upload icon.
- **Text areas** Demonstrates multi-line fields with left or right icons, a disabled state, and an error message. A text area grows with its text, up to six lines, then it scrolls.
- **Date entry** Shows native date input ("Date field"), calendar picker ("Calendar"), and date scroller ("Date scroller") options. On a computer the two pickers open at their field, also in a narrow window, and a click on a day of the calendar selects it and closes it. On a phone or a tablet they open with "Cancel" and "Set" buttons, at the bottom of the screen in the iOS theme and in the middle of it in the others.
- **Select inputs** Demonstrates native option lists with left or right icons, a disabled state, and error styling.
- **Numeric input** Shows a native number field with the browser's increment and decrement controls.

## Best for

- **Registration and account forms** Combine text, password, date, select, and numeric fields for structured user data entry.
- **Profile and settings forms** Present editable, disabled, and invalid fields with clear labels, icons, and error messages.
- **Contact and feedback forms** Use single-line inputs and multi-line text areas for short details and longer responses.
- **Document submission** Add a file upload field alongside other form details.
- **Booking and date-based forms** Offer native date entry, a calendar picker, or a date scroller to suit the workflow.
- **Form pattern evaluation** Compare field types, states, and configurations before applying them to a larger form.
