# Mini ERP CRM System

A full-stack ERP (Enterprise Resource Planning) and CRM (Customer Relationship Management) system developed using React, TypeScript, Express, Prisma, and PostgreSQL.

This application helps businesses manage customers, products, inventory, stock movements, and sales challans from a centralized dashboard.

---

# Features

## Authentication & Security

- JWT Authentication
- Protected Routes
- User Login
- Secure API Access

---

## Customer Management

- Add New Customers
- Update Customer Details
- View Customer Information
- Search Customers
- Follow-Up Date Management
- Customer Notes & Remarks
- Customer Type (Retail / Wholesale)
- Customer Status Tracking

---

## Product Management

- Add Products
- Update Products
- Product SKU Management
- Current Stock Tracking
- Minimum Stock Tracking
- Product Listing

---

## Inventory Management

- Stock IN Operations
- Stock OUT Operations
- Automatic Stock Updates
- Inventory Tracking
- Real-Time Stock Monitoring

---

## Stock Movement Tracking

- Record Stock Movements
- Movement Type (IN / OUT)
- Quantity Tracking
- Reason Tracking
- Timestamp Recording
- Product Association

---

## Sales Challan Management

- Create Challans
- Auto Challan Number Generation
- Customer Selection
- Multiple Product Selection
- Quantity Management
- Stock Validation
- Automatic Stock Deduction
- Challan Status Tracking
- Challan History

---

## Dashboard

- Total Customers
- Total Products
- Total Challans
- Low Stock Alerts
- Recent Challans
- ERP Overview Statistics

---

## Responsive UI

- Mobile Friendly
- Tablet Friendly
- Desktop Friendly
- Modern ERP Dashboard Layout

---

# Tech Stack

## Frontend

- React
- TypeScript
- React Router DOM
- Axios
- CSS

## Backend

- Node.js
- Express.js
- TypeScript
- JWT Authentication

## Database

- PostgreSQL
- Prisma ORM

---

# Project Structure

```bash
mini-erp-crm/

├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── app.ts
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   └── package.json
│
└── README.md
```

---

# Database Modules

## User

- Authentication
- Authorization

## Customer

- Name
- Mobile
- Email
- Business Name
- GST Number
- Address
- Status
- Customer Type
- Follow-Up Date
- Notes

## Product

- Product Name
- SKU
- Current Stock
- Minimum Stock

## Stock Movement

- Product
- Quantity
- Movement Type
- Reason
- Timestamp

## Challan

- Challan Number
- Customer
- Products
- Quantity
- Status
- Creation Date

---

# Installation Guide

## Clone Repository

```bash
git clone https://github.com/your-username/mini-erp-crm.git
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/minierp"
JWT_SECRET="your_secret_key"
PORT=5000
```

Run migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start backend:

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Start frontend:

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# API Endpoints

## Authentication

```http
POST /auth/login
```

---

## Customers

```http
GET    /customers
POST   /customers
GET    /customers/:id
PUT    /customers/:id
```

---

## Products

```http
GET    /products
POST   /products
GET    /products/:id
PUT    /products/:id
```

---

## Inventory

```http
POST   /stock-movements
GET    /stock-movements
```

---

## Challans

```http
GET    /challans
POST   /challans
GET    /challans/:id
```

---

# Demo Workflow

1. Login to the system
2. Create a Customer
3. Add a Product
4. Add Stock (Stock IN)
5. Create a Challan
6. Select Customer & Products
7. Confirm Challan
8. Stock Automatically Reduces
9. View Dashboard Statistics
10. Monitor Low Stock Alerts

---

# Future Enhancements

- Role-Based Access Control
- PDF Challan Generation
- Reports & Analytics
- Email Notifications
- Export to Excel
- Deployment on Cloud

---

# Developed For

Mini ERP CRM Assessment Project

Built using React, TypeScript, Express, Prisma, and PostgreSQL.
