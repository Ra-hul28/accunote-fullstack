import { useState } from "react";
import axios from "axios";
import "./Reports.css";
import BASE_URL from "../api"; // Added this

const Reports = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateReport = async () => {
    if (!startDate || !endDate) return alert("Please select both dates");
    
    setLoading(true);
    try {
      // Updated URL below
      const res = await axios.get(`${BASE_URL}/api/reports?start=${startDate}&end=${endDate}`);
      
      const reportRows = [];
      res.data.forEach(cust => {
        cust.transactions.forEach(trans => {
          const transDate = trans.date.split('T')[0];
          if (transDate >= startDate && transDate <= endDate) {
            reportRows.push({
              customerName: cust.name,
              amount: trans.amount,
              date: transDate
            });
          }
        });
      });

      setFilteredData(reportRows);
    } catch (err) {
      console.error("Error generating report", err);
      alert("Failed to fetch report data");
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = filteredData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="page-wrapper">
      <h1 className="page-title">Reports</h1>
      <div className="page-content">
        <div className="date-range-box">
          <div className="date-input">
            <label>Start Date</label>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          <div className="date-input">
            <label>End Date</label>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </div>
          <button className="generate-btn" onClick={generateReport} disabled={loading}>
            {loading ? "Loading..." : "Generate"}
          </button>
        </div>

        <div className="report-cards">
          <div className="report-card">
            <h3>Transactions Found</h3>
            <p>{filteredData.length}</p>
          </div>
          <div className="report-card">
            <h3>Total Amount</h3>
            <p>₹{totalAmount.toLocaleString("en-IN")}</p>
          </div>
          <div className="report-card">
            <h3>Sales in Range</h3>
            <p>₹{totalAmount.toLocaleString("en-IN")}</p>
          </div>
        </div>

        <div className="report-table-card">
          <table>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Amount</th>
                <th className="last-transaction-column">Transaction Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.customerName}</td>
                    <td>₹{item.amount}</td>
                    <td className="last-transaction-column">{item.date}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: "center", padding: "20px" }}>
                    No transactions found for this range.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;