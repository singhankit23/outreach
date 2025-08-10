// src/App.js
import React from 'react';
import Header from './components/Header';
import TenderList from './components/TenderList';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar />
        <main className="content">
          <h1 className="tender-title">Tenders</h1>
          <TenderList />
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;