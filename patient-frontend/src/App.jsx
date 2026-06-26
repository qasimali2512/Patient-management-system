import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import CreatePatient from "./pages/CreatePatient";
import EditPatient from "./pages/EditPatient";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex">

        {/* Sidebar */}
        <div
          style={{
            width: "250px",
            minHeight: "100vh",
            position: "fixed",
            left: 0,
            top: 0,
          }}
        >
          <Sidebar />
        </div>

        {/* Main Content */}
        <div
          style={{
            marginLeft: "250px",
            width: "calc(100% - 250px)",
            minHeight: "100vh",
            background: "#f4f7fc",
          }}
        >
          <Navbar />

          <div className="container-fluid p-4">

            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/patients" element={<Patients />} />

              <Route path="/create" element={<CreatePatient />} />

              <Route path="/edit/:id" element={<EditPatient />} />

              <Route path="*" element={<NotFound />} />
            </Routes>

          </div>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;