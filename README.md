<p align="center">
  <img src="./website/img/logo/cropped_circle_image.png" width="140" alt="Big Bite Logo"/>
</p>

<h1 align="center">Big Bite</h1>

<p align="center">
  <em>Gourmet Burger Restaurant Management System</em>
  <br/>
  <sub>Universidad Andrés Bello · Academic Project · 2025</sub>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-000000?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/GraphQL-000000?style=for-the-badge&logo=graphql&logoColor=white" alt="GraphQL"/>
  <img src="https://img.shields.io/badge/MongoDB-000000?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
  <img src="https://img.shields.io/badge/Bootstrap-000000?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap"/>
  <img src="https://img.shields.io/badge/Docker-000000?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
</p>

<p align="center">
  <em><b>「 Academic Prototype · Local Demo 」</b></em>
</p>

## ⟡ Overview

Big Bite is a full-stack web application designed to simulate the operations of a gourmet burger restaurant.

Independently developed as part of the Web and Mobile Development course at Universidad Andrés Bello, Chile, the project integrates a customer-facing website, an administrative dashboard, and a GraphQL API backed by MongoDB.

The repository has been restored and documented to provide a reproducible local demonstration for educational and portfolio purposes.

## ⟡ Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/screenshots/home.png" width="100%" alt="Home Page"/>
      <br/>
      <sub><b>Home Page</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/screenshots/catalog.png" width="100%" alt="Product Catalog"/>
      <br/>
      <sub><b>Product Catalog</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/screenshots/cart.png" width="100%" alt="Shopping Cart"/>
      <br/>
      <sub><b>Shopping Cart</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/screenshots/admin.png" width="100%" alt="Admin Dashboard"/>
      <br/>
      <sub><b>Admin Dashboard</b></sub>
    </td>
  </tr>
</table>

## ⟡ Features

### Customer Interface

- User registration and authentication.
- Profile and account management.
- Product catalog with category filters.
- Featured products.
- Shopping cart and order placement.
- Order history and receipt management.

### Administrative Interface

- User and customer management.
- Product and inventory management.
- Kitchen order management.
- Delivery management interface.
- Sales reporting interface.

### Backend

- GraphQL API powered by Apollo Server.
- MongoDB integration through Mongoose.
- JWT-based authentication.
- Password hashing with bcrypt.
- User roles and session management.
- Order, transaction, and receipt management.

## ⟡ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, Bootstrap 5 |
| Backend | Node.js, Express, Apollo Server |
| API | GraphQL |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Local Environment | Docker, npm |

## ⟡ Getting Started

### Prerequisites

- Git
- Node.js 22 LTS
- npm
- Docker

### 1. Clone the repository

```bash
git clone https://github.com/souln4me/BigBite.git
cd BigBite
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start MongoDB

Make sure Docker is running, then create a MongoDB container:

```bash
docker run -d \
  --name bigbite-mongo \
  -p 127.0.0.1:27017:27017 \
  -v bigbite-mongo-data:/data/db \
  mongo:7
```

Depending on your system configuration, Docker commands may require `sudo`.

The Docker volume ensures that database records persist between sessions.

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/bd-bigbite
JWT_SECRET=your_generated_secret
```

Generate a random JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Replace `your_generated_secret` with the generated value.

> [!IMPORTANT]
> Never commit your `.env` file or share your private credentials.

### 5. Initialize the demo database

```bash
npm run seed
```

The initialization script automatically creates the following demonstration data:

| Data | Quantity |
|---|---:|
| Products | 14 |
| Product categories | 5 |
| User roles | 5 |
| Demo accounts | 4 |

The script can be executed multiple times without overwriting existing records.

Product images are included in the repository. The original database has been reconstructed using demonstration data.

### 6. Start the application

```bash
npm start
```

Once the server is running, open one of the following URLs:

| Service | URL |
|---|---|
| Home Page | [localhost:8157/inicio.html](http://127.0.0.1:8157/inicio.html) |
| Product Catalog | [localhost:8157/productos.html](http://127.0.0.1:8157/productos.html) |
| Login | [localhost:8157/login.html](http://127.0.0.1:8157/login.html) |
| GraphQL API | [localhost:8157/graphql](http://127.0.0.1:8157/graphql) |

## ⟡ Demo Accounts

The initialization script creates four accounts for testing the different application interfaces.

| Account | Email |
|---|---|
| Administrator | `admin@bigbite.test` |
| Customer | `cliente@bigbite.test` |
| Kitchen | `cocina@bigbite.test` |
| Delivery | `despachos@bigbite.test` |

Random passwords are generated and displayed in the terminal when each account is created for the first time.

All demo accounts have their email addresses confirmed by default.

> [!NOTE]
> Save the generated passwords securely. Running the initialization script again will not reset existing accounts or their passwords.

## ⟡ Project Structure

```text
BigBite/
├── docs/
│   └── screenshots/  # Application screenshots
├── models/           # MongoDB data models
├── scripts/
│   └── seed.js       # Demo database initialization
├── skeleton/         # Original interface prototypes
├── website/
│   ├── admin/        # Administrative interface
│   ├── components/   # Reusable components
│   ├── css/          # Stylesheets
│   ├── img/          # Visual assets
│   └── JS/           # Frontend logic
├── .env.example      # Environment configuration template
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js         # GraphQL backend
```

## ⟡ Running Again

To restart an existing local installation, make sure Docker is running and execute:

```bash
docker start bigbite-mongo
npm start
```

To stop the application, press `Ctrl + C` in the terminal.

To stop the database container:

```bash
docker stop bigbite-mongo
```

Database changes are preserved in the Docker volume, including user profiles, products, inventory, and orders.

## ⟡ Academic Context

| | |
|---|---|
| University | Universidad Andrés Bello, Chile |
| Degree | Civil Engineering in Computer Science |
| Course | Web and Mobile Development |
| Year | 2025 |
| Project Type | Individual academic project |

## ⟡ Project Status

Big Bite is no longer under active development.

The repository is preserved for educational and portfolio purposes, reflecting the development experience acquired during the course.

This project is an academic prototype intended for local demonstration. Email confirmation and password recovery are simulated through backend console messages. It has not undergone a complete security audit and is not intended for production deployment.

<p align="center">
  ───────── ⟡ ─────────
  <br/>
  <sub>Universidad Andrés Bello · 2025</sub>
</p>
