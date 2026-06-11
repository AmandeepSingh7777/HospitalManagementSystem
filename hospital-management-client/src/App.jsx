import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";

import RoleProtected from "./components/RoleProtected";
import ProtectedRoute from "./auth/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>

              <RoleProtected
                allowedRoles={[
                  "Admin",
                  "Doctor"
                ]}
              >

                <Dashboard />

              </RoleProtected>

            </ProtectedRoute>
          }
        />

        {/* PATIENTS */}

        <Route
          path="/patients"
          element={
            <ProtectedRoute>

              <RoleProtected
                allowedRoles={[
                  "Admin",
                  "Receptionist"
                ]}
              >

                <Patients />

              </RoleProtected>

            </ProtectedRoute>
          }
        />

        {/* DOCTORS */}

        <Route
          path="/doctors"
          element={
            <ProtectedRoute>

              <RoleProtected
                allowedRoles={[
                  "Admin"
                ]}
              >

                <Doctors />

              </RoleProtected>

            </ProtectedRoute>
          }
        />

        {/* APPOINTMENTS */}

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>

              <RoleProtected
                allowedRoles={[
                  "Admin",
                  "Receptionist"
                ]}
              >

                <Appointments />

              </RoleProtected>

            </ProtectedRoute>
          }
        />

        {/* INVALID ROUTE */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;