
import { useState, type ReactNode } from "react";
import { Grommet } from "grommet";

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

// Custom components
import Header from "./components/Header/Header";
import PageLayout from "./components/PageLayout/PageLayout";

// Actual application pages
import Login from "./pages/Login";
import Home from "./pages/Home";
import GreenLakeIntelligence from "./pages/GreenLakeIntelligence";
import Solutions from "./pages/Solutions";
import { hpe } from "grommet-theme-hpe";
import DeviceOnboarding from "./pages/DeviceOnBoarding";
import {
  NotificationProvider,
} from "./components/Notification/NotificationContext";

interface ProtectedLayoutProps {
  children: ReactNode;
  onLogout: () => void;
}

const ProtectedLayout = ({
  children,
  onLogout,
}: ProtectedLayoutProps) => {
  return (
    <PageLayout>
      <Header onLogout={onLogout} />
      {children}
    </PageLayout>
  );
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  const handleLogin = (
    email: string,
    password: string
  ): boolean => {
    if (!email.trim() || !password.trim()) {
      return false;
    }

    localStorage.setItem("isAuthenticated", "true");
    setIsAuthenticated(true);

    return true;
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  return (
     <Grommet theme={hpe} full>
       <NotificationProvider>
      <BrowserRouter>
        <Routes>

          {/* Login */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/" replace />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />

          {/* Home */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <ProtectedLayout onLogout={handleLogout}>
                  <Home />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Solutions */}
          <Route
            path="/solutions"
            element={
              isAuthenticated ? (
                <ProtectedLayout onLogout={handleLogout}>
                  <Solutions />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Services */}
          <Route
            path="/services"
            element={
              isAuthenticated ? (
                <ProtectedLayout onLogout={handleLogout}>
                  <Home />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* GreenLake Intelligence */}
          <Route
            path="/services/intelligence"
            element={
              isAuthenticated ? (
                <ProtectedLayout onLogout={handleLogout}>
                  <GreenLakeIntelligence />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Device Onboarding */}
          <Route
            path="/devices/onboarding"
            element={
              isAuthenticated ? (
                <ProtectedLayout onLogout={handleLogout}>
                  <DeviceOnboarding />
                </ProtectedLayout>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Unknown routes */}
          <Route
            path="*"
            element={
              <Navigate
                to={isAuthenticated ? "/" : "/login"}
                replace
              />
            }
          />

        </Routes>
      </BrowserRouter>
      </NotificationProvider>
    </Grommet>
  );
}

export default App;
