import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await api.post(
      "/auth/login",
      formData
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "role",
      response.data.role
    );

    const role = response.data.role;

    // ROLE BASED REDIRECT

    if (role === "Admin" || role === "Doctor") {

      navigate("/dashboard");

    }
    else if (role === "Receptionist") {

      navigate("/patients");

    }
    else {

      navigate("/");

    }

  }
  catch (error) {

    alert("Invalid credentials");

    console.log(error);

  }
};

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h3 className="mb-4 text-center">
              Hospital Login
            </h3>

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button
                className="btn btn-primary w-100"
              >
                Login
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;