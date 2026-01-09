# NestJS TypeORM Project

A professional, scalable backend application built with **NestJS**, **TypeORM**, and **PostgreSQL**. This project features robust authentication (JWT + Refresh Token), user management, and property management systems, complete with database seeding and pagination.

## 🚀 Features

- **Authentication & Authorization**
  - User Registration & Login
  - JWT-based Authentication
  - Refresh Token Mechanism
  - Secure Password Hashing (Argon2/Bcrypt)
- **User Management**
  - Profile Management
  - CRUD Operations
- **Property Management**
  - Create, Read, Update, Delete (CRUD) Properties
  - Pagination Support
- **Database**
  - PostgreSQL Integration via TypeORM
  - Database Seeding (Factories & Seeders)
  - Entity Relationships
- **Best Practices**
  - DTO Validation (`class-validator`)
  - Modular Architecture
  - Environment Configuration

## 🛠️ Tech Stack

- **Framework:** [NestJS](https://nestjs.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [TypeORM](https://typeorm.io/)
- **Authentication:** Passport, JWT
- **Seeding:** `typeorm-extension`, `@faker-js/faker`

## 📋 Prerequisites

Before you begin, ensure you have met the following requirements:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** Database installed and running

## ⚙️ Environment Configuration

Create a `.env` file in the root directory and configure the following variables:

```env
# Application
PORT=3000

# Database Connection
# Format: postgresql://username:password@host:port/database
DB_STRING=postgresql://postgres:password@localhost:5432/nest_db

# JWT Authentication
JWT_SECRET=your_super_secret_key_here
REFRESH_JWT_SECRET=your_super_secret_refresh_key_here
```

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd nest-js-typeorm
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup Database:**
   Ensure your PostgreSQL database is running and the database specified in `DB_STRING` exists.

## ▶️ Running the Application

**Development Mode:**
```bash
npm run start:dev
```

**Production Mode:**
```bash
npm run build
npm run start:prod
```

The application will start on `http://localhost:3000` (or your configured PORT).

## 🌱 Database Seeding

Populate your database with dummy data for testing and development:

```bash
npm run seed
```

This command runs the seeders located in `src/seeding/`, creating users and properties using Faker.

## 📡 API Endpoints

### Authentication (`/auth`)

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Login user (returns Access & Refresh Token) | No |
| `POST` | `/auth/refresh` | Refresh access token | Yes (Refresh Token) |
| `POST` | `/auth/logout` | Logout user | Yes (JWT) |

### User (`/user`)

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/user` | Register a new user | No |
| `GET` | `/user` | Get all users | No |
| `GET` | `/user/profile` | Get current user profile | Yes (JWT) |
| `DELETE` | `/user/:id` | Delete a user | No |

### Property (`/property`)

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :--- |
| `POST` | `/property` | Create a new property | No |
| `GET` | `/property` | Get all properties (supports pagination) | No |
| `GET` | `/property/:id` | Get property by ID | No |
| `PUT` | `/property/:id` | Update property | No |
| `DELETE` | `/property/:id` | Delete property | No |

## 🔒 Security

- **Data Serialization**: This project uses `ClassSerializerInterceptor` globally to automatically exclude sensitive fields (like `password` and `hashedRefreshToken`) from API responses.
- **Authentication**: All protected routes require a valid JWT Access Token.
- **Password Hashing**: Passwords are hashed using `bcrypt` before being stored in the database.

## 🧪 Testing

This project includes a comprehensive test suite covering unit and end-to-end (e2e) scenarios.

### Running Tests

```bash
# Unit tests
npm run test

# End-to-End tests (covers Auth flow: Register, Login, Refresh, Logout)
npm run test:e2e

# Test coverage
npm run test:cov
```

**Note**: The E2E tests interact with the database. Ensure your PostgreSQL instance is running.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📂 Project Structure

```
src/
├── auth/           # Authentication logic (Guards, Strategies, Service)
├── entites/        # TypeORM Entities (User, Property, etc.)
├── module/         # Feature modules
│   └── property/   # Property management module
├── seeding/        # Database seeding logic & factories
├── user/           # User management module
├── utills/         # Utility functions & constants
├── app.module.ts   # Main application module
└── main.ts         # Application entry point
```

## 📄 License

This project is [UNLICENSED](LICENSE).
