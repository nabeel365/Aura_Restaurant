# Aura - Premium Restaurant Experience

Welcome to the digital dining experience of **Aura**, a sleek, modern, luxurious, and highly immersive website built for a high-end restaurant. This application provides a sensory and immersive experience, capturing the essence of fine dining before the guest even steps foot in the restaurant.

## Features

*   **Luxury Theme & Premium Aesthetics:** Deep dark browns, off-whites, and golden accents. Styled with sleek `Playfair Display` serif fonts for headings and `Inter` for clean body text, enhanced by elegant glassmorphism effects.
*   **Cinematic Hero Section:** Fullscreen immersive parallax background with a warm ambience and sleek entry animations.
*   **Story-Based Menu Carousel:** An interactive, animated carousel showcasing exquisite dishes (like Truffle-Glazed Filet Mignon, Pan-Seared Hokkaido Scallops, Butter-Poached Lobster, and more). Each dish includes its origin story, key ingredients, and wine pairing suggestions.
*   **AI Food Recommender ("Digital Sommelier"):** An interactive, multi-step widget where users pick their mood and dietary preferences to receive a tailored dish recommendation.
*   **Smart Reservation System:** A modern booking interface indicating real-time availability. Users can select dates, times, party sizes, and table preferences, resulting in a sleek "Table Confirmed" ticket.
*   **Seamless E-Commerce & Checkout:** 
    *   Global Cart Drawer managing added items, quantities, and dynamic total pricing.
    *   Smooth, multi-step checkout flow (Cart -> Delivery & Payment Details -> Order Confirmation).
*   **Newsletter Subscription:** A sleek, fully functional footer signup form.
*   **Smooth Animations:** Powered by Framer Motion, providing polished micro-interactions and entry animations across the entire platform.

## Tech Stack

*   **Frontend Framework:** Next.js (App Router)
*   **UI Library:** React
*   **Styling:** Tailwind CSS (with custom Glassmorphism utilities)
*   **Animations:** Framer Motion
*   **Icons:** Lucide React
*   **State Management:** React Context API (CartProvider)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

*   `src/app/page.tsx`: The main landing page assembling all components.
*   `src/app/globals.css`: Contains custom theme variables and utility classes (like `.glass`).
*   `src/components/`:
    *   `Navbar.tsx`: Sticky navigation bar with the interactive sliding Cart Drawer and Checkout flow.
    *   `Hero.tsx`: The cinematic landing section.
    *   `StoryMenu.tsx`: The interactive dish carousel with "Add to Cart" functionality.
    *   `AIRecommender.tsx`: The step-by-step dish recommendation flow.
    *   `Reservations.tsx`: The smart table booking interface.
    *   `Footer.tsx`: Contact information, hours, and newsletter signup.
*   `src/context/CartContext.tsx`: Global state management for the shopping cart and checkout drawer.
*   `public/images/`: Contains the high-quality AI-generated culinary images used throughout the site.
