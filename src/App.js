import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import GameDetail from "./components/GameDetail";
import Styles from "./styles.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/game/:gameId" element={<GameDetail />} />
      </Routes>
    </Router>
  );
}
export default App;
