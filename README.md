# Cartiva – E-commerce Product Listing Application

Cartiva is a responsive e-commerce product listing application built with Next.js and Tailwind CSS. It allows users to explore products, search and filter listings, view product details, and manage their shopping cart.

## 🌐 Live Demo

[Visit Cartiva](https://cartiva-two.vercel.app/)

## ✨ Features

- **Product Listing:** Browse products displayed in a responsive grid.
- **Search:** Search products by name, brand, or category.
- **Category Filtering:** Filter products based on their categories.
- **Price Filtering:** Filter products according to different price ranges.
- **URL-Based Filtering:** Search and filter selections are reflected in the URL.
- **Product Details:** View individual product information, images, ratings, and prices.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Cart Persistence:** Cart data is stored in localStorage and remains available after refreshing the page.
- **Order Summary:** View subtotal, delivery charges, and total amount.
- **Responsive Design:** Interface adapts to desktop, tablet, and mobile screens.

## 🛠️ Tech Stack

- **Next.js** – React framework and application routing.
- **React.js** – Component-based user interface.
- **Tailwind CSS** – Styling and responsive layouts.
- **JavaScript** – Application logic.
- **Context API** – Global shopping cart state management.
- **localStorage** – Persistent cart data.
- **Lucide React** – UI icons.
- **React Icons** – Social media icons.
- **Unsplash** – Product images.
- **Vercel** – Deployment and hosting.

## 📁 Project Structure

```text
src/
├── app/
│   ├── cart/
│   │   └── page.js
│   ├── item/
│   │   └── [id]/
│   │       └── page.jsx
│   ├── HomePageContent.jsx
│   ├── page.js
│   ├── layout.js
│   └── globals.css
│
├── components/
│   ├── cart/
│   │   ├── CartItem.jsx
│   │   └── CartSummary.jsx
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── SearchBar.jsx
│   └── products/
│       ├── ProductCard.jsx
│       ├── ProductGrid.jsx
│       └── ProductFilters.jsx
│
├── context/
│   └── CartContext.jsx
│
├── data/
|   └── products.js

```

## 🚀 Getting Started

Follow these steps to run Cartiva locally.

### Prerequisites

- Node.js installed on your system.
- npm package manager.

### 1. Clone the repository

```bash
git clone https://github.com/ujjawal2301/cartiva.git
```

### 2. Navigate to the project directory

```bash
cd cartiva
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000] in your browser to view the application.

### 5. Create a production build

```bash
npm run build
```

## 📌 Note

Cartiva currently uses local product data and browser localStorage for shopping cart management. It does not include a backend, payment gateway, or functional checkout integration.

## 👨‍💻 Author

**Ujjawal**

