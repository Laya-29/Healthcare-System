import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import ViewAppointments from "./pages/ViewAppointments";
import AdminDashboard from "./pages/AdminDashboard";
import AddPrescription from "./pages/AddPrescription";
import ViewPrescriptions from "./pages/ViewPrescriptions";
import EditDoctor from "./pages/EditDoctor";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointments" element={<Appointments />}/>
        <Route path="/view-appointments" element={<ViewAppointments />}/>
        <Route path="/admin-dashboard" element={<AdminDashboard />}/>
        <Route path="/add-prescription" element={<AddPrescription />}/>
        <Route path="/view-prescriptions" element={<ViewPrescriptions />}/>
        <Route path="/edit-doctor/:id" element={<EditDoctor />}/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;