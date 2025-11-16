import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';

const StaffDashboard = () => {
    const { user } = useAuth();
    const [patients, setPatients] = useState([]);
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBill, setSelectedBill] = useState(null);
    const [showBillModal, setShowBillModal] = useState(false);
    const [billForm, setBillForm] = useState({
        patient_id: '',
        total_amount: '',
        payment_status: 'Pending',
        details: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [patientsRes, billsRes] = await Promise.all([
                api.get('/patients/all'),
                api.get('/bills')
            ]);
            setPatients(patientsRes.data);
            setBills(billsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBill = async (e) => {
        e.preventDefault();
        try {
            await api.post('/bills', billForm);
            setShowBillModal(false);
            setBillForm({ patient_id: '', total_amount: '', payment_status: 'Pending', details: '' });
            alert('Bill created successfully!');
            fetchData();
        } catch (error) {
            console.error('Error creating bill:', error);
            alert('Failed to create bill');
        }
    };

    const handleUpdateBill = async (bill) => {
        setSelectedBill(bill);
        setShowBillModal(true);
        setBillForm({
            patient_id: bill.patient_id,
            total_amount: bill.total_amount,
            payment_status: bill.payment_status,
            details: bill.details || ''
        });
    };

    const handleSaveBill = async (e) => {
        e.preventDefault();
        try {
            if (selectedBill) {
                await api.put(`/bills/${selectedBill.bill_id}`, billForm);
                alert('Bill updated successfully!');
            } else {
                await handleCreateBill(e);
                return;
            }
            setShowBillModal(false);
            setSelectedBill(null);
            setBillForm({ patient_id: '', total_amount: '', payment_status: 'Pending', details: '' });
            fetchData();
        } catch (error) {
            console.error('Error saving bill:', error);
            alert('Failed to save bill');
        }
    };

    const handleDeleteBill = async (billId) => {
        if (window.confirm('Are you sure you want to delete this bill?')) {
            try {
                await api.delete(`/bills/${billId}`);
                alert('Bill deleted successfully!');
                fetchData();
            } catch (error) {
                console.error('Error deleting bill:', error);
                alert('Failed to delete bill');
            }
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl">Loading...</div>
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
                    👩‍💼 Staff Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Welcome, {user?.name}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-blue-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">👥</div>
                    <div className="text-2xl font-bold">{patients.length}</div>
                    <div className="text-blue-100">Total Patients</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="bg-yellow-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">💰</div>
                    <div className="text-2xl font-bold">{bills.length}</div>
                    <div className="text-yellow-100">Total Bills</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-red-500 text-white p-6 rounded-xl shadow-lg"
                >
                    <div className="text-3xl mb-2">⚠️</div>
                    <div className="text-2xl font-bold">
                        {bills.filter(b => b.payment_status === 'Pending').length}
                    </div>
                    <div className="text-red-100">Pending Bills</div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Manage Bills
                    </h2>
                    <button
                        onClick={() => {
                            setSelectedBill(null);
                            setShowBillModal(true);
                            setBillForm({ patient_id: '', total_amount: '', payment_status: 'Pending', details: '' });
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                        + Create Bill
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-700">
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                    Patient
                                </th>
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
                                    Actions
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
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                        {bill.patient_name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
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
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => handleUpdateBill(bill)}
                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteBill(bill.bill_id)}
                                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            {showBillModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                            {selectedBill ? 'Edit Bill' : 'Create Bill'}
                        </h2>
                        <form onSubmit={handleSaveBill} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Patient
                                </label>
                                <select
                                    value={billForm.patient_id}
                                    onChange={(e) => setBillForm({ ...billForm, patient_id: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    required
                                    disabled={!!selectedBill}
                                >
                                    <option value="">Select Patient</option>
                                    {patients.map(patient => (
                                        <option key={patient.patient_id} value={patient.patient_id}>
                                            {patient.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Total Amount
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={billForm.total_amount}
                                    onChange={(e) => setBillForm({ ...billForm, total_amount: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Payment Status
                                </label>
                                <select
                                    value={billForm.payment_status}
                                    onChange={(e) => setBillForm({ ...billForm, payment_status: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Partial">Partial</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Details
                                </label>
                                <textarea
                                    value={billForm.details}
                                    onChange={(e) => setBillForm({ ...billForm, details: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                                    rows="3"
                                />
                            </div>
                            <div className="flex space-x-3">
                                <button
                                    type="submit"
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors"
                                >
                                    {selectedBill ? 'Update Bill' : 'Create Bill'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowBillModal(false);
                                        setSelectedBill(null);
                                    }}
                                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold py-2 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default StaffDashboard;
