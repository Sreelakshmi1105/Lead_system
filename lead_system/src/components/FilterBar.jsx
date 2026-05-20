const FilterBar = ({ filters, setFilters }) => {

  return (

    <div className="bg-white rounded-2xl shadow-lg p-5 mb-8">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* STATUS FILTER */}
        <div>

          <label className="block mb-2 text-sm font-medium text-gray-700">

            Filter By Status

          </label>

          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({
                ...filters,
                status: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >

            <option value="">
              All Status
            </option>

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



        {/* START DATE */}
        <div>

          <label className="block mb-2 text-sm font-medium text-gray-700">

            Start Date

          </label>

          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              setFilters({
                ...filters,
                startDate: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>



        {/* END DATE */}
        <div>

          <label className="block mb-2 text-sm font-medium text-gray-700">

            End Date

          </label>

          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              setFilters({
                ...filters,
                endDate: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>



        {/* LOCATION FILTER */}
        <div>

          <label className="block mb-2 text-sm font-medium text-gray-700">

            Location

          </label>

          <input
            type="text"
            placeholder="Search location"
            value={filters.location}
            onChange={(e) =>
              setFilters({
                ...filters,
                location: e.target.value,
              })
            }
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

      </div>

    </div>

  );
};

export default FilterBar;