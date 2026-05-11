# Product Analytics API — Backend

RESTful API built with **Node.js**, **Express**, and **PostgreSQL**.

---

## Tech Stack
| Layer        | Library              |
|-------------|----------------------|
| Runtime      | Node.js 18+          |
| Framework    | Express 4            |
| Database     | PostgreSQL 14+       |
| DB client    | Prisma + @prisma/client |
| File parsing | xlsx                 |
| Uploads      | multer               |
| Validation   | express-validator    |
| Security     | helmet, cors         |
| Dev server   | nodemon              |

---

## Folder Structure
```
backend/
├── migrations/
│   └── 001_create_products.sql   # DB schema
├── src/
│   ├── config/
│   │   └── database.js           # pg connection pool
│   ├── controllers/              # HTTP ↔ service mapping (thin)
│   ├── db/
│   │   └── migrate.js            # migration runner
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── upload.js             # multer config
│   │   └── validate.js           # express-validator helper
│   ├── routes/                   # Express routers
│   ├── services/                 # Business logic & SQL
│   │   ├── analyticsService.js
│   │   ├── importService.js
│   │   └── productService.js
│   ├── utils/
│   │   ├── parseHelpers.js       # Excel row → DB shape
│   │   └── responseHelper.js     # Consistent JSON envelope
│   └── app.js                    # Entry point
├── .env.example
└── package.json
```

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your DB credentials
```

### 3. Create the database
```sql
-- In psql or pgAdmin
CREATE DATABASE product_analytics;
```

### 4. Run Prisma code generation
```bash
npm run prisma:generate
```

### 5. Apply database migrations
```bash
npm run migrate
```

### 6. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs at **http://localhost:5000**

---

## API Reference

### Health
| Method | Endpoint  | Description  |
|--------|-----------|--------------|
| GET    | /health   | Health check |

### Products
| Method | Endpoint               | Description                        |
|--------|------------------------|------------------------------------|
| GET    | /api/products          | List products (paginated, filtered) |
| GET    | /api/products/:id      | Get single product                 |
| GET    | /api/products/categories | Get distinct categories          |
| POST   | /api/products/import   | Upload CSV/Excel (multipart/form-data, field: `file`) |

#### Query parameters for `GET /api/products`
| Param      | Type   | Description                       |
|------------|--------|-----------------------------------|
| page       | int    | Page number (default: 1)          |
| limit      | int    | Results per page (default: 20, max: 100) |
| category   | string | Filter by category (partial match) |
| minRating  | float  | Minimum rating filter             |
| maxRating  | float  | Maximum rating filter             |
| search     | string | Search product name or review title |

### Analytics
| Method | Endpoint                              | Description                      |
|--------|---------------------------------------|----------------------------------|
| GET    | /api/analytics/summary                | KPI summary (totals, averages)   |
| GET    | /api/analytics/products-per-category  | Product count per category       |
| GET    | /api/analytics/top-reviewed           | Top N most-reviewed products     |
| GET    | /api/analytics/discount-distribution  | Histogram buckets for discounts  |
| GET    | /api/analytics/avg-rating-per-category| Avg rating per category          |

---

## Response Envelope
All responses follow a consistent shape:
```json
{
  "success": true,
  "data": { ... },
  "pagination": { "total": 1465, "page": 1, "limit": 20, "totalPages": 74 }
}
```

---

## Design Principles Applied
- **SOLID**: Each service/controller has a single responsibility
- **DRY**: `responseHelper`, `parseHelpers`, `addChartCases` eliminate duplication
- **KISS**: No ORMs – plain SQL for clarity and performance
- **Dependency Inversion**: Controllers depend on service interfaces, not concrete DB calls
