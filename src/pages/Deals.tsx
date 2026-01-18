import { Plus, MoreHorizontal } from 'lucide-react';

const columns = [
    { id: 'leads', title: 'New Leads', color: 'var(--color-primary)' },
    { id: 'discussion', title: 'Discussion', color: 'var(--color-warning)' },
    { id: 'proposal', title: 'Proposal Sent', color: 'var(--color-text-secondary)' },
    { id: 'won', title: 'Won', color: 'var(--color-success)' },
];

const initialDeals = [
    { id: 1, title: 'Acme Corp Software License', value: '$12,000', company: 'Acme Corp', column: 'leads' },
    { id: 2, title: 'Global Tech Partnership', value: '$45,000', company: 'Global Tech', column: 'discussion' },
    { id: 3, title: 'Beta Systems Audit', value: '$8,500', company: 'Beta Systems', column: 'leads' },
    { id: 4, title: 'Design Overhaul', value: '$22,000', company: 'Creative Solutions', column: 'proposal' },
    { id: 5, title: 'Consulting Retainer', value: '$5,000/mo', company: 'StartUp Inc', column: 'won' },
];

const Deals = () => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-main)]">Deals Pipeline</h1>
                    <p className="text-muted mt-1">Track your sales opportunities.</p>
                </div>
                <button style={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <Plus size={20} />
                    Add Deal
                </button>
            </div>

            <div className="flex gap-lg overflow-x-auto pb-4 h-full">
                {columns.map((col) => (
                    <div key={col.id} style={{ minWidth: '300px', width: '300px', display: 'flex', flexDirection: 'column' }}>
                        <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-sm">
                                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: col.color }}></div>
                                <h3 className="font-bold text-sm text-[var(--color-text-secondary)] uppercase tracking-wide">{col.title}</h3>
                                <span className="text-xs text-muted font-medium bg-[var(--color-bg-app)] px-2 py-0.5 rounded-full">
                                    {initialDeals.filter(d => d.column === col.id).length}
                                </span>
                            </div>
                            <button className="text-muted hover:text-[var(--color-primary)]">
                                <Plus size={16} />
                            </button>
                        </div>

                        <div className="flex-1 flex flex-col gap-md">
                            {initialDeals.filter(d => d.column === col.id).map((deal) => (
                                <div key={deal.id} className="card hover:shadow-lg transition-shadow cursor-pointer" style={{ padding: 'var(--spacing-md)' }}>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-semibold text-[var(--color-primary)]">{deal.company}</span>
                                        <button className="text-muted hover:text-[var(--color-primary)]">
                                            <MoreHorizontal size={16} />
                                        </button>
                                    </div>
                                    <h4 className="font-bold text-[var(--color-text-main)] mb-1">{deal.title}</h4>
                                    <p className="text-sm text-muted mb-3">{deal.value}</p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex -space-x-2">
                                            <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">JD</div>
                                        </div>
                                        <div className="text-xs text-muted">2 days ago</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Deals;
