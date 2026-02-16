import React, { useState } from 'react';
import { User, ShieldCheck } from 'lucide-react';

const CharacterSelect = ({ onStart }) => {
    const [name, setName] = useState('');
    const [gender, setGender] = useState('male'); // male, female

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onStart({ name: name.trim(), gender });
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6 p-4 select-none">
            <div className="space-y-2">
                <h1 className="text-5xl font-black bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 bg-clip-text text-transparent italic tracking-tighter uppercase">
                    Corporate Clash
                </h1>
                <p className="text-gray-400 font-mono text-sm uppercase tracking-widest bg-black/40 px-4 py-1 rounded inline-block">
                    New Hire Onboarding
                </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full max-w-sm bg-black/60 backdrop-blur-md p-8 rounded-2xl border-4 border-yellow-500 shadow-2xl space-y-6">
                {/* Name Input */}
                <div className="space-y-2 text-left">
                    <label className="text-yellow-400 font-bold text-xs uppercase tracking-widest ml-1">Employee Name</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ex: John Doe"
                            className="w-full bg-gray-900 border-2 border-gray-700 p-4 rounded-xl text-white focus:border-yellow-500 outline-none transition-all font-bold placeholder:text-gray-600"
                            required
                        />
                        <User size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Gender Selection */}
                <div className="space-y-2 text-left">
                    <label className="text-yellow-400 font-bold text-xs uppercase tracking-widest ml-1">Department (Gender)</label>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setGender('male')}
                            className={`py-3 rounded-xl border-2 font-bold transition-all ${gender === 'male' ? 'bg-blue-600 border-white text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
                        >
                            MALE
                        </button>
                        <button
                            type="button"
                            onClick={() => setGender('female')}
                            className={`py-3 rounded-xl border-2 font-bold transition-all ${gender === 'female' ? 'bg-pink-600 border-white text-white shadow-[0_0_15px_rgba(219,39,119,0.5)]' : 'bg-gray-800 border-gray-700 text-gray-500'}`}
                        >
                            FEMALE
                        </button>
                    </div>
                </div>

                {/* Action */}
                <button
                    type="submit"
                    className="w-full py-5 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-black text-xl rounded-xl shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 border-b-4 border-yellow-800"
                >
                    <ShieldCheck size={28} />
                    ENTER MEETING
                </button>
            </form>

            <div className="mt-8 text-gray-500 text-xs font-mono animate-pulse">
                STRESS LEVELS: OPTIMAL | COFFEE STATUS: FULL
            </div>
        </div>
    );
};

export default CharacterSelect;
