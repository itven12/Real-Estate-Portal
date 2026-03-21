import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import PostPropertyPage from './pages/PostPropertyPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ChatAssistant from './components/ChatAssistant';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage API_BASE_URL={API_BASE_URL} />} />
            <Route path="/search" element={<SearchPage API_BASE_URL={API_BASE_URL} />} />
            <Route path="/property/:id" element={<PropertyDetailsPage API_BASE_URL={API_BASE_URL} />} />
            <Route path="/post" element={<PostPropertyPage API_BASE_URL={API_BASE_URL} postType = {"S"} />} />
            <Route path="/rent" element={<PostPropertyPage API_BASE_URL={API_BASE_URL} postType = {"R"} />} />
            <Route path="/admin" element={<AdminDashboardPage API_BASE_URL={API_BASE_URL} />} />
          </Routes>
        </main>
        <ChatAssistant />
        <Footer />
      </div>
    </Router>
  );
};

export default App;