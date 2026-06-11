import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="bg-light shadow-sm p-3 d-flex justify-content-between">

      <h5>Dashboard</h5>

      <button
        className="btn btn-danger"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>

  );
};

export default Navbar;