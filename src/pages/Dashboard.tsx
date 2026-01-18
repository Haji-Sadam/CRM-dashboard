import { DollarSign, Briefcase, Users, CheckCircle } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import RevenueChart from '../components/dashboard/RevenueChart';

const Dashboard = () => {
    const stats = [
        { title: 'Total Revenue', value: '$54,239', trend: '+12.5%', trendUp: true, icon: DollarSign },
        { title: 'Active Deals', value: '45', trend: '+3.2%', trendUp: true, icon: Briefcase },
        { title: 'New Clients', value: '182', trend: '-2.4%', trendUp: false, icon: Users },
        { title: 'Tasks Completed', value: '24', trend: '+8.1%', trendUp: true, icon: CheckCircle },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-main)]">Dashboard</h1>
                    <p className="text-muted mt-1">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex gap-md">
                    <button className="card" style={{ padding: '0.5rem 1rem', fontWeight: 500 }}>Export Report</button>
                    <button style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 500
                    }}>
                        Add New Widget
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                {stats.map((stat, index) => (
                    <StatsCard key={index} {...stat} />
                ))}
            </div>

            {/* Main Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-lg)' }}>
                <RevenueChart />

                {/* Recent Activity / Feed Placeholder */}
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Recent Activity</h3>
                    <div className="flex flex-col gap-md">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex gap-sm items-start pb-4 border-b border-[var(--color-divider)] last:border-0">
                                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--color-primary)', marginTop: 6 }}></div>
                                <div>
                                    <p className="text-sm font-medium">New deal created</p>
                                    <p className="text-xs text-muted">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
