import { useEffect } from 'react';

function withLogger(WrappedComponent, label) {
  function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[withLogger] Mounted: ${label}`);
      return () => console.log(`[withLogger] Unmounted: ${label}`);
    }, []);

    return <WrappedComponent {...props} />;
  }

  LoggedComponent.displayName = `withLogger(${label})`;
  return LoggedComponent;
}

export default withLogger;
