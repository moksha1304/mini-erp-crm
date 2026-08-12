import { useEffect, useState } from "react";
import api from "../services/api";
import "./Customers.css";
import Toast from "../components/Toast";

interface Customer {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  businessName: string;
  gstNumber?: string;
  address: string;
  status: string;
  customerType: string;
  followUpDate?: string;
  notes?: string;
}

interface CustomerForm {
  name: string;
  mobile: string;
  email: string;
  businessName: string;
  gstNumber: string;
  address: string;
  status: string;
  customerType: string;
  followUpDate: string;
  notes: string;
}
interface Product {
  id: number;
  name: string;
  currentStock: number;
  minimumStock: number;
}
const emptyForm: CustomerForm = {
  name: "",
  mobile: "",
  email: "",
  businessName: "",
  gstNumber: "",
  address: "",
  status: "ACTIVE",
  customerType: "RETAIL",
  followUpDate: "",
  notes: "",
};

function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);

const [editingId, setEditingId] =
  useState<number | null>(null);

const [formData, setFormData] =
  useState<CustomerForm>(emptyForm);

const [selectedCustomer, setSelectedCustomer] =
  useState<Customer | null>(null);

const [followUpDate, setFollowUpDate] =
  useState("");

const [notes, setNotes] =
  useState("");

  {selectedCustomer && (
  <div className="modal-overlay">
    <div className="customer-detail-modal">

      <div className="modal-header">
        <h2>Customer Details</h2>

        <button
          onClick={() =>
            setSelectedCustomer(null)
          }
        >
          ✖
        </button>
      </div>

      <div className="detail-grid">

        <p>
          <strong>Name:</strong>{" "}
          {selectedCustomer.name}
        </p>

        <p>
          <strong>Business:</strong>{" "}
          {selectedCustomer.businessName}
        </p>

        <p>
          <strong>Mobile:</strong>{" "}
          {selectedCustomer.mobile}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {selectedCustomer.email || "-"}
        </p>

        <p>
          <strong>GST:</strong>{" "}
          {selectedCustomer.gstNumber || "-"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {selectedCustomer.status}
        </p>

        <p>
          <strong>Type:</strong>{" "}
          {selectedCustomer.customerType}
        </p>

        <p>
          <strong>Address:</strong>{" "}
          {selectedCustomer.address}
        </p>

        <p>
          <strong>Notes:</strong>{" "}
          {selectedCustomer.notes || "-"}
        </p>

      </div>

    </div>
  </div>
)}
  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // ============================================
  // FETCH CUSTOMERS
  // ============================================

  const fetchCustomers = async () => {
    try {
      const response = await api.get("/customers");

      setCustomers(response.data);
    } catch (error) {
      console.error(
        "Failed to fetch customers:",
        error
      );

      setToast({
        message: "Failed to load customers",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // ============================================
  // HANDLE INPUT
  // ============================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ============================================
  // OPEN ADD FORM
  // ============================================

  const handleAddCustomer = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // ============================================
  // OPEN EDIT FORM
  // ============================================

  const handleEditCustomer = (
    customer: Customer
  ) => {
    setEditingId(customer.id);

   setFormData({
  name: customer.name || "",
  mobile: customer.mobile || "",
  email: customer.email || "",
  businessName: customer.businessName || "",
  gstNumber: customer.gstNumber || "",
  address: customer.address || "",
  status: customer.status || "ACTIVE",
  customerType: customer.customerType || "RETAIL",
  followUpDate: customer.followUpDate || "",
  notes: customer.notes || "",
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
  // CREATE / UPDATE CUSTOMER
  // ============================================

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      if (editingId !== null) {
        // UPDATE CUSTOMER

        await api.put(
          `/customers/${editingId}`,
          formData
        );

        setToast({
          message: "Customer updated successfully!",
          type: "success",
        });
      } else {
        // CREATE CUSTOMER

        await api.post("/customers", {
  ...formData,
  followUpDate,
  notes,
});

        setToast({
          message: "Customer added successfully!",
          type: "success",
        });
      }

      handleCloseForm();
      await fetchCustomers();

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
    <div className="customers-page">

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>
          <h1>Customers</h1>

          <p>
            Manage your customers and business
            contacts
          </p>
        </div>

        <button
          className="add-button"
          onClick={
            showForm
              ? handleCloseForm
              : handleAddCustomer
          }
        >
          {showForm
            ? "Close"
            : "+ Add Customer"}
        </button>

      </div>

      {/* CUSTOMER FORM */}

      {showForm && (
        <div className="customer-form-card">

          <h2>
            {editingId !== null
              ? "Edit Customer"
              : "Add New Customer"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              {/* NAME */}

              <div className="form-group">

                <label>Name *</label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Customer name"
                  required
                />

              </div>

              {/* MOBILE */}

              <div className="form-group">

                <label>Mobile *</label>

                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Mobile number"
                  required
                />

              </div>

              {/* EMAIL */}

              <div className="form-group">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                />

              </div>

              {/* BUSINESS */}

              <div className="form-group">

                <label>
                  Business Name *
                </label>

                <input
                  name="businessName"
                  value={
                    formData.businessName
                  }
                  onChange={handleChange}
                  placeholder="Business name"
                  required
                />

              </div>

              {/* GST */}

              <div className="form-group">

                <label>GST Number</label>

                <input
                  name="gstNumber"
                  value={
                    formData.gstNumber
                  }
                  onChange={handleChange}
                  placeholder="GST number"
                />

              </div>

              {/* CUSTOMER TYPE */}

              <div className="form-group">

                <label>
                  Customer Type
                </label>

                <select
                  name="customerType"
                  value={
                    formData.customerType
                  }
                  onChange={handleChange}
                >

                  <option value="RETAIL">
                    Retail
                  </option>

                  <option value="WHOLESALE">
                    Wholesale
                  </option>

                  <option value="DISTRIBUTOR">
                    Distributor
                  </option>

                </select>

              </div>
              <div className="form-group">
  <label>Follow Up Date</label>

  <input
    type="date"
    value={followUpDate}
    onChange={(e) =>
      setFollowUpDate(e.target.value)
    }
  />
</div>

<div className="form-group">
  <label>Notes</label>

  <textarea
    value={notes}
    onChange={(e) =>
      setNotes(e.target.value)
    }
    placeholder="Enter follow-up notes"
  />
</div>

              {/* STATUS */}

              <div className="form-group">

                <label>Status</label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="LEAD">
                    Lead
                  </option>

                  <option value="ACTIVE">
                    Active
                  </option>

                  <option value="INACTIVE">
                    Inactive
                  </option>

                </select>

              </div>

              {/* ADDRESS */}

              <div className="form-group">

                <label>Address *</label>

                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address"
                  required
                />

              </div>

            </div>

            {/* NOTES */}

            <div className="form-group">

              <label>Notes</label>

              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes"
                rows={3}
              />

            </div>

            {/* SAVE / UPDATE */}

            <button
              type="submit"
              className="save-button"
            >
              {editingId !== null
                ? "Update Customer"
                : "Save Customer"}
            </button>

          </form>

        </div>
      )}

      {/* CUSTOMER TABLE */}

      <div className="customers-card">

        <div className="table-header">

          <h2>Customer List</h2>

          <span>
            {customers.length} customer
            {customers.length !== 1
              ? "s"
              : ""}
          </span>

        </div>

        {loading ? (
          <p className="loading">
            Loading customers...
          </p>
        ) : customers.length === 0 ? (
          <p className="empty">
            No customers found. Add your
            first customer.
          </p>
        ) : (
          <div className="table-wrapper">

            <table>

              <thead>

                <tr>
                  <th>Name</th>
                  <th>Business</th>
                  <th>Mobile</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>GST</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {customers.map(
                  (customer) => (
                    <tr key={customer.id}>

                      <td>
                        <strong>
                          {customer.name}
                        </strong>
                      </td>

                      <td>
                        {
                          customer.businessName
                        }
                      </td>

                      <td>
                        {customer.mobile}
                      </td>

                      <td>
                        {
                          customer.customerType
                        }
                      </td>

                      <td>

                        <span
                          className={`status ${customer.status.toLowerCase()}`}
                        >
                          {customer.status}
                        </span>

                      </td>

                      <td>
                        {
                          customer.gstNumber ||
                          "-"
                        }
                      </td>

                      <td>

                        
                       <div
  style={{
    display: "flex",
    gap: "8px",
  }}
>
  <button
    className="view-button"
    onClick={() =>
      setSelectedCustomer(customer)
    }
  >
    View
  </button>

  <button
    className="edit-button"
    onClick={() =>
      handleEditCustomer(customer)
    }
  >
    Edit
  </button>
</div> 

                      </td>

                    </tr>
                  )
                )}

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

export default Customers;