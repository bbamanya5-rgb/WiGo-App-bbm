import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Navigation2, MoreHorizontal } from 'lucide-react';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="relative w-full h-screen bg-[#1F2023] overflow-hidden">
            {/* MAP BACKGROUND (Mock) */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')" }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
                {/* Mock Route Line and Pins */}
                <div className="absolute top-[35%] left-[30%] w-4 h-4 bg-w-red rounded-full animate-pulse blur-[2px]"></div>
                <div className="absolute top-[35%] left-[30%] w-3 h-3 bg-w-red rounded-full border-2 border-white"></div>
                <svg className="absolute top-[35%] left-[30%] w-full h-[50%] pointer-events-none" style={{ zIndex: 1 }}>
                    <path d="M 10 10 Q 50 150 150 200 T 250 100" fill="transparent" stroke="#FF0000" strokeWidth="4" strokeDasharray="10, 10" />
                </svg>
                <div className="absolute top-[52%] left-[45%] w-4 h-4 rounded-full bg-red-900 border-2 border-white"></div>
            </div>

            {/* HEADER */}
            <div className="absolute top-0 w-full z-10 px-6 pt-12 pb-4 bg-gradient-to-b from-black/90 to-transparent flex justify-between items-center">
                <div className="flex items-center gap-1">
                    <span className="font-bold text-2xl tracking-tighter text-white">WiGo</span>
                    <div className="flex gap-[2px]">
                        <div className="w-2 h-0.5 bg-w-red rotate-12"></div>
                        <div className="w-3 h-0.5 bg-w-red rotate-12"></div>
                        <div className="w-1 h-0.5 bg-w-red rotate-12"></div>
                    </div>
                </div>

                <div className="bg-w-red text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-semibold shadow-lg">
                    <Clock size={14} />
                    <span>ETA 17:44</span>
                </div>
            </div>

            {/* AI CHIP */}
            <div className="absolute top-28 w-full flex justify-center z-10">
                <div className="bg-[#1E1E1E]/90 border border-w-red/50 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <div className="w-2 h-2 bg-w-red rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-white">Meilleur trajet IA pour RDC</span>
                </div>
            </div>

            {/* FAB AI */}
            <div className="absolute bottom-40 right-6 z-10">
                <button className="w-14 h-14 bg-black border-2 border-w-red rounded-full flex items-center justify-center shadow-lg shadow-w-red/20 active:scale-95 transition-transform">
                    <MoreHorizontal className="text-w-red" size={24} />
                </button>
            </div>

            {/* BOTTOM ACTION AREA */}
            <div className="absolute bottom-20 w-full z-20 px-4">
                <div className="bg-[#1E1E1E] rounded-3xl p-2 flex gap-2 shadow-2xl border border-white/5">
                    <button
                        onClick={() => navigate('/address')}
                        className="flex-1 bg-w-red hover:bg-red-600 transition-colors text-white py-4 rounded-2xl font-bold text-lg tracking-wide flex items-center justify-center shadow-lg shadow-w-red/20 active:scale-[0.98]"
                    >
                        TRANSPORT
                    </button>

                    <button
                        onClick={() => alert('Delivery go selected')}
                        className="flex-1 bg-black border-2 border-transparent hover:border-w-red/50 transition-all text-w-red py-4 rounded-2xl font-bold text-lg tracking-wide flex items-center justify-center active:scale-[0.98]"
                    >
                        DELIVERY<span className="relative ml-0.5">g<span className="text-transparent">o</span><div className="absolute right-0 bottom-1 w-2.5 h-2.5 bg-w-red rounded-full"></div></span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
