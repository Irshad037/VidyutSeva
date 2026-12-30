import { TrendingUp } from "lucide-react";

const MetricCard = ({ title, value, subtitle, icon: Icon, tone, onClick }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className="min-w-0 rounded-2xl border border-border bg-card p-4 text-left transition hover:-translate-y-1 hover:shadow-md sm:p-5"
        >
            <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-foreground">{title}</span>
                <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
                >
                    <Icon size={20} />
                </span>
            </div>

            <div className="mt-4 text-3xl font-bold tracking-tight text-primary">
                {value}
            </div>

            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                <TrendingUp size={14} className="text-emerald-600" />
                {subtitle}
            </div>
        </button>
    );
}

export default MetricCard;