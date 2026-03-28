import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { foodAPI, hydrationAPI, metricsAPI } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Flame, Droplets, TrendingUp, UtensilsCrossed, Search,
    Plus, Minus, Scale, Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [foodData, setFoodData] = useState({ entries: [], totals: { calories: 0, protein: 0, carbs: 0, fats: 0 } });
    const [hydrationData, setHydrationData] = useState({ totalMl: 0, goalMl: 3000 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [foodRes, hydRes] = await Promise.all([foodAPI.today(), hydrationAPI.today()]);
            setFoodData(foodRes.data);
            setHydrationData(hydRes.data);
        } catch (err) {
            console.error('Failed to load dashboard data', err);
        } finally {
            setLoading(false);
        }
    };

    const tdee = user?.tdee || 2000;
    const caloriesConsumed = foodData.totals.calories;
    const caloriesRemaining = Math.max(0, tdee - caloriesConsumed);
    const caloriePercent = Math.min((caloriesConsumed / tdee) * 100, 100);
    const isOverBudget = caloriesConsumed > tdee;

    // State per State Transition Diagram
    const calorieState = caloriesConsumed === 0 ? 'idle' : isOverBudget ? 'warning' : 'safe';

    const hydrationPercent = Math.min((hydrationData.totalMl / hydrationData.goalMl) * 100, 100);

    // Macro ring data
    const { protein, carbs, fats } = foodData.totals;
    const totalMacroG = protein + carbs + fats || 1;

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]}
                    </h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                </div>
                <Badge variant={calorieState === 'warning' ? 'destructive' : calorieState === 'safe' ? 'default' : 'secondary'}>
                    {calorieState === 'warning' ? 'Over Budget' : calorieState === 'safe' ? 'On Track' : 'No meals yet'}
                </Badge>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Macro Ring — large card */}
                <motion.div layout className="col-span-2 row-span-2">
                    <Card className="glass border-white/10 h-full">
                        <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56">
                                <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                                    {/* Background circle */}
                                    <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="12"
                                        className="text-white/5" />
                                    {/* Calorie progress arc */}
                                    <motion.circle
                                        cx="100" cy="100" r="85" fill="none"
                                        strokeWidth="12" strokeLinecap="round"
                                        stroke={isOverBudget ? '#f43f5e' : '#10b981'}
                                        strokeDasharray={`${(caloriePercent / 100) * 534} 534`}
                                        initial={{ strokeDasharray: '0 534' }}
                                        animate={{ strokeDasharray: `${(caloriePercent / 100) * 534} 534` }}
                                        transition={{ duration: 1, ease: 'easeOut' }}
                                    />
                                    {/* Protein arc (inner) */}
                                    <motion.circle
                                        cx="100" cy="100" r="70" fill="none"
                                        strokeWidth="8" strokeLinecap="round"
                                        stroke="#3b82f6"
                                        strokeDasharray={`${(protein / totalMacroG) * 440} 440`}
                                        initial={{ strokeDasharray: '0 440' }}
                                        animate={{ strokeDasharray: `${(protein / totalMacroG) * 440} 440` }}
                                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                                    />
                                    {/* Carbs arc (inner-inner) */}
                                    <motion.circle
                                        cx="100" cy="100" r="57" fill="none"
                                        strokeWidth="6" strokeLinecap="round"
                                        stroke="#f59e0b"
                                        strokeDasharray={`${(carbs / totalMacroG) * 358} 358`}
                                        initial={{ strokeDasharray: '0 358' }}
                                        animate={{ strokeDasharray: `${(carbs / totalMacroG) * 358} 358` }}
                                        transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className={`text-3xl sm:text-4xl font-bold ${isOverBudget ? 'text-rose-400' : 'text-foreground'}`}>
                                        {caloriesConsumed}
                                    </span>
                                    <span className="text-sm text-muted-foreground">/ {tdee} kcal</span>
                                </div>
                            </div>
                            {/* Macro legend */}
                            <div className="flex gap-4 mt-4 text-xs">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                                    <span className="text-muted-foreground">Protein {protein}g</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                    <span className="text-muted-foreground">Carbs {carbs}g</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                                    <span className="text-muted-foreground">Fat {fats}g</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Calories Remaining */}
                <motion.div layout>
                    <Card className="glass border-white/10 h-full">
                        <CardContent className="p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                                    <Flame className="h-4 w-4 text-emerald-400" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">Remaining</span>
                            </div>
                            <p className="text-2xl font-bold">{caloriesRemaining}</p>
                            <p className="text-xs text-muted-foreground">kcal left today</p>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Hydration Mini */}
                <motion.div layout>
                    <Card className="glass border-white/10 h-full cursor-pointer" onClick={() => navigate('/hydration')}>
                        <CardContent className="p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                    <Droplets className="h-4 w-4 text-blue-400" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">Hydration</span>
                            </div>
                            <p className="text-2xl font-bold">{(hydrationData.totalMl / 1000).toFixed(1)}L</p>
                            <div className="w-full bg-white/5 rounded-full h-1.5 mt-2">
                                <motion.div
                                    className="bg-blue-500 h-1.5 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${hydrationPercent}%` }}
                                    transition={{ duration: 0.8, ease: 'easeOut' }}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* TDEE Goal */}
                <motion.div layout>
                    <Card className="glass border-white/10 h-full">
                        <CardContent className="p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                                    <TrendingUp className="h-4 w-4 text-purple-400" />
                                </div>
                                <span className="text-xs text-muted-foreground font-medium">TDEE Goal</span>
                            </div>
                            <p className="text-2xl font-bold">{tdee}</p>
                            <p className="text-xs text-muted-foreground">kcal/day</p>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Quick Log Button */}
                <motion.div layout>
                    <Card
                        className="glass border-white/10 h-full cursor-pointer group hover:border-primary/30 transition-all"
                        onClick={() => navigate('/food')}
                    >
                        <CardContent className="p-5 flex flex-col items-center justify-center h-full gap-2">
                            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-all">
                                <Search className="h-5 w-5 text-primary" />
                            </div>
                            <span className="text-sm font-medium">Log Food</span>
                            <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 text-[10px] text-muted-foreground border border-white/10">
                                ⌘K
                            </kbd>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Recent Food Entries */}
            {foodData.entries.length > 0 && (
                <Card className="glass border-white/10">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base font-medium flex items-center gap-2">
                            <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
                            Today's Meals
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {foodData.entries.slice(0, 5).map((entry) => (
                                <motion.div
                                    key={entry.id}
                                    layout
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-white/3 hover:bg-white/5 transition-all"
                                >
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{entry.foodItem.name}</p>
                                        <p className="text-xs text-muted-foreground">{entry.quantityGrams}g</p>
                                    </div>
                                    <span className="text-sm font-medium text-muted-foreground">{entry.calories} kcal</span>
                                </motion.div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
