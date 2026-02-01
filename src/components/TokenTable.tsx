import React from "react";

interface Token {
  tokenNumber: number;
  patientPhone: string;
  status: "Waiting" | "Served";
}

interface TokenTableProps {
  tokens: Token[];
}

const TokenTable: React.FC<TokenTableProps> = ({ tokens }) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Token Number</th>
          <th>Patient Phone</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {tokens.map((t, idx) => (
          <tr key={idx}>
            <td>{t.tokenNumber}</td>
            <td>{t.patientPhone}</td>
            <td>
              <span className={`badge ${t.status.toLowerCase()}`}>{t.status}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TokenTable;
