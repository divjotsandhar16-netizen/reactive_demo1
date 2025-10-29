import React from "react";
import "../App.css";

export default function OperatorCard({ title, description, code, output }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p className="desc">{description}</p>
      <pre className="code-block">{code}</pre>
      <div className="output">
        <h4>▶ Output:</h4>
        <p>{output ? JSON.stringify(output) : "Processing..."}</p>
      </div>
    </div>
  );
}
