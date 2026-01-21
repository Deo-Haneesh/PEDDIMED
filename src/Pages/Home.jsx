import React, { useState } from 'react';
import Header from '../Components/Header';
import Specialties from '../Components/Specialties';
import VideoRecorder from '../Components/VideoRecorder';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Video } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [isRecorderOpen, setIsRecorderOpen] = useState(false);

    const scrollToSpecialties = () => {
        const element = document.getElementById('Specialties');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 relative overflow-hidden">
                {/* Background Blob */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-[#319795]/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-[#2C7A7B]/10 rounded-full blur-3xl -z-10"></div>

                <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="bg-[#319795]/10 text-[#319795] px-4 py-2 rounded-full font-bold text-sm tracking-wide uppercase mb-6 inline-block">
                            Telemedicine for Rural India
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 tracking-tight mb-6 leading-tight">
                            Healthcare at your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#319795] to-[#2C7A7B]">
                                Finger Tips
                            </span>
                        </h1>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Skip the long travel. Connect with certified specialists instantly through AI-powered diagnosis and video consultations.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => navigate('/doctors')}
                                className="bg-[#319795] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:bg-[#2C7A7B] transition-all transform hover:-translate-y-1"
                            >
                                Book Consultation
                            </button>
                            <button
                                onClick={scrollToSpecialties}
                                className="px-8 py-4 border-2 border-gray-200 text-gray-600 rounded-xl font-bold text-lg hover:bg-white hover:border-[#319795] transition-all bg-white/50 backdrop-blur-sm"
                            >
                                Learn More
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Specialties Section (Symptom Grid) */}
            <Specialties />

            {/* Floating Record Button */}
            <motion.button
                onClick={() => setIsRecorderOpen(true)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded-full shadow-2xl z-40 border-4 border-white flex items-center gap-2 group"
            >
                <Video size={24} />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap font-bold">
                    Record Symptoms
                </span>
            </motion.button>

            {/* Recorder Modal */}
            {isRecorderOpen && (
                <VideoRecorder onClose={() => setIsRecorderOpen(false)} />
            )}
        </>
    );
};

export default Home;
