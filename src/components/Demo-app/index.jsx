import React from "react";

const DemoApp = ({ label, title, badge, note, children, comingSoon }) => (
  <section className="wma-demo" aria-label={label}>
    <div className="wma-demo-copy">
      <h2 className="custom-font">{title}</h2>
      {note ? <p className="wma-clinic-banner">{note}</p> : null}
      <p className="wma-assistant-note">Don&apos;t share personal or medical info.</p>
    </div>
    <div className="wma-demo-app">
      <header className="wma-demo-bar">
        <div>
          <p className="wma-demo-kicker">Demo</p>
          <h3>{label}</h3>
        </div>
        <span className="wma-demo-badge">{badge}</span>
      </header>
      {comingSoon ? <p className="wma-chat-empty">Demo coming soon.</p> : children}
    </div>
  </section>
);

export default DemoApp;
