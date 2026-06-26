import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/patientApi";
import PatientForm from "../components/PatientForm";

function EditPatient() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [patient, setPatient] = useState({
        id: "",
        name: "",
        city: "",
        age: "",
        gender: "",
        height: "",
        weight: ""
    });

    useEffect(() => {
        loadPatient();
    }, []);

    const loadPatient = async () => {

        const res = await API.get(`/patient/${id}`);

        setPatient({
            id,
            ...res.data
        });

    };

    const handleChange = (e) => {

        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await API.put(`/edit/${id}`, {

            name: patient.name,
            city: patient.city,
            age: Number(patient.age),
            gender: patient.gender,
            height: Number(patient.height),
            weight: Number(patient.weight)

        });

        alert("Patient Updated Successfully");

        navigate("/patients");

    };

    return (

        <div>

            <h2 className="mb-4 fw-bold">

                Edit Patient

            </h2>

            <PatientForm
                patient={patient}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                buttonText="Update Patient"
            />

        </div>

    );

}

export default EditPatient;