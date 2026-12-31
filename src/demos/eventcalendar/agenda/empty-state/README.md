To download and run this example locally, please follow the instructions [in the readme file of the project](https://github.com/acidb/mobiscroll-demos-react-ts?tab=readme-ov-file#mobiscroll-react-typescript-demos).

To see this example live, check it out on our [demo page](https://demo.mobiscroll.com/react/agenda/empty-state#).

## Demo description

Customize the look of the empty state through templating or custom render functions. Give a more purposeful feedback to the user and optionally add further actions
to it. The template can be totally custom or dynamic based on any criteria.

Use the `renderAgendaEmpty` function for putting your custom content together.

## Implementation instructions

- Use `view: { calendar: { type: 'week' }, agenda: { type: 'week' } }`. Define a static event array as `data`, with two events placed 7 days before and two events 7 days after the current date, calculated from today — this ensures the current week in the agenda is always empty and consistently triggers the empty state.
- The empty state has a centered illustration (`https://img.mobiscroll.com/demos/smart-empty-tin-can.png`), the short italic message "Looks like this can is empty", an "Add something to it" button, and a line about the source of the illustration. The classes `mbsc-align-center mbsc-padding` on the element around them center the content, and `mbsc-margin mbsc-medium mbsc-italic mbsc-txt-muted` style the message.
- Pass the custom empty state via `renderAgendaEmpty`, a function that returns the content. The button is a `Button` with `color="primary"`, `variant="outline"` and `onClick`.
- On button click, set the state behind `isOpen` of a `Toast` with the `message` "Add button clicked", and set it back to `false` in its `onClose`.
- CSS: the picture has `width: 150px; margin: 50px 0;`, without it the picture is shown in its own size. The line about its source has `padding-top: 150px`.
- The line about the source reads "Illustration by Icons 8 from Ouch!" and has the class `mbsc-txt-xs`. In it, "Icons 8" links to `https://icons8.com/illustrations/author/zD2oqC8lLBBA`, and "Ouch!" to `https://icons8.com/illustrations`.

## What this demo shows

- Shows a mobile-friendly week calendar paired with an agenda list in a single view.
- **Header navigation** The month and year label in the top left opens date navigation. The previous and next arrows and the Today button on the right move between weeks and jump back to the current date.
- **Week view** A week calendar is displayed at the top of the view.
- **Week navigation** The week strip can be changed by clicking and dragging left or right.
- **Day cell states** Hovering a day highlights the day number with a gray background. Selecting a day highlights the day number with a blue background. The current date is highlighted by default.
- **Agenda list** The current week has no events, so a customized empty state is shown in place of the list. In this example, an illustration of an empty can is displayed with the text "Looks like this can is empty" and a blue outlined "Add something to it" button below it. A small line at the bottom names the source of the illustration.
- **Button** Clicking "Add something to it" shows the toast "Add button clicked" at the bottom center of the page. The button is there to be wired to an action, it adds no event.
- **Weeks with events** The previous and the next week have two events each. Moving there shows them in the agenda, grouped by date, in place of the empty state.
- **Date selection** Selecting a day in the week calendar highlights it. The agenda always lists the whole week, so the empty state stays when another day of an empty week is selected.

## Best for

- **First-time use** Explain that no events have been scheduled yet and provide a clear action for adding the first one.
- **Appointment booking** Prompt users to create an appointment when the selected period has no bookings.
- **Workforce planning** Offer a direct next step for adding a shift or assignment to an empty schedule.
- **Filtered calendars** Clarify that the current filters return no events and provide an action for adjusting them.
