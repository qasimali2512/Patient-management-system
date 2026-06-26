function PatientForm({
  patient,
  handleChange,
  handleSubmit,
  buttonText,
}) {
  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">{buttonText}</h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">Patient ID</label>

              <input
                type="text"
                name="id"
                className="form-control"
                value={patient.id}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Patient Name</label>

              <input
                type="text"
                name="name"
                className="form-control"
                value={patient.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">City</label>

              <input
                type="text"
                name="city"
                className="form-control"
                value={patient.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Age</label>

              <input
                type="number"
                name="age"
                className="form-control"
                value={patient.age}
                onChange={handleChange}
                required
                min="1"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Gender</label>

              <select
                name="gender"
                className="form-select"
                value={patient.gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>

                <option value="Female">Female</option>

                <option value="Other">Other</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Height (m)</label>

              <input
                type="number"
                step="0.01"
                name="height"
                className="form-control"
                value={patient.height}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Weight (kg)</label>

              <input
                type="number"
                step="0.01"
                name="weight"
                className="form-control"
                value={patient.weight}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="text-center mt-3">

            <button
              type="submit"
              className="btn btn-primary px-5"
            >
              {buttonText}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default PatientForm;