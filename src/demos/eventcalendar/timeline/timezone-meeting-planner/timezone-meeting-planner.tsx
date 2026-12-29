import {
  CalendarNav,
  CalendarNext,
  CalendarPrev,
  CalendarToday,
  Confirm,
  dayjsTimezone,
  Eventcalendar,
  MbscCalendarCellData,
  MbscCalendarEvent,
  MbscCalendarEventData,
  MbscCalendarInvalid,
  MbscEventcalendarView,
  MbscEventCreatedEvent,
  MbscEventCreateFailedEvent,
  MbscEventDeletedEvent,
  MbscEventUpdatedEvent,
  MbscEventUpdateFailedEvent,
  MbscPageLoadedEvent,
  MbscResource,
  setOptions,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import { FC, useCallback, useMemo, useRef, useState } from 'react';
import { dyndatetime } from '../../../../dyndatetime';
import './timezone-meeting-planner.css';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjsTimezone.dayjs = dayjs;

setOptions({
  // localeJs,
  // themeJs
});

const defaultEvents: MbscCalendarEvent[] = [
  {
    start: dyndatetime('y,m,d,13'),
    end: dyndatetime('y,m,d,15'),
    title: 'General orientation',
    color: '#76c96a',
    resource: [1, 2, 3, 4, 5, 6],
  },
];

const myResources: MbscResource[] = [
  {
    id: 1,
    name: 'Keila Delores',
    timezone: 'utc',
    city: 'UTC',
    img: 'https://img.mobiscroll.com/demos/f1.png',
    organizer: true,
  },
  {
    id: 2,
    name: 'Gene Cortez',
    timezone: 'America/Chicago',
    city: 'Chicago',
    img: 'https://img.mobiscroll.com/demos/m1.png',
  },
  {
    id: 3,
    name: 'Paula Bush',
    timezone: 'America/New_York',
    city: 'New York',
    img: 'https://img.mobiscroll.com/demos/f2.png',
  },
  {
    id: 4,
    name: 'Pete Nichols',
    timezone: 'Europe/London',
    city: 'London',
    img: 'https://img.mobiscroll.com/demos/m2.png',
  },
  {
    id: 5,
    name: 'Jean Pearson',
    timezone: 'Europe/Berlin',
    city: 'Berlin',
    img: 'https://img.mobiscroll.com/demos/m3.png',
  },
  {
    id: 6,
    name: 'Thelma Cain',
    timezone: 'Europe/Bucharest',
    city: 'Bucharest',
    img: 'https://img.mobiscroll.com/demos/f3.png',
  },
];

const timeOffColor = '#ffbaba4d';
const offsets: Record<string, number> = {};

// The calendar dates hold the wall-clock time of the display time zone, which is UTC
function getUtcTime(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes());
}

// The time in the resource's time zone, with the offset applied in UTC mode.
// A local date cannot hold the hour that the browser's own daylight saving change skips.
// The offsets are cached, the time zone conversion is slow and the cells are rendered often.
function getLocalTime(time: number, timezone: string) {
  const key = timezone + time;

  if (offsets[key] === undefined) {
    offsets[key] = dayjs(time).tz(timezone).utcOffset();
  }
  return dayjs.utc(time).add(offsets[key], 'minute');
}

function getHourColor(hour: number) {
  if (hour < 6 || hour >= 22) {
    return timeOffColor;
  }
  if (hour < 8 || hour >= 18) {
    return '#a5ceff4d'; // Flex hours
  }
  return '#f7f7bb4d'; // Working hours
}

// The time off hours of the displayed range, as invalids.
// They use the same hour colors as the cells, so the time off cells always match the closed hours.
function getTimeOff(resources: MbscResource[], start: number, end: number) {
  const invalid: MbscCalendarInvalid[] = [];

  for (const resource of resources) {
    let rangeStart: number | null = null;

    // Check every displayed hour in the resource's own time zone
    for (let time = start; time <= end; time += 3600000) {
      const isOff = time < end && getHourColor(getLocalTime(time, resource.timezone).hour()) === timeOffColor;

      if (isOff && rangeStart === null) {
        rangeStart = time;
      } else if (!isOff && rangeStart !== null) {
        invalid.push({ start: new Date(rangeStart), end: new Date(time), resource: resource.id });
        rangeStart = null;
      }
    }
  }
  return invalid;
}

const App: FC = () => {
  const [myEvents, setMyEvents] = useState<MbscCalendarEvent[]>(defaultEvents);
  const [isToastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [isConfirmOpen, setConfirmOpen] = useState<boolean>(false);
  const [tempEvent, setTempEvent] = useState<MbscCalendarEvent>();
  const [isNewEvent, setIsNewEvent] = useState<boolean>(false);

  const [myInvalid, setMyInvalid] = useState<MbscCalendarInvalid[]>([]);
  const loadedStart = useRef<number>(0);

  const myView = useMemo<MbscEventcalendarView>(
    () => ({
      timeline: {
        type: 'week',
        timeLabelStep: 1440,
      },
    }),
    [],
  );

  const myEventContent = useCallback((data: MbscCalendarEventData) => {
    const timezone = data.currentResource!.timezone;

    return (
      <>
        <div className="mds-meeting-planner-title">{data.title}</div>
        <div className="mds-meeting-planner-time">
          {getLocalTime(getUtcTime(data.startDate), timezone).format('hh:mm A')} -{' '}
          {getLocalTime(getUtcTime(data.endDate), timezone).format('hh:mm A')}
        </div>
      </>
    );
  }, []);

  const myHeader = () => (
    <>
      <CalendarNav />
      <div className="mds-meeting-planner-header">
        <div className="mds-meeting-planner-zone mds-meeting-planner-work">working hours</div>
        <div className="mds-meeting-planner-zone mds-meeting-planner-flex">flex hours</div>
        <div className="mds-meeting-planner-zone mds-meeting-planner-off">time off</div>
        <CalendarPrev />
        <CalendarToday />
        <CalendarNext />
      </div>
    </>
  );

  const myResource = (resource: MbscResource) => (
    <div className="mds-meeting-participant-cont">
      <div className="mds-meeting-participant-name">{resource.name}</div>
      <div>
        {resource.organizer && <span>Organizer </span>}
        <span className="mds-meeting-participant-offset">{resource.city}</span>
      </div>
      <img className="mds-meeting-participant-avatar" src={resource.img} alt="avatar" />
    </div>
  );

  // The cell background shows the working, flex and time off hours of the resource.
  // Painting them here is much faster than passing them in the colors option.
  const myCell = useCallback((args: MbscCalendarCellData) => {
    const localTime = getLocalTime(getUtcTime(args.date), args.resource.timezone);

    return (
      <div
        className="mds-meeting-planner-time-slot mbsc-flex mbsc-justify-content-center"
        style={{ background: getHourColor(localTime.hour()) }}
      >
        <div className="mds-meeting-planner-hour">{localTime.format('h A')}</div>
      </div>
    );
  }, []);

  const myDefaultEvent = useCallback(
    () => ({
      color: '#76c96a',
      resource: [1, 2, 3, 4, 5, 6],
    }),
    [],
  );

  const handlePageLoaded = useCallback((args: MbscPageLoadedEvent) => {
    const start = getUtcTime(args.firstDay);
    const end = getUtcTime(args.lastDay);

    // Update only when the displayed week changes
    if (start !== loadedStart.current) {
      loadedStart.current = start;
      setMyInvalid(getTimeOff(myResources, start, end));
    }
  }, []);

  const handleEventCreated = useCallback(
    (args: MbscEventCreatedEvent) => {
      setMyEvents([...myEvents, args.event]);
      setTimeout(() => {
        setToastMessage('Event created');
        setToastOpen(true);
      });
    },
    [myEvents],
  );

  const handleEventUpdated = useCallback(
    (args: MbscEventUpdatedEvent) => {
      const index = myEvents.findIndex((x) => x.id === args.event.id);
      const newEventList = [...myEvents];

      newEventList.splice(index, 1, args.event);
      setMyEvents(newEventList);
      setTimeout(() => {
        setToastMessage('Event updated');
        setToastOpen(true);
      });
    },
    [myEvents],
  );

  const handleEventDeleted = useCallback(
    (args: MbscEventDeletedEvent) => {
      setMyEvents(myEvents.filter((item) => item.id !== args.event.id));
    },
    [myEvents],
  );

  const createUpdateEvent = useCallback((event: MbscCalendarEvent, isNew: boolean) => {
    setTempEvent(event);
    setIsNewEvent(isNew);
    setConfirmOpen(true);
  }, []);

  const handleEventCreateFailed = useCallback(
    (args: MbscEventCreateFailedEvent) => {
      createUpdateEvent(args.event, true);
    },
    [createUpdateEvent],
  );

  const handleEventUpdateFailed = useCallback(
    (args: MbscEventUpdateFailedEvent) => {
      createUpdateEvent(args.event, false);
    },
    [createUpdateEvent],
  );

  const handleCloseToast = useCallback(() => setToastOpen(false), []);

  const handleConfirmClose = useCallback(
    (res: boolean) => {
      if (res) {
        if (isNewEvent) {
          setMyEvents([...myEvents, tempEvent!]);
        } else {
          const index = myEvents.findIndex((x) => x.id === tempEvent!.id);
          const newEventList = [...myEvents];

          newEventList.splice(index, 1, tempEvent!);
          setMyEvents(newEventList);
        }
        setToastMessage(isNewEvent ? 'Event created' : 'Event updated');
        setToastOpen(true);
      }
      setConfirmOpen(false);
    },
    [isNewEvent, myEvents, tempEvent],
  );

  return (
    <>
      <Eventcalendar
        cssClass="mds-meeting-planner"
        timezonePlugin={dayjsTimezone}
        dataTimezone="utc"
        displayTimezone="utc"
        clickToCreate={true}
        dragToCreate={true}
        dragToMove={true}
        dragToResize={true}
        dragTimeStep={60}
        view={myView}
        data={myEvents}
        resources={myResources}
        invalid={myInvalid}
        extendDefaultEvent={myDefaultEvent}
        renderTimelineEventContent={myEventContent}
        renderHeader={myHeader}
        renderResource={myResource}
        renderCell={myCell}
        onPageLoaded={handlePageLoaded}
        onEventCreated={handleEventCreated}
        onEventUpdated={handleEventUpdated}
        onEventDeleted={handleEventDeleted}
        onEventCreateFailed={handleEventCreateFailed}
        onEventUpdateFailed={handleEventUpdateFailed}
      />
      <Toast message={toastMessage} isOpen={isToastOpen} onClose={handleCloseToast} />
      <Confirm
        isOpen={isConfirmOpen}
        title="Are you sure you want to proceed?"
        message="It looks like someone from the team won't be able to join the meeting."
        okText="Yes"
        cancelText="No"
        onClose={handleConfirmClose}
      />
    </>
  );
};
export default App;
