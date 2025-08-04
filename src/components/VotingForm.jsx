import React, { useState } from "react";

import '../styles/VotingForm.css'
import { useVote } from "./context/VoteContext";

const VotingForm = () => {
  const { voteCandidate } = useVote();
  const [studentName, setStudentName] = useState("");
  const [monitor, setMonitor] = useState("Deepak");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (studentName.trim() === "") return;
    voteCandidate(studentName, monitor);
    setStudentName("");
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="voting-form">
        <label htmlFor="student" className="form-label">Student name:</label>
        <input
          type="text"
          id="student"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="Enter your name.."
          className="form-input"
        />

        <label htmlFor="candi" className="form-label">Choose Monitor:</label>
        <select
          id="candi"
          name="candi"
          value={monitor}
          onChange={(e) => setMonitor(e.target.value)}
          className="form-select"
        >
          <option value="Deepak">Deepak</option>
          <option value="Rahul">Rahul</option>
          <option value="Vishal">Vishal</option>
        </select>

        <button type="submit" className="form-button">Vote</button>
      </form>
    </div>
  );
};

export default VotingForm;
