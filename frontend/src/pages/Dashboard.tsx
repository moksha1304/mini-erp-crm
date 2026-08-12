import { useEffect, useState } from "react";
import api from "../services/api";
import "./Dashboard.css";

interface Customer {
  id: number;
}

interface Product {
  id: number;
  name: string;
  currentStock: number;
  minimumStock: number;
}

interface Challan {
  id: number;
  challanNo: string;
  status: string;
  totalQty: number;
  createdAt: string;
}

function Dashboard() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [challans, setChallans] = useState<Challan[]>([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const [
          customersResponse,
          productsResponse,
          challansResponse,
        ] = await Promise.all([
          api.get("/customers", config),
          api.get("/products", config),
          api.get("/challans", config),
        ]);

        setCustomers(customersResponse.data);
        setProducts(productsResponse.data);
        setChallans(challansResponse.data);

      } catch (error) {
        console.error(
          "Failed to load dashboard data:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const lowStockCount = products.filter(
    (product) =>
      product.currentStock <= product.minimumStock
  ).length;

  if (loading) {
    return (
      <div className="dashboard-loading">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <div>
          <h1>Mini ERP Dashboard</h1>

          <p>
            Welcome back,{" "}
            <strong>{user.name || "User"}</strong>
          </p>
        </div>

        <div className="user-info">
          <span>{user.role || "USER"}</span>
        </div>
      </header>

      <main className="dashboard-content">

        <div className="stat-grid">

          <div className="stat-card">
            <h3>Total Customers</h3>
            <p>{customers.length}</p>
          </div>

          <div className="stat-card">
            <h3>Total Products</h3>
            <p>{products.length}</p>
          </div>

          <div className="stat-card">
            <h3>Total Challans</h3>
            <p>{challans.length}</p>
          </div>

          <div className="stat-card">
            <h3>Low Stock</h3>
            <p>{lowStockCount}</p>
          </div>

        </div>

        <div className="welcome-card">
          
          <h2>ERP Management System</h2>

          <p>
            Manage customers, products, inventory and
            sales challans from one place.
          </p>
        </div>
        <div className="low-stock-card">
  <h2>⚠ Low Stock Alerts</h2>

  {products.filter(
    (product) =>
      product.currentStock <= product.minimumStock
  ).length === 0 ? (
    <p>All products are sufficiently stocked.</p>
  ) : (
    products
      .filter(
        (product) =>
          product.currentStock <=
          product.minimumStock
      )
      .map((product) => (
        <div
          key={product.id}
          className="low-stock-item"
        >
          <h4>{product.name}</h4>

          <p>
            Current Stock:
            {" "}
            {product.currentStock}
          </p>

          <p>
            Minimum Stock:
            {" "}
            {product.minimumStock}
          </p>
        </div>
      ))
  )}
</div>
<div className="recent-challans-card">
  <h2>📋 Recent Challans</h2>

  {challans.length === 0 ? (
    <p>No challans found.</p>
  ) : (
    challans
      .slice(0, 5)
      .map((challan) => (
        <div
          key={challan.id}
          className="challan-item"
        >
          <strong>
            {challan.challanNo}
          </strong>

          <p>
            Status: {challan.status}
          </p>

          <p>
            Quantity: {challan.totalQty}
          </p>

          <p>
            {new Date(
              challan.createdAt
            ).toLocaleDateString()}
          </p>
        </div>
      ))
  )}
</div>

      </main>

    </div>
  );
}

export default Dashboard;