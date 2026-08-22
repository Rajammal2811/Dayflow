import React from 'react';

const LoadingState = ({ message = 'Loading details...' }) => {
  return (
    <div className="ui-loading-state">
      <div className="ui-spinner" />
      <p className="ui-loading-text">{message}</p>
    </div>
  );
};

export default LoadingState;
