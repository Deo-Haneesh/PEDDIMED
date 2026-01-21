import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, Video } from 'lucide-react';
import CallInterface from './CallInterface';

const CallModal = ({ isOpen, onClose, doctor, isVideo = true }) => {
    const [callStatus, setCallStatus] = useState('incoming'); // incoming, connected, ended

    // Reset state when modal opens
    useEffect(() => {
        if (isOpen) setCallStatus('incoming');
    }, [isOpen]);

    // Simulate picking up
    useEffect(() => {
        if (isOpen && callStatus === 'incoming') {
            const timer = setTimeout(() => {
                setCallStatus('connected');
            }, 2500); // Connect after 2.5s
            return () => clearTimeout(timer);
        }
    }, [isOpen, callStatus]);

    const handleEndCall = () => {
        setCallStatus('ended');
        setTimeout(onClose, 1000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
            >
                {callStatus === 'connected' ? (
                    <CallInterface doctor={doctor} onEndCall={handleEndCall} />
                ) : (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex flex-col items-center justify-center w-full h-full text-white"
                    >
                        {/* Avatar pulsing */}
                        <div className="relative mb-8">
                            <div className="absolute inset-0 bg-[#319795]/30 rounded-full animate-ping"></div>
                            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#319795] relative z-10 shadow-2xl">
                                <img src={`https://i.pravatar.cc/150?u=${doctor?.id || 1}`} alt="Doctor" className="w-full h-full object-cover" />
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold mb-2">{doctor?.name || "Dr. Specialist"}</h2>
                        <p className="text-gray-400 mb-12 animate-pulse">
                            {callStatus === 'incoming' ? "Connecting to secure line..." : "Call Ended"}
                        </p>

                        <button
                            onClick={onClose}
                            className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 transition-all transform hover:scale-110"
                        >
                            <PhoneOff size={32} className="text-white fill-current" />
                        </button>
                    </motion.div>
                )}
            </motion.div>
        </AnimatePresence>
    );
};

export default CallModal;
