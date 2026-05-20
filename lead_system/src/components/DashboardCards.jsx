const DashboardCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

      {/* Total Leads */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <p className="text-gray-500 mb-2">
          Total Leads
        </p>

        <h2 className="text-4xl font-bold text-blue-600">
          120
        </h2>

      </div>

      {/* New Leads */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <p className="text-gray-500 mb-2">
          New Leads
        </p>

        <h2 className="text-4xl font-bold text-yellow-500">
          40
        </h2>

      </div>

      {/* Won Leads */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <p className="text-gray-500 mb-2">
          Won Leads
        </p>

        <h2 className="text-4xl font-bold text-green-600">
          25
        </h2>

      </div>

      {/* Conversion */}
      <div className="bg-white rounded-2xl shadow-lg p-6">

        <p className="text-gray-500 mb-2">
          Conversion Rate
        </p>

        <h2 className="text-4xl font-bold text-purple-600">
          20%
        </h2>

      </div>

    </div>
  );
};

export default DashboardCards;