const Toggle = ({ title, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-semibold text-[#30163C]">{title}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 shrink-0 rounded-full relative transition ${checked ? "bg-[#61197B]" : "bg-gray-300"
          }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${checked ? "left-7" : "left-1"
            }`}
        />
      </button>
    </div>
  );

  export default Toggle