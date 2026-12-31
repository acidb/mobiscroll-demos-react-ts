To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/alert-confirm-prompt#).

## Demo description

Use the alert, confirm and prompt messages to pop a message box in the middle of the screen. Alert the user or collect feedback at the same time. These controls cannot be dismissed by pressing the overlay, which avoids closing it by mistake.

## Implementation instructions

- `title` and `message` are the common options shared by all three dialogs.
- The alert has the title `Cellular Data is Turned Off for "Safari"` and the message "You can turn on cellular data for this app in Settings."
- The confirm dialog has the title "Use location service?" and the message "Help apps determine location. This means sending anonymous location data, even when no apps are running."
- The prompt has the title "Sign in to iTunes Store" and the message `Enter the Apple ID password for "hello@mobiscroll.com".`
- `okText` and `cancelText` relabel the action buttons (the defaults are "OK" and "Cancel"). The demo sets them on the confirm dialog: `okText: 'Agree'` and `cancelText: 'Disagree'`.
- The prompt dialog adds `placeholder` (helper text shown in the empty input, such as "Password") and `inputType` (`inputType: 'password'` masks the entered value).
- A click on the overlay never closes any of the three dialogs, there is nothing to set for it. The dialog stays open until a button, Enter, or Escape closes it.
- Render the dialogs as components, `<Alert>`, `<Confirm>`, and `<Prompt>`, each controlled by an `isOpen` boolean prop with a state of its own, `false` at the start: `<Alert title="..." message="..." isOpen={isAlertOpen} onClose={closeAlert} />`.
- Three `Button` components inside a `Page` open them: the `onClick` of a button sets the state to `true`, and the `onClose` callback of the dialog sets it back to `false`. Without that the dialog can't be opened a second time.
- The `onClose` callback of the prompt receives the entered value as its argument (`null` if the dialog was cancelled): `closePrompt = (value) => { setPromptOpen(false); console.log('The password is: ' + value); }`. The one of the confirm dialog receives `true` for "Agree" and `false` for "Disagree"; the demo doesn't use it.

## What this demo shows

- This demo shows three common dialog types: Alert, Confirm, and Prompt. Three buttons with the same names open them.
- **Alert** Displays a title, message, and confirmation button ("OK"). It tells that cellular data is turned off for Safari.
- **Confirm** Presents separate actions with customizable button text: "Disagree" and "Agree" in place of "Cancel" and "OK". It asks "Use location service?".
- **Prompt** Collects user input directly within the dialog, in a field above the "Cancel" and "OK" buttons. Its title is "Sign in to iTunes Store", and the field has the focus when the dialog opens.
- **Input types** Configures the Prompt with an input type, here a password field: the typed text is masked.
- **Modal behavior** Opens each dialog as a modal overlay in the middle of the screen and prevents dismissal by clicking the overlay, keeping the required action in focus. The buttons close it, and from the keyboard Enter, which works as "OK", and Escape, which works as "Cancel".

## Best for

- **Alerts and notifications** Presenting important information that users must acknowledge before continuing.
- **Action confirmation** Asking users to confirm or cancel a consequential action, such as deleting an item or submitting a change.
- **Short text input** Collecting a name, note, reference, or other brief value without navigating to a separate form.
- **Sensitive input** Requesting a password or similar concealed value within a focused dialog.
- **Required decisions** Keeping users focused when they must choose an action or provide input before returning to the underlying interface.
