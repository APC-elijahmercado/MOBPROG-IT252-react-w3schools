import React, { useEffect } from 'react';

// 1. Higher-Order Component factory function
const withLogger = (WrappedComponent, componentName) => {
  const WithLoggerComponent = (props) => {
    // 2. Log component view on mount or when title changes
    useEffect(() => {
      console.log(`[Analytics] Recruiter viewed: ${componentName} (${props.title || ''})`);
    }, [props.title]);

    // 3. Forward all props via spread operator
    return <WrappedComponent {...props} />;
  };

  WithLoggerComponent.displayName = `withLogger(${componentName})`;
  return WithLoggerComponent;
};

export default withLogger;