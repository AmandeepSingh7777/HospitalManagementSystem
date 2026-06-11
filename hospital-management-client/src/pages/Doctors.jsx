import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import DashboardLayout
from "../layouts/DashboardLayout";

import AddDoctorForm
from "../components/AddDoctorForm";

import { toast } from "react-toastify";

const Doctors = () => {

  const [doctors, setDoctors] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const doctorsPerPage = 5;

  const [editingDoctor, setEditingDoctor] =
    useState(null);

  const [editFormData, setEditFormData] =
    useState({
      fullName: "",
      specialization: "",
      consultationFee: "",
      phoneNumber: "",
      email: ""
    });

  const [deleteId, setDeleteId] =
    useState(null);

  useEffect(() => {

    fetchDoctors();

  }, []);

  const fetchDoctors = async () => {

    try {

      setLoading(true);

      const response =
        await api.get("/doctor");

      setDoctors(response.data);

    }
    catch (error) {

      console.log(error);

    }
    finally {

      setLoading(false);

    }
  };

  const handleDelete = async (id) => {

    try {

      await api.delete(`/doctor/${id}`);

      toast.success(
        "Doctor deleted successfully"
      );

      fetchDoctors();

    }
    catch (error) {

      toast.error(
        "Failed to delete doctor"
      );

      console.log(error);

    }
  };

  const handleEditClick = (doctor) => {

    setEditingDoctor(doctor.id);

    setEditFormData({

      fullName: doctor.fullName,
      specialization: doctor.specialization,
      consultationFee:
        doctor.consultationFee,
      phoneNumber: doctor.phoneNumber,
      email: doctor.email

    });

  };

  const handleEditChange = (e) => {

    setEditFormData({

      ...editFormData,

      [e.target.name]: e.target.value

    });

  };

  const handleUpdateDoctor =
    async (id) => {

      try {

        await api.put(
          `/doctor/${id}`,
          editFormData
        );

        toast.success(
          "Doctor updated successfully"
        );

        setEditingDoctor(null);

        fetchDoctors();

      }
      catch (error) {

        toast.error(
          "Failed to update doctor"
        );

        console.log(error);

      }
    };

  const filteredDoctors =
    doctors.filter((doctor) =>
      doctor.fullName
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  const indexOfLastDoctor =
    currentPage * doctorsPerPage;

  const indexOfFirstDoctor =
    indexOfLastDoctor -
    doctorsPerPage;

  const currentDoctors =
    filteredDoctors.slice(
      indexOfFirstDoctor,
      indexOfLastDoctor
    );

  const totalPages = Math.ceil(
    filteredDoctors.length /
    doctorsPerPage
  );

  return (

    <DashboardLayout>

      <div className="d-flex justify-content-between align-items-center">

        <h2>Doctors</h2>
        

      </div>
      <div className="card p-4 shadow mt-4">

  <h4 className="mb-4">
    Add Doctor
  </h4>

  <AddDoctorForm
    fetchDoctors={fetchDoctors}
  />

</div>

      <div className="row mt-4">

        <div className="col-md-4">

          <input
            type="text"
            placeholder="Search doctor..."
            className="form-control"
            value={searchTerm}
            onChange={(e) => {

              setSearchTerm(
                e.target.value
              );

              setCurrentPage(1);

            }}
          />

        </div>

      </div>

      {
        loading && (

          <div className="text-center mt-4">

            <div
              className="spinner-border"
              role="status"
            >
            </div>

          </div>

        )
      }

      {
        !loading && (

          <table className="table table-bordered mt-4">

            <thead className="table-dark">

              <tr>

                <th>Name</th>
                <th>Specialization</th>
                <th>Fee</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                currentDoctors.length > 0 ? (

                  currentDoctors.map(
                    (doctor) => (

                      <tr key={doctor.id}>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                value={
                                  editFormData.fullName
                                }
                                onChange={
                                  handleEditChange
                                }
                              />

                            ) : (

                              doctor.fullName

                            )
                          }

                        </td>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <input
                                type="text"
                                name="specialization"
                                className="form-control"
                                value={
                                  editFormData.specialization
                                }
                                onChange={
                                  handleEditChange
                                }
                              />

                            ) : (

                              doctor.specialization

                            )
                          }

                        </td>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <input
                                type="number"
                                name="consultationFee"
                                className="form-control"
                                value={
                                  editFormData.consultationFee
                                }
                                onChange={
                                  handleEditChange
                                }
                              />

                            ) : (

                              doctor.consultationFee

                            )
                          }

                        </td>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <input
                                type="text"
                                name="phoneNumber"
                                className="form-control"
                                value={
                                  editFormData.phoneNumber
                                }
                                onChange={
                                  handleEditChange
                                }
                              />

                            ) : (

                              doctor.phoneNumber

                            )
                          }

                        </td>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <input
                                type="email"
                                name="email"
                                className="form-control"
                                value={
                                  editFormData.email
                                }
                                onChange={
                                  handleEditChange
                                }
                              />

                            ) : (

                              doctor.email

                            )
                          }

                        </td>

                        <td>

                          {
                            editingDoctor
                            === doctor.id ? (

                              <button
                                className="btn btn-success btn-sm"
                                onClick={() =>
                                  handleUpdateDoctor(
                                    doctor.id
                                  )
                                }
                              >
                                Save
                              </button>

                            ) : (

                              <>

                                <button
                                  className="btn btn-primary btn-sm me-2"
                                  onClick={() =>
                                    handleEditClick(
                                      doctor
                                    )
                                  }
                                >
                                  Edit
                                </button>

                                <button
                                  className="btn btn-danger btn-sm"
                                  onClick={() =>
                                    setDeleteId(
                                      doctor.id
                                    )
                                  }
                                >
                                  Delete
                                </button>

                              </>

                            )
                          }

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="6"
                      className="text-center"
                    >
                      No doctors found
                    </td>

                  </tr>

                )
              }

            </tbody>

          </table>

        )
      }

      <div className="d-flex justify-content-center mt-4">

        <button
          className="btn btn-secondary me-2"
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage(currentPage - 1)
          }
        >
          Previous
        </button>

        {
          [...Array(totalPages)].map(
            (_, index) => (

              <button
                key={index}
                className={`btn me-2 ${
                  currentPage === index + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>

            )
          )
        }

        <button
          className="btn btn-secondary"
          disabled={
            currentPage === totalPages
          }
          onClick={() =>
            setCurrentPage(currentPage + 1)
          }
        >
          Next
        </button>

      </div>

      {
        deleteId && (

          <div
            className="modal d-block"
            tabIndex="-1"
          >

            <div className="modal-dialog">

              <div className="modal-content">

                <div className="modal-header">

                  <h5 className="modal-title">
                    Confirm Delete
                  </h5>

                </div>

                <div className="modal-body">

                  <p>
                    Are you sure you want
                    to delete this doctor?
                  </p>

                </div>

                <div className="modal-footer">

                  <button
                    className="btn btn-secondary"
                    onClick={() =>
                      setDeleteId(null)
                    }
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => {

                      handleDelete(deleteId);

                      setDeleteId(null);

                    }}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          </div>

        )
      }

    </DashboardLayout>

  );
};

export default Doctors;