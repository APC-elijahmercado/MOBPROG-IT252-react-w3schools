import React, { Component } from 'react';

// 1. ES6 Class Component with local state for campus info
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: 'Magallanes, Makati City' };
  }

  // 2. Render banner with JSX attributes and student status
  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        <p>
          2nd Year BSIT Student • <span className="apc-banner-accent">Asia Pacific College</span> ({this.state.campus})
        </p>
      </div>
    );
  }
}

export default LegacyBadge;