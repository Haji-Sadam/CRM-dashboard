import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 6000 },
    { name: 'Apr', value: 4500 },
    { name: 'May', value: 8000 },
    { name: 'Jun', value: 7000 },
    { name: 'Jul', value: 9000 },
    { name: 'Aug', value: 8500 },
    { name: 'Sep', value: 11000 },
    { name: 'Oct', value: 10000 },
    { name: 'Nov', value: 13000 },
    { name: 'Dec', value: 15000 },
];

const RevenueChart = () => {
    return (
        <div className="card h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Revenue Overview</h3>
                <select style={{ border: '1px solid var(--color-border)', padding: '0.25rem', borderRadius: 'var(--radius-sm)' }}>
                    <option>This Year</option>
                    <option>Last Year</option>
                </select>
            </div>
            <div style={{ height: '300px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 10,
                            right: 10,
                            left: -20,
                            bottom: 0,
                        }}
                    >
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'white',
                                borderRadius: '8px',
                                border: '1px solid #E2E8F0',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                            }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#4F46E5" strokeWidth={3} fill="url(#colorValue)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RevenueChart;
