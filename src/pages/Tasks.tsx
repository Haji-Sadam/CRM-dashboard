import { useState } from 'react';
import { Calendar, CheckSquare, Plus, Trash2 } from 'lucide-react';

const initialTasks = [
    { id: 1, text: 'Call Acme Corp about renewal', completed: false, date: 'Today', priority: 'High' },
    { id: 2, text: 'Prepare Q1 presentation', completed: true, date: 'Yesterday', priority: 'Medium' },
    { id: 3, text: 'Email new leads from conference', completed: false, date: 'Tomorrow', priority: 'High' },
    { id: 4, text: 'Update team schedule', completed: false, date: 'Feb 12', priority: 'Low' },
];

const Tasks = () => {
    const [tasks, setTasks] = useState(initialTasks);
    const [newTask, setNewTask] = useState('');

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, {
            id: Date.now(),
            text: newTask,
            completed: false,
            date: 'Today',
            priority: 'Medium'
        }]);
        setNewTask('');
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text-main)]">Tasks</h1>
                    <p className="text-muted mt-1">Keep track of your to-dos.</p>
                </div>
            </div>

            <div className="card">
                <form onSubmit={addTask} className="flex gap-md mb-6">
                    <input
                        type="text"
                        placeholder="Add a new task..."
                        className="flex-1 p-3 border border-[var(--color-border)] rounded-md focus:border-[var(--color-primary)] transition-colors"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-md font-medium hover:bg-[var(--color-primary-hover)] transition-colors flex items-center gap-sm"
                    >
                        <Plus size={20} />
                        Add
                    </button>
                </form>

                <div className="flex flex-col gap-sm">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className={`flex items-center gap-md p-4 rounded-md border border-transparent hover:border-[var(--color-border)] hover:bg-[var(--color-bg-app)] transition-all group ${task.completed ? 'opacity-60' : ''}`}
                        >
                            <button
                                onClick={() => toggleTask(task.id)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-[var(--color-success)] border-[var(--color-success)]' : 'border-[var(--color-muted)]'}`}
                            >
                                {task.completed && <CheckSquare size={14} className="text-white" />}
                            </button>

                            <div className="flex-1">
                                <p className={`font-medium ${task.completed ? 'line-through text-muted' : 'text-[var(--color-text-main)]'}`}>
                                    {task.text}
                                </p>
                                <div className="flex items-center gap-md mt-1">
                                    <span className="text-xs text-muted flex items-center gap-1">
                                        <Calendar size={12} />
                                        {task.date}
                                    </span>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${task.priority === 'High' ? 'bg-red-100 text-red-600' :
                                        task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                                            'bg-blue-100 text-blue-600'
                                        }`}>
                                        {task.priority}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-muted hover:text-[var(--color-danger)] opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tasks;
