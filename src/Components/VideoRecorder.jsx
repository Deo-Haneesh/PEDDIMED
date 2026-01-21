import React, { useState, useRef } from 'react';
import { Video, Mic, Square, Play, Send, RotateCcw, X } from 'lucide-react';

const VideoRecorder = ({ onClose }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [mediaBlobUrl, setMediaBlobUrl] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    const mediaRecorderRef = useRef(null);
    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const chunksRef = useRef([]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            videoRef.current.srcObject = stream;
            streamRef.current = stream;

            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);
                setMediaBlobUrl(url);
                // Stop all tracks to release camera
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing media devices:", err);
            alert("Could not access camera/microphone. Please check permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const resetRecording = () => {
        setMediaBlobUrl(null);
        setUploadSuccess(false);
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }
        // ready to start again?
        // User needs to click start again
    };

    const handleSend = () => {
        setIsUploading(true);
        // Mock upload
        setTimeout(() => {
            setIsUploading(false);
            setUploadSuccess(true);
            setTimeout(() => {
                onClose(); // Close after success
            }, 2000);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 rounded-2xl overflow-hidden max-w-lg w-full relative border border-gray-700 shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white/70 hover:text-white z-10 p-2 bg-black/40 rounded-full"
                >
                    <X size={24} />
                </button>

                {/* Video Area */}
                <div className="relative aspect-video bg-black flex items-center justify-center">
                    {!mediaBlobUrl ? (
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            playsInline
                            className={`w-full h-full object-cover ${!isRecording && !streamRef.current ? 'hidden' : ''}`}
                        />
                    ) : (
                        <video
                            src={mediaBlobUrl}
                            controls
                            className="w-full h-full object-contain"
                        />
                    )}

                    {/* Initial State / Prompt */}
                    {!isRecording && !mediaBlobUrl && !streamRef.current && (
                        <div className="text-center p-6 text-gray-400">
                            <Video size={48} className="mx-auto mb-3 opacity-50" />
                            <p>Record a short video explaining your symptoms.</p>
                            <p className="text-sm mt-2 opacity-70">Doctors can review this even if your connection is slow.</p>
                        </div>
                    )}

                    {/* Recording Indicator */}
                    {isRecording && (
                        <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-600/80 px-3 py-1 rounded-full animate-pulse">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                            <span className="text-white text-xs font-bold uppercase">Recording</span>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="p-6 bg-gray-800">
                    {!mediaBlobUrl ? (
                        <div className="flex justify-center items-center gap-6">
                            {!isRecording ? (
                                <button
                                    onClick={startRecording}
                                    className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg hover:bg-red-500 transition-all transform hover:scale-105"
                                >
                                    <div className="w-6 h-6 bg-white rounded-full"></div>
                                </button>
                            ) : (
                                <button
                                    onClick={stopRecording}
                                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-200 transition-all transform hover:scale-105"
                                >
                                    <Square size={24} className="text-red-600 fill-current" />
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Preview Actions */}
                            {!uploadSuccess ? (
                                <div className="flex gap-4">
                                    <button
                                        onClick={resetRecording}
                                        className="flex-1 py-3 bg-gray-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-600"
                                    >
                                        <RotateCcw size={18} />
                                        Retake
                                    </button>
                                    <button
                                        onClick={handleSend}
                                        disabled={isUploading}
                                        className="flex-1 py-3 bg-[#319795] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#2C7A7B]"
                                    >
                                        {isUploading ? (
                                            <>
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                Send to Doctor
                                            </>
                                        )}
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center text-green-400 py-2">
                                    <p className="font-bold text-lg mb-1">Video Sent Successfully! ✅</p>
                                    <p className="text-sm text-gray-400">The doctor will review it shortly.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VideoRecorder;
