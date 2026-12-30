const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="border border-border bg-card p-5 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center">
            <div>
                <p className="text-sm text-foreground">{title}</p>
                <h2 className="text-3xl font-bold  text-primary mt-2">
                    {value}
                </h2>
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon size={23} />
            </div>
        </div>
    </div>
);

export default StatCard