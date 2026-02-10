import axios from "axios";
import "./Settings.css";
import BASE_URL from "../api"; // Added this

const Settings = () => {
  const handleReset = async () => {
    const confirmReset = window.confirm(
      "WARNING: This will permanently delete ALL customers and transaction data from the database. This cannot be undone. Are you sure?"
    );

    if (confirmReset) {
      try {
        // Updated URL below
        const res = await axios.delete(`${BASE_URL}/api/settings/reset`);
        alert(res.data.message);
        window.location.href = "/";
      } catch (err) {
        console.error("Error resetting data:", err);
        alert("Failed to reset data.");
      }
    }
  };

  return (
    <div className="page-wrapper">
      <h1 className="page-title">Settings</h1>
      <div className="page-content">
        <div className="settings-card">
          <h2 className="card-title">System Management</h2>
          <p style={{ color: "#9ca3af", marginBottom: "20px" }}>
            Clearing all data will reset the Dashboard, Customers, and Reports to zero.
          </p>
          <button className="reset-btn" onClick={handleReset}>
            Reset All Database Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;