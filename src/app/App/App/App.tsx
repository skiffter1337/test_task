import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LoginPage, ProductsPage } from "../../../pages";
import { AuthProvider } from "../../../shared/auth";
import { ToastProvider } from "../../../shared/ui/toast";
import { ProtectedRoute } from "../ProtectedRoute";
import { PublicOnlyRoute } from "../PublicOnlyRoute";
import styles from "./App.module.scss";

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <div className={styles.appShell}>
            <Routes>
              <Route
                path="/login"
                element={
                  <PublicOnlyRoute>
                    <LoginPage />
                  </PublicOnlyRoute>
                }
              />
              <Route
                path="/products"
                element={
                  <ProtectedRoute>
                    <ProductsPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/products" replace />} />
            </Routes>
          </div>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

