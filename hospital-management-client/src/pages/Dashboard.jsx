import {
  useEffect,
  useState
} from "react";

import DashboardLayout
from "../layouts/DashboardLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import api from "../api/axios";

const Dashboard = () => {

  const [stats, setStats] =
    useState(null);

  const [appointments,
    setAppointments] = useState([]);

    const [analyticsData,
  setAnalyticsData] = useState([]);

  useEffect(() => {

    fetchDashboardStats();

    fetchRecentAppointments();

    fetchAnalyticsData();

  }, []);

  const fetchDashboardStats =
    async () => {

      try {

        const response =
          await api.get(
            "/dashboard/stats"
          );

        setStats(response.data);

      }
      catch (error) {

        console.log(error);

      }

    };

  const fetchRecentAppointments =
    async () => {

      try {

        const response =
          await api.get(
            "/dashboard/recent-appointments"
          );

        setAppointments(
          response.data
        );

      }
      catch (error) {

        console.log(error);

      }

    };

    const fetchAnalyticsData =
  async () => {

    try {

      const response =
        await api.get(
          "/dashboard/monthly-revenue"
        );

      setAnalyticsData(
        response.data
      );

    }
    catch (error) {

      console.log(error);

    }

  };

  return (

    <DashboardLayout>

      <h2>
        Dashboard
      </h2>

      <div className="row mt-4">

        <div className="col-md-3">

          <div className="card shadow p-4">

            <h5>Total Patients</h5>

            <h2>
              {
                stats?.totalPatients || 0
              }
            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow p-4">

            <h5>Total Doctors</h5>

            <h2>
              {
                stats?.totalDoctors || 0
              }
            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow p-4">

            <h5>Appointments</h5>

            <h2>
              {
                stats?.totalAppointments || 0
              }
            </h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card shadow p-4">

            <h5>Total Revenue</h5>

            <h2>
              ₹
              {
                stats?.totalRevenue || 0
              }
            </h2>

          </div>

        </div>

      </div>

      <div className="card shadow p-4 mt-5">

        <h4 className="mb-4">
          Recent Appointments
        </h4>

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>

              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Status</th>
              <th>Amount</th>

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

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No appointments found
                  </td>

                </tr>

              )
            }

          </tbody>

        </table>

      </div>


      <div className="card shadow p-4 mt-5">

  <h4 className="mb-4">
    Monthly Revenue Analytics
  </h4>

  <ResponsiveContainer
    width="100%"
    height={400}
  >

    <BarChart
      data={analyticsData}
    >

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="month" />

      <YAxis />

      <Tooltip />

      <Bar
        dataKey="revenue"
      />

    </BarChart>

  </ResponsiveContainer>

</div>


<div className="card shadow p-4 mt-5">

  <h4 className="mb-4">
    Appointment Analytics
  </h4>

  <ResponsiveContainer
    width="100%"
    height={400}
  >

    <PieChart>

      <Pie
        data={analyticsData}
        dataKey="appointments"
        nameKey="month"
        outerRadius={140}
        label
      >

        {
          analyticsData.map(
            (_, index) => (

              <Cell
                key={index}
              />

            )
          )
        }

      </Pie>

      <Tooltip />

      <Legend />

    </PieChart>

  </ResponsiveContainer>

</div>

    </DashboardLayout>

  );
};

export default Dashboard;