import {
  Eventcalendar,
  MbscCalendarDayData,
  MbscCalendarEvent,
  MbscCalendarEventData,
  MbscEventcalendarView,
  MbscNewEventData,
  setOptions,
  Toast /* localeImport */,
} from '@mobiscroll/react';
import { useCallback, useMemo, useState } from 'react';
import { dyndatetime } from '../../../../dyndatetime';
import './property-booking-calendar.css';

setOptions({
  // localeJs,
  // themeJs
});

const airBnB = 'https://img.mobiscroll.com/demos/air-bnb-icon.png';
const booking = 'https://img.mobiscroll.com/demos/booking-icon.png';
const makeMyTrip = 'https://img.mobiscroll.com/demos/make-my-trip-icon.png';

// A night is booked when a reservation spans the midnight following the given day
function getWeekSummary(args: MbscCalendarDayData) {
  const events = args.events || [];
  const day = new Date(args.startDate!);
  let nights = 0;
  let bookedNights = 0;
  let checkIns = 0;

  while (day <= args.endDate!) {
    const midnight = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    const isBooked = events.some((ev) => new Date(ev.start as string) < midnight && new Date(ev.end as string) > midnight);
    nights++;
    bookedNights += isBooked ? 1 : 0;
    day.setDate(day.getDate() + 1);
  }

  events.forEach((ev) => {
    const start = new Date(ev.start as string);
    if (start >= args.startDate! && start < day) {
      checkIns++;
    }
  });

  const occupancy = nights ? Math.round((bookedNights / nights) * 100) : 0;

  return {
    bookedNights,
    checkIns,
    level: occupancy >= 70 ? 'high' : occupancy >= 40 ? 'medium' : 'low',
    nights,
    occupancy,
  };
}

function App() {
  const [isToastOpen, setToastOpen] = useState(false);

  const myEvents = useMemo<MbscCalendarEvent[]>(
    () => [
      {
        start: dyndatetime('y,m,d-18,12'),
        end: dyndatetime('y,m,d-15,12'),
        icon: airBnB,
        title: 'Mary Smith',
        color: '#fffa61',
      },
      {
        start: dyndatetime('y,m,d-7,12'),
        end: dyndatetime('y,m,d-1,12'),
        title: 'James Johnson',
        icon: airBnB,
        color: '#fffa61',
      },
      {
        start: dyndatetime('y,m,d-12,12'),
        end: dyndatetime('y,m,d-9,12'),
        title: 'Patricia Williams',
        icon: airBnB,
        color: '#fffa61',
      },
      {
        start: dyndatetime('y,m,d+3,12'),
        end: dyndatetime('y,m,d+5,12'),
        title: 'Michael Brown',
        icon: airBnB,
        color: '#fffa61',
      },
      {
        start: dyndatetime('y,m,d+10,12'),
        end: dyndatetime('y,m,d+11,12'),
        title: 'Jennifer Jones',
        icon: booking,
        color: '#ff9999',
      },
      {
        start: dyndatetime('y,m,d,12'),
        end: dyndatetime('y,m,d+3,12'),
        title: 'Robert Garcia',
        icon: booking,
        color: '#ff9999',
      },
      {
        start: dyndatetime('y,m,d+19,12'),
        end: dyndatetime('y,m,d+20,12'),
        title: 'Linda Miller',
        icon: booking,
        color: '#ff9999',
      },
      {
        start: dyndatetime('y,m,d+26,12'),
        end: dyndatetime('y,m,d+27,12'),
        title: 'John Davis',
        icon: booking,
        color: '#ff9999',
      },
      {
        start: dyndatetime('y,m,d-15,12'),
        end: dyndatetime('y,m,d-13,12'),
        title: 'Elizabeth Rodriguez',
        icon: makeMyTrip,
        color: '#a0efaa',
      },
      {
        start: dyndatetime('y,m,d+13,12'),
        end: dyndatetime('y,m,d+15,12'),
        title: 'David Martinez',
        icon: makeMyTrip,
        color: '#a0efaa',
      },
      {
        start: dyndatetime('y,m,d+16,12'),
        end: dyndatetime('y,m,d+18,12'),
        title: 'Barbara Wilson',
        icon: makeMyTrip,
        color: '#a0efaa',
      },
      {
        start: dyndatetime('y,m,d-9,12'),
        end: dyndatetime('y,m,d-8,12'),
        title: 'William Anderson',
        icon: makeMyTrip,
        color: '#a0efaa',
      },
      {
        start: dyndatetime('y,m,d+23,12'),
        end: dyndatetime('y,m,d+26,12'),
        title: 'Susan Taylor',
        icon: makeMyTrip,
        color: '#a0efaa',
      },
      {
        start: dyndatetime('y,m,d+6,12'),
        end: dyndatetime('y,m,d+9,12'),
        title: 'Richard Jackson',
        icon: airBnB,
        color: '#fffa61',
      },
    ],
    [],
  );

  const myView = useMemo<MbscEventcalendarView>(
    () => ({
      calendar: {
        type: 'month',
        eventDisplay: 'exact',
      },
    }),
    [],
  );

  const customDefaultEvent = useCallback((args: MbscNewEventData) => {
    const start = new Date(args.start.setHours(12));
    const end = new Date(args.start.getFullYear(), args.start.getMonth(), args.start.getDate() + 1, 12);
    return {
      title: 'New reservation',
      start,
      end,
    };
  }, []);

  const customLabelContent = useCallback(
    (event: MbscCalendarEventData) => (
      <div className="mbsc-flex mds-booking-item mbsc-align-items-center">
        {event.original!.icon && <img className="mds-booking-icon" draggable="false" src={event.original!.icon} />}
        <span>{event.title}</span>
      </div>
    ),
    [],
  );

  const customSidebarHeader = useCallback(() => <div className="mds-booking-summary-header">Occupancy</div>, []);

  const customSidebar = useCallback((args: MbscCalendarDayData) => {
    const summary = getWeekSummary(args);
    return (
      <div className="mds-booking-summary">
        <div className="mds-booking-summary-value">{summary.occupancy}%</div>
        <div className="mds-booking-summary-bar">
          <div className={'mds-booking-summary-fill mds-booking-summary-' + summary.level} style={{ width: summary.occupancy + '%' }} />
        </div>
        <div className="mds-booking-summary-detail">
          {summary.bookedNights}/{summary.nights} nights
        </div>
        <div className="mds-booking-summary-detail">
          {summary.checkIns} check-in{summary.checkIns === 1 ? '' : 's'}
        </div>
      </div>
    );
  }, []);

  const handleOverlap = useCallback(() => {
    setToastOpen(true);
  }, []);

  const handleCloseToast = useCallback(() => {
    setToastOpen(false);
  }, []);

  return (
    <>
      <Eventcalendar
        cssClass="mds-booking-calendar"
        view={myView}
        data={myEvents}
        clickToCreate={true}
        dragToCreate={true}
        dragToMove={true}
        dragToResize={true}
        eventOverlap={false}
        extendDefaultEvent={customDefaultEvent}
        renderCalendarEventContent={customLabelContent}
        renderCalendarSidebarEnd={customSidebar}
        renderCalendarSidebarEndHeader={customSidebarHeader}
        onEventCreateFailed={handleOverlap}
        onEventUpdateFailed={handleOverlap}
      />
      <Toast message="Reservations cannot overlap" isOpen={isToastOpen} onClose={handleCloseToast} />
    </>
  );
}

export default App;
