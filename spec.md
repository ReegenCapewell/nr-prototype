Here is the finalized, comprehensive Technical Specification, written from the ground up. It incorporates all of your detailed layout requirements, the fix for the deprecated Unsplash API, and the specific instruction for the AI to generate simplified inline versions of the shadcn components. 

You can copy and paste this entire block directly to your AI developer of choice to generate the complete code.

***

**System Prompt:**
You are an expert React frontend developer specializing in Vite, Tailwind CSS, and Framer Motion. I am providing you with a Technical Specification for a single-page application prototype. Please read the spec carefully and generate the complete, functioning React code. 

Include all necessary mock data in a separate `data.ts` file, provide the `App.tsx` containing the routing, and create the individual page components. Because I cannot run CLI commands in this environment, **do not tell me to install shadcn/ui components via terminal**. Instead, you must write simplified, fully functional inline versions of the requested shadcn/ui components using React and Tailwind CSS. Ensure all aspect ratios, default states, and specific responsive behaviors are implemented exactly as requested.

# Technical Specification: The Nonsense Realm - Website Prototype

## 1. Project Overview
**Name:** The Nonsense Realm
**Project Type:** Frontend Website Prototype (Single Page Application via React routing)
**Purpose:** A high-fidelity, interactive visual prototype to demonstrate the layout, aesthetic, and user flow for a digital monthly magazine. Backend functionality is not required; mock data will be used.
**Tech Stack Required:** 
*   **React** (Vite recommended for setup)
*   **Tailwind CSS** (for utility-first styling)
*   **Framer Motion** (for page transitions and engaging UI animations)
*   **Lucide React** (standard icon library)
*   **React Router DOM** (for navigating between the 4 pages)

## 2. Design System & Theming
The prototype utilizes colors extracted directly from the brand logo to create a cohesive identity. The theme should feel slightly magical/fantastical but remain clean and highly legible for reading.

*   **Color Palette (Tailwind Custom Config):**
    *   **Primary (Dragon Teal):** `#1CA3C4` (Use for primary buttons, active links, accents).
    *   **Secondary (Orbit Purple):** `#4A1D88` (Use for secondary buttons, headers, footer background).
    *   **Background:** Very light, subtle lavender/gray (`#F8F7FA`) to keep the "realm" theme without being pure white.
    *   **Text:** Dark Slate (`#1E293B`) for body text, almost black for high readability.
*   **Typography:**
    *   **Headings:** *Playfair Display* (via Google Fonts) to lean into the classic, fantastical "realm" aesthetic.
    *   **Body:** *Inter* (via Google Fonts) for high modern readability in long-form text.
*   **Motion Guidelines (Framer Motion):**
    *   **Page Loads:** Soft fade-in and slight upward translation (`y: 20` to `y: 0`, `opacity: 0` to `opacity: 1`).
    *   **Hover States:** Cards and interactive elements should scale slightly (`scale: 1.02`) to feel tactile.

## 3. Required UI Components (Custom shadcn Alternatives)
Instead of using the shadcn CLI, you must provide custom, simplified inline code for the following UI components using pure React, Tailwind CSS, and Framer Motion (where applicable for transitions):
*   `Button`
*   `Card` (Include modular sub-components like Header, Title, Content, Footer)
*   `Dialog` (Modal overlay required for the Volumes Reader)
*   `Switch` or `Tabs` (Required for the Reader layout toggle)
*   `Avatar` (Circular image container)
*   `Badge` (Small pill-shaped text tag)
*   `Sheet` (Slide-out side menu for mobile navigation)

## 4. Page Specifications & Layouts

### Global Components
*   **Navigation Bar:** Fixed top. Client logo on the left (`/assets/logo.png`), navigation links on the right. Smooth underline animation on hover. Hamburger menu via the custom `Sheet` component for mobile.
*   **Footer:** Simple footer with copyright info ("© 2024 The Nonsense Realm"), social placeholders, and a subtle Orbit Purple background.

### Page 1: Home (`/`)
*   **Hero Section:** Large text ("Welcome to The Nonsense Realm"). Include a subtle floating animation (Framer Motion `y` keyframes) on a graphic/header to evoke a magical feel.
*   **Quick Links:** Two side-by-side cards below the hero—highlighting the "Latest Volume" and a "Featured Spotlight". Staggered fade-in on load.

### Page 2: Meet the Team (`/team`)
*   **Layout:** Responsive Grid (1 col mobile, 2 tablet, 3 desktop). Staggered entrance via Framer Motion.
*   **Cards:** Use the custom `Card`. Top center: `Avatar` (must use `aspect-square` and `object-cover`), followed by Name, Role (`Badge`), and a short bio.

### Page 3: Volumes (`/volumes`)
*   **Layout:** Grid of magazine covers. Covers must look like physical/digital books with a drop shadow. **Crucial:** Cover images must use `aspect-[2/3]` and `object-cover`.
*   **Hover:** Lift cover slightly (`translate-y-[-5px]`) and increase shadow.
*   **Interaction & The Reader:** Clicking a cover opens the custom `Dialog`.
    *   **Default State:** Opens in "Magazine Mode" on Desktop, but forces "Article Mode" on Mobile.
    *   **Dual Reading Modes (Toggleable via Header Switch/Tabs):**
        1.  **Magazine Mode:** CSS layout mimicking a two-page spread (side-by-side columns).
        2.  **Article Mode:** Standard vertical-scrolling layout with interspersed images.

### Page 4: Reviews & Spotlights (`/reviews`)
*   **Layout:** Vertical list or masonry grid of posts.
*   **Cards:** Use the custom `Card`. Include a `Badge` colored dynamically (Dragon Teal for Spotlights, Orbit Purple for Reviews).
*   **Image:** Left-aligned thumbnail of the book cover. **Crucial:** Thumbnails must use `aspect-square` and `object-cover`. Text excerpt on the right.

## 5. Mock Data Requirements (`data.ts`)
Generate the exact following quantities of realistic-sounding mock data. For images, **use working image placeholder services like `picsum.photos` or specific `images.unsplash.com/photo-[id]` URLs. Do not use `source.unsplash.com` as it is deprecated.** Ensure themes visually match *fantasy, magic, dragons, mythical, books, library*.

*   **`teamMembers` (Generate exactly 4):**
    *   Schema: `[{ id, name, role, bio, imageUrl }]`
*   **`blogPosts` (Generate exactly 8):**
    *   Schema: `[{ id, type: 'Review' | 'Spotlight', title, author, bookCoverUrl, excerpt, date }]`
*   **`volumes` (Generate exactly 6):**
    *   Schema: `[{ id, title, issueNumber, coverImageUrl, publishDate, mockContent }]`
    *   **Crucial `mockContent` Structure:** Format `mockContent` as an **array of strings**, where each string represents a paragraph or page of text. This is required so the React component can easily map over the text and split it into the two-column Magazine layout.

## 6. Implementation Instructions for Developer

1.  **Setup:** Scaffold Vite/React/TypeScript. Assume standard dependencies are available (Tailwind, framer-motion, lucide-react, react-router-dom). 
2.  **Fonts:** Import *Playfair Display* and *Inter* from Google Fonts and map them in your generated `tailwind.config.js`.
3.  **UI Components:** Build the simplified inline UI components (Button, Card, Dialog, etc.) in a `components/ui` folder (or inline them intelligently) to simulate a shadcn/ui environment.
4.  **Data:** Create the `data.ts` file first based on Section 5.
5.  **Routing:** Set up `Layout.tsx` (Navbar + Footer + `<Outlet />`) and the React Router configuration in `App.tsx`.
6.  **Build:** Implement the pages, strictly enforcing the aspect ratios (`aspect-[2/3]`, `aspect-square`) so placeholder images do not break the UI grid.
7.  **Polish:** Ensure mobile responsiveness is flawless.