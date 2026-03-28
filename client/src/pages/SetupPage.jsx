import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { metricsAPI } from '@/services/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Flame, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const activityOptions = [
    { value: 'sedentary', label: 'Sedentary', desc: 'Little or no exercise' },
    { value: 'light', label: 'Lightly Active', desc: 'Light exercise 1-3 days/week' },
    { value: 'moderate', label: 'Moderately Active', desc: 'Moderate exercise 3-5 days/week' },
    { value: 'active', label: 'Very Active', desc: 'Hard exercise 6-7 days/week' },
    { value: 'very_active', label: 'Extra Active', desc: 'Very hard exercise, physical job' },
];

export default function SetupPage() {
    const { updateUser } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        age: '',
        gender: '',
        heightCm: '',
        weightKg: '',
        activityLevel: '',
    });

    const steps = [
        {
            title: 'Basic Info',
            desc: 'Tell us about yourself',
            fields: (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="age">Age</Label>
                        <Input id="age" type="number" min="10" max="120" placeholder="25" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                        <Label>Gender</Label>
                        <div className="grid grid-cols-2 gap-3">
                            {['male', 'female'].map((g) => (
                                <button
                                    key={g}
                                    type="button"
                                    onClick={() => setForm({ ...form, gender: g })}
                                    className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all cursor-pointer ${form.gender === g
                                            ? 'border-primary bg-primary/10 text-primary'
                                            : 'border-border hover:border-primary/50 text-muted-foreground'
                                        }`}
                                >
                                    {g.charAt(0).toUpperCase() + g.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ),
            isValid: () => form.age && form.gender && form.age >= 10 && form.age <= 120,
        },
        {
            title: 'Body Metrics',
            desc: 'We need this to calculate your needs',
            fields: (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="height">Height (cm)</Label>
                        <Input id="height" type="number" min="50" max="300" placeholder="175" value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input id="weight" type="number" min="20" max="500" step="0.1" placeholder="70" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: e.target.value })} required />
                    </div>
                </div>
            ),
            isValid: () => form.heightCm >= 50 && form.heightCm <= 300 && form.weightKg >= 20 && form.weightKg <= 500,
        },
        {
            title: 'Activity Level',
            desc: 'How active are you on a typical day?',
            fields: (
                <div className="space-y-3">
                    {activityOptions.map((opt) => (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => setForm({ ...form, activityLevel: opt.value })}
                            className={`w-full text-left px-4 py-3 rounded-lg border transition-all cursor-pointer ${form.activityLevel === opt.value
                                    ? 'border-primary bg-primary/10'
                                    : 'border-border hover:border-primary/50'
                                }`}
                        >
                            <p className={`text-sm font-medium ${form.activityLevel === opt.value ? 'text-primary' : 'text-foreground'}`}>{opt.label}</p>
                            <p className="text-xs text-muted-foreground">{opt.desc}</p>
                        </button>
                    ))}
                </div>
            ),
            isValid: () => !!form.activityLevel,
        },
    ];

    const handleSubmit = async () => {
        setError('');
        setLoading(true);
        try {
            const res = await metricsAPI.setup({
                age: parseInt(form.age),
                gender: form.gender,
                heightCm: parseFloat(form.heightCm),
                weightKg: parseFloat(form.weightKg),
                activityLevel: form.activityLevel,
            });
            updateUser(res.data.user);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Setup failed');
        } finally {
            setLoading(false);
        }
    };

    const currentStep = steps[step];
    const isLast = step === steps.length - 1;

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Flame className="h-7 w-7 text-primary" />
                    </div>
                    <span className="text-3xl font-bold tracking-tight">CalPal</span>
                </div>

                {/* Progress dots */}
                <div className="flex justify-center gap-2 mb-6">
                    {steps.map((_, i) => (
                        <div key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-8 bg-primary' : i < step ? 'w-2 bg-primary/50' : 'w-2 bg-muted'}`} />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                    >
                        <Card className="glass border-white/10">
                            <CardHeader>
                                <CardTitle className="text-xl">{currentStep.title}</CardTitle>
                                <CardDescription>{currentStep.desc}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {error && (
                                    <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">{error}</div>
                                )}
                                {currentStep.fields}
                                <div className="flex gap-3 pt-2">
                                    {step > 0 && (
                                        <Button variant="outline" onClick={() => { setStep(step - 1); setError(''); }} className="flex-1">
                                            <ArrowLeft className="h-4 w-4 mr-1" /> Back
                                        </Button>
                                    )}
                                    <Button
                                        onClick={() => {
                                            if (!currentStep.isValid()) { setError('Please fill in all fields correctly.'); return; }
                                            setError('');
                                            if (isLast) handleSubmit();
                                            else setStep(step + 1);
                                        }}
                                        disabled={loading}
                                        className="flex-1"
                                    >
                                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : isLast ? 'Complete Setup' : <>Next <ArrowRight className="h-4 w-4 ml-1" /></>}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
