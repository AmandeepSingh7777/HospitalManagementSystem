import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import DashboardLayout
from "../layouts/DashboardLayout";

import AddAppointmentForm
from "../components/AddAppointmentForm";

import { toast } from "react-toastify";

const Appointments = () => {

  const [appointments,
    setAppointments] = useState([]);

  const [loading,
    setLoading] = useState(false);

  const [deleteId,
    setDeleteId] = useState(null);

  useEffect(() => {

    fetchAppointments();

  }, []);

  const fetchAppointments =
    async () => {

      try {

        setLoading(true);

        const response =
          await api.get(
            "/appointment"
          );

        setAppointments(
          response.data
        );

      }
      catch (error) {

        console.log(error);

      }
      finally {

        setLoading(false);

      }

    };

  const handleDelete =
    async (id) => {

      try {

        await api.delete(
          `/appointment/${id}`
        );

        toast.success(
          "Appointment deleted"
        );

        fetchAppointments();

      }
      catch (error) {

        toast.error(
          "Delete failed"
        );

        console.log(error);

      }

    };

  return (

    <DashboardLayout>

      <h2>
        Appointments
      </h2>

      <div className="card p-4 shadow mt-4">

        <h4 className="mb-4">
          Book Appointment
        </h4>

        <AddAppointmentForm
          fetchAppointments={
            fetchAppointments
          }
        />

      </div>

      {
        loading ? (

          <div className="text-center mt-4">

            <div
              className="spinner-border"
              role="status"
            >
            </div>

          </div>

        ) : (

          <table className="table table-bordered mt-4">

            <thead className="table-dark">

              <tr>

                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                appointments.length > 0 ? (

                  appointments.map(
                    (appointment) => (

                      <tr
                        key={appointment.id}
                      >

                        <td>
                          {
                            appointment.patient
                              ?.fullName
                          }
                        </td>

                        <td>
                          {
                            appointment.doctor
                              ?.fullName
                          }
                        </td>

                        <td>
                          {
                            new Date(
                              appointment.appointmentDate
                            ).toLocaleString()
                          }
                        </td>

                        <td>

                          <span
                            className={`badge ${
                              appointment.status ===
                              "Completed"
                                ? "bg-success"
                                : appointment.status ===
                                  "Pending"
                                ? "bg-warning"
                                : "bg-danger"
                            }`}
                          >

                            {
                              appointment.status
                            }

                          </span>

                        </td>

                        <td>
                          ₹
                          {
                            appointment.amount
                          }
                        </td>

                        <td>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              setDeleteId(
                                appointment.id
                              )
                            }
                          >
                            Delete
                          </button>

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
                      No appointments found
                    </td>

                  </tr>

                )
              }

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
                    Delete this appointment?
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

                      handleDelete(
                        deleteId
                      );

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

export default Appointments;