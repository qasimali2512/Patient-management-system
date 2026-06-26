import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/patientApi";
import PatientForm from "../components/PatientForm";

function CreatePatient() {

    const navigate = useNavigate();

    const [patient, setPatient] = useState({
        id: "",
        name: "",
        city: "",
        age: "",
        gender: "Male",
        height: "",
        weight: ""
    });

    const handleChange = (e) => {

        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/create", {
                ...patient,
                age: Number(patient.age),
                height: Number(patient.height),
                weight: Number(patient.weight)
            });

            alert("Patient Added Successfully");

            navigate("/patients");

        } catch (err) {

            alert(err.response?.data?.detail || "Error");

        }

    };

    return (

        <div>

            <h2 className="mb-4 fw-bold">
                Add Patient
            </h2>

            <PatientForm
                patient={patient}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Create Patient"
            />

        </div>

    );

}

export default CreatePatient;