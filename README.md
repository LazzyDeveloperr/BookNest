# BookNest

BookNest is a beautiful, aesthetic web application designed for book lovers. It serves as a personal reading tracker and library manager, helping users organize books, track reading progress, set goals, and save their favorite quotes and notes.

## Features

*   **Dashboard Overview**: Get a quick glance at your reading progress, current streak, reading time, and recent activity.
*   **My Books (Library)**: Manage your complete personal library. Filter and sort books by status (Read, Currently Reading, Want to Read). Add new books with custom cover URLs.
*   **Reading List**: Keep track of the books you plan to read next. Easy one-click option to add books to your main library.
*   **Goals & Stats**: Track your yearly reading goals with visual insights. View charts for your reading time, books read per month, and top genres.
*   **Notes & Quotes**: Save and organize your favorite highlights, notes, and quotes from the books you've read. Mark your favorites.
*   **Settings**: Manage your profile, preferences (like dark mode and reading reminders), and account settings.

## Tech Stack

*   **Frontend Framework**: [React](https://react.dev/) 19 (Hooks, Functional Components)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Routing**: [React Router](https://reactrouter.com/)
*   **Charts**: [Recharts](https://recharts.org/)
*   **Icons**: [Lucide React](https://lucide.dev/)

## State Management

The application uses standard React Context API (`AppContext`) to manage global state such as the user's book collection, reading list, quotes, and stats. It utilizes `localStorage` to persist data between sessions locally in your browser.

## Getting Started

To run this project locally, follow these steps:

1.  **Install Dependencies:**
    Make sure you have Node.js installed, then run:
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    Run the following command to start the Vite development server:
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    To create a production-ready build:
    ```bash
    npm run build
    ```

## Design Philosophy

The design of BookNest focuses on being modern, minimal, warm, and inviting. It uses soft colors (beige, cream, sage green, terracotta), rounded corners, subtle shadows, clean typography (Playfair Display for headings, Inter for body text), and plenty of white space.
