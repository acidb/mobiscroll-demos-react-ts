To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/datetime/month-year-picker#).

## Demo description

Customize the wheels and format the date picker for month & year. Choose a `month/year` format for the credit card expiration date.

This and even more can be done with the `dateWheels` setting.

- **Interested in changing the date format?** [Explore formatting options →](https://demo.mobiscroll.com/react/datetime/formatting-return-values#)

## Related demos

- [Explore formatting options →](https://demo.mobiscroll.com/react/datetime/formatting-return-values#)

## Implementation instructions

- Use a single datepicker (`controls: ['date']`) for the "Expiration" input inside a plain credit-card form (`Name`, `Card`, `Expiration`, `Security` inputs); the other three inputs are plain text inputs with no picker attached.
- The picker renders the "Expiration" input itself, with `label: 'Expiration'` and `placeholder: 'Required'`.
- `dateFormat: 'MM/YYYY'` controls how the selected value is written into the input; `dateWheels: 'MMMM YYYY'` independently controls the format shown on the wheels themselves (full month name + year) — the two formats are set separately and don't need to match.
- `min` is set to the current date (`now`, a `new Date()`) and `max` to ten years out, computed as `new Date(now.getFullYear() + 10, now.getMonth())` — both are dynamically calculated, not fixed dates.
- The input has no initial value: it shows the `Required` placeholder until a month and year are selected.
- `touchUi` isn't set in this demo, so its default, `'auto'`, applies: on touch devices the picker is a scroller in a popup with `Cancel` and `Set` buttons, and with a mouse it is a dropdown next to the input, without buttons. Set `touchUi: true` or `touchUi: false` to get one of the two on every device.

## What this demo shows

- Shows a form with the title `Add a new credit card` and fields for the cardholder name, card number, expiration date, and three-digit CVV.
- **Expiration picker** Clicking the expiration field opens a wheel-style month and year picker with separate scrollable wheels for selecting the month and year. The selected values appear in the central selection area, with the neighboring values above and below them. Clicking outside the picker closes it.
- **Scrolling behavior** Users can scroll vertically through the month and year values to change the expiration date.
- **Allowed values** The expiration date can be from the current month until the same month ten years later.
- **Footer actions** On touch devices the picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). A gray `Cancel` button discards the change, and a blue `Set` button confirms it. With a mouse there are no buttons, because a selection goes into the input at once.
- **Input value** The selected expiration date appears in the input in a `month/year` format, such as `11/2028`.

## Best for

- **Credit card forms** Collecting a card expiration date as a month and year alongside the cardholder name, card number, and CVV.
- **Month and year selection** Configuring date picker wheels when a specific day is not needed.
- **Expiration date formatting** Displaying the confirmed value in a `month/year` format.
