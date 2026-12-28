import { Datepicker, setOptions /* localeImport */ } from '@mobiscroll/react';
import { FC } from 'react';
import { dyndatetime } from '../../../../dyndatetime';

setOptions({
  // localeJs,
  // themeJs
});

const App: FC = () => (
  <div>
    <Datepicker controls={['calendar']} select="range" display="inline" min={dyndatetime('y,m,d-2')} max={dyndatetime('y,m,d+14')} />
    <Datepicker
      controls={['calendar', 'time']}
      select="range"
      display="inline"
      min={dyndatetime('y,m,d-2,12')}
      max={dyndatetime('y,m,d+14,12')}
    />
  </div>
);
export default App;
