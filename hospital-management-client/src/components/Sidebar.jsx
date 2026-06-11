import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {

  const navigate = useNavigate();

  const role =
    localStorage.getItem("role");

  // LOGOUT FUNCTION

  const handleLogout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("role");

    navigate("/");

  };

  return (

    <div
      className="bg-dark text-white p-3 d-flex flex-column"
      style={{
        width: "250px",
        height: "100vh"
      }}
    >

      <div>

        <h4>Hospital HMS</h4>

        <ul className="list-unstyled mt-4">

          {/* Dashboard */}

          {(role === "Admin" ||
            role === "Doctor") && (

            <li>

              <Link
                to="/dashboard"
                className="text-white text-decoration-none"
              >
                Dashboard
              </Link>

            </li>

          )}

          {/* Patients */}

          {(role === "Admin" ||
            role === "Receptionist") && (

            <li className="mt-3">

              <Link
                to="/patients"
                className="text-white text-decoration-none"
              >
                Patients
              </Link>

            </li>

          )}

          {/* Doctors */}

          {role === "Admin" && (

            <li className="mt-3">

              <Link
                to="/doctors"
                className="text-white text-decoration-none"
              >
                Doctors
              </Link>

            </li>

          )}

          {/* Appointments */}

          {(role === "Admin" ||
            role === "Receptionist") && (

            <li className="mt-3">

              <Link
                to="/appointments"
                className="text-white text-decoration-none"
              >
                Appointments
              </Link>

            </li>

          )}

        </ul>

      </div>

      {/* LOGOUT BUTTON */}

      <div className="mt-auto">

        <button
          className="btn btn-danger w-100"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>

  );
};

export default Sidebar;