
import { createContext, useContext, useState } from "react";
const VoteContext = createContext();
export const VoteProvider = ({ children }) => {
  const [candidates, setCandidates] = useState([
    { name: "Deepak", votes: 0, voters: [] },
    { name: "Rahul", votes: 0, voters: [] },
    { name: "Vishal", votes: 0, voters: [] },
  ]);

  const voteCandidate = (studentName, monitorName) => {
    const updated = candidates.map((candi) =>
      candi.name.toLowerCase() === monitorName.toLowerCase()
        ? {
            ...candi,
            votes: candi.votes + 1,
            voters: [...candi.voters, studentName],
          }
        : candi
    );
    setCandidates(updated);
  };

  const deleteVote = (monitorName, studentName) => {
    const updated = candidates.map((candi) =>
      candi.name.toLowerCase() === monitorName.toLowerCase()
        ? {
            ...candi,
            votes: candi.votes - 1,
            voters: candi.voters.filter((name) => name !== studentName),
          }
        : candi
    );
    setCandidates(updated);
  };

  return (
    <VoteContext.Provider value={{ candidates, voteCandidate, deleteVote }}>
      {children}
    </VoteContext.Provider>
  );
};
export const useVote = () => useContext(VoteContext);