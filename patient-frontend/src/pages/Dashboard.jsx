import { useEffect, useState } from "react";
import API from "../api/patientApi";
import DashboardCard from "../components/DashboardCard";
import Loader from "../components/Loader";

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await API.get("/view");

      const data = Object.entries(res.data).map(([id, patient]) => ({
        id,
        ...patient,
      }));

      setPatients(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const normal = patients.filter(
    (p) => p.verdict === "Normal"
  ).length;

  const overweight = patients.filter(
    (p) => p.verdict === "Overweight"
  ).length;

  const obese = patients.filter(
    (p) => p.verdict === "Obese"
  ).length;

  const underweight = patients.filter(
    (p) => p.verdict === "Underweight"
  ).length;

  return (
    <div className="container-fluid">

      <h2 className="fw-bold mb-4">
        Dashboard
      </h2>

      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <DashboardCard
            title="Total Patients"
            value={patients.length}
            color="bg-primary"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <DashboardCard
            title="Normal"
            value={normal}
            color="bg-success"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <DashboardCard
            title="Overweight"
            value={overweight}
            color="bg-warning"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <DashboardCard
            title="Obese"
            value={obese}
            color="bg-danger"
          />
        </div>

        <div className="col-lg-3 col-md-6">
          <DashboardCard
            title="Underweight"
            value={underweight}
            color="bg-info"
          />
        </div>

      </div>

      <div className="card shadow mt-5">

        <div className="card-header bg-primary text-white">
          Patient Summary
        </div>

        <div className="card-body">

          <h5>
            Total Patients : {patients.length}
          </h5>

          <h5>
            Healthy Patients : {normal}
          </h5>

          <h5>
            Overweight Patients : {overweight}
          </h5>

          <h5>
            Obese Patients : {obese}
          </h5>

          <h5>
            Underweight Patients : {underweight}
          </h5>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;