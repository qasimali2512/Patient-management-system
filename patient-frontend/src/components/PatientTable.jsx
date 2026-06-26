import { Link } from "react-router-dom";

function PatientTable({ patients, deletePatient }) {
  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Patient Records</h5>
      </div>

      <div className="card-body p-0">
        <div className="table-responsive">

          <table className="table table-hover table-striped mb-0">

            <thead className="table-dark">

              <tr>

                <th>ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Height</th>
                <th>Weight</th>
                <th>BMI</th>
                <th>Verdict</th>
                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {patients.length > 0 ? (

                patients.map((patient) => (

                  <tr key={patient.id}>

                    <td>{patient.id}</td>

                    <td>{patient.name}</td>

                    <td>{patient.city}</td>

                    <td>{patient.age}</td>

                    <td>{patient.gender}</td>

                    <td>{patient.height}</td>

                    <td>{patient.weight}</td>

                    <td>{patient.bmi}</td>

                    <td>

                      <span
                        className={`badge ${
                          patient.verdict === "Normal"
                            ? "bg-success"
                            : patient.verdict === "Underweight"
                            ? "bg-info"
                            : patient.verdict === "Overweight"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {patient.verdict}
                      </span>

                    </td>

                    <td>

                      <Link
                        to={`/edit/${patient.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deletePatient(patient.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="10"
                    className="text-center py-4"
                  >
                    No Patients Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default PatientTable;