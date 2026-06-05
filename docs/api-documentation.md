# API Documentation

## Base URL
- Local Development: `http://localhost:5000/api`
- Production: `https://yourdomain.com/api`

## Authentication Endpoints (`/auth`)
### POST `/auth/register`
Register a new salon owner.

**Body:**
```json
{
  "name": "Owner Name",
  "email": "owner@example.com",
  "password": "securepassword123",
  "phone": "1234567890",
  "salonName": "Best Salon",
  "city": "City Name",
  "country": "Country"
}
```

### POST `/auth/login`
Login with email/password.

**Body:**
```json
{
  "email": "owner@example.com",
  "password": "securepassword123"
}
```

### POST `/auth/google`
Login with Google OAuth.

**Body:**
```json
{
  "token": "google_oauth_token"
}
```

## Super Admin Endpoints (`/admin`)
All require `SUPER_ADMIN` role.

### GET `/admin/stats`
Get dashboard statistics.

### GET `/admin/salons`
List all salons.

### PATCH `/admin/salons/:id/status`
Toggle salon active/inactive status.

### PATCH `/admin/salons/:id/features`
Update salon feature flags.

### PATCH `/admin/salons/:id/subscription`
Update salon subscription plan.

### GET `/admin/invoices`
List all invoices.

### GET `/admin/tickets`
List support tickets.

## Salon Owner Endpoints (`/owner`)
Require `SALON_OWNER` or `MANAGER` roles.

### GET `/owner/profile`
Get salon business profile.

### PATCH `/owner/profile`
Update salon business profile.

### GET `/owner/branches`
List all branches.

### POST `/owner/branches`
Create a new branch.

### PATCH `/owner/branches/:id`
Update branch details.

### DELETE `/owner/branches/:id`
Delete a branch.

### GET `/owner/services`
List all services.

### POST `/owner/services`
Create a new service.

## POS Endpoints (`/pos`)
### GET `/pos/services`
List available services/products.

### POST `/pos/orders`
Create a new order.

**Body:**
```json
{
  "branchId": "branch_object_id",
  "customerId": "customer_object_id (optional)",
  "items": [
    {
      "type": "SERVICE",
      "itemId": "service_id",
      "name": "Haircut",
      "quantity": 1,
      "price": 50,
      "discount": 0,
      "total": 50
    }
  ],
  "payment": {
    "methods": [
      { "type": "CASH", "amount": 50 }
    ]
  }
}
```

### GET `/pos/orders`
List order history.

## CRM Endpoints (`/crm`)
### GET `/crm/customers`
List all customers.

### POST `/crm/customers`
Create a new customer.

### GET `/crm/customers/:id`
Get customer details.

### PATCH `/crm/customers/:id`
Update customer details.

### GET `/crm/inventory`
List inventory items.

### POST `/crm/inventory`
Add new inventory item.

### GET `/crm/payroll`
Get payroll records.

### POST `/crm/payroll`
Create payroll entry.
