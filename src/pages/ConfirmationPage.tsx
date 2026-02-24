import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Smartphone, TrendingUp } from 'lucide-react';

const ConfirmationPage = () => {
    const navigate = useNavigate();
    const [selectedVehicle, setSelectedVehicle] = useState('moto');
    const [selectedPayment, setSelectedPayment] = useState('mpesa');

    return (
        <div className="min-h-screen bg-w-dark text-white pb-28 relative">
            {/* Header */}
            <div className="flex items-center gap-4 p-6 pb-4 bg-w-dark sticky top-0 z-20">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Confirmation</h1>
            </div>

            <div className="px-6 space-y-6">
                {/* Map Snippet */}
                <div className="h-32 bg-[#1E1E1E] rounded-2xl overflow-hidden relative border border-white/5">
                    <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                    <svg className="absolute w-full h-full" style={{ zIndex: 1 }}>
                        <path d="M 50 100 Q 150 20 250 80" fill="transparent" stroke="#FF0000" strokeWidth="4" strokeDasharray="8, 8" />
                    </svg>
                    <div className="absolute top-[80px] left-[50px] w-3 h-3 bg-w-red rounded-full border border-white"></div>
                    <div className="absolute top-[80px] left-[250px] w-3 h-3 bg-red-900 rounded-full border border-white"></div>
                </div>

                {/* Trip Details Card */}
                <div className="bg-w-gray rounded-2xl p-5 border border-white/5 relative">
                    <div className="absolute top-4 right-4 bg-black border border-w-red px-2 py-1 rounded text-[10px] font-bold text-w-red uppercase tracking-wide flex items-center gap-1 shadow-sm shadow-w-red/20">
                        <TrendingUp size={10} /> Trajet optimisé IA
                    </div>

                    <div className="relative pl-6 space-y-4">
                        <div className="absolute left-1.5 top-1.5 bottom-1.5 w-0.5 bg-white/10"></div>
                        <div className="absolute left-0 top-1 w-3.5 h-3.5 bg-white rounded-full"></div>
                        <div className="absolute left-0 bottom-1 w-3.5 h-3.5 bg-w-red rounded-sm"></div>

                        <div>
                            <p className="font-bold text-[15px]">Gombe</p>
                        </div>
                        <div>
                            <p className="font-bold text-[15px]">Aéroport de N'djili</p>
                            <p className="text-xs text-w-text-gray mt-1 font-medium">24 km • ~45 min</p>
                        </div>
                    </div>
                </div>

                {/* Vehicles */}
                <div className="space-y-3">
                    <div
                        onClick={() => setSelectedVehicle('moto')}
                        className={`p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${selectedVehicle === 'moto' ? 'bg-[#FF0000]/10 border-2 border-w-red' : 'bg-w-gray border-2 border-transparent'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                                {/* Moto Icon Placeholder */}
                                <span className="text-2xl">🛵</span>
                            </div>
                            <div>
                                <p className="font-bold">Moto-Taxi (Wewa)</p>
                                <p className={`text-sm ${selectedVehicle === 'moto' ? 'text-w-red font-medium' : 'text-w-text-gray'}`}>3 min</p>
                            </div>
                        </div>
                        <p className="font-bold text-lg">3,500 FC</p>
                    </div>

                    <div
                        onClick={() => setSelectedVehicle('auto')}
                        className={`p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${selectedVehicle === 'auto' ? 'bg-[#FF0000]/10 border-2 border-w-red' : 'bg-w-gray border-2 border-transparent'
                            }`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                                <Car size={24} className="text-white" />
                            </div>
                            <div>
                                <p className="font-bold">Voiture Standard</p>
                                <p className={`text-sm ${selectedVehicle === 'auto' ? 'text-w-red font-medium' : 'text-w-text-gray'}`}>5 min</p>
                            </div>
                        </div>
                        <p className="font-bold text-lg">12,000 FC</p>
                    </div>
                </div>

                <div className="h-px bg-white/10 w-full my-6"></div>

                {/* Payments */}
                <div>
                    <h2 className="text-sm font-bold mb-4">Moyen de paiement</h2>

                    <div className="space-y-3">
                        <div
                            onClick={() => setSelectedPayment('mpesa')}
                            className={`p-4 rounded-xl flex items-center justify-between cursor-pointer transition-all bg-black border ${selectedPayment === 'mpesa' ? 'border-w-red' : 'border-white/10 hover:border-white/30'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <Smartphone size={20} className={selectedPayment === 'mpesa' ? 'text-w-red' : 'text-w-text-gray'} />
                                <div>
                                    <p className="font-semibold text-[15px]">M-Pesa</p>
                                    <p className="text-[11px] text-green-400 mt-0.5 font-medium">Recommandé par IA : Rapide et sans frais</p>
                                </div>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === 'mpesa' ? 'border-w-red' : 'border-w-text-gray'}`}>
                                {selectedPayment === 'mpesa' && <div className="w-2.5 h-2.5 bg-w-red rounded-full"></div>}
                            </div>
                        </div>

                        <div
                            onClick={() => setSelectedPayment('cash')}
                            className={`p-4 rounded-xl flex items-center justify-between cursor-pointer transition-all bg-black border ${selectedPayment === 'cash' ? 'border-w-red' : 'border-white/10 hover:border-white/30'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <span className="font-bold text-lg w-5 text-center text-w-text-gray">FC</span>
                                <p className="font-semibold text-[15px]">Cash (CDF)</p>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === 'cash' ? 'border-w-red' : 'border-w-text-gray'}`}>
                                {selectedPayment === 'cash' && <div className="w-2.5 h-2.5 bg-w-red rounded-full"></div>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Sticky Action */}
            <div className="fixed bottom-0 w-full max-w-md bg-[#121212]/95 backdrop-blur-xl border-t border-w-gray p-6 pt-4 pb-8 z-30">
                <div className="flex justify-between items-end mb-4 px-1">
                    <p className="text-w-text-gray font-medium">Prix total</p>
                    <p className="text-3xl font-bold tracking-tight">{selectedVehicle === 'moto' ? '3,500' : '12,000'} <span className="text-xl">FC</span></p>
                </div>
                <button
                    onClick={() => navigate('/')}
                    className="w-full bg-w-red hover:bg-red-600 transition-all text-white py-4 rounded-2xl font-bold text-lg tracking-wide shadow-lg shadow-w-red/20 active:scale-[0.98]"
                >
                    CONFIRMER LA COURSE
                </button>
            </div>

        </div>
    );
};

export default ConfirmationPage;
