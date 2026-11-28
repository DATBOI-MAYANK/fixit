# FixIt – Local Service Booking Platform

 FixIt is a service-booking platform designed to connect customers with trusted local service providers. It allows customers to discover professionals, request services, and manage their bookings through a single platform.

The platform aims to make finding and booking reliable local services simple, convenient, and accessible.

> **Project Status: Under Development** 🚧

## ✨ Key Features

- **User Authentication:** Registration and login with secure authentication.
- **Email Verification:** OTP-based email verification.
- **Phone Verification:** Phone number verification workflow (in development).
- **Customer & Worker Roles:** Separate experiences for customers and service providers.
- **Service Discovery:** Find professionals across different service categories.
- **Booking Management:** Request services and manage booking activities.
- **Profile Management:** Maintain customer and service provider profiles.

## 🔄 How It Works

1. **Register:** Users create an account on FixIt.
2. **Login:** Users authenticate using their credentials.
3. **Verify Account:** Users verify their email and phone number.
4. **Complete Profile:** Users provide the required personal and profile information.
5. **Discover Services:** Customers browse available services and professionals.
6. **Book a Service:** Customers submit a service request with the necessary details.
7. **Manage Booking:** Customers and workers can manage their booking activities.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt
- Nodemailer

## 📁 Project Structure

```
FixIt/
├── client/          # React frontend
│   ├── src/
│   └── package.json
│
├── server/          # Node.js backend
│   ├── src/
│   └── package.json
│
└── readme.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js
- MongoDB
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/Ranjan042/fixit.git
cd fixit
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd server
npm install
npm run dev
```

### 4. Environment Variables

Create a `.env` file inside the `server` directory.

Configure the required environment variables according to your local setup.

```env
MONGO_URI=""

ACCESS_TOKEN_SECRET=""
ACCESS_TOKEN_EXPIRY=""

REFRESH_TOKEN_SECRET=""
REFRESH_TOKEN_EXPIRY=""

NODE_ENV=""

GOOGLE_CLIENT_ID=""

GOOGLE_CLIENT_SECRET=""
GOOGLE_REFRESH_TOKEN=""
GOOGLE_ACCESS_TOKEN=""
GOOGLE_EMAIL_USER=""
```

Never commit your actual credentials or `.env` files to GitHub.

## 🤝 Contributing

FixIt is an evolving project, and contributions are welcome!

You can contribute by:

- Reporting bugs and suggesting improvements.
- Improving the user interface and user experience.
- Adding new service categories.
- Improving authentication and security.
- Developing customer and worker features.
- Optimizing backend APIs.
- Improving booking and service management workflows.

### Contribution Steps

1. Fork this repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit and push your changes.
5. Open a Pull Request describing your contribution.

```bash
git checkout -b feature/your-feature
git add .
git commit -m "Add: your feature"
git push origin feature/your-feature
```

## 📌 Development Status

FixIt is actively under development. Features, workflows, and architecture may change as development progresses.

Some features are still being implemented and may not be fully functional yet.

