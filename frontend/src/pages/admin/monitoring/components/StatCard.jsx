  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="border border-border bg-card rounded-2xl  p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-foreground">{title}</p>
          <h2 className="text-3xl font-bold text-primary mt-2">
            {value.toLocaleString("en-IN")}
          </h2>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={23} />
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-3">{description}</p>
    </div>
  );

  export default StatCard;