import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [recentPatients, setRecentPatients] = useState([]);
    const [revenueData, setRevenueData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await api.get('/dashboard/admin');
            setStats(response.data.stats);
            setRecentPatients(response.data.recentPatients);
            setRevenueData(response.data.revenueData);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl">Loading...</div>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl text-gray-500">No data found</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
            >
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    🏥 Admin Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Welcome, {user?.name}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">👥</div>
                    <div className="text-3xl font-bold">{stats.total_patients}</div>
                    <div className="text-blue-100">Total Patients</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-green-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <div className="text-3xl font-bold">{stats.total_doctors}</div>
                    <div className="text-green-100">Total Doctors</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-purple-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">👩‍💼</div>
                    <div className="text-3xl font-bold">{stats.total_staff}</div>
                    <div className="text-purple-100">Total Staff</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-red-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">⚠️</div>
                    <div className="text-3xl font-bold">{stats.pending_bills}</div>
                    <div className="text-red-100">Pending Bills</div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-yellow-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">💰</div>
                    <div className="text-3xl font-bold">{stats.total_bills}</div>
                    <div className="text-yellow-100">Total Bills</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-indigo-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">💵</div>
                    <div className="text-2xl font-bold">${parseFloat(stats.total_revenue).toFixed(2)}</div>
                    <div className="text-indigo-100">Total Revenue</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-teal-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">📊</div>
                    <div className="text-3xl font-bold">{stats.total_revenue > 0 ? ((stats.total_revenue / stats.total_bills).toFixed(2)) : 0}</div>
                    <div className="text-teal-100">Avg. Bill Amount</div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Recent Patients
                    </h2>
                    <div className="space-y-3">
                        {recentPatients.slice(0, 5).map((patient, index) => (
                            <motion.div
                                key={patient.patient_id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * index }}
                                className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                            >
                                <div>
                                    <div className="font-medium text-gray-900 dark:text-white">{patient.name}</div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400">{patient.disease}</div>
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-300">{patient.admission_date}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Revenue Trend
                    </h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Monthly Revenue
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="revenue" fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
};

export default AdminDashboard;
