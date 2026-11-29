# ReWear — Sustainable Clothing Exchange Platform

ReWear is a full-stack clothing exchange platform that encourages sustainable fashion by allowing users to list, browse, and exchange pre-owned clothing. It provides a marketplace where users can discover items, communicate with other members, and arrange exchanges.

## Features

- **Clothing Marketplace:** Create and manage clothing listings with descriptions, categories, and images.
- **Search and Filtering:** Browse and filter available clothing items.
- **User Authentication:** Register and log in using local accounts or Google and GitHub OAuth.
- **Profile Management:** View and update account information and profile images.
- **Password Recovery:** Reset forgotten passwords through email.
- **Real-Time Messaging:** Communicate with other users through Socket.io-powered chat.
- **Chat Inbox:** View conversations, profile images, and recent message previews.
- **Notifications:** Receive in-app notifications for messages, swaps, and reviews, with unread tracking.
- **Swap Management:** Manage clothing exchange interactions between users.
- **Reviews and Ratings:** Submit reviews to support trust and accountability within the community.
- **Administrative Dashboard:** Manage users, listings, and reported content.
- **Image Management:** Upload, update, and remove listing images using Cloudinary.
- **Location Support:** Convert GPS coordinates into city, state, and country information using the Nominatim OpenStreetMap API.

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| Vite | Development server and build tool |
| Tailwind CSS 4 | Styling |
| Framer Motion | UI animations |
| Axios | HTTP requests |
| React Context API | Global state management |
| Lucide React and React Icons | Icons |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modelling |
| Socket.io | Real-time communication |
| Passport.js | Authentication strategies |
| JSON Web Tokens (JWT) | Token-based authentication |
| Cloudinary | Image storage and management |
| SMTP | Email delivery |

## API Documentation

The backend API documentation is available through Postman:

[ReWear API Documentation](https://documenter.getpostman.com/view/39189509/2sBXwjwtjt)

## Getting Started

### Prerequisites

Before running the project, ensure you have:

- Node.js 20.x
- npm
- MongoDB Atlas account or a local MongoDB instance
- Cloudinary account
- SMTP credentials for email functionality
- OAuth credentials for Google and GitHub authentication

### 1. Clone the Repository

Replace `<repository-url>` with the actual Git repository URL.

```bash
git clone <repository-url>
cd ReWear
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables. The following names are illustrative; use the exact names expected by your backend code.

```env
PORT=5000

MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# OAuth credentials
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# SMTP configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_app_password
MAIL_FROM="ReWear <your_email>"
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at the local URL displayed by Vite in the terminal.

## Project Structure

```text
ReWear/
├── backend/
│   ├── config/          # Database and authentication configuration
│   ├── controllers/     # Request handlers and business logic
│   ├── models/          # Mongoose database models
│   ├── routes/          # API routes
│   └── sockets/         # Socket.io implementation
│
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Application pages
│       └── context/     # Global state management
│
├── README.md
└── LICENSE
```

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add your changes"
   ```

4. Push the branch:

   ```bash
   git push origin feature/your-feature
   ```

5. Submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
