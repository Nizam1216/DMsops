import Add from "./pages/Add";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SearchSOP from "./pages/SearchSop";
import SOPRequests from "./pages/SOPRequests";
import SOPDashboard from "./components/SOPDashboard";
import AllSops from "./pages/AllSops";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<SOPDashboard />} />
        <Route exact path="/add" element={<Add />} />
        <Route exact path="/all" element={<AllSops />} />
        <Route path="/search" element={<SearchSOP />} />
        <Route path="/requests" element={<SOPRequests />} />
      </Routes>
    </Router>
  );
};

export default App;
