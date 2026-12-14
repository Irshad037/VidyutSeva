const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-[#30163C] mt-3">
        {value}
      </h2>
    </div>
  );

  export default StatCard;