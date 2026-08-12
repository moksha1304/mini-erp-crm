import { useEffect, useState } from "react";
import api from "../services/api";
import "./Products.css";
import Toast from "../components/Toast";

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minimumStock: number;
  warehouse: string;
}

interface ProductForm {
  name: string;
  sku: string;
  category: string;
  unitPrice: string;
  currentStock: string;
  minimumStock: string;
  warehouse: string;
}

const emptyForm: ProductForm = {
  name: "",
  sku: "",
  category: "",
  unitPrice: "",
  currentStock: "",
  minimumStock: "",
  warehouse: "",
};

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] =
    useState<ProductForm>(emptyForm);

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
        "Failed to fetch products:",
        error
      );

      setToast({
        message: "Failed to load products",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ============================================
  // HANDLE INPUT
  // ============================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ============================================
  // OPEN ADD FORM
  // ============================================

  const handleAddProduct = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // ============================================
  // OPEN EDIT FORM
  // ============================================

  const handleEditProduct = (
    product: Product
  ) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      sku: product.sku,
      category: product.category,
      unitPrice: String(product.unitPrice),
      currentStock: String(product.currentStock),
      minimumStock: String(product.minimumStock),
      warehouse: product.warehouse,
    });

    setShowForm(true);
  };

  // ============================================
  // CLOSE FORM
  // ============================================

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  // ============================================
  // CREATE / UPDATE PRODUCT
  // ============================================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      const productData = {
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        unitPrice: Number(formData.unitPrice),
        currentStock: Number(formData.currentStock),
        minimumStock: Number(formData.minimumStock),
        warehouse: formData.warehouse,
      };

      if (editingId !== null) {
        // UPDATE PRODUCT

        await api.put(
          `/products/${editingId}`,
          productData
        );

        setToast({
          message: "Product updated successfully!",
          type: "success",
        });
      } else {
        // CREATE PRODUCT

        await api.post(
          "/products",
          productData
        );

        setToast({
          message: "Product added successfully!",
          type: "success",
        });
      }

      handleCloseForm();

      await fetchProducts();

    } catch (error: any) {
      console.error(error);

      setToast({
        message:
          error.response?.data?.message ||
          "Operation failed",
        type: "error",
      });
    }
  };

  return (
    <div className="products-page">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h1>Products</h1>

          <p>
            Manage products, pricing and
            inventory levels
          </p>
        </div>

        <button
          className="add-button"
          onClick={
            showForm
              ? handleCloseForm
              : handleAddProduct
          }
        >
          {showForm
            ? "Close"
            : "+ Add Product"}
        </button>

      </div>

      {/* FORM */}

      {showForm && (
        <div className="product-form-card">

          <h2>
            {editingId !== null
              ? "Edit Product"
              : "Add New Product"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              {/* PRODUCT NAME */}

              <div className="form-group">

                <label>
                  Product Name *
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Product name"
                  required
                />

              </div>

              {/* SKU */}

              <div className="form-group">

                <label>SKU *</label>

                <input
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="Unique SKU"
                  required
                />

              </div>

              {/* CATEGORY */}

              <div className="form-group">

                <label>Category *</label>

                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="Category"
                  required
                />

              </div>

              {/* UNIT PRICE */}

              <div className="form-group">

                <label>
                  Unit Price *
                </label>

                <input
                  type="number"
                  name="unitPrice"
                  value={formData.unitPrice}
                  onChange={handleChange}
                  placeholder="Unit price"
                  min="0"
                  step="0.01"
                  required
                />

              </div>

              {/* CURRENT STOCK */}

              <div className="form-group">

                <label>
                  Current Stock *
                </label>

                <input
                  type="number"
                  name="currentStock"
                  value={
                    formData.currentStock
                  }
                  onChange={handleChange}
                  placeholder="Current stock"
                  min="0"
                  required
                />

              </div>

              {/* MINIMUM STOCK */}

              <div className="form-group">

                <label>
                  Minimum Stock *
                </label>

                <input
                  type="number"
                  name="minimumStock"
                  value={
                    formData.minimumStock
                  }
                  onChange={handleChange}
                  placeholder="Minimum stock"
                  min="0"
                  required
                />

              </div>

              {/* WAREHOUSE */}

              <div className="form-group">

                <label>
                  Warehouse *
                </label>

                <input
                  name="warehouse"
                  value={formData.warehouse}
                  onChange={handleChange}
                  placeholder="Warehouse"
                  required
                />

              </div>

            </div>

            <button
              type="submit"
              className="save-button"
            >
              {editingId !== null
                ? "Update Product"
                : "Save Product"}
            </button>

          </form>

        </div>
      )}

      {/* PRODUCT TABLE */}

      <div className="products-card">

        <div className="table-header">

          <h2>Product List</h2>

          <span>
            {products.length} product
            {products.length !== 1
              ? "s"
              : ""}
          </span>

        </div>

        {loading ? (
          <p className="loading">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className="empty">
            No products found. Add your
            first product.
          </p>
        ) : (
          <div className="table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Warehouse</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {products.map((product) => {

                  const isLowStock =
                    product.currentStock <=
                    product.minimumStock;

                  return (
                    <tr key={product.id}>

                      <td>
                        <strong>
                          {product.name}
                        </strong>
                      </td>

                      <td>
                        {product.sku}
                      </td>

                      <td>
                        {product.category}
                      </td>

                      <td>
                        ₹
                        {product.unitPrice.toFixed(
                          2
                        )}
                      </td>

                      <td>
                        {product.currentStock}
                      </td>

                      <td>
                        {product.warehouse}
                      </td>

                      <td>

                        <span
                          className={
                            isLowStock
                              ? "stock-status low"
                              : "stock-status available"
                          }
                        >
                          {isLowStock
                            ? "LOW STOCK"
                            : "AVAILABLE"}
                        </span>

                      </td>

                      <td>

                        <button
                          className="edit-button"
                          onClick={() =>
                            handleEditProduct(
                              product
                            )
                          }
                        >
                          Edit
                        </button>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>
        )}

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

export default Products;