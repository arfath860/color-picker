import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Side from "./Side";
import Rgb from "./Rgb";
import Rgba from "./Rgba";
import Hsl from "./Hsl";
import Hsla from "./Hsla";
import Hex from "./Hex";

const Parent = () => {
  return (
      <div style={{ display: "flex" }}>
        <Side />
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/Rgb" element={<Rgb />} />
            <Route path="/Rgba" element={<Rgba />} />
            <Route path="/Hsl" element={<Hsl />} />
            <Route path="/Hsla" element={<Hsla />} />
            <Route path="/Hex" element={<Hex />} />
          </Routes>
        </div>
      </div>
  );
};

export default Parent;
