/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import MyBooks from "./pages/MyBooks";
import ReadingList from "./pages/ReadingList";
import BookDetails from "./pages/BookDetails";
import GoalsStats from "./pages/GoalsStats";
import NotesQuotes from "./pages/NotesQuotes";
import Settings from "./pages/Settings";
import { AppProvider } from "./context/AppContext";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books" element={<MyBooks />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/reading-list" element={<ReadingList />} />
            <Route path="/stats" element={<GoalsStats />} />
            <Route path="/notes" element={<NotesQuotes />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

