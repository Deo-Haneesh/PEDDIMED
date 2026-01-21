import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LoginModal from "./LoginModal";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const handleLogin = (userData) => {
        setUser(userData);
        setIsLoginOpen(false);
    };

    const handleLogout = () => {
        setUser(null);
    }

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Doctors", path: "/doctors" },
        { name: "Consult", path: "/doctors" },
        { name: "Records", path: "/records" },
    ];

    return (
        <>
            <nav className="fixed w-full z-40 bg-white/80 backdrop-blur-md shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-[#319795] p-1.5 rounded-lg">
                                <span className="text-white font-bold text-xl">P</span>
                            </div>
                            <span className="font-bold text-2xl text-gray-800">PEDDIMED</span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-gray-600 hover:text-[#319795] font-medium transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {user ? (
                                <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
                                    <div className="w-8 h-8 bg-[#319795] rounded-full flex items-center justify-center text-white font-bold text-sm">
                                        {user.name.charAt(0)}
                                    </div>
                                    <span className="font-medium text-gray-700 text-sm hidden lg:block">{user.name}</span>
                                    <button onClick={handleLogout} className="text-gray-400 hover:text-red-500 ml-2" title="Logout">
                                        <LogOut size={16} />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setIsLoginOpen(true)}
                                    className="bg-[#319795] text-white px-5 py-2 rounded-full font-medium hover:bg-[#2C7A7B] transition-all transform hover:scale-105 shadow-md flex items-center gap-2"
                                >
                                    <User size={18} />
                                    Login
                                </button>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-gray-600 hover:text-[#319795] p-2"
                            >
                                {isOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t"
                        >
                            <div className="px-4 pt-2 pb-6 space-y-2 text-center">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className="block py-3 text-gray-600 hover:text-[#319795] font-medium"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="pt-2">
                                    {user ? (
                                        <div className="flex flex-col items-center gap-2 bg-gray-50 p-4 rounded-xl">
                                            <div className="w-10 h-10 bg-[#319795] rounded-full flex items-center justify-center text-white font-bold">
                                                {user.name.charAt(0)}
                                            </div>
                                            <span className="font-bold text-gray-700">{user.name}</span>
                                            <button onClick={handleLogout} className="text-red-500 text-sm font-medium">Sign Out</button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => { setIsLoginOpen(true); setIsOpen(false); }}
                                            className="w-full bg-[#319795] text-white px-5 py-3 rounded-xl font-medium shadow-md"
                                        >
                                            Login / Sign Up
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* Login Modal */}
            <LoginModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                onLogin={handleLogin}
            />
        </>
    );
};

export default Header;
