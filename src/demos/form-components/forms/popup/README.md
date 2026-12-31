To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/forms/popup#).

## Demo description

When working with the [event calendar](https://demo.mobiscroll.com/react/eventcalendar/#) you will usually want to show an add/edit form in a popup rather than render it directly into the page markup. Simply configure the popup and add your form fields to it.

- **Interested in add/edit screens for events?** [Check out this example of a fully functional event form →](https://demo.mobiscroll.com/react/eventcalendar/create-read-update-delete-CRUD#)

## Related demos

- [Check out this example of a fully functional event form →](https://demo.mobiscroll.com/react/eventcalendar/create-read-update-delete-CRUD#)

## Implementation instructions

- The popup renders arbitrary content; the demo places two elements with the `mbsc-form-group` class inside it. The first contains a text input ("Title") and a text area ("Description"), the second a switch ("All-day"), two more text inputs ("Starts" and "Ends"), and a segmented control with two segments ("Show as busy" and "Show as free").
- `buttons: ['set', 'cancel']` renders the Set and Cancel buttons at the bottom of the popup. `closeOnOverlayClick: false` keeps the form open when the user clicks outside it, so what was typed isn't lost.
- `display: 'anchored'` places the popup at a trigger element rather than in the center; `anchor` is the DOM element it is placed at. Set `anchor` only in the click handler of the button, from the target of the click event, before the popup opens: until the page is rendered there is no button to give.
- `contentPadding: false` removes the popup's default inner padding so the form fields control their own spacing.
- `fullScreen: true` makes the popup as large as the screen allows, at most 600px wide; `responsive: { medium: { display: 'anchored', width: 400, fullScreen: false, touchUi: false } }` overrides this from the `medium` breakpoint (768px) up, so larger screens get an anchored panel with a fixed width and the desktop (non-touch) behavior, which doesn't dim the page, instead of the full-screen mobile layout.
- Opening the popup is declarative: `<Popup display="anchored" closeOnOverlayClick={false} contentPadding={false} fullScreen={true} anchor={anchor} buttons={popupButtons} isOpen={isOpen} responsive={responsivePopup} onClose={handlePopupClose}>`. The `onClick` handler of the `Button` sets two states, `anchor` to `args.target` and `isOpen` to `true`, and the `onClose` callback sets `isOpen` back to `false`. `popupButtons` and `responsivePopup` are constants outside the component. The `Button` ("Show modal") and the `Popup` stand inside a `Page`, which gives the page the background and the font of the theme.
- The fields are children of the `Popup`: `<Input label="Title" />`, `<Textarea label="Description" />`, `<Switch label="All-day" />`, and `<SegmentedGroup><Segmented value="busy" defaultChecked={true}>Show as busy</Segmented><Segmented value="free">Show as free</Segmented></SegmentedGroup>`. The `SegmentedGroup` makes the two segments a mutually exclusive pair, and `defaultChecked` marks the default selection.
- The content is rendered again at each opening, so the fields start empty every time. To keep or save what the user entered, hold it in the state of your component: `<Input label="Title" value={title} onChange={(ev) => setTitle(ev.target.value)} />`. For the segmented control hold the value of the selected segment (`'busy'` at the start): give it to the `SegmentedGroup` as its `value`, in place of `defaultChecked`, and set it in the change event of the group.

## What this demo shows

- This demo shows a "Show modal" button which opens a form in a responsive popup.
- **Form fields** Includes fields for the title, the description, the start ("Starts"), and the end ("Ends"). All four are plain text fields.
- **All-day setting** Uses a switch, off at the start, to mark the entry as an all-day one. It doesn't change the other fields.
- **Availability** Uses a segmented control to mark the entry as busy or free. "Show as busy" is selected at the start.
- **Form actions** Provides Cancel and Set actions for dismissing or confirming the form. In the demo both only close the popup, nothing is saved.
- **Closing** A click beside the popup doesn't close it, so what was typed isn't lost by mistake. The Escape key closes it.
- **Responsive layout** Combines multiple form controls within an interface that adapts to the available screen size: a panel at the button, 400 pixels wide, with an arrow that points to the button; on screens narrower than 768 pixels a popup nearly as large as the screen, at most 600 pixels wide.

## Best for

- **Calendar event forms** Create or edit event details without navigating away from the calendar.
- **Appointment scheduling** Collect a title, notes, timing, and availability in a focused popup workflow.
- **Availability management** Let users define timed or all-day availability and mark it as busy or free.
- **Compact data entry** Keep short forms accessible from the current page while preserving the surrounding context.
- **Responsive workflows** Present the same modal form across desktop and mobile layouts.
