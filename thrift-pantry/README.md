# 🛒 ThriftPantry - Food Surplus Marketplace

ThriftPantry is a modern web application that connects consumers with local restaurants and stores offering surplus food at discounted prices. Save food, save money, and save the planet! 🌍

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

## ✨ Features

### For Customers
- 🔍 **Browse Stores** - Discover local restaurants and stores with surplus food
- 🗺️ **Interactive Map** - View store locations on an interactive map
- 🎯 **Smart Search** - Filter by cuisine, distance, and price
- 💰 **Great Deals** - Save up to 70% on quality food
- 📦 **Easy Reservations** - Reserve bags with a few clicks
- 📱 **Responsive Design** - Works beautifully on mobile and desktop

### For Businesses
- 📊 **Dashboard** - Manage your surplus food listings
- ➕ **Create Listings** - Post surplus food bags easily
- 💼 **Track Reservations** - Monitor customer reservations
- 📈 **Analytics** - View sales statistics and revenue

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd thrift-pantry
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure your API endpoint:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📦 Tech Stack

### Core
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Router** - Navigation

### UI & Styling
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Beautiful icons
- **React Toastify** - Toast notifications

### Data & State
- **Context API** - State management
- **Axios** - HTTP client
- **LocalStorage** - Token persistence

### Maps & Location
- **React Leaflet** - Interactive maps
- **OpenStreetMap** - Map tiles

### Utils
- **date-fns** - Date formatting

## 🏗️ Project Structure

```
thrift-pantry/
├── src/
│   ├── api/              # API client and endpoints
│   │   ├── client.ts     # Axios configuration
│   │   ├── auth.ts       # Authentication API
│   │   ├── bags.ts       # Bags API
│   │   ├── stores.ts     # Stores API
│   │   └── reservations.ts
│   ├── components/       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Select.tsx
│   │   ├── Loading.tsx
│   │   ├── Modal.tsx
│   │   ├── Header.tsx
│   │   ├── StoreCard.tsx
│   │   ├── BagCard.tsx
│   │   ├── MapView.tsx
│   │   └── ProtectedRoute.tsx
│   ├── contexts/         # React contexts
│   │   └── AuthContext.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── BagDetails.tsx
│   │   ├── Profile.tsx
│   │   └── BusinessDashboard.tsx
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── utils/            # Utility functions
│   │   ├── validation.ts
│   │   ├── formatters.ts
│   │   └── mockData.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── tailwind.config.js    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── package.json          # Dependencies
```

## 🎨 Design System

### Colors
- **Primary Green**: `#22c55e` - Sustainability and freshness
- **Secondary Red**: `#ef4444` - Urgency and discounts
- **Gray Scale**: Modern neutral palette

### Typography
- **Font Family**: Inter (Google Fonts)
- **Font Weights**: 300, 400, 500, 600, 700

### Components
All components follow a consistent design pattern with variants:
- **Button**: primary, secondary, outline, danger, ghost
- **Card**: default, elevated, outlined
- **Input**: with icons, error states, helper text

## 📱 Pages

### Public Pages
1. **Home** (`/`)
   - Store listings with map view
   - Search and filter functionality
   - Available food bags

2. **Login** (`/login`)
   - Email/password authentication
   - Demo credentials provided

3. **Register** (`/register`)
   - Account creation
   - Role selection (Customer/Business)

4. **Bag Details** (`/bag/:id`)
   - Detailed bag information
   - Store location map
   - Reservation functionality

### Protected Pages

#### Customer Pages
5. **Profile** (`/profile`)
   - User information
   - Reservation history
   - Statistics

#### Business Pages
6. **Business Dashboard** (`/dashboard`)
   - Create/manage bag listings
   - View reservations
   - Analytics

## 🔐 Authentication

The app uses JWT-based authentication with Context API:

```typescript
// Login
const { login } = useAuth();
await login(authResponse);

// Logout
const { logout } = useAuth();
logout();

// Check authentication
const { isAuthenticated, user } = useAuth();
```

## 🧪 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Mock Data
The app includes mock data for development:
- Sample stores with locations
- Sample food bags
- Sample reservations

To connect to a real backend, update the API base URL in `.env`.

## 🌐 API Integration

The app expects a REST API with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Stores
- `GET /api/stores` - List stores
- `GET /api/stores/:id` - Get store details
- `GET /api/stores/nearby` - Get nearby stores

### Bags
- `GET /api/bags` - List bags
- `GET /api/bags/:id` - Get bag details
- `POST /api/bags` - Create bag (business only)
- `PUT /api/bags/:id` - Update bag
- `DELETE /api/bags/:id` - Delete bag

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations/user` - Get user reservations
- `GET /api/reservations/business` - Get business reservations

## 📝 Environment Variables

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ThriftPantry
VITE_APP_VERSION=1.0.0
```

## 🎯 Best Practices

- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ Responsive design (mobile-first)
- ✅ Accessible UI (ARIA labels)
- ✅ Error handling
- ✅ Loading states
- ✅ Form validation
- ✅ Protected routes
- ✅ Clean code structure

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Images from [Unsplash](https://unsplash.com/)
- Maps by [OpenStreetMap](https://www.openstreetmap.org/)

---

Built with ❤️ for a sustainable future 🌱

