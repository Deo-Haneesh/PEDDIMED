import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Calendar, Clock } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, doctor }) => {
    const [step, setStep] = useState(1); // 1: Form, 2: Success

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setStep(2);
        }, 1000);
    };

    const handleClose = () => {
        setStep(1);
        onClose();
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={handleClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {step === 1 ? (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
                                <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 font-bold text-xl">×</button>
                            </div>

                            <div className="bg-blue-50 p-4 rounded-xl mb-6">
                                <p className="text-sm text-gray-500">Booking with</p>
                                <p className="font-bold text-[#319795] text-lg">{doctor?.name}</p>
                                <p className="text-sm text-gray-600">{doctor?.specialty}</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                                        <input type="date" required className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-[#319795] outline-none" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Time</label>
                                    <div className="relative">
                                        <Clock className="absolute left-3 top-3 text-gray-400" size={18} />
                                        <select className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-[#319795] outline-none">
                                            <option>09:00 AM</option>
                                            <option>10:00 AM</option>
                                            <option>11:30 AM</option>
                                            <option>02:00 PM</option>
                                            <option>04:00 PM</option>
                                        </select>
                                    </div>
                                </div>
                                <button type="submit" className="w-full bg-[#319795] text-white py-3 rounded-xl font-bold hover:bg-[#2C7A7B] transition-colors shadow-md mt-2">
                                    Confirm Booking
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="p-8 text-center bg-white flex flex-col items-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                <Check size={40} className="text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
                            <p className="text-gray-500 mb-6">Your appointment with {doctor?.name} has been scheduled successfully.</p>
                            <button onClick={handleClose} className="bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                                Done
                            </button>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default BookingModal;
