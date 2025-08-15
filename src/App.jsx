import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import Register from "./pages/Register";
import CreateTrip from "./pages/CreateTrip";
import Dashboard from "./pages/Dashboard";
import Register1 from "./pages/Register1";
import PaymentDetailsForm from "./pages/payment";
import EventForm from "./pages/EventForm";

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/register1" element={<Register1 />} />
        <Route path="/payment" element={<PaymentDetailsForm />} />
        <Route path="/event-form" element={<EventForm />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
