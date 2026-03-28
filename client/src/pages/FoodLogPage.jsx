import { useState, useEffect, useCallback } from 'react';
import { foodAPI } from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import {
    CommandDialog, CommandInput, CommandList, CommandEmpty,
    CommandGroup, CommandItem
} from '@/components/ui/command';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from '@/components/ui/dialog';
import {
    Search, Plus, Trash2, UtensilsCrossed, Flame, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FoodLogPage() {
    const { user } = useAuth();
    const [entries, setEntries] = useState([]);
    const [totals, setTotals] = useState({ calories: 0, protein: 0, carbs: 0, fats: 0 });
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchResults, setSearchResults] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFood, setSelectedFood] = useState(null);
    const [quantity, setQuantity] = useState('100');
    const [loading, setLoading] = useState(true);
    const [logLoading, setLogLoading] = useState(false);

    useEffect(() => {
        loadToday();
    }, []);

    // ⌘K shortcut
    useEffect(() => {
        const down = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setSearchOpen(true);
            }
        };
        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, []);

    const loadToday = async () => {
        try {
            const res = await foodAPI.today();
            setEntries(res.data.entries);
            setTotals(res.data.totals);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = useCallback(async (value) => {
        setSearchQuery(value);
        if (value.length < 2) { setSearchResults([]); return; }
        try {
            const res = await foodAPI.search(value);
            setSearchResults(res.data.foods);
        } catch (err) {
            console.error(err);
        }
    }, []);

    const handleSelectFood = (food) => {
        setSelectedFood(food);
        setSearchOpen(false);
        setQuantity('100');
    };

    const handleLogFood = async () => {
        if (!selectedFood || !quantity) return;
        setLogLoading(true);
        try {
            await foodAPI.log({ foodItemId: selectedFood.id, quantityGrams: parseFloat(quantity) });
            setSelectedFood(null);
            await loadToday();
        } catch (err) {
            console.error(err);
        } finally {
            setLogLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            await foodAPI.deleteLog(id);
            await loadToday();
        } catch (err) {
            console.error(err);
        }
    };

    const tdee = user?.tdee || 2000;
    const isOverBudget = totals.calories > tdee;
    const progressPercent = Math.min((totals.calories / tdee) * 100, 100);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Food Log</h1>
                    <p className="text-sm text-muted-foreground mt-1">Track your daily food intake</p>
                </div>
                <Button onClick={() => setSearchOpen(true)} className="gap-2">
                    <Search className="h-4 w-4" /> Log Food
                    <kbd className="hidden sm:inline-flex ml-2 items-center gap-1 px-1.5 py-0.5 rounded bg-black/20 text-[10px]">⌘K</kbd>
                </Button>
            </div>

            {/* Calorie Progress Bar */}
            <Card className="glass border-white/10">
                <CardContent className="p-5">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-medium">Daily Progress</span>
                        <span className={`text-sm font-bold ${isOverBudget ? 'text-rose-400' : 'text-emerald-400'}`}>
                            {totals.calories} / {tdee} kcal
                        </span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden">
                        <motion.div
                            className={`h-full rounded-full transition-colors ${isOverBudget ? 'bg-rose-500' : progressPercent > 80 ? 'bg-amber-500' : 'bg-emerald-500'
                                }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                    </div>
                    <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                        <span>Protein: {totals.protein}g</span>
                        <span>Carbs: {totals.carbs}g</span>
                        <span>Fat: {totals.fats}g</span>
                    </div>
                </CardContent>
            </Card>

            {/* Food Entries */}
            <div className="space-y-2">
                <AnimatePresence>
                    {entries.length === 0 ? (
                        <Card className="glass border-white/10">
                            <CardContent className="p-8 text-center">
                                <UtensilsCrossed className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                                <p className="text-muted-foreground">No food logged yet today.</p>
                                <p className="text-sm text-muted-foreground/70 mt-1">Press ⌘K or click "Log Food" to get started.</p>
                            </CardContent>
                        </Card>
                    ) : (
                        entries.map((entry) => (
                            <motion.div
                                key={entry.id}
                                layout
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            >
                                <Card className="glass border-white/10 group">
                                    <CardContent className="p-4 flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                            <UtensilsCrossed className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm truncate">{entry.foodItem.name}</p>
                                            <div className="flex gap-2 mt-0.5">
                                                <span className="text-xs text-muted-foreground">{entry.quantityGrams}g</span>
                                                {entry.foodItem.source && (
                                                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">{entry.foodItem.source}</Badge>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="font-semibold text-sm">{entry.calories} kcal</p>
                                            <p className="text-[10px] text-muted-foreground">
                                                {new Date(entry.loggedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                        </div>
                                        <Button
                                            variant="ghost" size="icon"
                                            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 text-muted-foreground hover:text-destructive"
                                            onClick={() => handleDelete(entry.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* ⌘K Command Search Dialog */}
            <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
                <CommandInput
                    placeholder="Search foods... (e.g. dal, chicken, rice)"
                    value={searchQuery}
                    onValueChange={handleSearch}
                />
                <CommandList>
                    <CommandEmpty>
                        {searchQuery.length < 2 ? 'Type at least 2 characters to search...' : 'No foods found.'}
                    </CommandEmpty>
                    <CommandGroup heading="Results">
                        {searchResults.map((food) => (
                            <CommandItem
                                key={food.id}
                                value={food.name}
                                onSelect={() => handleSelectFood(food)}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <UtensilsCrossed className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm font-medium">{food.name}</p>
                                        <p className="text-xs text-muted-foreground">{food.category || 'General'}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-medium">{Math.round(food.calories)} kcal</p>
                                    <p className="text-[10px] text-muted-foreground">per 100g</p>
                                </div>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </CommandDialog>

            {/* Quantity Dialog */}
            <Dialog open={!!selectedFood} onOpenChange={() => setSelectedFood(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Log {selectedFood?.name}</DialogTitle>
                        <DialogDescription>
                            {Math.round(selectedFood?.calories || 0)} kcal per 100g
                            {selectedFood?.protein ? ` • ${selectedFood.protein}g protein` : ''}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="qty">Quantity (grams)</Label>
                            <Input
                                id="qty"
                                type="number"
                                min="1"
                                max="5000"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                autoFocus
                            />
                        </div>
                        {quantity && selectedFood && (
                            <div className="p-3 rounded-lg bg-white/5 text-sm">
                                <p className="font-medium">
                                    Total: {Math.round((selectedFood.calories / 100) * parseFloat(quantity || 0))} kcal
                                </p>
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setSelectedFood(null)}>Cancel</Button>
                        <Button onClick={handleLogFood} disabled={logLoading || !quantity || quantity <= 0}>
                            {logLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                            Add to Log
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
