const Field = ({ label, value, onChange, options }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-600 mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-[#61197B]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  export default Field;
