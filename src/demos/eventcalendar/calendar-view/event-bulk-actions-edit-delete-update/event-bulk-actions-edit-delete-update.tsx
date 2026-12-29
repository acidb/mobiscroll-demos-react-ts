import {
  Button,
  Confirm,
  Eventcalendar,
  formatDate,
  getJson,
  MbscCalendarEvent,
  MbscEventcalendarView,
  MbscEventClickEvent,
  MbscEventCreatedEvent,
  MbscEventUpdateEvent,
  MbscPageLoadingEvent,
  MbscSelectChangeEvent,
  MbscSelectedEventsChangeEvent,
  Page,
  Select,
  setOptions,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './event-bulk-actions-edit-delete-update.css';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const [myEvents, setEvents] = useState<MbscCalendarEvent[]>([]);
  const [mySelectedEvents, setSelectedEvents] = useState<MbscCalendarEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<MbscCalendarEvent>();
  const [firstDay, setFirstDay] = useState<Date>();
  const [lastDay, setLastDay] = useState<Date>();
  const [menuAnchor, setMenuAnchor] = useState();
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [selectedValue, setSelected] = useState<string>('');
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [toastOpen, setToastOpen] = useState<boolean>(false);
  const [eventsToDelete, setEventsToDelete] = useState<MbscCalendarEvent[]>([]);
  const [toastMessage, setToastMessage] = useState<string>('');

  const calRef = useRef<Eventcalendar>(null);

  const myView = useMemo<MbscEventcalendarView>(() => ({ calendar: { labels: 'all' } }), []);

  const selectData = useMemo(
    () => [
      { text: 'Update', value: 'update' },
      { text: 'Delete', value: 'delete' },
    ],
    [],
  );

  const deleteSelectedEvents = useCallback(() => {
    const events = selectedEvent ? [selectedEvent] : mySelectedEvents;
    if (events.length > 0) {
      setEventsToDelete(events);
      setConfirmOpen(true);
    }
  }, [selectedEvent, mySelectedEvents]);

  const updateSelectedEvents = useCallback(() => {
    const events = selectedEvent ? [selectedEvent] : mySelectedEvents;
    if (events.length === 0) {
      return;
    }
    const updatedEvents = [...myEvents];
    for (const event of events) {
      const index = updatedEvents.findIndex((x) => x.id === event.id);
      if (index === -1) {
        continue;
      }
      // Start from the event in the list, not from the selected one
      const updatedEvent = { ...updatedEvents[index] };
      // Handle recurring event occurrence
      if (event.recurring) {
        // Create a new event, with updated color and id
        const newEvent = {
          ...event,
          color: 'orange',
          id: event.id + '_' + formatDate('YYYY-MM-DD', new Date(event.start as string)),
          recurring: undefined,
        };
        updatedEvents.push(newEvent);
        // Update the original event with a recurring exception
        updatedEvent.recurringException = [...((updatedEvent.recurringException as Array<string>) || []), event.start as string];
      } else {
        // Update the event color
        updatedEvent.color = 'orange';
      }
      updatedEvents.splice(index, 1, updatedEvent);
    }
    setEvents(updatedEvents);
    setSelectedEvents([]);
    setToastMessage("All selected events' color changed to orange");
    setToastOpen(true);
  }, [myEvents, selectedEvent, mySelectedEvents]);

  const handleToastClose = useCallback(() => {
    setToastOpen(false);
  }, []);

  const handleConfirmClose = useCallback(
    (result: boolean) => {
      if (result) {
        const updatedEvents = [...myEvents];
        for (const event of eventsToDelete) {
          const index = updatedEvents.findIndex((x) => x.id === event.id);
          if (index === -1) {
            continue;
          }
          // Handle recurring event occurrence
          if (event.recurring) {
            // Update the original event with a recurring exception
            const updatedEvent = { ...updatedEvents[index] };
            updatedEvent.recurringException = [...((updatedEvent.recurringException as Array<string>) || []), event.start as string];
            updatedEvents.splice(index, 1, updatedEvent);
          } else {
            // Remove the event
            updatedEvents.splice(index, 1);
          }
        }
        setEvents(updatedEvents);
        setSelectedEvents([]);
        setToastMessage('Deleted');
        setToastOpen(true);
      }
      setConfirmOpen(false);
    },
    [eventsToDelete, myEvents],
  );

  const handleEventUpdate = useCallback(
    (args: MbscEventUpdateEvent) => {
      if (args.isDelete) {
        if (!confirmOpen) {
          deleteSelectedEvents();
        }
        return false;
      }
    },
    [confirmOpen, deleteSelectedEvents],
  );

  const handleEventCreated = useCallback((args: MbscEventCreatedEvent) => {
    setEvents((prevEvents) => [...prevEvents, ...args.eventItems.map((item) => item.event)]);
  }, []);

  const handleEventDelete = useCallback(() => {
    if (!confirmOpen) {
      deleteSelectedEvents();
    }
    return false;
  }, [confirmOpen, deleteSelectedEvents]);

  const handlePageLoading = useCallback((args: MbscPageLoadingEvent) => {
    setTimeout(() => {
      setFirstDay(args.firstDay);
      setLastDay(args.lastDay);
    });
  }, []);

  const handleSelectedEventsChange = useCallback((args: MbscSelectedEventsChangeEvent) => {
    setSelectedEvents(args.events);
  }, []);

  const handleEventRightClick = useCallback(
    (args: MbscEventClickEvent) => {
      args.domEvent.preventDefault();
      // The days of a repeating event have the same id
      const isSelected = mySelectedEvents.some(
        (e) => e.id === args.event.id && +new Date(e.start as string) === +new Date(args.event.start as string),
      );
      // The menu acts on the selected events, or on this event if it is not one of them
      setSelectedEvent(isSelected ? undefined : args.event);
      setMenuAnchor(args.domEvent.target);
      setTimeout(() => {
        setMenuOpen(true);
      });
    },
    [mySelectedEvents],
  );

  const selectAllEvents = useCallback(() => {
    const selectedEvents = calRef.current!.getEvents(firstDay, lastDay);
    setSelectedEvents(selectedEvents);
    setToastMessage('All events selected from view');
    setToastOpen(true);
  }, [firstDay, lastDay]);

  const resetSelection = useCallback(() => {
    setSelectedEvents([]);
    setToastMessage('Selection cleared');
    setToastOpen(true);
  }, []);

  const handleSelectChange = useCallback(
    (args: MbscSelectChangeEvent) => {
      setSelected(args.value);
      if (args.value === 'update') {
        updateSelectedEvents();
      } else if (args.value === 'delete') {
        deleteSelectedEvents();
      }
    },
    [deleteSelectedEvents, updateSelectedEvents],
  );

  const handleSelectClose = useCallback(() => {
    setSelected('');
    setMenuOpen(false);
    setSelectedEvent(undefined);
  }, []);

  const handleDeleteKey = useCallback(
    (ev: { keyCode: number }) => {
      if (!confirmOpen && (ev.keyCode === 8 || ev.keyCode === 46)) {
        deleteSelectedEvents();
      }
    },
    [confirmOpen, deleteSelectedEvents],
  );

  useEffect(() => {
    getJson('https://node.mobiscroll.com/trial/events/?vers=5', (events: MbscCalendarEvent[]) => {
      setEvents(events);
    });
  }, []);

  return (
    <Page className="md-bulk-operations">
      <div className="mbsc-grid mbsc-no-padding" onKeyDown={handleDeleteKey}>
        <div className="mbsc-row">
          <div className="mbsc-col-sm-9 mbsc-push-sm-3">
            <Eventcalendar
              className="md-bulk-operations-border"
              ref={calRef}
              // drag
              data={myEvents}
              view={myView}
              selectMultipleEvents={true}
              selectedEvents={mySelectedEvents}
              onEventCreated={handleEventCreated}
              onEventDelete={handleEventDelete}
              onEventUpdate={handleEventUpdate}
              onEventRightClick={handleEventRightClick}
              onPageLoading={handlePageLoading}
              onSelectedEventsChange={handleSelectedEventsChange}
            />
            <Select
              inputProps={{ type: 'hidden' }}
              display="anchored"
              touchUi={false}
              anchor={menuAnchor}
              data={selectData}
              value={selectedValue}
              isOpen={menuOpen}
              onChange={handleSelectChange}
              onClose={handleSelectClose}
            />
          </div>
          <div className="mbsc-col-sm-3 mbsc-pull-sm-9">
            <div className="mbsc-form-group">
              <div className="mbsc-button-group-block">
                <Button onClick={selectAllEvents}>Select all from view</Button>
                <Button onClick={resetSelection}>Reset selection</Button>
                <Button onClick={updateSelectedEvents}>Update selected</Button>
              </div>
            </div>
            <div className="mbsc-form-group-title">Currently selected</div>
            <div className="mbsc-padding md-selected-event-list">
              <ul>
                {mySelectedEvents.map((e, i) => (
                  <li key={i}>{e.title}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Confirm
        isOpen={confirmOpen}
        title="Are you sure you want to delete the following events?"
        message={eventsToDelete.map((e) => e.title).join(', ')}
        okText="Delete"
        onClose={handleConfirmClose}
      />
      <Toast isOpen={toastOpen} message={toastMessage} onClose={handleToastClose} />
    </Page>
  );
};
export default App;
