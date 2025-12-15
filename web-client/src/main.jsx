import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AlatList from "./pages/AlatList";
import AlatCreate from "./pages/AlatCreate";
import AlatDetail from "./pages/AlatDetail";
import AlatEdit from "./pages/AlatEdit";
import LoanList from "./pages/LoanList";
import LoanCreate from "./pages/LoanCreate";
import ProtectedRoute from "./ProtectedRoute";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/alat"
        element={
          <ProtectedRoute>
            <AlatList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/alat/create"
        element={
          <ProtectedRoute>
            <AlatCreate />
          </ProtectedRoute>
        }
      />

      <Route
        path="/alat/:id"
        element={
          <ProtectedRoute>
            <AlatDetail />
          </ProtectedRoute>
        }
      />

      <Route
        path="/alat/:id/edit"
        element={
          <ProtectedRoute>
            <AlatEdit />
          </ProtectedRoute>
        }
      />

      <Route
        path="/loans"
        element={
          <ProtectedRoute>
            <LoanList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/loans/create"
        element={
          <ProtectedRoute>
            <LoanCreate />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);
