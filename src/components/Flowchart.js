import React from "react";
import "../App.css";

export default function Flowchart() {
  return (
    <div className="flowchart">
      <h2 className="flow-title">🔄 Reactive Stream Flow</h2>
      <div className="flow-container">
        <div className="flow-item source">Source</div>
        <div className="arrow">➡</div>
        <div className="flow-item">map()</div>
        <div className="arrow">➡</div>
        <div className="flow-item">filter()</div>
        <div className="arrow">➡</div>
        <div className="flow-item">flatMap()</div>
        <div className="arrow">➡</div>
        <div className="flow-item">reduce()</div>
        <div className="arrow">➡</div>
        <div className="flow-item sink">Subscriber</div>
      </div>
      <p className="flow-desc">
        Data flows through each operator step-by-step — each operator transforms the stream before passing it onward.
      </p>
    </div>
  );
}


