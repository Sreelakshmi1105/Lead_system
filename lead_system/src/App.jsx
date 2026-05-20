import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DashboardCards from "./components/DashboardCards";
import LeadForm from "./components/LeadForm";
import FilterBar from "./components/FilterBar";
import LeadsTable from "./components/LeadTable";

const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />
        <Route path="Dashboard" element={<DashboardCards />} />
        <Route path="filter" element={<FilterBar />} />
        <Route path="leads" element={<LeadsTable />} />
        <Route path="leads/:id" element={<LeadForm />} />


      </Routes>

    </BrowserRouter>
  );
};

export default App;