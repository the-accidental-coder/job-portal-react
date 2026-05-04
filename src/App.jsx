import { useState } from 'react'
// import './App.css'
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./auth/AuthContext";
import Navbar from "./components/Navbar";
import { BrowserRouter } from "react-router-dom";



function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
