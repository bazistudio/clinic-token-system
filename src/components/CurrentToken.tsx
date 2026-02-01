import React from "react";

interface CurrentTokenProps {
  currentToken: number;
}

const CurrentToken: React.FC<CurrentTokenProps> = ({ currentToken }) => {
  return (
    <div style={{
      background: "var(--green)",
      color: "#fff",
      padding: "20px",
      borderRadius: "8px",
      fontSize: "1.5rem",
      marginBottom: "20px",
      textAlign: "center"
    }}>
      Now Serving Token: {currentToken}
    </div>
  );
};

export default CurrentToken;
