import React, { useState } from "react";
import '../styles/VoteHeader.css';

import VotingForm from "./VotingForm";
import { useVote } from "./context/VoteContext";


const VoteHeader = () => {
  const [visible, setVisible] = useState(false);
  const { candidates } = useVote();
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <>
      <div className="vote-header">
        <h1>Class Monitor Vote</h1>
        <p>Total votes: {totalVotes}</p>
        <button onClick={() => setVisible((prev) => !prev)}>
          {visible ? "Hide" : "Click to vote"}
        </button>
      </div>
      {visible && <VotingForm />}
    </>
  );
};

export default VoteHeader;

