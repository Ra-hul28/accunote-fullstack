import { useState, useEffect } from "react";
import axios from "axios";
import "./Customers.css";
import BASE_URL from "../api"; // Added this

const API_URL = `${BASE_URL}/api/customers`; // Updated this

const Customers = () => {
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [newCustomer, setNewCustomer] = useState({
    name: "",
    total: "",
    lastTransaction: "",
  });

  const fetchCustomers = async () => {
    try {
      const res = await axios.get(API_URL);
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
      alert("Failed to load customers.");
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleAddCustomer = async () => {
    try {
      await axios.post(API_URL, {
        name: newCustomer.name,
        totalDue: Number(newCustomer.total),
        date: newCustomer.lastTransaction,
      });
      setShowModal(false);
      resetForm();
      fetchCustomers();
    } catch (err) {
      alert("Error adding customer");
    }
  };

  const handleEditCustomer = (cust) => {
    setEditingCustomer(cust);
    setNewCustomer({
      name: cust.name,
      total: cust.totalDue,
      lastTransaction: new Date(cust.updatedAt).toISOString().split("T")[0],
    });
    setShowModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      await axios.put(`${API_URL}/${editingCustomer._id}`, {
        totalDue: Number(newCustomer.total),
        date: newCustomer.lastTransaction,
      });
      setShowModal(false);
      resetForm();
      fetchCustomers();
    } catch (err) {
      alert("Error updating customer");
    }
  };

  const handleDeleteCustomer = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchCustomers();
    }
  };

  const resetForm = () => {
    setNewCustomer({ name: "", total: "", lastTransaction: "" });
    setEditingCustomer(null);
  };

  const filteredCustomers = customers.filter((cust) =>
    cust.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customers-wrapper">
      <div className="header">
        <h1 className="header-title">Customers</h1>
        <button
          className="add-btn"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          Add Customer
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="highlight-search"
        />
      </div>

      <div className="customers-card">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Total Due</th>
              <th className="last-transaction-column">Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((cust) => (
              <tr key={cust._id}>
                <td>{cust.name}</td>
                <td>₹{cust.totalDue.toLocaleString("en-IN")}</td>
                <td className="last-transaction-column">
                  {cust.transactions.length > 0
                    ? new Date(
                        cust.transactions[cust.transactions.length - 1].date
                      ).toLocaleDateString("en-GB")
                    : "-"}
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEditCustomer(cust)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteCustomer(cust._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingCustomer ? "Update Customer" : "Add New Customer"}</h2>
            <div className="modal-field">
              <label>Name</label>
              <input
                type="text"
                value={newCustomer.name}
                onChange={(e) =>
                  setNewCustomer({ ...newCustomer, name: e.target.value })
                }
                disabled={!!editingCustomer}
                className={editingCustomer ? "locked-input" : ""}
                placeholder="Enter Name"
              />
            </div>
            <div className="modal-field">
              <label>Total Due (₹)</label>
              <input
                type="number"
                value={newCustomer.total}
                onChange={(e) =>
                  setNewCustomer({ ...newCustomer, total: e.target.value })
                }
                placeholder="0"
              />
            </div>
            <div className="modal-field">
              <label>Date</label>
              <input
                type="date"
                value={newCustomer.lastTransaction}
                onChange={(e) =>
                  setNewCustomer({
                    ...newCustomer,
                    lastTransaction: e.target.value,
                  })
                }
              />
            </div>
            <div className="modal-buttons">
              <button
                className="save-btn"
                onClick={editingCustomer ? handleSaveEdit : handleAddCustomer}
              >
                Save
              </button>
              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;