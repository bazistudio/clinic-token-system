import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./components/Header";
import CurrentToken from "./components/CurrentToken";
import TokenTable from "./components/TokenTable";

interface Token {
  tokenNumber: number;
  patientPhone: string;
  status: "Waiting" | "Served";
}

const App: React.FC = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [currentToken, setCurrentToken] = useState<number>(1);

  useEffect(() => {
    axios.get("http://localhost:3000/tokens")
      .then(res => {
        setTokens(res.data.tokens);
        setCurrentToken(res.data.currentToken);
      });
  }, []);

  const nextToken = () => {
    axios.post("http://localhost:3000/next-token")
      .then(res => {
        setTokens(res.data.tokens);
        setCurrentToken(res.data.currentToken);
      });
  };

  const resetDay = () => {
    axios.post("http://localhost:3000/reset-day")
      .then(res => {
        setTokens(res.data.tokens);
        setCurrentToken(res.data.currentToken);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <Header clinicName="Clinic Token Dashboard" />
      <CurrentToken currentToken={currentToken} />
      <div style={{ margin: "20px 0" }}>
        <button style={{ background: "var(--blue)", color: "#fff", marginRight: "10px" }} onClick={nextToken}>
          Next Token
        </button>
        <button style={{ background: "var(--red)", color: "#fff" }} onClick={resetDay}>
          Reset Day
        </button>
      </div>
      <TokenTable tokens={tokens} />
    </div>
  );
};

export default App;
