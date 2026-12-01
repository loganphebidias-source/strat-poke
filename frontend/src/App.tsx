import { Routes, Route } from "react-router";
import Homepage from "./components/Homepage";
import Information from "./components/Information";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/logs/:id" element={<Information />} />
      </Routes>
    </>
  );
}

export default App;
