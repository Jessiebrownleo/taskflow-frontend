'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { useRouter } from 'next/navigation';

interface Project {
    id: number;
    name: string;
    description: string;
}

interface Task {
    id: number;
    title: string;
    status: 'todo' | 'in_progress' | 'done';
    project: number;
    due_date?: string;
    labels?: string[];
}

export default function DashboardPage() {
    const { user, loading, logout } = useAuth();
    const router = useRouter();
    const [projects, setProjects] = useState<Project[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedProject, setSelectedProject] = useState<number | null>(null);

    // Form states
    const [newProjectName, setNewProjectName] = useState('');
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDueDate, setNewTaskDueDate] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (user) {
            fetchProjects();
        }
    }, [user]);

    useEffect(() => {
        if (selectedProject) {
            fetchTasks(selectedProject);
        } else {
            setTasks([]);
        }
    }, [selectedProject]);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/tasks/projects/');
            setProjects(res.data);
            if (res.data.length > 0 && !selectedProject) {
                setSelectedProject(res.data[0].id);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const fetchTasks = async (projectId: number) => {
        try {
            const res = await api.get(`/tasks/tasks/?project_id=${projectId}`);
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const res = await api.post('/tasks/projects/', { name: newProjectName });
            setProjects([...projects, res.data]);
            setNewProjectName('');
            setSelectedProject(res.data.id);
        } catch (err: any) {
            setError(err.response?.data?.non_field_errors?.[0] || 'Failed to create project');
        }
    };

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!selectedProject) return;

        const data: any = {
            title: newTaskTitle,
            project: selectedProject,
        };
        if (newTaskDueDate) data.due_date = newTaskDueDate;

        try {
            const res = await api.post('/tasks/tasks/', data);
            setTasks([...tasks, res.data]);
            setNewTaskTitle('');
            setNewTaskDueDate('');
        } catch (err: any) {
            setError(err.response?.data?.non_field_errors?.[0] || 'Failed to create task');
        }
    };

    if (loading || !user) return (
        <div className="min-h-screen bg-gradient-animated flex items-center justify-center">
            <div className="card-glass p-8 animate-pulse">
                <div className="text-xl font-semibold text-black">Loading...</div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gradient-animated relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-dots opacity-10"></div>

            {/* Navigation */}
            <nav className="glass relative z-20 border-b border-white/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        <div className="flex items-center">
                            <h1 className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                TaskFlow Pro
                            </h1>
                        </div>
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-3">
                                <span className="text-black font-medium">{user.email}</span>
                                {user.is_pro ? (
                                    <span className="bg-gradient-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                                        PRO
                                    </span>
                                ) : (
                                    <span className="bg-gray-200 text-black px-3 py-1 rounded-full text-xs font-bold">
                                        BASIC
                                    </span>
                                )}
                            </div>
                            {user.is_pro ? (
                                <button
                                    onClick={() => router.push('/subscription/manage')}
                                    className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold transition-colors duration-200"
                                >
                                    Manage Subscription
                                </button>
                            ) : (
                                <button
                                    onClick={() => router.push('/pricing')}
                                    className="bg-gradient-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                                >
                                    Upgrade to Pro
                                </button>
                            )}
                            <button
                                onClick={logout}
                                className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {error && (
                    <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fade-in-up">
                        <p className="text-red-700 font-medium">{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar: Projects */}
                    <div className="lg:col-span-1">
                        <div className="card-glass p-6 sticky top-8">
                            <h2 className="text-xl font-bold text-black mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                Projects
                            </h2>
                            <ul className="space-y-2 mb-6">
                                {projects.map((p) => (
                                    <li
                                        key={p.id}
                                        className={`cursor-pointer p-3 rounded-xl font-medium transition-all duration-200 ${selectedProject === p.id
                                            ? 'bg-gradient-primary text-white shadow-md'
                                            : 'bg-white/50 text-black hover:bg-white/80 hover:shadow-sm'
                                            }`}
                                        onClick={() => setSelectedProject(p.id)}
                                    >
                                        {p.name}
                                    </li>
                                ))}
                            </ul>

                            <form onSubmit={handleCreateProject} className="border-t border-gray-200 pt-6">
                                <input
                                    type="text"
                                    placeholder="New Project Name"
                                    className="input-modern mb-3 text-sm text-black"
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    required
                                />
                                <button
                                    type="submit"
                                    className="w-full bg-gray-800 text-white text-sm py-2.5 rounded-lg font-semibold hover:bg-gray-900 hover:shadow-md transition-all duration-200"
                                >
                                    + Add Project
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Main Content: Tasks */}
                    <div className="lg:col-span-3">
                        <div className="card-glass p-6 sm:p-8">
                            <h2 className="text-2xl font-bold text-black mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                {selectedProject
                                    ? `Tasks: ${projects.find(p => p.id === selectedProject)?.name}`
                                    : 'Select a Project'}
                            </h2>

                            {selectedProject ? (
                                <>
                                    {/* Tasks List */}
                                    <div className="space-y-3 mb-8">
                                        {tasks.map((t) => (
                                            <div
                                                key={t.id}
                                                className="bg-white/60 border border-gray-200 p-4 rounded-xl hover:shadow-md hover:border-indigo-200 transition-all duration-200 group"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold text-black mb-1">{t.title}</h3>
                                                        <div className="flex items-center gap-3 flex-wrap">
                                                            {t.due_date && (
                                                                <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-md">
                                                                    📅 {new Date(t.due_date).toLocaleDateString()}
                                                                </span>
                                                            )}
                                                            <span className={`text-xs px-3 py-1 rounded-full font-medium ${t.status === 'done'
                                                                ? 'bg-green-100 text-green-700'
                                                                : t.status === 'in_progress'
                                                                    ? 'bg-blue-100 text-blue-700'
                                                                    : 'bg-yellow-100 text-yellow-700'
                                                                }`}>
                                                                {t.status === 'done' ? '✓ Done' : t.status === 'in_progress' ? '⏳ In Progress' : '📋 To Do'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        {tasks.length === 0 && (
                                            <div className="text-center py-12">
                                                <div className="text-6xl mb-4 opacity-20">📝</div>
                                                <p className="text-gray-700 text-lg">No tasks yet. Create one below!</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Add Task Form */}
                                    <form onSubmit={handleCreateTask} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100">
                                        <h3 className="text-lg font-bold text-black mb-4">Add New Task</h3>
                                        <div className="flex flex-col sm:flex-row gap-3 mb-3">
                                            <input
                                                type="text"
                                                placeholder="Task Title"
                                                className="input-modern flex-1 text-black"
                                                value={newTaskTitle}
                                                onChange={(e) => setNewTaskTitle(e.target.value)}
                                                required
                                            />
                                            {user.is_pro && (
                                                <input
                                                    type="date"
                                                    className="input-modern sm:w-auto text-black"
                                                    value={newTaskDueDate}
                                                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                                                />
                                            )}
                                        </div>
                                        {!user.is_pro && (
                                            <p className="text-xs text-gray-600 mb-3 bg-white/60 p-2 rounded-lg">
                                                💡 Upgrade to Pro to add due dates and labels
                                            </p>
                                        )}
                                        <button
                                            type="submit"
                                            className="btn-primary px-6 py-2.5 rounded-lg text-sm font-semibold"
                                        >
                                            + Add Task
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-16">
                                    <div className="text-8xl mb-6 opacity-20">📁</div>
                                    <p className="text-gray-700 text-xl mb-4">Please select or create a project to get started</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
