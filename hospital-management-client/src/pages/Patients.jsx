import { useEffect, useState } from "react";

import api from "../api/axios";
import { toast } from "react-toastify";

import DashboardLayout
from "../layouts/DashboardLayout";

import AddPatientForm
from "../components/AddPatientForm";

const Patients = () => {

  { /* States start */}

  const [patients, setPatients] = useState([]);

  const [editingPatient, setEditingPatient] =
  useState(null);

const [editFormData, setEditFormData] =
  useState({
    fullName: "",
    gender: "",
    age: "",
    phoneNumber: "",
    address: ""
  });

  const [searchTerm, setSearchTerm] =
  useState("");

  const [loading, setLoading] =
  useState(false);

  useEffect(() => {

    fetchPatients();

  }, []);

  const [currentPage, setCurrentPage] =
  useState(1);
const patientsPerPage = 5;

  const [deleteId, setDeleteId] =
  useState(null);

  {/*states end */}

const fetchPatients = async () => {

  try {

    setLoading(true);

    const response =
      await api.get("/patient");

    setPatients(response.data);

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

    await api.delete(`/patient/${id}`);

    toast.success(
      "Patient deleted successfully"
    );

    fetchPatients();

  }
  catch (error) {

    toast.error(
      "Failed to delete patient"
    );

    console.log(error);

  }
};

  const handleEditClick = (patient) => {

  setEditingPatient(patient.id);

  setEditFormData({

    fullName: patient.fullName,
    gender: patient.gender,
    age: patient.age,
    phoneNumber: patient.phoneNumber,
    address: patient.address

  });

};

const handleEditChange = (e) => {

  setEditFormData({

    ...editFormData,

    [e.target.name]: e.target.value

  });

};

const handleUpdatePatient = async (id) => {

  try {

    await api.put(
      `/patient/${id}`,
      editFormData
    );

    toast.success(
      "Patient updated successfully"
    );

    setEditingPatient(null);

    fetchPatients();

  }
  catch (error) {

    toast.error(
      "Failed to update patient"
    );

    console.log(error);

  }

};

const filteredPatients = patients.filter(
  (patient) =>
    patient.fullName
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
);

const indexOfLastPatient =
  currentPage * patientsPerPage;

const indexOfFirstPatient =
  indexOfLastPatient - patientsPerPage;

const currentPatients =
  filteredPatients.slice(
    indexOfFirstPatient,
    indexOfLastPatient
  );

const totalPages = Math.ceil(
  filteredPatients.length / patientsPerPage
);

  return (

    <DashboardLayout>

      <div className="d-flex justify-content-between align-items-center">

        <h2>Patients</h2>


      </div>
              <div className="card p-4 shadow mt-4">

        <h4 className="mb-4">
            Add Patient
        </h4>

        <AddPatientForm
            fetchPatients={fetchPatients}
        />

        </div>
      
<div className="row mt-4">

  <div className="col-md-4">

    <input
      type="text"
      placeholder="Search patient..."
      className="form-control"
      value={searchTerm}
      onChange={(e) => {
       setSearchTerm(e.target.value);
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
            <th>Gender</th>
            <th>Age</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

        {filteredPatients.length > 0 ? (

          currentPatients.map((patient) => (

            <tr key={patient.id}>

              <td>

                {editingPatient === patient.id ? (

                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    value={editFormData.fullName}
                    onChange={handleEditChange}
                  />

                ) : (

                  patient.fullName

                )}

              </td>

              <td>

                {editingPatient === patient.id ? (

                  <input
                    type="text"
                    name="gender"
                    className="form-control"
                    value={editFormData.gender}
                    onChange={handleEditChange}
                  />

                ) : (

                  patient.gender

                )}

              </td>

              <td>

                {editingPatient === patient.id ? (

                  <input
                    type="number"
                    name="age"
                    className="form-control"
                    value={editFormData.age}
                    onChange={handleEditChange}
                  />

                ) : (

                  patient.age

                )}

              </td>

              <td>

                {editingPatient === patient.id ? (

                  <input
                    type="text"
                    name="phoneNumber"
                    className="form-control"
                    value={editFormData.phoneNumber}
                    onChange={handleEditChange}
                  />

                ) : (

                  patient.phoneNumber

                )}

              </td>

              <td>

                {editingPatient === patient.id ? (

                  <input
                    type="text"
                    name="address"
                    className="form-control"
                    value={editFormData.address}
                    onChange={handleEditChange}
                  />

                ) : (

                  patient.address

                )}

              </td>

              <td>

                {editingPatient === patient.id ? (

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      handleUpdatePatient(patient.id)
                    }
                  >
                    Save
                  </button>

                ) : (

                  <>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() =>
                        handleEditClick(patient)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        setDeleteId(patient.id)
                      }
                    >
                      Delete
                    </button>
                  </>

                )}

              </td>

            </tr>

          ))

        ) : (

          <tr>

            <td
              colSpan="6"
              className="text-center"
            >
              No patients found
            </td>

          </tr>

        )}

        </tbody>

      </table>
  )
}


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
              to delete this patient?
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

  {[...Array(totalPages)].map((_, index) => (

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

  ))}

  <button
    className="btn btn-secondary"
    disabled={currentPage === totalPages}
    onClick={() =>
      setCurrentPage(currentPage + 1)
    }
  >
    Next
  </button>

</div>

    </DashboardLayout>

  );
};

export default Patients;