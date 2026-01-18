import { type LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string;
    trend: string;
    trendUp: boolean;
    icon: LucideIcon;
}

const StatsCard = ({ title, value, trend, trendUp, icon: Icon }: StatsCardProps) => {
    return (
        <div className="card flex flex-col gap-md">
            <div className="flex justify-between items-start">
                <div style={{
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--color-primary-light)',
                    color: 'var(--color-primary)'
                }}>
                    <Icon size={24} />
                </div>
                <div className={`flex items-center gap-sm text-sm font-medium ${trendUp ? 'text-[var(--color-success)]' : 'text-[var(--color-danger)]'}`}>
                    {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    <span>{trend}</span>
                </div>
            </div>

            <div>
                <h3 className="text-muted text-sm font-medium mb-1">{title}</h3>
                <p className="text-2xl font-bold text-[var(--color-text-main)]">{value}</p>
            </div>
        </div>
    );
};

export default StatsCard;
