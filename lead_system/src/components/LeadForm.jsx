import { useState } from "react";

import { addLeadAPI } from "../services/allAPI";

const LeadForm = () => {
const [leadData, setLeadData] = useState({

    fullName: "",
    phone: "",
    email: "",
    location: "",
    propertyType: "",
    systemSize: "",
    source: "",

  });

const handleChange = (e) => {

    const { name, value } = e.target;

    setLeadData({
      ...leadData,
      [name]: value,
    });

  };
 const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const result = await addLeadAPI(leadData);

      console.log(result);

      alert("Lead Added Successfully");

     
      setLeadData({

        fullName: "",
        phone: "",
        email: "",
        location: "",
        propertyType: "",
        systemSize: "",
        source: "",

      });

    } catch (error) {

      console.log(error);

      alert("Failed To Add Lead");

    }

  };


  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl mb-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=1974&auto=format&fit=crop')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 p-6 md:p-10">

        {/* Heading */}
        <div className="mb-8 text-white">

          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
            Add New Solar Lead
          </h2>

          <p className="text-gray-300">
            Capture customer details and manage your solar sales pipeline efficiently.
          </p>

        </div>

       
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
 <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={leadData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            />

          </div>

        
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={leadData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            />

          </div>

        
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={leadData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            />

          </div>

          <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={leadData.location}
              onChange={handleChange}
              placeholder="Enter location"
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            />

          </div>
  <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Property Type
            </label>

            <select
              name="propertyType"
              value={leadData.propertyType}
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            >

              <option className="text-black">
                Select Property Type
              </option>

              <option className="text-black">
                Residential
              </option>

              <option className="text-black">
                Commercial
              </option>

              <option className="text-black">
                Industrial
              </option>

            </select>

          </div>

       
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-200">
              System Size
            </label>

            <input
              type="number"
              name="systemSize"
              value={leadData.systemSize}
              onChange={handleChange}
              placeholder="Enter system size"
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            />

          </div>

        
          <div className="md:col-span-2">

            <label className="block mb-2 text-sm font-medium text-gray-200">
              Source
            </label>

            <select
              name="source"
              value={leadData.source}
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/20 text-white rounded-2xl p-4"
            >

              <option className="text-black">
                Select Source
              </option>

              <option className="text-black">
                Website
              </option>

              <option className="text-black">
                Referral
              </option>

              <option className="text-black">
                Walk-in
              </option>

              <option className="text-black">
                Social Media
              </option>

            </select>

          </div>

        
          <div className="md:col-span-2">

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white font-bold py-4 rounded-2xl"
            >

              Add Lead

            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default LeadForm;