const PlayerSearch = ({ value, onChange, onSearch }) => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      if (value) onSearch(value.trim());
    }}
    style={{ marginBottom: 24 }}
  >
    <div className="flex flex-col sm:flex-row items-center gap-2  justify-center">
      <input
        type="text"
        placeholder="Enter Lichess Username"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Username"
        className="input input-bordered w-full max-w-xs text-blue-500"
      />
      <button type="submit" disabled={!value}>
        Search
      </button>
    </div>
  </form>
);

export default PlayerSearch;
