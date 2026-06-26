import { NavLink } from "react-router-dom";

function Sidebar() {

    return (

        <div className="sidebar p-3">

            <h2 className="text-center mb-4">

                Hospital

            </h2>

            <NavLink
                to="/"
                className="mb-2"
            >
                Dashboard
            </NavLink>

            <NavLink
                to="/patients"
                className="mb-2"
            >
                Patients
            </NavLink>

            <NavLink
                to="/create"
                className="mb-2"
            >
                Add Patient
            </NavLink>

        </div>

    );

}

export default Sidebar;