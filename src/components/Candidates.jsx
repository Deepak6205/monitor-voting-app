import React from "react";

import "../styles/Candidates.css";
import { useVote } from "./context/VoteContext";

const Candidates = () => {
  const { candidates, deleteVote } = useVote();

  return (
    <div>
      {candidates.map((candi, index) => (
        <div className="candidate-card" key={index}>
          <h2>{candi.name}</h2>
          <p className="vote-count">Total votes: {candi.votes}</p>

          <div className="voter-list">
            {candi.voters.map((voter, i) => (
              <div className="voter-line" key={i}>
                <p>{voter} voted</p>
                <button onClick={() => deleteVote(candi.name, voter)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Candidates;
