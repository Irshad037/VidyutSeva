  const InputField = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder = "",
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100"
      />
    </div>
  );


  export default InputField;