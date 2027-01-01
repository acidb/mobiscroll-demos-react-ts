To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/eventcalendar/create-read-update-delete-CRUD#).

## Demo description

**Create new events**

Drag to create and click to create is enabled. Events can be created by dragging or with double clicks. As soon as the initial position is confirmed, a temporary event is created and a custom edit dialog is shown for refinement. On cancel the temporary event will be removed and on confirmation the event will stay in the calendar.

**Edit existing events**

Drag to resize and drag to move is enabled. Events can be moved and resized. In addition to that, clicking on the event will open a custom dialog that enables editing the various properties.

**Delete events**

Delete can be implemented inside the edit dialog with a button. It's just a matter of removing it from the data object. If a dialog is not shown on click, focused events can be deleted with the *backspace* and *delete* keys.

- **Interested in adding recurrence configuration?** [Check out the next example &#8594;](https://demo.mobiscroll.com/react/eventcalendar/recurring-event-add-edit-dialog#)

## Implementation instructions

- Use `view: { calendar: { labels: true } }`, a month with the events as labels in the day cells.
- Enable all four interaction modes: `clickToCreate: true` (a double click, the same as `'double'`), `dragToCreate: true`, `dragToMove: true`, `dragToResize: true`.
- Start with 4 sample events: `Lunch @ Butcher's` on the 8th of the current month, 13:00 to 13:45 (`#009788`); `Conference` today, 15:00 to 16:00 (`#ff9900`); `Site Visit` yesterday, 18:00 to 22:00 (`#3f51b5`); `Stakeholder mtg.` tomorrow, 10:30 to 11:30 (`#f44437`). Each event carries: `id`, `title`, `description` (empty), `allDay: false`, `start`, `end`, `free` (`true` for the first and the third), and `color`. The first three also have a `bufferBefore`: 15, 30 and 60 minutes.
- Handle three calendar events: `onEventClick` → opens the edit popup; `onEventCreated` → opens the add popup; `onEventDeleted` → removes the event from the events array and shows a snackbar ("Event deleted") with an "Undo" button that adds the event back.
- The deleted event of the third one comes from the Delete or Backspace key on a focused event, not from the popup.
- The edit popup gets `args.event`, and `args.domEvent.currentTarget` as anchor. The add popup gets `args.event`, and `args.target` as anchor; the event is already temporarily placed on the calendar by Mobiscroll.
- Maintain the events array, the form values, an `isEdit` and an `isSuccess` flag, an `editedEvent` and a `deletedEvent` (for "Undo") in the state. The form fields get their `value` or `checked` from the state and update it in `onChange`. The popups open and close with `isOpen` and `onClose`. Get the calendar instance with a ref: `calInst.current.navigateToEvent(event)`.
- A `fillPopup(event)` helper populates all form fields from the event object. What the event doesn't have becomes an empty text, `0` for the travel time, or no color.
- **Edit mode** (`createEditPopup`): set `isEdit = true`, store `editedEvent`, set popup anchor to the clicked element, call `fillPopup`, open with "Edit event" header and a "Save" button.
- **Add mode** (`createAddPopup`): set `isEdit = false`, set `isSuccess = false`, store `editedEvent`, set popup anchor to `args.target`, call `fillPopup` with a copy of the event that has `allDay: false`, open with "New Event" header and an "Add" button.
- **On popup close (add mode, not confirmed)**: when `isEdit` is false and `isSuccess` is false, refresh the events array (set it to a copy) — this strips the temporary event Mobiscroll placed on the calendar.
- **"Add" button**: build the event from the form values, append to the events array (as a new array), set `isSuccess = true`, call `navigateToEvent(newEvent)` on the calendar instance, close popup.
- **"Save" button**: build updated event from the form values, find by `id` and splice in place (in a new array), call `navigateToEvent(updatedEvent)` on the calendar instance, close popup.
- In the month view a new event is an all-day event, which is why the form gets a copy with `allDay: false`: it opens with the start of the first day, 12:00 AM, and the end of the last one, 11:59 PM.
- The two buttons stand in the `buttons` of the popup after `'cancel'`, as an object with `text`, `handler`, `keyCode: 'enter'` (the Enter key does the same) and `cssClass: 'mbsc-popup-button-primary'`.
- **Missing dates ("Add" and "Save")**: when only one of the two dates is set, use it for both `start` and `end`. When the user emptied both, the value of the date picker is `null`: keep the event's own `start` and `end`.
- The popup form contains: **Title** (`Input`), **Description** (`Textarea`), **All-day** (`Switch`), **Starts/Ends** (a `Datepicker` and two separate `Input` fields), **Travel time** (`Dropdown`), **Color** (a clickable row with a color circle), **Show as busy / Show as free** (`SegmentedGroup` with two `Segmented`), and a **Delete event** `Button`.
- **Layout of the form**: Title and Description stand in one element with the class `mbsc-form-group`, the other fields in a second one. The delete button is in an element with `mbsc-button-group`, and as wide as the form with the class `mbsc-button-block`.
- **All-day**: when on, switches the date picker to date-only controls and removes the Travel time dropdown from the DOM; when off, restores both.
- Switch the date picker by changing its `controls` and `responsive` options with the all-day value.
- **Starts/Ends**: the date picker is in range mode (`select: 'range'`), with `startInput`/`endInput` pointing to the two separate inputs. Controls are `['datetime']` normally, `['date']` when all-day. On medium+ screens (`responsive`) it uses an anchored calendar+time picker (`['calendar', 'time']`, or `['calendar']` when all-day) with `touchUi: false`.
- The date picker also has `showRangeLabels: false`, and outside of `responsive`, for the smaller screens, `touchUi: true`.
- It has `display: 'anchored'` too, outside of `responsive`, so that on the smaller screens the wheels open at the field, not at the bottom.
- **Travel time**: bound to `bufferBefore` in minutes: None/5/15/30 min/1 h/1.5 h/2 h — hidden when all-day is on.
- The value of the dropdown is a text: convert it to a number.
- **Color**: a clickable row with a filled circle showing the current event color; clicking opens the color picker popup anchored to it.
- **Show as busy / Show as free**: `value="busy"`/`value="free"`, maps to the `free` boolean, which is `true` for `'free'`.
- **Delete event**: a danger/outline button, rendered in edit mode only.
- The popup has `display: 'bottom'` and `fullScreen: true`. For larger screens, `responsive` has `medium: { display: 'anchored', width: 400, fullScreen: false, touchUi: false }`. The `anchor` only works with `display: 'anchored'`.
- The popup also has `contentPadding: false`, so that the form fields control their own spacing, and `scrollLock: false`.
- Set `closeOnOverlayClick: false` on the popup, so that a click outside doesn't close the form and lose what was typed.
- The color picker is a separate popup with `contentPadding: false`, `showArrow: false` and `showOverlay: false`. It has 10 color swatches in 2 rows of 5: `#ffeb3c`, `#ff9900`, `#f44437`, `#ea1e63`, `#9c26b0` / `#3f51b5`, empty string (no color), `#009788`, `#4baf4f`, `#7e5d4e`. Each swatch is a `div` with `data-value`. On desktop (`display: 'anchored'` and `buttons: []` in `responsive`, for `medium`): clicking applies and closes immediately. On mobile (`display: 'bottom'`): a sheet with "Cancel" and "Set" — clicking only changes `selectedColor`, which starts as the current event color, and "Set" applies it. The active swatch is highlighted with the `mds-crud-color-value-selected` CSS class.
- **CSS of the color row**: it is a flex container (class `mbsc-flex`) with `margin: 16px`, `align-items: center` and `cursor: pointer`. The word "Color" takes the free space (class `mbsc-flex-1-0`). The circle is 30px wide and high, with `border-radius: 15px`, `margin-right: 10px` and the background `#5ac8fa`, which shows when the event has no color.
- **CSS of the swatches**: each of the two rows has the class `mbsc-flex`, `justify-content: center` and `margin: 5px`. The colored circle in a swatch has `position: relative`, `min-width: 46px`, `min-height: 46px`, `margin: 2px`, `border-radius: 23px`, `cursor: pointer` and the background `#5ac8fa` for "no color". The swatch around it has `padding: 3px` and `margin: 2px`, and on hover and when it is selected `box-shadow: inset 0 0 0 3px #007bff` and `border-radius: 48px`.
- **CSS of the check mark**: the colored circle has the classes `mbsc-icon mbsc-font-icon mbsc-icon-material-check`. Its `:before` is centered (`position: absolute`, `top: 50%`, `left: 50%`, `margin-top: -10px`, `margin-left: -10px`), with `font-size: 20px`, `color: #f7f7f7` and `text-shadow: 0 0 3px #000`. It has `display: none`, and `display: block` in the selected swatch.
- **Delete from popup**: the same `deleteEvent(event)` helper as for the Delete key: filter the event from the array by `id`, show a snackbar ("Event deleted") with "Undo" that re-adds the event to the array. Then close the popup.
- The snackbar is the `Snackbar` component with `isOpen`, `message` and `button`. Set `isOpen` back to `false` in `onClose`, or the next delete shows no snackbar.
- The calendar fills the height that it gets, and its weeks share it. Give the element around the calendar a height, for example `height: 100%` on it and on every element around it up to the page (`html` and `body`). Without a height, the weeks keep their minimum height.

## What this demo shows

- A full month event calendar with multiple events and the standard header controls for month and year navigation, previous and next arrows, and a Today button.
- **Event labels** Each event is a label in its day cell, with the color of the event on the left (a line in the iOS theme, a dot in the Material theme), the event title, and the start time when there is room for it.
- **Event interaction** Events can be dragged to another day. Hovering over an event shows resize handles on both sides, for changing how many days it takes.
- **Event creation** Users can create events by clicking and dragging across calendar cells or by double-clicking a day cell.
- **New event dialog** Creating an event opens a dialog, titled "New event", with fields for title, description, all-day, start and end date selection, travel time, event color, and busy or free status. The all-day switch is off, and the event goes from 12:00 AM of the first day to 11:59 PM of the last one.
- **Date selection** The start and end inputs open a date picker calendar with range selection, and with wheels for the time next to it.
- **Cancel behavior** Pressing Cancel or Escape closes the dialog and removes the temporary event from the calendar.
- **Event editing** Clicking or tapping an existing event opens the same dialog, titled "Edit event", with the current values prefilled.
- **Editable properties** In edit mode, the event details and event color can be changed before saving.
- **Color picker** Clicking the color circle opens a second, small dialog with 10 round swatches in two rows. The current one has a blue ring and a check mark. On wider screens a click on a swatch sets the color at once, on smaller screens the "Set" button does.
- **Save and close behavior** Pressing Cancel or Escape closes the editor without applying changes, while Save, or Enter, updates the event. A click outside the dialog keeps it open with what was typed.
- **Delete flow** The edit dialog includes a "Delete event" button that removes the event from the calendar. An event that has the focus, for example after moving to it with the Tab key, is deleted with the Delete or Backspace key, without a dialog.
- **Undo feedback** After deletion, a centered bottom toast, "Event deleted", appears with an Undo action so the deleted event can be restored.
- **Responsive behavior** On screens narrower than 768px, the start and end inputs open wheels for the date and the time, with the buttons Cancel and Set, in place of the calendar.
- **Mobile presentation** On these smaller screens, the dialog opens from the bottom and fills the screen instead of being a popover.
- **Day cell states** Hovering a day cell highlights the day number with a gray background, while clicking the empty part of the cell selects the day and highlights the day number with a blue background.

## Best for

- **Monthly event management** Managing create, read, update, and delete workflows in a month-based calendar view.
- **General scheduling** Applications where users need to add, edit, and remove events directly from the calendar.
- **Mixed event types** Calendars that need to handle single-day, multi-day, all-day, and timed events in the same interface.
- **Responsive scheduling UIs** Products that need the same event management flow to work well on desktop and touch devices.
