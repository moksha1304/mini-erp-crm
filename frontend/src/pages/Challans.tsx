import { useEffect, useState } from "react";
import api from "../services/api";
import "./Challans.css";

interface Customer {
  id: number;
  name: string;
  businessName: string;
}

interface Product {
  id: number;
  name: string;
  sku: string;
  unitPrice: number;
  currentStock: number;
}

interface ChallanItem {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
}

interface Challan {
  id: number;
  challanNo: string;
  status: string;
  totalQty: number;
  createdAt: string;
  customer: Customer;
  items: ChallanItem[];
}

interface SelectedItem {
  productId: number;
  quantity: number;
}

function Challans() {
  const [challans, setChallans] = useState<Challan[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  
  const [customerId, setCustomerId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState("");
  const [items, setItems] = useState<SelectedItem[]>([]);

  const [creating, setCreating] = useState(false);

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // ============================================
  // FETCH CUSTOMERS, PRODUCTS AND CHALLANS
  // ============================================

  const fetchData = async () => {
    try {
      const [
        customersResponse,
        productsResponse,
        challansResponse,
      ] = await Promise.all([
        api.get("/customers", authConfig),
        api.get("/products", authConfig),
        api.get("/challans", authConfig),
      ]);

      setCustomers(customersResponse.data);
      setProducts(productsResponse.data);
      setChallans(challansResponse.data);
    } catch (error) {
      console.error("Failed to load challan data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ============================================
  // ADD PRODUCT TO CHALLAN
  // ============================================

  const addItem = () => {
    if (!selectedProduct || !selectedQuantity) {
      alert("Please select a product and quantity");
      return;
    }

    const productId = Number(selectedProduct);
    const quantity = Number(selectedQuantity);

    if (quantity <= 0) {
      alert("Quantity must be greater than 0");
      return;
    }

    const product = products.find(
      (p) => p.id === productId
    );

    if (!product) {
      alert("Product not found");
      return;
    }

    if (quantity > product.currentStock) {
      alert(
        `Insufficient stock. Available: ${product.currentStock}`
      );
      return;
    }

    const existingItem = items.find(
      (item) => item.productId === productId
    );

    if (existingItem) {
      alert("This product is already added");
      return;
    }

    setItems([
      ...items,
      {
        productId,
        quantity,
      },
    ]);

    setSelectedProduct("");
    setSelectedQuantity("");
  };

  // ============================================
  // REMOVE ITEM
  // ============================================

  const removeItem = (productId: number) => {
    setItems(
      items.filter(
        (item) => item.productId !== productId
      )
    );
  };

  // ============================================
  // CREATE CHALLAN
  // ============================================

  const handleCreateChallan = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if ( !customerId) {
      alert(
        "Please enter challan number and select customer"
      );
      return;
    }

    if (items.length === 0) {
      alert("Please add at least one product");
      return;
    }

    try {
      setCreating(true);

      await api.post(
        "/challans",
        {
        
          customerId: Number(customerId),
          items,
        },
        authConfig
      );

      alert("Challan created successfully!");

    
      setCustomerId("");
      setItems([]);
      setShowForm(false);

      await fetchData();

    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Failed to create challan"
      );
    } finally {
      setCreating(false);
    }
  };

  // ============================================
  // TOTAL QUANTITY
  // ============================================

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // ============================================
  // UI
  // ============================================

  return (
    <div className="challans-page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h1>Challans</h1>

          <p>
            Create and manage sales challans
          </p>
        </div>

        <button
          className="add-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm
            ? "Close"
            : "+ Create Challan"}
        </button>

      </div>

      {/* CREATE CHALLAN FORM */}

      {showForm && (
        <div className="challan-form-card">

          <h2>Create Sales Challan</h2>

          <form onSubmit={handleCreateChallan}>

            {/* CHALLAN NUMBER */}

           
            {/* CUSTOMER */}

            <div className="form-group">

              <label>Customer *</label>

              <select
                value={customerId}
                onChange={(e) =>
                  setCustomerId(e.target.value)
                }
                required
              >

                <option value="">
                  Select Customer
                </option>

                {customers.map((customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name} -{" "}
                    {customer.businessName}
                  </option>
                ))}

              </select>

            </div>

            {/* PRODUCT SELECTION */}

            <div className="product-selection">

              <div className="form-group">

                <label>Product</label>

                <select
                  value={selectedProduct}
                  onChange={(e) =>
                    setSelectedProduct(
                      e.target.value
                    )
                  }
                >

                  <option value="">
                    Select Product
                  </option>

                  {products.map((product) => (
                    <option
                      key={product.id}
                      value={product.id}
                    >
                      {product.name} -{" "}
                      {product.sku}{" "}
                      (Stock:{" "}
                      {product.currentStock})
                    </option>
                  ))}

                </select>

              </div>

              <div className="form-group">

                <label>Quantity</label>

                <input
                  type="number"
                  min="1"
                  value={selectedQuantity}
                  onChange={(e) =>
                    setSelectedQuantity(
                      e.target.value
                    )
                  }
                  placeholder="Quantity"
                />

              </div>

              <button
                type="button"
                className="add-item-button"
                onClick={addItem}
              >
                + Add
              </button>

            </div>

            {/* SELECTED ITEMS */}

            {items.length > 0 && (
              <div className="selected-items">

                <h3>Challan Items</h3>

                <table>

                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>

                    {items.map((item) => {

                      const product =
                        products.find(
                          (p) =>
                            p.id ===
                            item.productId
                        );

                      if (!product) {
                        return null;
                      }

                      return (
                        <tr
                          key={item.productId}
                        >

                          <td>
                            {product.name}
                          </td>

                          <td>
                            {product.sku}
                          </td>

                          <td>
                            {item.quantity}
                          </td>

                          <td>
                            ₹
                            {product.unitPrice.toFixed(
                              2
                            )}
                          </td>

                          <td>

                            <button
                              type="button"
                              className="remove-button"
                              onClick={() =>
                                removeItem(
                                  item.productId
                                )
                              }
                            >
                              Remove
                            </button>

                          </td>

                        </tr>
                      );
                    })}

                  </tbody>

                </table>

                <div className="total-quantity">
                  Total Quantity:{" "}
                  <strong>
                    {totalQuantity}
                  </strong>
                </div>

              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="create-button"
              disabled={creating}
            >
              {creating
                ? "Creating..."
                : "Create Challan"}
            </button>

          </form>

        </div>
      )}

      {/* CHALLAN LIST */}

      <div className="challans-card">

        <div className="table-header">

          <h2>Challan List</h2>

          <span>
            {challans.length} challan
            {challans.length !== 1
              ? "s"
              : ""}
          </span>

        </div>

        {loading ? (
          <p className="loading">
            Loading challans...
          </p>
        ) : challans.length === 0 ? (
          <p className="empty">
            No challans found.
          </p>
        ) : (
          <div className="table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>Challan No</th>
                  <th>Customer</th>
                  <th>Total Qty</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>

              </thead>

              <tbody>

                {challans.map((challan) => (
                  <tr key={challan.id}>

                    <td>
                      <strong>
                        {challan.challanNo}
                      </strong>
                    </td>

                    <td>
                      {challan.customer?.name ||
                        "Unknown"}
                    </td>

                    <td>
                      {challan.totalQty}
                    </td>

                    <td>

                      <span
                        className={`challan-status ${challan.status.toLowerCase()}`}
                      >
                        {challan.status}
                      </span>

                    </td>

                    <td>
                      {new Date(
                        challan.createdAt
                      ).toLocaleDateString()}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Challans;