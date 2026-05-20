import { Link } from "react-router-dom";

import DashboardCards from "../components/DashboardCards";

const Home = () => {
  return (

    <div className="min-h-screen bg-gray-100">

      {/* Hero Section */}
      <div
        className="relative h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1974&auto=format&fit=crop')",
        }}
      >

       
        <div className="absolute inset-0 bg-black/70"></div>

      
        <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-16 text-white">

         
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">

            Solar CRM <br />

            Dashboard

          </h1>
  <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10 leading-relaxed">

            Manage solar customer leads, monitor sales pipeline,
            track conversions, and grow your renewable energy business
            with a modern CRM dashboard.

          </p>

         
          <div className="flex flex-wrap gap-5">

           
            <Link
              to="/leads/:id"
              className="bg-blue-900 hover:bg-gray-700 px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl transition duration-300"
            >

              Add New Lead

            </Link>

           
            <Link
              to="/leads"
              className="bg-green-800 hover:bg-green-700 px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl transition duration-300"
            >

              View Lead List

            </Link>

          </div>

        </div>

      </div>

    
      <div className="px-5 md:px-12 py-12">

        <DashboardCards />

      </div>

    </div>

  );
};

export default Home;