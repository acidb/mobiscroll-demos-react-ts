import { Datepicker, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC, useMemo } from 'react';
import { dyndatetime } from '../../../../dyndatetime';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => {
  const myInvalid = useMemo(
    () => [
      dyndatetime('y,m,d-2'),
      dyndatetime('y,m,d+2'),
      {
        recurring: {
          repeat: 'weekly',
          weekDays: 'SA,SU',
        },
      },
      {
        recurring: {
          repeat: 'yearly',
          day: 24,
          month: 12,
        },
      },
      {
        recurring: {
          repeat: 'yearly',
          day: 31,
          month: 12,
        },
      },
      {
        recurring: {
          repeat: 'monthly',
          day: 1,
        },
      },
      {
        recurring: {
          repeat: 'monthly',
          day: -1,
        },
      },
      {
        start: dyndatetime('y,m,d-12'),
        end: dyndatetime('y,m,d-6'),
      },
      {
        start: dyndatetime('y,m,d+6'),
        end: dyndatetime('y,m,d+12'),
      },
    ],
    [],
  );

  return (
    <div>
      <Datepicker controls={['date']} display="inline" invalid={myInvalid} />
    </div>
  );
};
export default App;
