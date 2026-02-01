import React from "react";

interface HeaderProps {
  clinicName: string;
}

const Header: React.FC<HeaderProps> = ({ clinicName }) => {
  const today = new Date().toLocaleDateString();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
      <h1>{clinicName}</h1>
      <div>{today}</div>
    </div>
  );
};

export default Header;
