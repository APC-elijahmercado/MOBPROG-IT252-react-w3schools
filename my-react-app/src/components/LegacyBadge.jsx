import React, { Component } from 'react';

// 1. ES6 Class Component with local state
class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = { campus: 'Magallanes, Makati City' };
  }

  // 2. Render method returning JSX with attributes
  render() {
    return (
      <div className="apc-banner" title="Official Student Status">
        <p>2nd Year BSIT Student • Asia Pacific College ({this.state.campus})</p>
      </div>
    );
  }
}

export default LegacyBadge;