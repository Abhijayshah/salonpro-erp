# Database Schema

## Core Collections

### 1. User
```typescript
{
  _id: ObjectId,
  name: string,
  email: string,
  password?: string, // Hashed
  phone: string,
  role: "SUPER_ADMIN" | "SALON_OWNER" | "MANAGER" | "RECEPTIONIST" | "STYLIST" | "THERAPIST" | "CASHIER" | "FINANCE_ADMIN" | "SUPPORT_ADMIN" | "TECHNICAL_ADMIN",
  salonId?: ObjectId, // For salon staff/owners
  branchId?: ObjectId,
  googleId?: string,
  isEmailVerified: boolean,
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Salon (Tenant)
```typescript
{
  _id: ObjectId,
  name: string,
  ownerId: ObjectId,
  email: string,
  phone: string,
  address: {
    street: string,
    city: string,
    state: string,
    zip: string,
    country: string
  },
  subscription: {
    plan: "TRIAL" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "LIFETIME",
    startDate: Date,
    endDate: Date,
    isActive: boolean
  },
  features: {
    pos: boolean,
    crm: boolean,
    payroll: boolean,
    inventory: boolean,
    marketing: boolean,
    mobileApp: boolean,
    whatsappIntegration: boolean
  },
  whiteLabel: {
    logo: string,
    primaryColor: string,
    secondaryColor: string,
    customDomain: string
  },
  gstNumber?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. Branch
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  name: string,
  address: string,
  phone: string,
  managerId?: ObjectId,
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Service
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  branchId?: ObjectId,
  name: string,
  description: string,
  price: number,
  duration: number, // Minutes
  category: string,
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. Customer
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  name: string,
  phone: string,
  email?: string,
  birthday?: Date,
  anniversary?: Date,
  membership: {
    tier: "REGULAR" | "SILVER" | "GOLD" | "PLATINUM" | "VIP",
    startDate: Date,
    endDate?: Date
  },
  loyaltyPoints: number,
  totalSpent: number,
  visitCount: number,
  lastVisit?: Date,
  notes?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 6. Order
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  branchId: ObjectId,
  invoiceNumber: string,
  customerId?: ObjectId,
  cashierId: ObjectId,
  items: [
    {
      type: "SERVICE" | "PRODUCT",
      itemId: ObjectId,
      name: string,
      quantity: number,
      price: number,
      discount: number,
      total: number
    }
  ],
  subtotal: number,
  tax: number,
  discount: number,
  total: number,
  payment: {
    methods: [
      {
        type: "CASH" | "CARD" | "UPI" | "WALLET",
        amount: number
      }
    ],
    status: "PAID" | "PENDING" | "REFUNDED"
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 7. InventoryItem
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  branchId?: ObjectId,
  name: string,
  sku: string,
  description?: string,
  price: number,
  costPrice: number,
  quantity: number,
  minThreshold: number,
  vendor?: string,
  category?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 8. Payroll
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  branchId?: ObjectId,
  staffId: ObjectId,
  month: number,
  year: number,
  baseSalary: number,
  commission: number,
  deductions: number,
  netPay: number,
  status: "PENDING" | "PAID",
  paidAt?: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 9. Invoice
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  orderId?: ObjectId,
  invoiceNumber: string,
  amount: number,
  status: "PAID" | "PENDING" | "OVERDUE",
  dueDate?: Date,
  paidAt?: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 10. Ticket
```typescript
{
  _id: ObjectId,
  salonId: ObjectId,
  subject: string,
  description: string,
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED",
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT",
  assignedTo?: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### 11. ActivityLog
```typescript
{
  _id: ObjectId,
  userId?: ObjectId,
  salonId?: ObjectId,
  action: string,
  module: string,
  details: object,
  ipAddress?: string,
  userAgent?: string,
  createdAt: Date
}
```
