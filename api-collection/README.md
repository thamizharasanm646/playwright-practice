# E-Commerce API Collection

Production-ready Bruno API collection for an e-commerce platform.

## 🚀 Quick Start

1. **Select Environment**: Choose `staging` or `production` from the environment dropdown
2. **Run in Order**: Execute requests sequentially for proper data flow
3. **Check Console**: View detailed logs and variable updates

## 📁 Collection Structure

```
api-collection/
├── Auth/
│   └── Login.bru                    # Authenticate and get token
├── Products/
│   ├── Get Products List.bru        # Browse products with filters
│   └── Get Product Details.bru      # View single product
├── Cart/
│   ├── Add to Cart.bru              # Add items to cart
│   └── Get Cart.bru                 # View cart contents
└── Orders/
    ├── Create Order.bru             # Checkout and create order
    └── Get Order Status.bru         # Track order status
```

## 🔄 Request Flow

```
1. Login → Get auth token
2. Get Products List → Browse catalog
3. Get Product Details → Select product
4. Add to Cart → Add items
5. Get Cart → Review cart
6. Create Order → Checkout
7. Get Order Status → Track order
```

## 🔑 Key Features

### Authentication
- JWT token-based authentication
- Automatic token storage and reuse
- Token expiration handling

### Request Chaining
- Variables automatically passed between requests
- Product IDs, cart totals, order IDs flow seamlessly
- No manual copying required

### Error Handling
- Comprehensive validation checks
- Detailed error messages in console
- Pre-request validation to prevent failures

### Testing
- Response structure validation
- Business logic verification
- Performance monitoring
- Data integrity checks

### Production Features
- Idempotency keys for critical operations
- Request IDs for tracing
- Pagination support
- Rate limiting headers
- Retry logic considerations

## 🌍 Environments

### Staging
- URL: `https://api-staging.ecommerce.com/v1`
- Test user credentials included
- Safe for experimentation

### Production
- URL: `https://api.ecommerce.com/v1`
- Real user credentials required
- Use with caution

## 📊 Variables

### Environment Variables
- `baseUrl` - API base URL
- `userEmail` - Login email
- `userPassword` - Login password
- `currentPage` - Pagination page number
- `filterCategory` - Product category filter

### Runtime Variables (Auto-set)
- `authToken` - JWT authentication token
- `userId` - Current user ID
- `selectedProductId` - Selected product
- `cartTotal` - Cart total amount
- `orderId` - Created order ID
- `orderNumber` - Order tracking number

## 🧪 Testing Strategy

Each request includes:
- **Status code validation**
- **Response structure checks**
- **Business logic verification**
- **Performance assertions**
- **Data integrity tests**

## 🔒 Security

- Sensitive variables marked as secret
- No credentials in request files
- Bearer token authentication
- HTTPS only
- Idempotency for duplicate prevention

## 📝 Best Practices

1. **Always run Login first** to get authentication token
2. **Follow the request flow** for proper data chaining
3. **Check console logs** for detailed execution info
4. **Review test results** to ensure data integrity
5. **Use staging environment** for testing

## 🐛 Troubleshooting

### "Token not found" error
→ Run the Login request first

### "Product ID not found" error
→ Run Get Products List before Get Product Details

### "Cart is empty" error
→ Add items to cart before creating order

### "Order ID not found" error
→ Create an order before checking status

## 📚 Additional Resources

- API Documentation: https://docs.ecommerce.com
- Support: support@ecommerce.com
- Status Page: https://status.ecommerce.com
