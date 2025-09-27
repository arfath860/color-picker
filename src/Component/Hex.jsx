import React, { useState } from "react";

const Hex = () => {
  
  const [r, setR] = useState(0);
  const [g, setG] = useState(0);
  const [b, setB] = useState(0);

  
  const toHex = (c) => {
    const hex = c.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };

  
  const color = `#${toHex(r)}${toHex(g)}${toHex(b)}`;

  return (
    <div>
      <h2>HEX Selector</h2>

      <div>
        <label>R: </label>
        <input type="range" min="0" max="255" value={r} onChange={(e) => setR(Number(e.target.value))}/>
      </div>
      <div>
        <label>G: </label>
        <input type="range" min="0" max="255" value={g} onChange={(e) => setG(Number(e.target.value))}/>
      </div>
      <div>
        <label>B: </label>
        <input type="range" min="0" max="255" value={b} onChange={(e) => setB(Number(e.target.value))}/>
      </div>
      <h2>color : {color}</h2>
      <div
        style={{
          width: "250px",
          height: "150px",
          marginTop: "20px",
          backgroundColor: color,
          border: "2px solid black",
        }}
      />
    </div>
  );
};

export default Hex;
