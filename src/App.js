import React, { useState, useEffect } from "react";
import "./App.css";
import OperatorCard from "./components/OperatorCard";
import { demos } from "./data/operatorsDemo";
import Flowchart from "./components/Flowchart";

export default function App() {
  const [results, setResults] = useState({});

  useEffect(() => {
    const executeAll = async () => {
      const all = {};
      for (const demo of demos) {
        all[demo.name] = await demo.run();
      }
      setResults(all);
    };
    executeAll();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>⚡ Reactive Streams Operators</h1>
        <p className="subtitle">
          Built with RxJS • Demonstrating map, filter, flatMap, reduce, merge, zip & concat
        </p>
      </header>

      {/* 🔄 Flowchart Section */}
      <Flowchart />

      {/* 🎯 Operator Cards */}
      <div className="grid">
        {demos.map((demo) => (
          <OperatorCard
            key={demo.name}
            title={demo.name}
            description={demo.description}
            code={demo.code}
            output={results[demo.name]}
          />
        ))}
      </div>
    </div>
  );
}
