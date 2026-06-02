# My First Shopify Plugin

A simple Shopify plugin with a **Java Spring Boot** backend and **React** frontend using Shopify Polaris.

## Project Structure

```
MyFirstShopifyPlugin/
├── backend/          # Spring Boot REST API (Java 17)
│   └── src/main/java/com/shopify/plugin/
│       ├── controller/   # REST endpoints
│       ├── service/      # Business logic
│       ├── model/        # JPA entities
│       └── repository/   # Data access
└── frontend/         # React app with Shopify Polaris
    └── src/
        ├── pages/        # Dashboard, Products, Install
        ├── components/   # NavBar
        └── hooks/        # useApi hook
```

## Features

- **Product Management** — Create, read, update, delete products (CRUD)
- **Shopify OAuth Flow** — Install URL generation + callback handler
- **Dashboard** — Overview of products with stats
- **Shopify Polaris UI** — Shopify's official React component library

## Getting Started

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

API runs on `http://localhost:8080`
Swagger UI: `http://localhost:8080/swagger-ui.html`

### Frontend

```bash
cd frontend
npm install
npm start
```

App runs on `http://localhost:3000`

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/health | Health check |
| GET | /api/products | List all products |
| POST | /api/products | Create product |
| PUT | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |
| GET | /api/auth/install?shop= | Get OAuth install URL |
| GET | /api/auth/callback | OAuth callback |
| GET | /api/auth/status?shop= | Check store connection |

## Configuration

Update `backend/src/main/resources/application.properties`:

```properties
shopify.api.key=YOUR_API_KEY
shopify.api.secret=YOUR_API_SECRET
shopify.redirect-uri=https://your-domain.com/api/auth/callback
```

Get these from your [Shopify Partner Dashboard](https://partners.shopify.com).
