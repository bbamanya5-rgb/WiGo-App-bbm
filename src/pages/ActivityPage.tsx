import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Car, Filter, Package, Smartphone } from 'lucide-react';

const ActivityPage = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('history');

    return (
        <div className="min-h-screen bg-w-dark text-white">
            {/* Header */}
            <div className="flex justify-between items-center p-6 pb-2">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-2xl font-bold">Activité</h1>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <Filter size={20} />
                </button>
            </div>

            {/* Tabs */}
            <div className="flex px-6 pt-4 border-b border-w-gray">
                <button
                    onClick={() => setActiveTab('history')}
                    className={`pb-3 px-1 mr-6 text-sm font-bold transition-colors relative ${activeTab === 'history' ? 'text-w-red' : 'text-w-text-gray'}`}
                >
                    Historique
                    {activeTab === 'history' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-w-red rounded-t-full"></div>}
                </button>
                <button
                    onClick={() => setActiveTab('planned')}
                    className={`pb-3 px-1 mr-6 text-sm font-bold transition-colors relative ${activeTab === 'planned' ? 'text-white' : 'text-w-text-gray'}`}
                >
                    Planifié
                    {activeTab === 'planned' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white rounded-t-full"></div>}
                </button>
                <button
                    onClick={() => setActiveTab('deliveries')}
                    className={`pb-3 px-1 text-sm font-bold transition-colors relative ${activeTab === 'deliveries' ? 'text-white' : 'text-w-text-gray'}`}
                >
                    Livraisons
                    {activeTab === 'deliveries' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white rounded-t-full"></div>}
                </button>
            </div>

            {/* List */}
            <div className="p-6 space-y-4">

                {/* Item 1 */}
                <div className="bg-w-gray p-4 rounded-2xl flex items-start gap-4">
                    <div className="w-12 h-12 bg-w-red rounded-full flex items-center justify-center shrink-0">
                        <span className="text-xl">🛵</span>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-[15px] mb-1">Moto-Taxi (Wewa) - Gombe</h3>
                        <p className="text-xs text-w-text-gray mb-3 font-medium">Hier, 14:30</p>
                        <div className="flex items-center justify-between">
                            <p className="font-bold text-lg">3,500 FC</p>
                            <div className="flex items-center gap-2">
                                <Smartphone size={14} className="text-w-text-gray" />
                                <span className="bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Terminé</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="bg-w-gray p-4 rounded-2xl flex items-start gap-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shrink-0">
                        <Package size={20} className="text-w-text-gray" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-[15px] mb-1">DELIVERYgo - Colis vers Limete</h3>
                        <p className="text-xs text-w-text-gray mb-3 font-medium">12 Octobre, 09:15</p>
                        <div className="flex items-center justify-between">
                            <p className="font-bold text-lg">8,000 FC</p>
                            <div className="flex items-center gap-2">
                                <span className="bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Livré</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="bg-w-gray p-4 rounded-2xl flex items-start gap-4">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center shrink-0">
                        <Car size={20} className="text-w-text-gray" />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-[15px] mb-1 opacity-75">Voiture Standard - Kinshasa C.</h3>
                        <p className="text-xs text-w-text-gray mb-3 font-medium">05 Octobre, 18:00</p>
                        <div className="flex items-center justify-between">
                            <p className="font-bold text-lg text-w-text-gray">0 FC</p>
                            <div className="flex items-center gap-2">
                                <span className="bg-w-red/20 border border-w-red/30 text-w-red text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Annulé par chauffeur</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ActivityPage;
