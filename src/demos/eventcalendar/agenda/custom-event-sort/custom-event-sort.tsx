import { Eventcalendar, MbscCalendarEvent, MbscEventcalendarView, setOptions /* localeImport */ } from '@mobiscroll/react';
import { useMemo } from 'react';
import { dyndatetime } from '../../../../dyndatetime';

setOptions({
  // localeJs,
  // themeJs
});

function App() {
  const myEvents = useMemo<MbscCalendarEvent[]>(
    () => [
      {
        start: dyndatetime('y,m,d-2'),
        title: 'Kate OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d-2'),
        title: 'John OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d-2'),
        title: 'Mark OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d-2'),
        title: 'Emma OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d-1'),
        title: 'Mark OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d-1'),
        title: 'Carol OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Luke OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Carol OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Kate OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Dean OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Emma OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d'),
        title: 'Jason OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d+1'),
        title: 'Jason OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d+2'),
        title: 'Ryan OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
      {
        start: dyndatetime('y,m,d+2'),
        title: 'John OFF (APPROVED)',
        color: '#00ca10',
        allDay: true,
        accepted: true,
        order: 2,
      },
      {
        start: dyndatetime('y,m,d+2'),
        title: 'Dean OFF (PROPOSED)',
        color: '#e7b300',
        allDay: true,
        accepted: false,
        order: 1,
      },
    ],
    [],
  );

  const myView = useMemo<MbscEventcalendarView>(() => ({ agenda: { type: 'week' } }), []);

  return <Eventcalendar view={myView} data={myEvents} />;
}
export default App;
