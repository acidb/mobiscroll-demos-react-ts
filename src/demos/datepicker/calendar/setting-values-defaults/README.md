To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/calendar/setting-values-defaults#).

## Demo description

Values can change in a couple of different ways: through defaults, interacting with the UI or programmatically. The date and time picker has no value at first and opens at the current date and time. The `defaultSelection` option changes this pre-selection. The values are set by interacting with the component and making a selection or it can be done programmatically by updating the bound value. Use the `buttons` option for showing/hiding `set`, `cancel` or add custom buttons.

## Implementation instructions

- Use `controls: ['calendar']` for all six pickers. Five of them open from an input, and the one in the second group is inline (`display: 'inline'`).
- Without any value option set, the value is empty, and the picker opens at the current date.
- Set `defaultSelection` to a `Date`/date string to change the date that the picker shows before the user makes a selection (e.g. `defaultSelection: new Date(2020, 11, 24)`, December 24, 2020: the months start at 0). It is only a pre-selection, not the value: the input stays empty until the user confirms it. It is shown in a calendar that has a `Set` button, as on touch devices, or that is inline.
- The value can be updated programmatically from outside the picker. In the second group, one button sets `new Date(2020, 0, 2)`, January 2, 2020, and the other one `new Date()`.
- Keep the value in state (`useState`), pass it as `value`, and set the state in the `onClick` handlers of the two buttons. Update the state in `onChange` too, from `ev.value`, so a date picked by hand is kept.
- Customize the footer with `buttons`, an array mixing custom button objects (`{ text, handler }`) with built-in string tokens — the predefined tokens are `'ok'`, `'set'`, `'cancel'`, and `'close'`. Without `buttons`, a picker that opens from an input has a cancel and a set button on touch devices, and none with a mouse.
- The `Now` picker uses `[{ text: 'Now', handler }, 'set', 'cancel']`, and the `Custom` picker `[{ text: '05 Jan 2020', handler }, 'set', 'cancel']`. The two handlers set the value, to `new Date()` or to `new Date(2020, 0, 5)`, and then close the picker.
- In the handler, set the state that is passed as `value`, and close the picker with the `isOpen` option: `setNow(new Date()); setNowOpen(false);`. These two pickers also need `onChange`, as above.
- Keep `isOpen` in a state of its own for each of the two pickers, `false` at first. Set it to `false` in `onClose` too, so it follows when the user closes the picker.
- With `isOpen` set, a click on the input doesn't open the picker by itself. Set the state to `true` in the handlers of the input, which go into the `inputProps` option: in `onClick`, and in the keydown handler for the Enter and Space keys.
- A custom button's `handler` can also be one of the predefined tokens as shorthand instead of a function, e.g. `handler: 'cancel'` to just close the picker, or `handler: 'set'` to confirm.
- A `buttons` array without `'set'` or `'ok'` makes the picker apply a selected day immediately, without a separate "Set" step. There is no dedicated "auto-set" option, it's simply the absence of a `'set'` button. The demo uses a single custom button that closes the picker, `buttons: [{ text: 'Close', handler: 'cancel' }]`. The built-in `['close']` does the same. With a calendar, selecting a day also closes the picker.

## What this demo shows

- Three example groups demonstrate how to control a monthly date picker value through defaults, runtime updates, and action buttons.
- **Header navigation** The month and year label opens the month and year picker, while the previous and next arrow buttons navigate between months.
- **Month view** A fixed weekday header displays abbreviated day names from Sunday through Saturday, with dates arranged in a grid below.
- **Month navigation** Users can navigate between months by dragging the calendar left or right.
- **Day cell states** Hovering over a date adds a gray highlight, while selecting a date adds a blue highlight. The current date remains highlighted when another date is selected.
- **Adjacent months** Dates from the previous and next months use a muted style. They can be selected too.
- **Input behavior** Clicking an input opens its picker in a popup next to the input. Clicking outside the popup closes it.
- **Footer actions** The `Now` and `Custom` pickers have a gray `Cancel` button, which discards the change, and a blue `Set` button, which confirms the selected date. The two pickers of the first group have them on touch devices, where a picker opens at the bottom of the screen over a darkened backdrop (in the iOS theme). With a mouse, a selection in these two goes into the input at once.
- **Input value** The input displays the selected date in a month, day, and year format, such as `12/18/2026`.
- **Default values** The first example group, `Controlling the default value`, has two inputs that are empty at first. `Default` shows the default behavior, and `Custom default` a picker initialized with December 24, 2020 through the `defaultSelection` option. On touch devices, where the picker has a `Set` button, they open with the current date and with this date selected.
- **Runtime values** The second example group, `Setting a custom value`, combines interactive selection in an inline picker with programmatic updates. Two external buttons set a specific date, January 2, 2020 (`Set 02-01-2020`), or return the picker to the current date (`Set today`).
- **Button-based values** The third example group, `Buttons API`, demonstrates the button API with three configurations: a `Now` button that selects the current date, a custom button (`05 Jan 2020`) that selects a predefined date, and automatic value confirmation with the `Set` button removed. The first two buttons also close the picker. In the third picker, a selected day goes into the input at once and the picker closes.

## Best for

- **Preselected dates** Initialize a Datepicker with a meaningful default, such as a previously saved date or a suggested appointment date.
- **External controls** Update the selected date from controls outside the Datepicker, such as date shortcuts, reset actions, or workflow navigation.
- **Date shortcuts** Provide one-click actions for commonly used values, including the current date or a predefined date.
- **Automatic confirmation** Apply a date immediately after selection in workflows where a separate Set action is unnecessary.
