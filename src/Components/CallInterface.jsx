import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Signal, Wifi, WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';

const CallInterface = ({ doctor, onEndCall }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState("good"); // good, poor, lost
    const [callDuration, setCallDuration] = useState(0);

    // Simulate connection fluctuations for demo
    useEffect(() => {
        const interval = setInterval(() => {
            const statuses = ["good", "good", "good", "poor", "good"];
            setConnectionStatus(statuses[Math.floor(Math.random() * statuses.length)]);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    // Timer
    useEffect(() => {
        const timer = setInterval(() => setCallDuration(prev => prev + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="fixed inset-0 z-50 bg-gray-900 flex flex-col">
            {/* Remote Video Area (Doctor) */}
            <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                {/* Placeholder for Doctor Video */}
                <div className={`absolute inset-0 bg-gray-800 ${connectionStatus === 'lost' ? 'opacity-50' : ''}`}>
                    <img
                        src={`https://i.pravatar.cc/500?u=${doctor?.id || 1}`}
                        alt="Doctor"
                        className="w-full h-full object-cover opacity-80"
                    />
                </div>

                {/* Connection Status Overlay */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                            <img src={`https://i.pravatar.cc/150?u=${doctor?.id || 1}`} alt="Doc" className="w-full h-full" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-sm">{doctor?.name || "Dr. Specialist"}</p>
                            <p className="text-white/60 text-xs">{formatTime(callDuration)}</p>
                        </div>
                    </div>

                    <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 backdrop-blur-md
            ${connectionStatus === 'good' ? 'bg-green-500/20 text-green-400' :
                            connectionStatus === 'poor' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-500'}
          `}>
                        {connectionStatus === 'good' && <Wifi size={14} />}
                        {connectionStatus === 'poor' && <Signal size={14} />}
                        {connectionStatus === 'lost' && <WifiOff size={14} />}
                        {connectionStatus === 'good' ? 'Strong Connection' : connectionStatus === 'poor' ? 'Weak Signal' : 'Reconnecting...'}
                    </div>
                </div>

                {/* Poor Connection Warning */}
                {connectionStatus === 'poor' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-black/70 px-6 py-3 rounded-xl text-white text-center">
                            <p className="font-bold text-yellow-500 mb-1">Network Unstable</p>
                            <p className="text-sm text-gray-300">Switching to low bandwidth mode...</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Local Video (Self View) */}
            <div className="absolute bottom-24 right-4 w-32 h-40 bg-black rounded-xl border-2 border-gray-700 shadow-xl overflow-hidden">
                {isVideoOff ? (
                    <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500">
                        <VideoOff size={24} />
                    </div>
                ) : (
                    <div className="w-full h-full bg-gray-700 relative">
                        {/* Mock self view */}
                        <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
                            [You]
                        </div>
                    </div>
                )}
            </div>

            {/* Controls Bar */}
            <div className="h-24 bg-gray-900 border-t border-gray-800 flex items-center justify-center gap-6 px-6">
                <ControlBtn
                    icon={isMuted ? MicOff : Mic}
                    active={isMuted}
                    onClick={() => setIsMuted(!isMuted)}
                    label={isMuted ? "Unmute" : "Mute"}
                />

                <button
                    onClick={onEndCall}
                    className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 transition-all transform hover:scale-110 active:scale-95 mx-4 ring-4 ring-red-600/20"
                >
                    <PhoneOff size={32} className="text-white fill-current" />
                </button>

                <ControlBtn
                    icon={isVideoOff ? VideoOff : Video}
                    active={isVideoOff}
                    onClick={() => setIsVideoOff(!isVideoOff)}
                    label={isVideoOff ? "Start Video" : "Stop Video"}
                />
            </div>
        </div>
    );
};

const ControlBtn = ({ icon: Icon, active, onClick, label }) => (
    <div className="flex flex-col items-center gap-1">
        <button
            onClick={onClick}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${active ? 'bg-white text-gray-900' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
        >
            <Icon size={20} />
        </button>
        <span className="text-xs text-gray-400">{label}</span>
    </div>
);

export default CallInterface;
