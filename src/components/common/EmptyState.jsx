import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No data available', description = 'There are no items to display at this time.', action }) => {
  return (
    <div className="ui-empty-state">
      <div className="ui-empty-icon">
        <Inbox size={32} />
      </div>
      <h4 className="ui-empty-title">{title}</h4>
      <p className="ui-empty-desc">{description}</p>
      {action && <div className="ui-empty-action">{action}</div>}
    </div>
  );
};

export default EmptyState;
