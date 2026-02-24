import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, CreditCard, Gift, Heart, LogOut, Settings, Shield, Siren, Sparkles, Star, Ticket, Wallet } from 'lucide-react';

const ProfilePage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-w-dark text-white pb-20">
            {/* Header */}
            <div className="flex items-center gap-4 p-6 pb-2">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Profil</h1>
            </div>

            {/* User Info */}
            <div className="px-6 py-4 flex items-center gap-4">
                <div className="w-16 h-16 bg-[#1E1E1E] rounded-full overflow-hidden border-2 border-w-red">
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop" alt="User" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Jean-Pierre T.</h2>
                    <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs font-semibold bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full">
                            ✓ Identité vérifiée (RDC)
                        </span>
                        <span className="flex items-center gap-1 text-sm font-bold">
                            <Star size={14} className="text-yellow-400 fill-yellow-400" /> 4.9
                        </span>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="px-6 py-6 flex gap-3">
                <div className="flex-1 bg-w-gray p-4 rounded-xl border border-white/5 active:scale-95 transition-transform cursor-pointer">
                    <Wallet size={20} className="mb-2 text-white" />
                    <p className="font-bold text-sm">Wallet</p>
                    <p className="text-xs text-w-text-gray mb-1">M-Pesa, Airtel...</p>
                    <p className="text-xs font-bold text-w-red uppercase">Gérer</p>
                </div>
                <div className="flex-1 bg-w-gray p-4 rounded-xl border border-white/5 active:scale-95 transition-transform cursor-pointer">
                    <Ticket size={20} className="mb-2 text-white" />
                    <p className="font-bold text-sm">Promos</p>
                    <p className="text-xs text-w-text-gray mb-1">2 dispo</p>
                    <p className="text-xs font-bold text-w-red uppercase">Voir</p>
                </div>
                <div className="flex-1 bg-w-gray p-4 rounded-xl border border-white/5 active:scale-95 transition-transform cursor-pointer">
                    <Heart size={20} className="mb-2 text-white" />
                    <p className="font-bold text-sm">Favoris</p>
                    <p className="text-xs text-w-text-gray mb-1">3 lieux</p>
                    <p className="text-xs font-bold text-w-red uppercase">Voir</p>
                </div>
            </div>

            <div className="px-6 space-y-6">
                {/* Menu Group 1 */}
                <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">
                    <div className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <Sparkles size={20} className="text-w-red" />
                            <span className="font-semibold text-[15px]">Assistant IA WiGo</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="bg-w-red text-white text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full">Nouveau</span>
                            <ChevronRight size={18} className="text-w-text-gray" />
                        </div>
                    </div>
                    <div className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <Shield size={20} className="text-white" />
                            <span className="font-semibold text-[15px]">Aide et Sécurité</span>
                        </div>
                        <ChevronRight size={18} className="text-w-text-gray" />
                    </div>
                    <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <Siren size={20} className="text-white" />
                            <span className="font-semibold text-[15px]">Urgences RDC</span>
                        </div>
                        <ChevronRight size={18} className="text-w-text-gray" />
                    </div>
                </div>

                {/* Menu Group 2 */}
                <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">
                    <div onClick={() => navigate('/settings')} className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <Settings size={20} className="text-white" />
                            <span className="font-semibold text-[15px]">Paramètres</span>
                        </div>
                        <ChevronRight size={18} className="text-w-text-gray" />
                    </div>
                    <div className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <CreditCard size={20} className="text-white" />
                            <span className="font-semibold text-[15px]">Moyens de paiement</span>
                        </div>
                        <ChevronRight size={18} className="text-w-text-gray" />
                    </div>
                    <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                            <Gift size={20} className="text-white" />
                            <span className="font-semibold text-[15px]">Parrainer un ami</span>
                        </div>
                        <ChevronRight size={18} className="text-w-text-gray" />
                    </div>
                </div>

                {/* Log Out */}
                <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">
                    <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors group">
                        <div className="flex items-center gap-3">
                            <LogOut size={20} className="text-w-red" />
                            <span className="font-bold text-[15px] text-w-red">Déconnexion</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProfilePage;
