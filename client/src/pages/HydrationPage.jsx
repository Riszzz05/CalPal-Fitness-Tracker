import { useState, useEffect } from 'react';
import { hydrationAPI } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Droplets, Plus, Trash2, Loader2, GlassWater, PartyPopper } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QUICK_ADD_OPTIONS = [
    { label: '250ml', value: 250, icon: '💧' },
    { label: '500ml', value: 500, icon: '🥤' },
    { label: '750ml', value: 750, icon: '🫗' },
    { label: '1L', value: 1000, icon: '🧴' },
];

export default function HydrationPage() {
    const [entries, setEntries] = useState([]);
    const [totalMl, setTotalMl] = useState(0);
    const [goalMl] = useState(3000);
    const [customAmount, setCustomAmount] = useState('');
    const [loading, setLoading] = useState(true);
    const [showCelebration, setShowCelebration] = useState(false);

    useEffect(() => {
        loadToday();
    }, []);

    const loadToday = async () => {
        try {
            const res = await hydrationAPI.today();
            setEntries(res.data.entries);
            setTotalMl(res.data.totalMl);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLog = async (amount) => {
        if (!amount || amount <= 0) return;
        try {
            await hydrationAPI.log({ volumeMl: amount });
            const prevTotal = totalMl;
            await loadToday();
            // Check if goal was just met
            if (prevTotal < goalMl && prevTotal + amount >= goalMl) {
                setShowCelebration(true);
                setTimeout(() => setShowCelebration(false), 3000);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await hydrationAPI.deleteLog(id);
            await loadToday();
        } catch (err) {
            console.error(err);
        }
    };

    const percent = Math.min((totalMl / goalMl) * 100, 100);
    const circumference = 2 * Math.PI * 90;
    const strokeDashoffset = circumference - (percent / 100) * circumference;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Hydration</h1>
                <p className="text-sm text-muted-foreground mt-1">Track your daily water intake</p>
            </div>

            {/* Hydration Ring */}
            <Card className="glass border-white/10">
                <CardContent className="p-8 flex flex-col items-center">
                    <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                            {/* Background circle */}
                            <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="10"
                                className="text-white/5" />
                            {/* Progress arc */}
                            <motion.circle
                                cx="100" cy="100" r="90" fill="none"
                                strokeWidth="10" strokeLinecap="round"
                                stroke="url(#hydrationGradient)"
                                strokeDasharray={circumference}
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset }}
                                transition={{ duration: 1.2, ease: 'easeOut' }}
                            />
                            <defs>
                                <linearGradient id="hydrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#60a5fa" />
                                    <stop offset="100%" stopColor="#22d3ee" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <Droplets className="h-6 w-6 text-blue-400 mb-1" />
                            <span className="text-3xl sm:text-4xl font-bold">{(totalMl / 1000).toFixed(1)}L</span>
                            <span className="text-sm text-muted-foreground">/ {(goalMl / 1000).toFixed(1)}L</span>
                            <span className="text-xs text-muted-foreground mt-1">{Math.round(percent)}%</span>
                        </div>
                    </div>

                    {/* Celebration */}
                    <AnimatePresence>
                        {showCelebration && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="mt-4 flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30"
                            >
                                <PartyPopper className="h-5 w-5 text-blue-400" />
                                <span className="text-sm font-medium text-blue-300">Hydration goal reached! 🎉</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </CardContent>
            </Card>

            {/* Quick Add Buttons */}
            <div className="grid grid-cols-4 gap-3">
                {QUICK_ADD_OPTIONS.map((option) => (
                    <motion.div key={option.value} whileTap={{ scale: 0.95 }}>
                        <Button
                            variant="outline"
                            className="w-full h-auto py-4 flex flex-col gap-1 glass border-white/10 hover:border-blue-500/30 hover:bg-blue-500/5"
                            onClick={() => handleLog(option.value)}
                        >
                            <span className="text-lg">{option.icon}</span>
                            <span className="text-xs font-medium">{option.label}</span>
                        </Button>
                    </motion.div>
                ))}
            </div>

            {/* Custom Amount */}
            <Card className="glass border-white/10">
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <Input
                                type="number"
                                min="1"
                                max="5000"
                                placeholder="Custom amount (ml)"
                                value={customAmount}
                                onChange={(e) => setCustomAmount(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleLog(parseFloat(customAmount));
                                        setCustomAmount('');
                                    }
                                }}
                            />
                        </div>
                        <Button
                            onClick={() => { handleLog(parseFloat(customAmount)); setCustomAmount(''); }}
                            disabled={!customAmount || customAmount <= 0}
                        >
                            <Plus className="h-4 w-4" /> Add
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Water Log History */}
            {entries.length > 0 && (
                <Card className="glass border-white/10">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                            <GlassWater className="h-4 w-4 text-muted-foreground" />
                            Today's Intake
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <AnimatePresence>
                                {entries.map((entry) => (
                                    <motion.div
                                        key={entry.id}
                                        layout
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -100 }}
                                        className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/3 group"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Droplets className="h-4 w-4 text-blue-400" />
                                            <div>
                                                <span className="text-sm font-medium">{entry.volumeMl}ml</span>
                                                <p className="text-[10px] text-muted-foreground">
                                                    {new Date(entry.loggedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost" size="icon"
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                                            onClick={() => handleDelete(entry.id)}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </Button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
