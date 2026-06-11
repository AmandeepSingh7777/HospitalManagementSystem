import { useState } from "react";

import api from "../api/axios";

import { toast } from "react-toastify";

const AddDoctorForm = ({
  fetchDoctors
}) => {

  const [formData, setFormData] =
    useState({
      fullName: "",
      specialization: "",
      consultationFee: "",
      phoneNumber: "",
      email: ""
    });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post(
        "/doctor",
        formData
      );

      toast.success(
        "Doctor added successfully"
      );

      fetchDoctors();

      setFormData({
        fullName: "",
        specialization: "",
        consultationFee: "",
        phoneNumber: "",
        email: ""
      });

    }
    catch (error) {

      toast.error(
        "Failed to add doctor"
      );

      console.log(error);

    }
  };

  return (

    <form onSubmit={handleSubmit}>

      <div className="row">

        <div className="col-md-6">

          <input
            type="text"
            name="fullName"
            placeholder="Doctor Name"
            className="form-control mb-3"
            value={formData.fullName}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-6">

          <input
            type="text"
            name="specialization"
            placeholder="Specialization"
            className="form-control mb-3"
            value={formData.specialization}
            onChange={handleChange}
          />

        </div>

      </div>

      <div className="row">

        <div className="col-md-4">

          <input
            type="number"
            name="consultationFee"
            placeholder="Consultation Fee"
            className="form-control mb-3"
            value={formData.consultationFee}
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
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            value={formData.email}
            onChange={handleChange}
          />

        </div>

      </div>

      <button className="btn btn-success">
        Add Doctor
      </button>

    </form>

  );
};

export default AddDoctorForm;