import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, Video } from 'lucide-react';
import BookingModal from '../Components/BookingModal';
import CallModal from '../Components/CallModal';

const doctors = [
    { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiologist", rating: 4.8, exp: "12 years", location: "City Hospital", fee: "₹800" },
    { id: 2, name: "Dr. Rajesh Kumar", specialty: "Dermatologist", rating: 4.9, exp: "8 years", location: "Skin Care Clinic", fee: "₹600" },
    { id: 3, name: "Dr. Emily Chen", specialty: "Pediatrician", rating: 4.7, exp: "10 years", location: "Children's Center", fee: "₹700" },
    { id: 4, name: "Dr. Michael Brown", specialty: "Orthopedic", rating: 4.6, exp: "15 years", location: "Spine Institute", fee: "₹1000" },
    { id: 5, name: "Dr. Priya Patel", specialty: "Gynecologist", rating: 4.9, exp: "9 years", location: "Women's Wellness", fee: "₹750" },
    { id: 6, name: "Dr. David Wilson", specialty: "Neurologist", rating: 4.8, exp: "14 years", location: "Brain Health", fee: "₹1200" },
];

const Doctors = () => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isCallOpen, setIsCallOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const handleBook = (doctor) => {
        setSelectedDoctor(doctor);
        setIsBookingOpen(true);
    };

    const handleCall = (doctor) => {
        setSelectedDoctor(doctor);
        setIsCallOpen(true);
    };

    const closeBooking = () => {
        setIsBookingOpen(false);
        setSelectedDoctor(null);
    };

    const closeCall = () => {
        setIsCallOpen(false);
        setSelectedDoctor(null);
    };

    return (
        <>
            <div className="pt-20 min-h-screen bg-gray-50 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">Find a Specialized Doctor</h1>
                        <p className="text-gray-500 mt-2">Book appointments with top specialists near you</p>
                    </div>

                    {/* Search & Filter */}
                    <div className="flex flex-col md:flex-row gap-4 mb-8">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search doctors, surgeons, specialists..."
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#319795]"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-600">
                            <Filter size={20} />
                            Filters
                        </button>
                    </div>

                    {/* Doctor Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {doctors.map((doc) => (
                            <div key={doc.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-5 flex flex-col gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                                        <img src={`https://i.pravatar.cc/150?u=${doc.id}`} alt={doc.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">{doc.name}</h3>
                                        <p className="text-[#319795] font-medium text-sm">{doc.specialty}</p>
                                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                                            <span className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400" /> {doc.rating}</span>
                                            <span>•</span>
                                            <span>{doc.exp} exp</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-gray-500 text-sm bg-gray-50 p-2 rounded-lg">
                                    <MapPin size={16} />
                                    <span>{doc.location}</span>
                                    <span className="ml-auto font-bold text-gray-700">{doc.fee}</span>
                                </div>

                                <div className="flex gap-2 mt-auto">
                                    <button
                                        onClick={() => handleBook(doc)}
                                        className="flex-1 bg-[#319795] text-white py-2.5 rounded-xl font-medium hover:bg-[#2C7A7B] transition-colors"
                                    >
                                        Book Appointment
                                    </button>
                                    <button
                                        onClick={() => handleCall(doc)}
                                        className="w-12 bg-blue-50 text-[#319795] rounded-xl flex items-center justify-center hover:bg-blue-100 transition-colors"
                                        title="Video Call"
                                    >
                                        <Video size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            <BookingModal
                isOpen={isBookingOpen}
                onClose={closeBooking}
                doctor={selectedDoctor}
            />

            <CallModal
                isOpen={isCallOpen}
                onClose={closeCall}
                doctor={selectedDoctor}
            />
        </>
    );
};

export default Doctors;
