export default function SearchBar({ onSearch, type, setType }) {
  return (
    <div className="flex gap-3 mb-6">
      <input
        className="border p-2 w-full"
        placeholder="Search movie..."
        onKeyDown={(e) => e.key === "Enter" && onSearch(e.target.value)}
      />

      <select
        className="bg-white text-black border border-gray-300 px-3 py-2 rounded outline-none focus:ring-2 focus:ring-blue-500"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

      <button
        onClick={() =>
          onSearch(document.querySelector("input").value)
        }
        className="bg-blue-600 text-white px-4"
      >
        Search
      </button>
    </div>
  );
}
