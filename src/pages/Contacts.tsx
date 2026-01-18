import { useState } from 'react';
import { Search, Plus, MoreHorizontal, Building } from 'lucide-react';

const initialContacts = [
    { id: 1, name: 'Jane Cooper', email: 'jane.cooper@example.com', role: 'Marketing Director', company: 'TechGrowth', status: 'Active', avatar: 'JC' },
    { id: 2, name: 'Wade Warren', email: 'wade.warren@example.com', role: 'Sales Manager', company: 'Global Solutions', status: 'Inactive', avatar: 'WW' },
    { id: 3, name: 'Esther Howard', email: 'esther.howard@example.com', role: 'CEO', company: 'StartUp Inc', status: 'Active', avatar: 'EH' },
    { id: 4, name: 'Cameron Williamson', email: 'cameron.williamson@example.com', role: 'Developer', company: 'CodeBase', status: 'Lead', avatar: 'CW' },
    { id: 5, name: 'Jenny Wilson', email: 'jenny.wilson@example.com', role: 'Product Owner', company: 'Creative Agency', status: 'Active', avatar: 'JW' },
];

const Contacts = () => {
    const [contacts] = useState(initialContacts);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-main)]">Contacts</h1>
                    <p className="text-muted mt-1">Manage your customer relationships.</p>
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
                    Add Contact
                </button>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {/* Toolbar */}
                <div className="flex justify-between items-center p-4 border-b border-[var(--color-border)]">
                    <div className="flex items-center gap-sm bg-[var(--color-bg-app)] px-3 py-2 rounded-md" style={{ width: '300px' }}>
                        <Search size={18} className="text-muted" />
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            className="bg-transparent text-sm w-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-sm">
                        <button className="text-sm font-medium text-muted hover:text-[var(--color-primary)]">Filter</button>
                        <button className="text-sm font-medium text-muted hover:text-[var(--color-primary)]">Sort</button>
                    </div>
                </div>

                {/* Table */}
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead style={{ backgroundColor: 'var(--color-bg-app)' }}>
                            <tr>
                                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider p-4">Name</th>
                                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider p-4">Company</th>
                                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider p-4">Role</th>
                                <th className="text-left text-xs font-semibold text-muted uppercase tracking-wider p-4">Status</th>
                                <th className="text-right text-xs font-semibold text-muted uppercase tracking-wider p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border)]">
                            {filteredContacts.map((contact) => (
                                <tr key={contact.id} className="hover:bg-[var(--color-bg-app)] transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-md">
                                            <div style={{
                                                width: 40, height: 40,
                                                borderRadius: '50%',
                                                backgroundColor: 'var(--color-primary-light)',
                                                color: 'var(--color-primary)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontWeight: 600, fontSize: '0.875rem'
                                            }}>
                                                {contact.avatar}
                                            </div>
                                            <div>
                                                <div className="font-medium text-[var(--color-text-main)]">{contact.name}</div>
                                                <div className="text-sm text-muted">{contact.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-xs text-[var(--color-text-main)]">
                                            <Building size={16} className="text-muted" />
                                            {contact.company}
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-[var(--color-text-secondary)]">
                                        {contact.role}
                                    </td>
                                    <td className="p-4">
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '999px',
                                            fontSize: '0.75rem',
                                            fontWeight: 500,
                                            backgroundColor: contact.status === 'Active' ? 'var(--color-success-bg)' : 'var(--color-bg-app)',
                                            color: contact.status === 'Active' ? 'var(--color-success)' : 'var(--color-text-muted)'
                                        }}>
                                            {contact.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button className="text-muted hover:text-[var(--color-primary)]">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Contacts;
