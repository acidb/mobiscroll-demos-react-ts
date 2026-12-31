To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/notifications#).

## Demo description

Use toast and snackbars to post updates to the users without interrupting them. These notifications can be top/bottom positioned and come in different colors.

## Implementation instructions

- `message` sets the notification text for both the toast and the snackbar.
- `color` sets a preset color for either notification type: `primary`, `secondary`, `success`, `danger`, `warning`, `info`. Omitting it renders the default (neutral) style.
- `display: 'top'` positions the notification at the top of the screen; omitting `display` defaults to bottom placement.
- `duration` sets how long the notification stays, in milliseconds. The demo doesn't set it, so it is `3000`; with `duration: false` it doesn't disappear by itself.
- A snackbar action button is added with the `button` option, an object with `text` and `action`: `text` labels the button ("Retry") and `action` is a function without arguments that runs on click; the click also closes the snackbar. The demo's action shows a toast to confirm the retry.
- Render each notification as a component with a boolean `isOpen` prop held in the state, one state for each: `<Toast isOpen={isTopToastOpen} display="top" message="Message sent" onClose={handleTopToastClose} />` and `<Snackbar isOpen={isActionSnackbarOpen} button={snackbarButton} message="Connection timed out. Showing limited messages." onClose={handleActionSnackbarClose} />`.
- The `onClick` of a `Button` sets the state to `true` to show the notification, and the `onClose` callback, which runs when the notification disappears, sets it back to `false`.
- The button of the snackbar is an object that is created once with `useMemo`: `{ text: 'Retry', action: () => setRetryToastOpen(true) }`. The toast "Retrying..." is one more `Toast` with its own state.
- The two groups are elements with the `mbsc-block` class, each with a title in an element with the `mbsc-block-title` class and the buttons in an element with the `mbsc-button-group-block` class, which makes them as wide as the group. They stand inside a `Page`.
- The buttons, in this order: "Bottom", "Top", "Primary", "Secondary", "Success", "Danger", "Warning", and "Info", each followed by the word "toast" or "snackbar". The snackbars have one more in the third place, "Snackbar with action".

## What this demo shows

- This demo shows Toast and Snackbar notifications for providing feedback and status updates without interrupting the user. Two groups of full-width buttons, "Toast" with eight and "Snackbar" with nine, show one notification each.
- **Placement** Notifications positioned at the top or bottom of the screen, in the middle of its width.
- **Preset styles** Primary, secondary, success, danger, warning, and info color options, and the neutral style without a color.
- **Toast** Lightweight, temporary messages that confirm an action has been completed ("Message sent").
- **Snackbar** Notifications displayed with or without an action button ("Your draft has been discarded" without, "Connection timed out. Showing limited messages." with one).
- **Snackbar actions** Custom action labels that execute application logic, such as retrying a failed operation: a click on "Retry" closes the snackbar and shows the toast "Retrying...".
- **Duration** Each notification disappears by itself after 3 seconds, also the one with the action button. A new one takes the place of the one on the screen.

## Best for

- **Save confirmations** Letting users know that their data was saved successfully.
- **Event creation feedback** Confirming that an event was created without interrupting the workflow.
- **Status updates** Communicating short, temporary updates while users continue their current task.
- **Recoverable errors** Providing a Snackbar action that lets users retry a failed operation.
- **Non-blocking feedback** Sharing information that does not require a modal dialog or immediate response.
