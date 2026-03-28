import { useState, useEffect } from 'react';
import { historyAPI } from '@/services/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    CalendarDays, ChevronLeft, ChevronRight, UtensilsCrossed, Droplets,
    Loader2, FileX2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const STATUS_COLORS = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-rose-500',
    none: 'bg-white/5',
};

export default function HistoryPage() {
    const now = new Date();
    const [month, setMonth] = useState(now.getMonth() + 1);
    const [year, setYear] = useState(now.getFullYear());
    const [days, setDays] = useState([]);
    const [tdee, setTdee] = useState(0);
    const [selectedDate, setSelectedDate] = useState(null);
    const [dayDetail, setDayDetail] = useState(null);
    const [loading, setLoading] = useState(true);
    const [detailLoading, setDetailLoading] = useState(false);

    useEffect(() => {
        loadMonth();
    }, [month, year]);

    const loadMonth = async () => {
        setLoading(true);
        try {
            const res = await historyAPI.getMonth(month, year);
            setDays(res.data.days);
            setTdee(res.data.tdee);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDateClick = async (day) => {
        if (!day.hasData) return;
        setSelectedDate(day.date);
        setDetailLoading(true);
        try {
            const res = await historyAPI.getDate(day.date);
            setDayDetail(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setDetailLoading(false);
        }
    };

    const prevMonth = () => {
        if (month === 1) { setMonth(12); setYear(year - 1); }
        else setMonth(month - 1);
        setSelectedDate(null); setDayDetail(null);
    };

    const nextMonth = () => {
        if (month === 12) { setMonth(1); setYear(year + 1); }
        else setMonth(month + 1);
        setSelectedDate(null); setDayDetail(null);
    };

    // Calendar grid building
    const firstDay = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">History</h1>
                <p className="text-sm text-muted-foreground mt-1">Review your past activity and track consistency</p>
            </div>

            {/* Calendar */}
            <Card className="glass border-white/10">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" size="icon" onClick={prevMonth}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <AnimatePresence mode="wait">
                            <motion.h3
                                key={`${month}-${year}`}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 8 }}
                                className="text-lg font-semibold"
                            >
                                {MONTHS[month - 1]} {year}
                            </motion.h3>
                        </AnimatePresence>
                        <Button variant="ghost" size="icon" onClick={nextMonth}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Day headers */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {DAYS.map((d) => (
                            <div key={d} className="text-center text-[10px] text-muted-foreground font-medium py-1">{d}</div>
                        ))}
                    </div>

                    {/* Day cells */}
                    {loading ? (
                        <div className="flex items-center justify-center h-48">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-7 gap-1">
                            {/* Empty cells before first day */}
                            {Array.from({ length: firstDay }).map((_, i) => (
                                <div key={`empty-${i}`} />
                            ))}
                            {/* Day cells */}
                            {days.map((day) => {
                                const dayNum = parseInt(day.date.split('-')[2]);
                                const isSelected = selectedDate === day.date;
                                const isToday = day.date === now.toISOString().split('T')[0];

                                return (
                                    <motion.button
                                        key={day.date}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => handleDateClick(day)}
                                        className={`relative aspect-square rounded-lg flex flex-col items-center justify-center text-xs transition-all cursor-pointer ${isSelected
                                                ? 'ring-2 ring-primary bg-primary/10'
                                                : day.hasData
                                                    ? 'hover:bg-white/5'
                                                    : 'opacity-50'
                                            }`}
                                    >
                                        <span className={`font-medium ${isToday ? 'text-primary' : ''}`}>{dayNum}</span>
                                        {day.hasData && (
                                            <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${STATUS_COLORS[day.status]}`} />
                                        )}
                                    </motion.button>
                                );
                            })}
                        </div>
                    )}

                    {/* Legend */}
                    <div className="flex justify-center gap-4 mt-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" />Goal Met</div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500" />Partial</div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-rose-500" />Over/Missed</div>
                    </div>
                </CardContent>
            </Card>

            {/* Day Detail Panel */}
            <AnimatePresence>
                {selectedDate && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                    >
                        <Card className="glass border-white/10">
                            <CardHeader className="pb-3">
                                <CardTitle className="text-base font-medium flex items-center gap-2">
                                    <CalendarDays className="h-4 w-4" />
                                    {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                                        weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                                    })}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {detailLoading ? (
                                    <div className="flex items-center justify-center h-24">
                                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                                    </div>
                                ) : dayDetail?.message ? (
                                    <div className="flex flex-col items-center py-8 text-muted-foreground">
                                        <FileX2 className="h-8 w-8 mb-2" />
                                        <p className="text-sm">{dayDetail.message}</p>
                                    </div>
                                ) : dayDetail ? (
                                    <div className="space-y-4">
                                        {/* Summary */}
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 rounded-lg bg-white/3">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                                                    <UtensilsCrossed className="h-3 w-3" /> Calories
                                                </div>
                                                <p className="text-lg font-bold">{dayDetail.totalCalories} kcal</p>
                                            </div>
                                            <div className="p-3 rounded-lg bg-white/3">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                                                    <Droplets className="h-3 w-3" /> Water
                                                </div>
                                                <p className="text-lg font-bold">{(dayDetail.totalWater / 1000).toFixed(1)}L</p>
                                            </div>
                                        </div>

                                        {/* Food entries */}
                                        {dayDetail.dietEntries?.length > 0 && (
                                            <div>
                                                <p className="text-xs text-muted-foreground font-medium mb-2">Food Log</p>
                                                <div className="space-y-1.5">
                                                    {dayDetail.dietEntries.map((e) => (
                                                        <div key={e.id} className="flex justify-between items-center text-sm py-1.5 px-2 rounded bg-white/3">
                                                            <span className="truncate">{e.foodItem.name}</span>
                                                            <span className="text-muted-foreground shrink-0 ml-2">{e.calories} kcal</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Water entries */}
                                        {dayDetail.waterEntries?.length > 0 && (
                                            <div>
                                                <p className="text-xs text-muted-foreground font-medium mb-2">Water Log</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {dayDetail.waterEntries.map((e) => (
                                                        <Badge key={e.id} variant="secondary" className="text-xs">
                                                            {e.volumeMl}ml
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : null}
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
