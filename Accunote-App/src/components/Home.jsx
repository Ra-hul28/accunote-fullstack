import { useState, useEffect } from "react";
import axios from "axios";
import "./Home.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import BASE_URL from "../api"; // Added this

const Home = () => {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalDue: 0,
    monthlySales: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Updated URL below
        const res = await axios.get(`${BASE_URL}/api/dashboard`);
        setStats(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="home-wrapper"><h1 className="dashboard-title">Loading...</h1></div>;
  }

  return (
    <div className="home-wrapper">
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="cards">
        <Card className="card-fixed">
          <CardActionArea>
            <CardContent>
              <Typography gutterBottom variant="h5" sx={{ color: "#9ca3af" }}>
                Total Customers
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                {stats.totalCustomers}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        <Card className="card-fixed">
          <CardActionArea>
            <CardContent>
              <Typography gutterBottom variant="h5" sx={{ color: "#9ca3af" }}>
                Total Due
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold", color: "#ef4444" }}>
                ₹{stats.totalDue.toLocaleString("en-IN")}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        <Card className="card-fixed">
          <CardActionArea>
            <CardContent>
              <Typography gutterBottom variant="h5" sx={{ color: "#9ca3af" }}>
                Monthly Sales
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: "bold", color: "#10b981" }}>
                ₹{stats.monthlySales.toLocaleString("en-IN")}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </div>
    </div>
  );
};

export default Home;