import { useEffect, useState } from "react";
import api from "../services/api";
import "./Inventory.css";
import Toast from "../components/Toast";

interface Product {
  id: number;
  name: string;
  sku: string;
  currentStock: number;
}
interface StockMovement {
  id: number;
  quantity: number;
  movementType: string;
  reason: string;
  createdBy: string;
  createdAt: string;
  product: {
    name: string;
  };
}

function Inventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>([]);
  const [movementType, setMovementType] = useState<"IN" | "OUT">("IN");

  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");

  const [loading, setLoading] = useState(false);

  // Toast notification
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // ============================================
  // FETCH PRODUCTS
  // ============================================

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");

      setProducts(response.data);
    } catch (error) {
      console.error(
        "Failed to load products:",
        error
      );

      setToast({
        message: "Failed to load products",
        type: "error",
      });
    }
  };
  const fetchStockMovements = async () => {
  try {
    const response = await api.get(
      "/stock-movements"
    );

    setStockMovements(response.data);
  } catch (error) {
    console.error(
      "Failed to load stock movements:",
      error
    );
  }
};

  useEffect(() => {
  fetchProducts();
  fetchStockMovements();
}, []);
  

  // ============================================
  // STOCK MOVEMENT
  // ============================================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!productId || !quantity || !reason) {
      setToast({
        message: "Please fill all fields",
        type: "error",
      });

      return;
    }

    try {
      setLoading(true);

      const selectedProduct = products.find(
        (product) =>
          product.id === Number(productId)
      );

      if (!selectedProduct) {
        setToast({
          message: "Product not found",
          type: "error",
        });

        return;
      }

      // Check stock for OUT movement
      if (
        movementType === "OUT" &&
        Number(quantity) >
          selectedProduct.currentStock
      ) {
        setToast({
          message: `Insufficient stock. Available stock: ${selectedProduct.currentStock}`,
          type: "error",
        });

        return;
      }

      await api.post("/stock-movements", {
        productId: Number(productId),
        quantity: Number(quantity),
        movementType,
        reason,
        createdBy: "Admin User",
      });

      setToast({
        message:
          movementType === "IN"
            ? "Stock added successfully!"
            : "Stock removed successfully!",
        type: "success",
      });

      // Clear form
      setProductId("");
      setQuantity("");
      setReason("");

      // Refresh stock
      await fetchProducts();
      await fetchStockMovements();

    } catch (error: any) {
      console.error(error);

      setToast({
        message:
          error.response?.data?.message ||
          "Stock movement failed",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inventory-page">

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>
          <h1>Inventory</h1>

          <p>
            Manage stock levels and inventory
            movements
          </p>
        </div>

      </div>

      <div className="inventory-grid">

        {/* STOCK MOVEMENT */}

        <div className="movement-card">

          <h2>Stock Movement</h2>

          {/* IN / OUT TABS */}

          <div className="movement-tabs">

            <button
              className={
                movementType === "IN"
                  ? "tab active"
                  : "tab"
              }
              onClick={() =>
                setMovementType("IN")
              }
              type="button"
            >
              Stock IN
            </button>

            <button
              className={
                movementType === "OUT"
                  ? "tab active"
                  : "tab"
              }
              onClick={() =>
                setMovementType("OUT")
              }
              type="button"
            >
              Stock OUT
            </button>

          </div>

          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* PRODUCT */}

            <div className="form-group">

              <label>Product *</label>

              <select
                value={productId}
                onChange={(e) =>
                  setProductId(e.target.value)
                }
                required
              >

                <option value="">
                  Select Product
                </option>

                {products.map((product) => (
                  <option
                    key={product.id}
                    value={product.id}
                  >
                    {product.name} (
                    {product.sku}) - Stock:{" "}
                    {product.currentStock}
                  </option>
                ))}

              </select>

            </div>

            {/* QUANTITY */}

            <div className="form-group">

              <label>Quantity *</label>

              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(e.target.value)
                }
                placeholder="Enter quantity"
                required
              />

            </div>

            {/* REASON */}

            <div className="form-group">

              <label>Reason *</label>

              <input
                type="text"
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
                placeholder={
                  movementType === "IN"
                    ? "New Stock Arrival"
                    : "Customer Delivery"
                }
                required
              />

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : movementType === "IN"
                ? "Add Stock"
                : "Remove Stock"}
            </button>

          </form>

        </div>

        {/* CURRENT STOCK */}

        <div className="stock-card">

          <h2>Current Stock</h2>

          <div className="stock-list">

            {products.length === 0 ? (
              <p className="empty">
                No products available.
              </p>
            ) : (
              products.map((product) => (
                <div
                  className="stock-item"
                  key={product.id}
                >

                  <div>

                    <strong>
                      {product.name}
                    </strong>

                    <span>
                      {product.sku}
                    </span>

                  </div>

                  <div className="stock-number">
                    {product.currentStock}
                  </div>

                </div>
              ))
            )}

          </div>

        </div>

      </div>
      <div className="history-card">

  <h2>Stock Movement History</h2>

  <table className="history-table">

    <thead>
      <tr>
        <th>Product</th>
        <th>Type</th>
        <th>Quantity</th>
        <th>Reason</th>
        <th>Created By</th>
        <th>Date</th>
      </tr>
    </thead>

    <tbody>

      {stockMovements.length === 0 ? (
        <tr>
          <td colSpan={6}>
            No stock movements found
          </td>
        </tr>
      ) : (
        stockMovements.map((movement) => (
          <tr key={movement.id}>
            <td>
              {movement.product?.name}
            </td>

            <td>
              {movement.movementType}
            </td>

            <td>
              {movement.quantity}
            </td>

            <td>
              {movement.reason}
            </td>

            <td>
              {movement.createdBy}
            </td>

            <td>
              {new Date(
                movement.createdAt
              ).toLocaleDateString()}
            </td>
          </tr>
        ))
      )}

    </tbody>

  </table>

</div>

      {/* TOAST NOTIFICATION */}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  );
}

export default Inventory;