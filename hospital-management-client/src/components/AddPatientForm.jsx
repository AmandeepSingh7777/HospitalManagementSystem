import { useState } from "react";

import api from "../api/axios";
import { toast } from "react-toastify";

const AddPatientForm = ({ fetchPatients }) => {

  const [formData, setFormData] = useState({

    fullName: "",
    gender: "",
    age: "",
    phoneNumber: "",
    address: ""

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

      await api.post("/patient", formData);

      // alert("Patient added successfully");
      toast.success("Patient added successfully");

      fetchPatients();

      setFormData({
        fullName: "",
        gender: "",
        age: "",
        phoneNumber: "",
        address: ""
      });

    }
    catch (error) {

      console.log(error);
      toast.error(
      "Failed to add patient"
    );

    }
  };

  return (

    <form onSubmit={handleSubmit}>

      <div className="row">

        <div className="col-md-6">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            className="form-control mb-3"
            value={formData.fullName}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-6">

        <select
          name="gender"
          className="form-control mb-3"
          value={formData.gender}
          onChange={handleChange}
        >

          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>

          <option value="Other">
            Other
          </option>

        </select>

        </div>

      </div>

      <div className="row">

        <div className="col-md-4">

          <input
            type="number"
            name="age"
            placeholder="Age"
            className="form-control mb-3"
            value={formData.age}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-4">

          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            className="form-control mb-3"
            value={formData.phoneNumber}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-4">

          <input
            type="text"
            name="address"
            placeholder="Address"
            className="form-control mb-3"
            value={formData.address}
            onChange={handleChange}
          />

        </div>

      </div>

      <button className="btn btn-success">

        Add Patient

      </button>

    </form>

  );
};

export default AddPatientForm;