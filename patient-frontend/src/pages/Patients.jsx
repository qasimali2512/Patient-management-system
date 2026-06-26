import { useEffect, useState } from "react";
import API from "../api/patientApi";
import PatientTable from "../components/PatientTable";
import Loader from "../components/Loader";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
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
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deletePatient = async (id) => {
    if (!window.confirm("Delete this patient?")) return;

    try {
      await API.delete(`/delete/${id}`);
      loadPatients();
    } catch (err) {
      console.log(err);
    }
  };

  const handleSort = async (value) => {
    setSortBy(value);

    if (value === "") {
      loadPatients();
      return;
    }

    try {
      const res = await API.get(`/sort?sort_by=${value}&order=asc`);
      setPatients(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.id.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Patients
        </h2>

        <div className="d-flex gap-2">

          <input
            type="text"
            className="form-control"
            style={{ width: "220px" }}
            placeholder="Search Patient"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="form-select"
            style={{ width: "220px" }}
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="height">Height</option>
            <option value="weight">Weight</option>
            <option value="bmi">BMI</option>
          </select>

        </div>

      </div>

      <PatientTable
        patients={filteredPatients}
        deletePatient={deletePatient}
      />

    </div>
  );
}

export default Patients;