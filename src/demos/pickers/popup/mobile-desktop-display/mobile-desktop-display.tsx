import { Button, Page, Popup, setOptions /* localeImport */ } from '@mobiscroll/react';
import { useCallback, useRef, useState } from 'react';

setOptions({
  // localeJs,
  // themeJs
});

function App() {
  const [isAnchoredOpen, setAnchoredOpen] = useState<boolean>(false);
  const [myAnchor, setAnchor] = useState<HTMLElement>();
  const [isTopOpen, setTopOpen] = useState<boolean>(false);
  const [isCenterOpen, setCenterOpen] = useState<boolean>(false);
  const [isBottomOpen, setBottomOpen] = useState<boolean>(false);
  const [isLeftOpen, setLeftOpen] = useState<boolean>(false);
  const [isRightOpen, setRightOpen] = useState<boolean>(false);
  const buttonRef = useRef<Button>(null);

  const openAnchored = useCallback(() => {
    setAnchor(buttonRef.current!.nativeElement);
    setAnchoredOpen(true);
  }, []);

  return (
    <Page>
      <div className="mbsc-form-group">
        <div className="mbsc-form-group-title">Try different display modes</div>
        <div className="mbsc-form-group mbsc-button-group-block">
          <Button ref={buttonRef} onClick={openAnchored}>
            Try anchored display mode
          </Button>
          <Button onClick={() => setTopOpen(true)}>Try top display mode</Button>
          <Button onClick={() => setCenterOpen(true)}>Try center display mode</Button>
          <Button onClick={() => setBottomOpen(true)}>Try bottom display mode</Button>
          <Button onClick={() => setLeftOpen(true)}>Try left display mode</Button>
          <Button onClick={() => setRightOpen(true)}>Try right display mode</Button>
        </div>
      </div>

      <Popup display="anchored" anchor={myAnchor} isOpen={isAnchoredOpen} buttons={['cancel', 'ok']} onClose={() => setAnchoredOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>

      <Popup display="top" isOpen={isTopOpen} buttons={['cancel', 'ok']} onClose={() => setTopOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>

      <Popup display="center" isOpen={isCenterOpen} buttons={['cancel', 'ok']} onClose={() => setCenterOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>

      <Popup display="bottom" isOpen={isBottomOpen} buttons={['cancel', 'ok']} onClose={() => setBottomOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>

      <Popup display="left" isOpen={isLeftOpen} buttons={['cancel', 'ok']} onClose={() => setLeftOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>

      <Popup display="right" isOpen={isRightOpen} buttons={['cancel', 'ok']} onClose={() => setRightOpen(false)}>
        <div className="mbsc-align-center mbsc-padding">
          <img src="https://img.mobiscroll.com/demos/logo-noshadow.jpg" alt="logo" />
          <h4>Welcome to our website!</h4>
          <p>Have fun navigating through the demos.</p>
        </div>
      </Popup>
    </Page>
  );
}

export default App;
