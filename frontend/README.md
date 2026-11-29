# 🎨 ReWear Frontend

This is the React-based frontend for the ReWear platform. Built with a focus on premium aesthetics, fluid animations, and high performance.

## 🎤 Presentation site (Business Communication demo)

The public pages (`/`, `/buy`, `/rent`, `/sell`, `/build-your-look`, `/upcycling`, `/how-it-works`, `/about`, `/contact`, `/checkout`) run entirely on local mock data — no backend or database needed.

- **Data:** `src/data/` (products, rentals, upcycling, styling options, site copy)
- **Business rules:** `src/lib/rewear.js` (Trust Score weights, 130% rental collateral, outfit builder)
- **Components:** `src/components/rw/`, pages in `src/pages/site/`, styles in `src/styles/rewear.css`
- **Images:** `public/images/` (Unsplash License — see `public/images/CREDITS.md`)
- **Open items:** search the code for `Placeholder` and `[Name]` (rental split basis, team names)
- **Presentation mode:** click **Present** in the nav, then use arrow keys / space; Esc exits

**Deploy to Vercel:** import the repo, set **Root Directory** to `frontend`, framework preset **Vite**. `vercel.json` already handles client-side routes.

The legacy swap-platform pages (login, dashboard, chat, admin) are still in the codebase but hidden from navigation; they require the backend in `../backend`.

## 🚀 Features
- **Modern UI**: Powered by Tailwind CSS 4 for cutting-edge styling.
- **Fluid Transitions**: Seamless page and component animations using Framer Motion.
- **Real-time Updates**: Live chat and notifications via Socket.io integration.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- **Auth Experience**: Local login/register + Google/GitHub OAuth + protected/admin routes.
- **Profile Suite**: Profile page, edit profile form, forgot password, and reset password pages.
- **Notification Center**: Bell panel + dedicated notifications page with mark read actions.
- **Chats Inbox**: WhatsApp-like chats page with avatar, last message preview, and quick open.

## 🆕 Latest Frontend Additions
- Added `ChatsPage` route and navbar chat entry for direct conversation access.
- Added `NotificationContext` and `ChatContext` for shared real-time state.
- Added `AdminSwapDetailPage` for admin moderation flow.
- Upgraded browse/dashboard/item/chat screens with loading and UX refinements.
- Improved OAuth success auth hydration and role-based redirects.

## 🛠️ Tech Stack
- **Library**: React 19
- **Bundler**: Vite
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React & React Icons
- **State Management**: Context API
- **Directives**: Socket.io-client

## 📦 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

## 📁 Structure
- `/src/components`: Atomic UI parts and complex sections.
- `/src/pages`: Main application views.
- `/src/context`: Authentication and global state providers.
- `/src/services`: API abstraction using Axios.
- `/src/assets`: Images and media resources.

---
Part of the [ReWear Project](../README.md).
