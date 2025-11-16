import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PatientDashboard = () => {
    const { user } = useAuth();
    const [patientData, setPatientData] = useState(null);
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPatientData();
    }, []);

    const fetchPatientData = async () => {
        try {
            const response = await api.get(`/dashboard/patient/${user?.id}`);
            setPatientData(response.data.patient);
            setBills(response.data.bills || []);
        } catch (error) {
            console.error('Error fetching patient data:', error);
        } finally {
            setLoading(false);
        }
    };

    const chartData = [
        { month: 'Jan', amount: 1500 },
        { month: 'Feb', amount: 800 },
        { month: 'Mar', amount: 1200 },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl">Loading...</div>
            </div>
        );
    }

    if (!patientData) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl text-gray-500">No patient data found</div>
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
                    🧍‍♂️ Patient Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Welcome, {patientData.name || user?.name}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Personal Information
                    </h2>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Age:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.age}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Gender:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.gender}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Disease:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.disease}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Admission Date:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.admission_date}</span>
                        </div>
                        {patientData.discharge_date && (
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Discharge Date:</span>
                                <span className="font-medium text-gray-900 dark:text-white">{patientData.discharge_date}</span>
                            </div>
                        )}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
                >
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        Assigned Doctor
                    </h2>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Name:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.doctor_name}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Specialization:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.specialization}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                            <span className="font-medium text-gray-900 dark:text-white">{patientData.doctor_contact}</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">💰</div>
                    <div className="text-2xl font-bold">
                        {bills.filter(b => b.payment_status === 'Paid').length}
                    </div>
                    <div className="text-blue-100">Paid Bills</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-yellow-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">⚠️</div>
                    <div className="text-2xl font-bold">
                        {bills.filter(b => b.payment_status === 'Pending').length}
                    </div>
                    <div className="text-yellow-100">Pending Bills</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-green-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">💵</div>
                    <div className="text-2xl font-bold">
                        ${bills.filter(b => b.payment_status === 'Paid').reduce((sum, b) => sum + parseFloat(b.total_amount || 0), 0).toFixed(2)}
                    </div>
                    <div className="text-green-100">Total Paid</div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6"
            >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Billing History
                </h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-700">
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Details
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {bills.map((bill, index) => (
                                <motion.tr
                                    key={bill.bill_id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.05 * index }}
                                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                        {bill.date}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                        ${bill.total_amount}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            bill.payment_status === 'Paid'
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                : bill.payment_status === 'Pending'
                                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                                : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                        }`}>
                                            {bill.payment_status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                                        {bill.details}
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Payment Trends
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="amount" fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            </motion.div>
        </div>
    );
};

export default PatientDashboard;
