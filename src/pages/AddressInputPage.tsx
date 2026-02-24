import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, Home, MapPin, Plane } from 'lucide-react';

const AddressInputPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-w-dark text-white p-6 pb-12">
            {/* Header */}
            <div className="flex items-center gap-4 mt-8 mb-6">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Où allez-vous ?</h1>
            </div>

            {/* Input Fields */}
            <div className="bg-w-gray rounded-2xl p-4 relative mb-6 border border-white/5">
                <div className="absolute left-7 top-[34px] w-0.5 h-10 bg-white/20"></div>

                <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 w-4 h-4 bg-white rounded-full ml-1 z-10"></div>
                    <div className="bg-black/40 px-4 py-3 rounded-xl flex-1 text-sm font-medium border border-transparent focus-within:border-w-red/50 transition-colors">
                        Position actuelle (Kinshasa)
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-4 h-4 bg-w-red rounded-sm ml-1 z-10"></div>
                    <input
                        type="text"
                        autoFocus
                        placeholder="Saisir la destination..."
                        className="bg-black/40 px-4 py-3 rounded-xl flex-1 text-sm outline-none text-white placeholder:text-w-text-gray border border-transparent focus:border-w-red transition-colors"
                    />
                </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-4 mb-8">
                <button className="flex-1 bg-black border border-w-red/50 rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-w-red/10 transition-colors">
                    <Home size={18} className="text-w-red" />
                    <span className="font-semibold text-sm">Domicile</span>
                </button>
                <button className="flex-1 bg-black border border-w-red/50 rounded-xl py-3 flex items-center justify-center gap-2 hover:bg-w-red/10 transition-colors">
                    <Briefcase size={18} className="text-w-red" />
                    <span className="font-semibold text-sm">Travail</span>
                </button>
            </div>

            {/* AI Suggestions */}
            <div>
                <h2 className="text-w-red text-xs font-bold tracking-wider uppercase mb-3 px-1">Suggestions IA</h2>

                <div className="space-y-3">
                    <div
                        onClick={() => navigate('/confirmation')}
                        className="bg-w-gray p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-w-red/30"
                    >
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                            <Plane size={18} className="text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-[15px]">Aéroport de N'djili, Kinshasa</p>
                            <p className="text-xs text-w-text-gray mt-0.5">Trajet fréquent à cette heure</p>
                        </div>
                    </div>

                    <div className="bg-w-gray p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                            <MapPin size={18} className="text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-[15px]">Gombe (Centre-ville)</p>
                            <p className="text-xs text-w-text-gray mt-0.5">Zone à fort trafic actuel</p>
                        </div>
                    </div>

                    <div className="bg-w-gray p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                            <MapPin size={18} className="text-white" />
                        </div>
                        <div>
                            <p className="font-semibold text-[15px]">Avenue de la Paix, Lubumbashi</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddressInputPage;
