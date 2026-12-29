import {
  Eventcalendar,
  MbscCalendarEvent,
  MbscCellClickEvent,
  MbscEventcalendarView,
  MbscEventClickEvent,
  MbscEventCreatedEvent,
  MbscEventDeletedEvent,
  MbscPageLoadingEvent,
  MbscSelectChangeEvent,
  MbscSelectedEventsChangeEvent,
  Page,
  Segmented,
  SegmentedGroup,
  Select,
  setOptions,
  Snackbar,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import { ChangeEvent, FC, KeyboardEvent, useCallback, useMemo, useRef, useState } from 'react';
import { dyndatetime } from '../../../../dyndatetime';
import './cut-copy-paste-events-between-calendars.css';

setOptions({
  // localeJs,
  // themeJs
});

const today = new Date();

const viewSettings: MbscEventcalendarView = {
  calendar: { labels: 'all' },
};
const menu = [
  { text: 'Copy', value: 'c' },
  { text: 'Cut', value: 'x' },
  { text: 'Paste', value: 'v' },
  { text: 'Delete', value: 'delete' },
];
const disabledMenu = [
  { text: 'Copy', value: 'c', disabled: true },
  { text: 'Cut', value: 'x', disabled: true },
  { text: 'Paste', value: 'v' },
  { text: 'Delete', value: 'delete', disabled: true },
];

const App: FC = () => {
  const [selectValue, setSelectValue] = useState(null);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement>();
  const [activeCalendar, setActiveCalendar] = useState<string>('first');
  const [cutCalendar, setCutCalendar] = useState<string>('first');
  const [toDate, setToDate] = useState(new Date());
  const [firstToDate, setFirstToDate] = useState(today);
  const [secondToDate, setSecondToDate] = useState(today);
  const [originDate, setOriginDate] = useState(today);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [menuData, setMenuData] = useState(menu);
  const [firstSelectedEvents, setFirstSelectedEvents] = useState<MbscCalendarEvent[]>([]);
  const [secondSelectedEvents, setSecondSelectedEvents] = useState<MbscCalendarEvent[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<MbscCalendarEvent[]>([]);
  const [isToastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isSnackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [firstEvents, setFirstEvents] = useState<MbscCalendarEvent[]>([
    {
      start: dyndatetime('y,m,2,9'),
      end: dyndatetime('y,m,6,18'),
      title: 'Business of Software Conference',
      color: '#ff6d42',
    },
    {
      start: dyndatetime('y,m,10,7'),
      end: dyndatetime('y,m,10,8'),
      title: 'Green box to post office',
      color: '#6e7f29',
    },
    {
      start: dyndatetime('y,m,15,9,30'),
      end: dyndatetime('y,m,15,10,30'),
      title: 'Product team mtg.',
      color: '#f67944',
    },
    {
      start: dyndatetime('y,m,23,11,0'),
      end: dyndatetime('y,m,23,11,45'),
      title: 'Stakeholder mtg.',
      color: '#a144f6',
    },
    {
      start: dyndatetime('y,m,28,13,0'),
      end: dyndatetime('y,m,28,13,45'),
      title: "Lunch @ Butcher's",
      color: '#00aabb',
    },
  ]);

  const [secondEvents, setSecondEvents] = useState<MbscCalendarEvent[]>([
    {
      start: dyndatetime('y,m,4,8,45'),
      end: dyndatetime('y,m,4,10'),
      title: 'Quick mtg. with Martin',
      color: '#de3d83',
    },
    {
      start: dyndatetime('y,m,8,15,0'),
      end: dyndatetime('y,m,8,16,0'),
      title: 'General orientation',
      color: '#a71111',
    },
    {
      start: dyndatetime('y,m,10,13'),
      end: dyndatetime('y,m,14,21'),
      title: 'Friends binge marathon',
      color: '#7bde83',
    },
    {
      start: dyndatetime('y,m,23,8'),
      end: dyndatetime('y,m,27,9'),
      title: 'Product team mtg.',
      color: '#913aa7',
    },
  ]);

  const dummyRef = useRef<HTMLDivElement>(null);
  const isMenuOpen = useRef<boolean>(false);
  const action = useRef<string>(undefined);
  const lastChange = useRef<{
    setSource: typeof setFirstEvents;
    taken: MbscCalendarEvent[];
    setTarget: typeof setFirstEvents;
    pasted: MbscCalendarEvent[];
  }>(undefined);

  const handleToastClose = useCallback(() => {
    setToastOpen(false);
  }, []);

  const handleSnackbarClose = useCallback(() => {
    setSnackbarOpen(false);
  }, []);

  const handlePageLoading = useCallback(
    (args: MbscPageLoadingEvent) => {
      setTimeout(() => {
        if (activeCalendar === 'first') {
          setFirstToDate(args.month!);
        } else {
          setSecondToDate(args.month!);
        }
        setToDate(args.month!);
      });
    },
    [activeCalendar],
  );

  const handleCellRightClick = useCallback(
    (args: MbscCellClickEvent) => {
      if (!isMenuOpen.current) {
        args.domEvent.preventDefault();
        setMenuData(disabledMenu);
        setMenuAnchor(args.target);
        setTimeout(() => {
          setMenuOpen(true);
        });
      }
    },
    [isMenuOpen],
  );

  const handleEventRightClick = useCallback(
    (args: MbscEventClickEvent) => {
      const selected = activeCalendar === 'first' ? firstSelectedEvents : secondSelectedEvents;
      if (!selected.some((event) => event.id === args.event.id)) {
        const setSelected = activeCalendar === 'first' ? setFirstSelectedEvents : setSecondSelectedEvents;
        setSelected([args.event]);
      }
      args.domEvent.preventDefault();
      setMenuData(menu);
      setMenuAnchor(args.domEvent.target);
      setTimeout(() => {
        setMenuOpen(true);
      });
      isMenuOpen.current = true;
    },
    [activeCalendar, firstSelectedEvents, secondSelectedEvents],
  );

  const handleEventCreated = useCallback(
    (args: MbscEventCreatedEvent) => {
      const setEvents = activeCalendar === 'first' ? setFirstEvents : setSecondEvents;
      setEvents((events) => [...events, args.event]);
    },
    [activeCalendar],
  );

  // Undo the last delete or paste
  const undoEvents = useCallback(() => {
    const change = lastChange.current;
    if (change) {
      change.setTarget((events) => events.filter((ev) => !change.pasted.some((event) => event.id === ev.id)));
      change.setSource((events) => [...events, ...change.taken]);
      if (change.pasted.length > 0) {
        setToastMessage('Event' + (change.pasted.length === 1 ? '' : 's') + ' reverted');
        setToastOpen(true);
      }
      lastChange.current = undefined;
    }
  }, []);

  const snackbarButton = useMemo(() => ({ action: undoEvents, text: 'Undo' }), [undoEvents]);

  const removeEvents = useCallback(
    (deleted: MbscCalendarEvent[]) => {
      const isDeleted = (ev: MbscCalendarEvent) => deleted.some((event) => event.id === ev.id);
      const taken = (activeCalendar === 'first' ? firstEvents : secondEvents).filter(isDeleted);
      if (taken.length > 0) {
        const setEvents = activeCalendar === 'first' ? setFirstEvents : setSecondEvents;

        setEvents((events) => events.filter((ev) => !isDeleted(ev)));
        lastChange.current = { setSource: setEvents, taken, setTarget: setEvents, pasted: [] };
        setTimeout(() => {
          setSnackbarMessage('Event' + (taken.length === 1 ? '' : 's') + ' deleted');
          setSnackbarOpen(true);
        });
        dummyRef.current!.focus();
      }
    },
    [activeCalendar, firstEvents, secondEvents],
  );

  const handleEventDeleted = useCallback(
    (args: MbscEventDeletedEvent) => {
      removeEvents(args.events!);
    },
    [removeEvents],
  );

  // The selected events that are still in the calendar
  const getActiveSelectedEvents = useCallback(() => {
    const events = activeCalendar === 'first' ? firstEvents : secondEvents;
    const selected = activeCalendar === 'first' ? firstSelectedEvents : secondSelectedEvents;
    return events.filter((ev) => selected.some((event) => event.id === ev.id));
  }, [activeCalendar, firstEvents, secondEvents, firstSelectedEvents, secondSelectedEvents]);

  const monthDiff = useCallback((d1: Date, d2: Date) => d2.getMonth() - d1.getMonth() + 12 * (d2.getFullYear() - d1.getFullYear()), []);

  const pasteEvents = useCallback(() => {
    const isCut = action.current === 'cut';
    const isSelected = (ev: MbscCalendarEvent) => selectedEvents.some((event) => event.id === ev.id);
    // A cut event can only be pasted while it is still in its calendar
    const events = isCut ? (cutCalendar === 'first' ? firstEvents : secondEvents).filter(isSelected) : selectedEvents;
    if (events.length > 0) {
      const setSource = cutCalendar === 'first' ? setFirstEvents : setSecondEvents;
      const setTarget = activeCalendar === 'first' ? setFirstEvents : setSecondEvents;
      const pasted = events.map((event) => {
        const newEvent = Object.assign({}, event);
        const startDate = new Date(event.start as string);
        const endDate = new Date(event.end as string);
        const diff = Math.abs(+endDate - +startDate);

        newEvent.start = new Date(startDate.setMonth(startDate.getMonth() - monthDiff(toDate, originDate)));
        newEvent.end = new Date(startDate.getTime() + diff);

        delete newEvent.id;

        return newEvent;
      });
      const message = 'Event' + (pasted.length === 1 ? '' : 's') + ' pasted';

      setTarget((prevEvents) => [...prevEvents, ...pasted]);
      lastChange.current = { setSource, taken: isCut ? events : [], setTarget, pasted };

      if (isCut) {
        setSource((prevEvents) => prevEvents.filter((ev) => !isSelected(ev)));
        setSelectedEvents([]);
        setTimeout(() => {
          setSnackbarMessage(message);
          setSnackbarOpen(true);
        });
      } else {
        setToastMessage(message);
        setToastOpen(true);
      }
      dummyRef.current!.focus();
    }
  }, [activeCalendar, cutCalendar, firstEvents, monthDiff, originDate, secondEvents, selectedEvents, toDate]);

  const activateAction = useCallback(
    (type: string, events: MbscCalendarEvent[]) => {
      const act = type == 'copy' ? ' copied' : ' cut';
      setSelectedEvents(events);
      setOriginDate(toDate);
      setToastMessage('Event' + (events.length === 1 ? '' : 's') + act);
      setToastOpen(true);
    },
    [toDate],
  );

  const copyEvents = useCallback(() => {
    const events = getActiveSelectedEvents();
    if (events.length > 0) {
      action.current = 'copy';
      activateAction('copy', events);
    }
  }, [activateAction, getActiveSelectedEvents]);

  const cutEvents = useCallback(() => {
    const events = getActiveSelectedEvents();
    if (events.length > 0) {
      action.current = 'cut';
      lastChange.current = undefined;
      setCutCalendar(activeCalendar);
      activateAction('cut', events);
    }
  }, [activateAction, activeCalendar, getActiveSelectedEvents]);

  const detectAction = useCallback(
    (key: string) => {
      switch (key) {
        case 'delete': // Delete
          removeEvents(getActiveSelectedEvents());
          break;
        case 'c': // Copy
          copyEvents();
          break;
        case 'x': // Cut
          cutEvents();
          break;
        case 'z': // Undo
          undoEvents();
          break;
        case 'v': // Paste
          pasteEvents();
          break;
        default:
      }
    },
    [copyEvents, cutEvents, getActiveSelectedEvents, pasteEvents, removeEvents, undoEvents],
  );

  const onFirstSelectedEventsChange = useCallback((args: MbscSelectedEventsChangeEvent) => {
    setFirstSelectedEvents(args.events);
  }, []);

  const onSecondSelectedEventsChange = useCallback((args: MbscSelectedEventsChangeEvent) => {
    setSecondSelectedEvents(args.events);
  }, []);

  const onSelectChange = useCallback(
    (args: MbscSelectChangeEvent) => {
      setSelectValue(args.value);
      detectAction(args.value);
    },
    [detectAction],
  );

  const onSelectClose = useCallback(() => {
    isMenuOpen.current = false;
    setMenuOpen(false);
    // Clear selection
    setSelectValue(null);
  }, []);

  const switchCalendar = useCallback(
    (ev: ChangeEvent<HTMLInputElement>) => {
      setActiveCalendar(ev.target.value);
      if (ev.target.value === 'first') {
        setToDate(firstToDate);
        setSecondSelectedEvents([]);
      } else {
        setToDate(secondToDate);
        setFirstSelectedEvents([]);
      }
    },
    [firstToDate, secondToDate, setFirstSelectedEvents, setSecondSelectedEvents],
  );

  const handleKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    if (ev.ctrlKey || ev.metaKey) {
      detectAction(ev.key);
    }
    if (ev.key === 'Delete') {
      detectAction('delete');
    }
  };

  return (
    <Page>
      <div onKeyDown={handleKeyDown}>
        <div className="mbsc-flex-col md-copy-cut-paste">
          <div className="mbsc-flex-none">
            <SegmentedGroup name="controlled" onChange={switchCalendar}>
              <Segmented value="first" checked={activeCalendar === 'first'}>
                First calendar
              </Segmented>
              <Segmented value="second" checked={activeCalendar === 'second'}>
                Second calendar
              </Segmented>
            </SegmentedGroup>
          </div>
          <div className="mbsc-flex-col mbsc-flex-1-1">
            <div id="demo-copy-cut-paste-first-cont" className="mbsc-flex-1-1 md-copy-cut-paste-cont">
              <Eventcalendar
                className={activeCalendar === 'first' ? '' : 'md-hide-calendar'}
                view={viewSettings}
                clickToCreate={true}
                dragToCreate={true}
                dragToMove={true}
                dragToResize={true}
                selectMultipleEvents={true}
                data={firstEvents}
                selectedEvents={firstSelectedEvents}
                onSelectedEventsChange={onFirstSelectedEventsChange}
                onPageLoading={handlePageLoading}
                onCellRightClick={handleCellRightClick}
                onEventRightClick={handleEventRightClick}
                onEventCreated={handleEventCreated}
                onEventDeleted={handleEventDeleted}
              />
            </div>
            <div id="demo-copy-cut-paste-second-cont" className="mbsc-flex-1-1 md-copy-cut-paste-cont">
              <Eventcalendar
                className={activeCalendar === 'second' ? '' : 'md-hide-calendar'}
                view={viewSettings}
                clickToCreate={true}
                dragToCreate={true}
                dragToMove={true}
                dragToResize={true}
                selectMultipleEvents={true}
                data={secondEvents}
                selectedEvents={secondSelectedEvents}
                onSelectedEventsChange={onSecondSelectedEventsChange}
                onPageLoading={handlePageLoading}
                onCellRightClick={handleCellRightClick}
                onEventRightClick={handleEventRightClick}
                onEventCreated={handleEventCreated}
                onEventDeleted={handleEventDeleted}
              />
            </div>
            <Select
              touchUi={false}
              display="anchored"
              focusTrap={false}
              anchor={menuAnchor}
              isOpen={menuOpen}
              buttons={[]}
              data={menuData}
              value={selectValue}
              onChange={onSelectChange}
              onClose={onSelectClose}
              inputProps={{ type: 'hidden' }}
            />
          </div>
        </div>
        <div tabIndex={-1} ref={dummyRef}></div>
      </div>
      <Toast isOpen={isToastOpen} message={toastMessage} onClose={handleToastClose} />
      <Snackbar isOpen={isSnackbarOpen} duration={3000} message={snackbarMessage} button={snackbarButton} onClose={handleSnackbarClose} />
    </Page>
  );
};
export default App;
