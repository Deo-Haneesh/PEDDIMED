import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpecialtiesData from "../Constants/SpecialtiesData";
import { useNavigate } from "react-router-dom";

// Demo data for symptoms - prototype output
const symptomDemoData = {
    "Anxiety": {
        urgency: "Moderate",
        urgencyColor: "bg-yellow-500",
        specialist: "Psychiatrist / Psychologist",
        causes: ["Stress", "Lifestyle factors", "Medical conditions", "Genetics"],
        homeRemedies: ["Deep breathing exercises", "Regular exercise", "Limit caffeine", "Get adequate sleep"],
        warning: "Seek immediate help if experiencing panic attacks or suicidal thoughts",
        consultFee: "₹300 - ₹800"
    },
    "Back Pain": {
        urgency: "Moderate",
        urgencyColor: "bg-yellow-500",
        specialist: "Orthopedic / Physiotherapist",
        causes: ["Poor posture", "Muscle strain", "Herniated disc", "Arthritis"],
        homeRemedies: ["Hot/cold compress", "Gentle stretching", "OTC pain relievers", "Maintain good posture"],
        warning: "Seek immediate care if pain radiates to legs or causes numbness",
        consultFee: "₹400 - ₹1000"
    },
    "Diarrhoea": {
        urgency: "High",
        urgencyColor: "bg-red-500",
        specialist: "Gastroenterologist / General Physician",
        causes: ["Viral infection", "Food poisoning", "Bacterial infection", "Medication side effects"],
        homeRemedies: ["Stay hydrated with ORS", "BRAT diet", "Avoid dairy", "Rest"],
        warning: "Seek immediate help if blood in stool or severe dehydration",
        consultFee: "₹250 - ₹600"
    },
    "Ear Pain": {
        urgency: "Moderate",
        urgencyColor: "bg-yellow-500",
        specialist: "ENT Specialist",
        causes: ["Ear infection", "Wax buildup", "Swimmer's ear", "TMJ disorder"],
        homeRemedies: ["Warm compress", "Keep ear dry", "OTC pain relief", "Elevate head while sleeping"],
        warning: "Seek immediate care for severe pain, fever, or discharge",
        consultFee: "₹350 - ₹700"
    },
    "Vomiting": {
        urgency: "High",
        urgencyColor: "bg-red-500",
        specialist: "General Physician / Gastroenterologist",
        causes: ["Food poisoning", "Viral gastroenteritis", "Motion sickness", "Pregnancy"],
        homeRemedies: ["Small sips of water", "Ginger tea", "Avoid solid food initially", "Rest"],
        warning: "Seek immediate help if blood in vomit or unable to keep liquids down",
        consultFee: "₹250 - ₹500"
    },
    "Head Injury": {
        urgency: "Critical",
        urgencyColor: "bg-red-600",
        specialist: "Neurologist / Emergency Medicine",
        causes: ["Falls", "Accidents", "Sports injuries", "Violence"],
        homeRemedies: ["Apply ice pack", "Rest in dark room", "Monitor consciousness", "Do NOT sleep immediately"],
        warning: "SEEK EMERGENCY CARE if unconscious, confused, or persistent headache",
        consultFee: "₹500 - ₹1500"
    },
    "Nausea": {
        urgency: "Low",
        urgencyColor: "bg-green-500",
        specialist: "General Physician",
        causes: ["Indigestion", "Motion sickness", "Medication side effects", "Pregnancy"],
        homeRemedies: ["Ginger or peppermint tea", "Small bland meals", "Fresh air", "Avoid strong smells"],
        warning: "Consult if persisting more than 48 hours or accompanied by severe pain",
        consultFee: "₹200 - ₹400"
    },
    "Period Cramps": {
        urgency: "Low",
        urgencyColor: "bg-green-500",
        specialist: "Gynecologist",
        causes: ["Menstruation", "Endometriosis", "Fibroids", "PID"],
        homeRemedies: ["Heat pad on abdomen", "Light exercise", "OTC painkillers", "Herbal teas"],
        warning: "Consult if extremely severe or affecting daily activities",
        consultFee: "₹400 - ₹900"
    },
    "Knee Pain": {
        urgency: "Moderate",
        urgencyColor: "bg-yellow-500",
        specialist: "Orthopedic Surgeon",
        causes: ["Arthritis", "Ligament injury", "Overuse", "Obesity"],
        homeRemedies: ["RICE method", "Knee exercises", "Weight management", "Supportive footwear"],
        warning: "Seek care if unable to bear weight or visible deformity",
        consultFee: "₹500 - ₹1200"
    },
    "Sleeplessness": {
        urgency: "Low",
        urgencyColor: "bg-green-500",
        specialist: "Sleep Specialist / Psychiatrist",
        causes: ["Stress", "Poor sleep hygiene", "Medical conditions", "Medications"],
        homeRemedies: ["Fixed sleep schedule", "Limit screen time", "Avoid caffeine", "Relaxation techniques"],
        warning: "Consult if persistent for more than 3 weeks",
        consultFee: "₹400 - ₹1000"
    }
};

// Default demo data
const defaultDemoData = {
    urgency: "Moderate",
    urgencyColor: "bg-yellow-500",
    specialist: "General Physician",
    causes: ["Various factors", "Lifestyle", "Environmental", "Medical conditions"],
    homeRemedies: ["Rest", "Stay hydrated", "Monitor symptoms", "Healthy diet"],
    warning: "Consult a doctor if symptoms persist or worsen",
    consultFee: "₹200 - ₹500"
};

function SymptomModal({ isOpen, onClose, symptom, img, specialization }) {
    const navigate = useNavigate();

    if (!isOpen) return null;

    const demoData = symptomDemoData[symptom] || defaultDemoData;

    const handleConsultNow = () => {
        // Navigate to doctors page (mock)
        navigate("/doctors");
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: 50 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-[#319795] to-[#2C7A7B] p-6 rounded-t-2xl">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-xl">
                                <img src={img} alt={symptom} className="h-12 w-12 object-contain" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{symptom}</h2>
                                <p className="text-white/80 text-sm">AI-Powered Analysis</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="ml-auto text-white/80 hover:text-white text-2xl font-bold"
                            >
                                ×
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-5">
                        {/* Urgency Level */}
                        <div className="flex items-center gap-3">
                            <span className="text-gray-600 font-medium">Urgency Level:</span>
                            <span className={`${demoData.urgencyColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                                {demoData.urgency}
                            </span>
                        </div>

                        {/* Recommended Specialist */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">👨‍⚕️</span>
                                <span className="font-bold text-gray-800">Recommended Specialist</span>
                            </div>
                            <p className="text-[#319795] font-semibold text-lg">{demoData.specialist}</p>
                            <p className="text-gray-500 text-sm mt-1">Consultation Fee: {demoData.consultFee}</p>
                        </div>

                        {/* Possible Causes */}
                        <div>
                            <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                                <span className="text-xl">🔍</span> Possible Causes
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {demoData.causes.map((cause, idx) => (
                                    <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                        {cause}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Home Remedies */}
                        <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <span className="text-xl">🏠</span> Home Remedies
                            </h3>
                            <ul className="space-y-2">
                                {demoData.homeRemedies.map((remedy, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                                        <span className="text-green-500">✓</span> {remedy}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Warning */}
                        <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                            <div className="flex items-start gap-2">
                                <span className="text-xl">⚠️</span>
                                <p className="text-red-700 font-medium">{demoData.warning}</p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={handleConsultNow}
                                className="flex-1 bg-gradient-to-r from-[#319795] to-[#2C7A7B] text-white py-3 rounded-xl font-bold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                            >
                                Consult Now 👨‍⚕️
                            </button>
                            <button
                                onClick={onClose}
                                className="px-6 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-3 rounded-b-2xl border-t">
                        <p className="text-xs text-gray-400 text-center">
                            ⓘ This is a prototype demo. Consult a real doctor for actual medical advice.
                        </p>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

function Card({ img, category, specialization, onSymptomClick }) {
    const handleOnClick = () => {
        onSymptomClick(category, img, specialization);
    };

    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col justify-center items-center cursor-pointer group"
            onClick={handleOnClick}
        >
            <div className="rural-card p-4 mb-4 flex items-center justify-center">
                <img
                    src={img}
                    alt={category}
                    className="h-16 w-16 object-contain"
                />
            </div>
            <div className="font-bold text-lg text-[#2D3748] group-hover:text-[#319795] text-center px-2 transition-colors">
                {category}
            </div>
        </motion.div>
    );
}

const Specialties = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedSymptom, setSelectedSymptom] = useState(null);

    const handleSymptomClick = (category, img, specialization) => {
        setSelectedSymptom({ category, img, specialization });
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedSymptom(null);
    };

    return (
        <>
            <div className="mt-2 mb-20 md:mx-12" id="Specialties">
                <div className="flex flex-col justify-center items-center pb-6 md:pb-10 mx-10">
                    <h1 className="text-center text-3xl font-bold text-[#2D3748]">
                        Choose from <span className="text-[#319795]">Symptoms</span>
                    </h1>
                    <span className="w-44 h-1 m-6 bg-[#319795] rounded-full"></span>
                </div>
                <div className="w-auto h-auto grid md:grid-cols-6 grid-cols-3 mx-6 align-top items-start gap-4">
                    {SpecialtiesData.map((icon, index) => (
                        <motion.div
                            key={icon.key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                img={icon.icon}
                                category={icon.category}
                                specialization={icon.specialization}
                                onSymptomClick={handleSymptomClick}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Demo Modal */}
            <SymptomModal
                isOpen={modalOpen}
                onClose={closeModal}
                symptom={selectedSymptom?.category}
                img={selectedSymptom?.img}
                specialization={selectedSymptom?.specialization}
            />
        </>
    );
};

export default Specialties;
