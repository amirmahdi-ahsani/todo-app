export default function FiltersRow({
  sortOption,
  setSortOption,
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 p-4 bg-gradient-to-r from-gray-50 to-indigo-50/30 rounded-xl shadow-md border border-gray-100">
      <div className="flex gap-1 bg-white/60 rounded-lg p-1 shadow-inner">
        <button
          className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 ${
            filter === "all"
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
              : "text-gray-600 hover:text-indigo-600 hover:bg-white"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 ${
            filter === "completed"
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
              : "text-gray-600 hover:text-indigo-600 hover:bg-white"
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button
          className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 ${
            filter === "active"
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
              : "text-gray-600 hover:text-indigo-600 hover:bg-white"
          }`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
      </div>
      <select
        className="border-0 bg-white/80 backdrop-blur-sm rounded-lg px-4 py-2.5 text-gray-700 font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200 cursor-pointer"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="">Sort By...</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="alphabetically">Alphabetically</option>
      </select>
    </div>
  );
}
