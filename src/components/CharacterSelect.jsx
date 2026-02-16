import React, { useState, useRef } from 'react';
import { Camera, Upload, User } from 'lucide-react';

const CharacterSelect = ({ onStart }) => {
    const [image, setImage] = useState(null);
    const videoRef = useRef(null);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const startCamera = async () => {
        setIsCameraOpen(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access camera. Please upload a file instead.");
            setIsCameraOpen(false);
        }
    };

    const capturePhoto = () => {
        const video = videoRef.current;
        if (video) {
            const canvas = document.createElement('canvas');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            setImage(canvas.toDataURL('image/png'));

            // Stop stream
            const stream = video.srcObject;
            const tracks = stream.getTracks();
            tracks.forEach(track => track.stop());
            setIsCameraOpen(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Corporate Clash
            </h1>
            <p className="text-gray-400">Identify yourself before the meeting.</p>

            {/* Avatar Preview */}
            <div className="w-48 h-48 rounded-full border-4 border-dashed border-gray-600 flex items-center justify-center overflow-hidden bg-gray-800 relative">
                {image ? (
                    <img src={image} alt="Avatar" className="w-full h-full object-cover" />
                ) : isCameraOpen ? (
                    <video ref={videoRef} autoPlay className="w-full h-full object-cover" />
                ) : (
                    <User size={64} className="text-gray-600" />
                )}
            </div>

            {/* Actions */}
            <div className="flex gap-4">
                {isCameraOpen ? (
                    <button
                        onClick={capturePhoto}
                        className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg font-semibold transition-colors"
                    >
                        <Camera size={20} /> Capture
                    </button>
                ) : (
                    <>
                        <label className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg cursor-pointer transition-colors">
                            <Upload size={20} /> Upload
                            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                        </label>
                        <button
                            onClick={startCamera}
                            className="flex items-center gap-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                        >
                            <Camera size={20} /> Camera
                        </button>
                        <button
                            id="test-flow-btn"
                            onClick={async () => {
                                try {
                                    const response = await fetch('/testImg.png');
                                    const blob = await response.blob();
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        setImage(reader.result);
                                    };
                                    reader.readAsDataURL(blob);
                                } catch (e) {
                                    console.error("Failed to load test image", e);
                                }
                            }}
                            className="flex items-center gap-2 px-6 py-3 bg-indigo-900/50 hover:bg-indigo-800/50 rounded-lg transition-colors text-xs text-indigo-300 border border-indigo-700/50"
                        >
                            Test Flow
                        </button>
                    </>
                )}
            </div>

            {/* Start Button */}
            {image && (
                <button
                    onClick={() => onStart(image)}
                    className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all mt-4"
                >
                    ENTER MEETING
                </button>
            )}
        </div>
    );
};

export default CharacterSelect;
