import {
  useEffect,
  useState
} from "react";

import api from "../api/axios";

import { toast }
from "react-toastify";

const AddAppointmentForm = ({
  fetchAppointments
}) => {

  const [patients,
    setPatients] = useState([]);

  const [doctors,
    setDoctors] = useState([]);

  const [formData,
    setFormData] = useState({

      patientId: "",
      doctorId: "",
      appointmentDate: "",
      status: "Pending",
      amount: ""

    });

  useEffect(() => {

    fetchPatients();

    fetchDoctors();

  }, []);

  const fetchPatients =
    async () => {

      const response =
        await api.get("/patient");

      setPatients(response.data);

    };

  const fetchDoctors =
    async () => {

      const response =
        await api.get("/doctor");

      setDoctors(response.data);

    };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await api.post(
          "/appointment",
          formData
        );

        toast.success(
          "Appointment booked"
        );

        fetchAppointments();

        setFormData({

          patientId: "",
          doctorId: "",
          appointmentDate: "",
          status: "Pending",
          amount: ""

        });

      }
      catch (error) {

        toast.error(
          "Booking failed"
        );

        console.log(error);

      }

    };

  return (

    <form onSubmit={handleSubmit}>

      <div className="row">

        <div className="col-md-6">

          <select
            name="patientId"
            className="form-control mb-3"
            value={formData.patientId}
            onChange={handleChange}
          >

            <option value="">
              Select Patient
            </option>

            {
              patients.map(
                (patient) => (

                  <option
                    key={patient.id}
                    value={patient.id}
                  >
                    {
                      patient.fullName
                    }
                  </option>

                )
              )
            }

          </select>

        </div>

        <div className="col-md-6">

          <select
            name="doctorId"
            className="form-control mb-3"
            value={formData.doctorId}
            onChange={handleChange}
          >

            <option value="">
              Select Doctor
            </option>

            {
              doctors.map(
                (doctor) => (

                  <option
                    key={doctor.id}
                    value={doctor.id}
                  >
                    {
                      doctor.fullName
                    }
                  </option>

                )
              )
            }

          </select>

        </div>

      </div>

      <div className="row">

        <div className="col-md-4">

          <input
            type="datetime-local"
            name="appointmentDate"
            className="form-control mb-3"
            value={
              formData.appointmentDate
            }
            onChange={handleChange}
          />

        </div>

        <div className="col-md-4">

          <select
            name="status"
            className="form-control mb-3"
            value={formData.status}
            onChange={handleChange}
          >

            <option value="Pending">
              Pending
            </option>

            <option value="Completed">
              Completed
            </option>

            <option value="Cancelled">
              Cancelled
            </option>

          </select>

        </div>

        <div className="col-md-4">

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            className="form-control mb-3"
            value={formData.amount}
            onChange={handleChange}
          />

        </div>

      </div>

      <button className="btn btn-success">

        Book Appointment

      </button>

    </form>

  );
};

export default AddAppointmentForm;