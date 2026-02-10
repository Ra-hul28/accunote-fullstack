import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Customers from "./components/Customers";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

const App = () => {
  return (
    <div className="flex">
      <Navbar />
      <div className="content-area">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;