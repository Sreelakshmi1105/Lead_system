import { useEffect, useState } from "react";

import FilterBar from "./FilterBar";

import {
  getLeadsAPI,
  updateLeadAPI,
  deleteLeadAPI,
} from "../services/allAPI";

const LeadTable = () => {

  
  const [leads, setLeads] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [selectedLead, setSelectedLead] = useState({});

  const [filters, setFilters] = useState({

    status: "",

    startDate: "",

    endDate: "",

    location: "",

  });



  
  const getAllLeads = async () => {

    try {

      const result = await getLeadsAPI();

      setLeads(result.data.data);

    } catch (error) {

      console.log(error);

    }

  };



 
  const handleDelete = async (id) => {

    try {

      await deleteLeadAPI(id);

      alert("Lead Deleted Successfully");

      getAllLeads();

    } catch (error) {

      console.log(error);

    }

  };



  
  const handleView = (lead) => {

    alert(

`Name: ${lead.fullName}

Phone: ${lead.phone}

Email: ${lead.email}

Location: ${lead.location}

Property Type: ${lead.propertyType}

System Size: ${lead.systemSize}

Source: ${lead.source}

Status: ${lead.status}`

    );

  };



 
  const handleEditClick = (lead) => {

    setSelectedLead(lead);

    setShowModal(true);

  };



  
  const handleChange = (e) => {

    const { name, value } = e.target;

    setSelectedLead({

      ...selectedLead,

      [name]: value,

    });

  };



 
  const handleUpdate = async () => {

    try {

      await updateLeadAPI(selectedLead._id, selectedLead);

      alert("Lead Updated Successfully");

      setShowModal(false);

      getAllLeads();

    } catch (error) {

      console.log(error);

    }

  };



  const filteredLeads = leads.filter((lead) => {

    // STATUS FILTER
    const statusMatch = filters.status
      ? lead.status === filters.status
      : true;


    // LOCATION FILTER
    const locationMatch = filters.location
      ? lead.location
          ?.toLowerCase()
          .includes(filters.location.toLowerCase())
      : true;


    // DATE FILTER
    const leadDate = new Date(lead.createdAt);

    const startMatch = filters.startDate
      ? leadDate >= new Date(filters.startDate)
      : true;

    const endMatch = filters.endDate
      ? leadDate <= new Date(filters.endDate)
      : true;


    return (
      statusMatch &&
      locationMatch &&
      startMatch &&
      endMatch
    );

  });



  
  useEffect(() => {

    getAllLeads();

  }, []);



  return (

    <div
      className="relative min-h-screen bg-cover bg-center px-4 py-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1974&auto=format&fit=crop')",
      }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>



      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center mb-10 text-white">

          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">

            Lead Management

          </h2>

          <p className="text-gray-300 text-lg">

            Track and manage all solar customer leads efficiently

          </p>

        </div>



        {/* FILTER BAR */}
        <div className="mb-8">

          <FilterBar
            filters={filters}
            setFilters={setFilters}
          />

        </div>



        {/* TABLE CARD */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              {/* TABLE HEAD */}
              <thead className="bg-blue-600 text-white">

                <tr>

                  <th className="p-5">Name</th>

                  <th className="p-5">Phone</th>

                  <th className="p-5">Email</th>

                  <th className="p-5">Location</th>

                  <th className="p-5">Status</th>

                  <th className="p-5">Actions</th>

                </tr>

              </thead>



             
              <tbody>

                {
                  filteredLeads.length > 0 ?

                    filteredLeads.map((lead) => (

                      <tr
                        key={lead._id}
                        className="border-b hover:bg-gray-50 transition duration-300"
                      >

                        <td className="p-5 font-semibold text-gray-800">
                          {lead.fullName}
                        </td>

                        <td className="p-5 text-gray-600">
                          {lead.phone}
                        </td>

                        <td className="p-5 text-gray-600">
                          {lead.email}
                        </td>

                        <td className="p-5 text-gray-600">
                          {lead.location}
                        </td>



                        {/* STATUS */}
                        <td className="p-5">

                          <span
                            className={`px-4 py-1 rounded-full text-sm font-medium

                            ${
                              lead.status === "Won"
                                ? "bg-green-100 text-green-700"

                                : lead.status === "Lost"
                                ? "bg-red-100 text-red-700"

                                : lead.status === "Contacted"
                                ? "bg-yellow-100 text-yellow-700"

                                : "bg-blue-100 text-blue-700"
                            }`}
                          >

                            {lead.status || "New Lead"}

                          </span>

                        </td>



                        {/* ACTION BUTTONS */}
                        <td className="p-5 flex flex-wrap gap-2">

                          {/* VIEW */}
                          <button
                            onClick={() => handleView(lead)}
                            className="bg-blue-900 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm"
                          >

                            View

                          </button>



                          {/* EDIT */}
                          <button
                            onClick={() => handleEditClick(lead)}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm"
                          >

                            Edit

                          </button>



                          {/* DELETE */}
                          <button
                            onClick={() => handleDelete(lead._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm"
                          >

                            Delete

                          </button>

                        </td>

                      </tr>

                    ))

                    :

                    <tr>

                      <td
                        colSpan="6"
                        className="text-center p-10 text-gray-500"
                      >

                        No Leads Found

                      </td>

                    </tr>
                }

              </tbody>

            </table>

          </div>

        </div>

      </div>



      
      {
        showModal && (

          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl">

              <h2 className="text-3xl font-bold mb-6 text-center">

                Edit Lead

              </h2>



              <div className="space-y-4">

                <input
                  type="text"
                  name="fullName"
                  value={selectedLead.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border p-4 rounded-xl"
                />



                <input
                  type="text"
                  name="phone"
                  value={selectedLead.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full border p-4 rounded-xl"
                />



                <input
                  type="email"
                  name="email"
                  value={selectedLead.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full border p-4 rounded-xl"
                />



                <input
                  type="text"
                  name="location"
                  value={selectedLead.location}
                  onChange={handleChange}
                  placeholder="Location"
                  className="w-full border p-4 rounded-xl"
                />



                <select
                  name="status"
                  value={selectedLead.status}
                  onChange={handleChange}
                  className="w-full border p-4 rounded-xl"
                >

                  <option value="New Lead">
                    New Lead
                  </option>

                  <option value="Contacted">
                    Contacted
                  </option>

                  <option value="Won">
                    Won
                  </option>

                  <option value="Lost">
                    Lost
                  </option>

                </select>

              </div>



       
              <div className="flex gap-4 mt-6">

                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl"
                >

                  Update

                </button>



                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-400 hover:bg-gray-500 text-white py-3 rounded-xl"
                >

                  Cancel

                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>

  );
};

export default LeadTable;