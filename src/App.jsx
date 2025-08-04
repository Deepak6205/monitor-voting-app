import React from "react";
import VoteHeader from "./components/VoteHeader";
import Candidates from "./components/Candidates";
import { VoteProvider } from "./components/context/VoteContext";
import './App.css';
const App = () => {
  return (
    <div className="app-container">
      <VoteProvider>
        <VoteHeader />
        <Candidates />
      </VoteProvider>
    </div>
  );
};

export default App;
