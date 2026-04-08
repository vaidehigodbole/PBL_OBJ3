import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [account, setAccount] = useState("");
  const [purpose, setPurpose] = useState(1);
  const [recordId, setRecordId] = useState("");
  const [response, setResponse] = useState(null);
  const [audit, setAudit] = useState(null);

  const API_BASE = "http://localhost:5050/api";

  const fetchRecord = async () => {
    try {
      const res = await axios.get(
        `${API_BASE}/record/${recordId}?purpose=${purpose}&from=${account}`
      );
      setResponse(res.data);
    } catch (err) {
      setResponse(err.response?.data || { error: "Error" });
    }
  };

  const fetchAudit = async () => {
    try {
      const res = await axios.get(`${API_BASE}/audit/stats`);
      setAudit(res.data);
    } catch (err) {
      setAudit({ error: "Error fetching audit" });
    }
  };

  return (
    <div className="container">
      <h1>EHR Blockchain Audit Dashboard</h1>
      <p className="subtitle">
        This UI calls your backend API and shows what each role can access + the hash returned.
      </p>

      <div className="grid">
        {/* LEFT PANEL */}
        <div className="card">
          <h2>1) Choose Actor + Request</h2>

          <label>Account</label>
          <input
            value={account}
            onChange={(e) => setAccount(e.target.value)}
          />

          <label>Purpose</label>
          <select onChange={(e) => setPurpose(Number(e.target.value))}>
            <option value={1}>Treatment (Doctor)</option>
            <option value={2}>Research</option>
            <option value={3}>Emergency</option>
          </select>

          <label>Record ID</label>
          <input
            type="number"
            value={recordId}
            onChange={(e) => setRecordId(e.target.value)}
          />

          <button onClick={fetchRecord}>Fetch Record</button>
          <button onClick={fetchAudit}>Get Audit Stats</button>
        </div>

        {/* RIGHT PANEL */}
        <div className="card">
          <h2>2) API Response</h2>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      </div>

      {/* AUDIT */}
      <div className="card full">
        <h2>3) Audit (summary)</h2>
        <pre>{JSON.stringify(audit, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App;