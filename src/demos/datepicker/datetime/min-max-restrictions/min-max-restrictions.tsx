import { Datepicker, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC } from 'react';
import { dyndatetime } from '../../../../dyndatetime';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => (
  <div>
    <Datepicker controls={['date']} display="inline" min={dyndatetime('y,m,d-2')} max={dyndatetime('y,m,d+14')} />
    <Datepicker controls={['time']} display="inline" min="10:30" max="19:30" />
    <Datepicker controls={['timegrid']} display="inline" min="10:30" max="19:30" />
    <Datepicker controls={['datetime']} display="inline" min={dyndatetime('y,m,d-2,12')} max={dyndatetime('y,m,d+14,12')} />
  </div>
);
export default App;
