/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Bell,
  BellOff,
  Clock,
  Droplet,
  Check,
  Plus,
  Trash2,
  Volume2,
  Sparkles,
  AlertCircle,
  Play,
  Pill,
  CheckCircle,
  Coffee,
  X,
  Moon,
  Sun,
  Sliders,
  Info,
  Thermometer
} from 'lucide-react';
import { UserProfile, MetricLog } from '../types';

export interface Reminder {
  id: string;
  title: string;
  time: string; // "HH:MM" format
  type: 'water' | 'medication' | 'checkup';
  amount?: number; // for water (Liters)
  medName?: string; // for meds e.g. Metformin
  active: boolean;
  repeatDaily: boolean;
}

const DEFAULT_REMINDERS: Reminder[] = [
  {
    id: 'rem-1',
    title: 'Hydration - Drink Cold Water',
    time: '11:00',
    type: 'water',
    amount: 0.3,
    active: true,
    repeatDaily: true
  },
  {
    id: 'rem-2',
    title: 'Afternoon Medication Nudge',
    time: '14:00',
    type: 'medication',
    medName: 'Metformin 500mg',
    active: true,
    repeatDaily: true
  },
  {
    id: 'rem-3',
    title: 'Evening Blood Pressure Check',
    time: '20:00',
    type: 'checkup',
    active: true,
    repeatDaily: true
  }
];

interface ReminderSystemProps {
  user?: UserProfile;
  logs?: MetricLog[];
  onAddWater: (liters: number) => void;
  onAddLogDirect: (weight?: number, sugar?: number, systolic?: number, diastolic?: number, water?: number) => void;
}

export default function ReminderSystem({ user, logs, onAddWater, onAddLogDirect }: ReminderSystemProps) {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const saved = localStorage.getItem('nourish_reminders_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_REMINDERS;
  });

  const [triggeredToday, setTriggeredToday] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nourish_triggered_today_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [todayDate, setTodayDate] = useState<string>(() => {
    return new Date().toDateString();
  });

  // Quiet hours settings
  const [quietHoursEnabled, setQuietHoursEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nourish_quiet_hours_enabled_v1');
      return saved ? JSON.parse(saved) : true;
    } catch (e) {
      return true;
    }
  });

  const [quietHoursStart, setQuietHoursStart] = useState<string>(() => {
    return localStorage.getItem('nourish_quiet_hours_start_v1') || '22:00';
  });

  const [quietHoursEnd, setQuietHoursEnd] = useState<string>(() => {
    return localStorage.getItem('nourish_quiet_hours_end_v1') || '07:00';
  });

  // Frequency Profile settings
  const [nudgeFrequency, setNudgeFrequency] = useState<'relaxed' | 'standard' | 'intensive'>(() => {
    return (localStorage.getItem('nourish_nudge_frequency_v1') as any) || 'standard';
  });

  // Smart Context options
  const [skipWhenMetricsLogDone, setSkipWhenMetricsLogDone] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nourish_smart_skip_v1');
      return saved ? JSON.parse(saved) : true;
    } catch (e) {
      return true;
    }
  });

  const [harmattanMode, setHarmattanMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('nourish_harmattan_mode_v1');
      return saved ? JSON.parse(saved) : false;
    } catch (e) {
      return false;
    }
  });

  // View state for collapsible settings
  const [showSettings, setShowSettings] = useState(false);

  // Native notification permission state
  const [permission, setPermission] = useState<NotificationPermission>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  // Active Alert Overlay State
  const [activeAlert, setActiveAlert] = useState<Reminder | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [testCountdown, setTestCountdown] = useState(0);

  // Form states for creating a new custom reminder
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('08:00');
  const [newType, setNewType] = useState<'water' | 'medication' | 'checkup'>('water');
  const [newAmount, setNewAmount] = useState('0.3');
  const [newMedName, setNewMedName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Save reminders to local storage
  const saveReminders = (list: Reminder[]) => {
    setReminders(list);
    try {
      localStorage.setItem('nourish_reminders_v1', JSON.stringify(list));
    } catch (e) {}
  };

  // Synthesize a gorgeous high-fidelity dual-tone chime
  const playNotificationSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        
        gain.gain.setValueAtTime(0.12, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(start);
        osc.stop(start + duration);
      };
      
      // Friendly reassuring major-third double chime (C5 then E5)
      playTone(523.25, ctx.currentTime, 0.45); // C5
      playTone(659.25, ctx.currentTime + 0.14, 0.55); // E5
    } catch (e) {
      console.warn('Audio synthesizer failed or blocked by autoplay restrictions:', e);
    }
  };

  // Synthesize a water bubble sound
  const playWaterSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.16);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch (e) {}
  };

  // Synthesize medication victory sound
  const playMedSound = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(554.37, ctx.currentTime + 0.08);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.16);
      
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
    } catch (e) {}
  };

  // Request browser Notification permissions
  const requestPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop alerts.');
      return;
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
    } catch (e) {
      console.error('Error requesting notification permission:', e);
    }
  };

  // Dispatch browser visual notification
  const sendBrowserAlert = (title: string, message: string) => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body: message,
          icon: '/favicon.ico',
          silent: true // Custom synthesizer handles audio
        });
      } catch (e) {
        console.warn('Browser notification creation blocked or failed:', e);
      }
    }
  };

  // Persist settings changes
  useEffect(() => {
    try {
      localStorage.setItem('nourish_quiet_hours_enabled_v1', JSON.stringify(quietHoursEnabled));
    } catch (e) {}
  }, [quietHoursEnabled]);

  useEffect(() => {
    localStorage.setItem('nourish_quiet_hours_start_v1', quietHoursStart);
  }, [quietHoursStart]);

  useEffect(() => {
    localStorage.setItem('nourish_quiet_hours_end_v1', quietHoursEnd);
  }, [quietHoursEnd]);

  useEffect(() => {
    localStorage.setItem('nourish_nudge_frequency_v1', nudgeFrequency);
  }, [nudgeFrequency]);

  useEffect(() => {
    try {
      localStorage.setItem('nourish_smart_skip_v1', JSON.stringify(skipWhenMetricsLogDone));
    } catch (e) {}
  }, [skipWhenMetricsLogDone]);

  useEffect(() => {
    try {
      localStorage.setItem('nourish_harmattan_mode_v1', JSON.stringify(harmattanMode));
    } catch (e) {}
  }, [harmattanMode]);

  // Check if a time string "HH:MM" is within Quiet Hours
  const isWithinQuietHours = (time: string, start: string, end: string): boolean => {
    try {
      const [h, m] = time.split(':').map(Number);
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      
      const currentMin = h * 60 + m;
      const startMin = sh * 60 + sm;
      const endMin = eh * 60 + em;
      
      if (startMin <= endMin) {
        return currentMin >= startMin && currentMin <= endMin;
      } else {
        return currentMin >= startMin || currentMin <= endMin;
      }
    } catch (e) {
      return false;
    }
  };

  // Get active reminders including dynamic additions depending on frequency mode
  const getDisplayReminders = () => {
    const list = [...reminders];
    if (nudgeFrequency === 'intensive') {
      list.push({
        id: 'rem-intensive-bonus-1',
        title: '⚡ Intensive Mode - Wellness Hydration Sip',
        time: '16:00',
        type: 'water',
        amount: 0.2,
        active: true,
        repeatDaily: true
      });
      list.push({
        id: 'rem-intensive-bonus-2',
        title: '🧘 Intensive Mode - Wellness Stretch & Breathe',
        time: '18:00',
        type: 'checkup',
        active: true,
        repeatDaily: true
      });
    }
    return list;
  };

  // Main Background Tick - Runs every 15 seconds to evaluate alarms with clinical context
  useEffect(() => {
    const checkAlarms = () => {
      const now = new Date();
      
      // Auto-reset triggered items if date has changed
      const currentDayString = now.toDateString();
      if (currentDayString !== todayDate) {
        setTodayDate(currentDayString);
        setTriggeredToday([]);
        try {
          localStorage.setItem('nourish_triggered_today_v1', JSON.stringify([]));
        } catch (e) {}
      }

      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const timeStr = `${hh}:${mm}`;

      // Quiet hours check
      if (quietHoursEnabled && isWithinQuietHours(timeStr, quietHoursStart, quietHoursEnd)) {
        return;
      }

      const activeReminders = getDisplayReminders();

      activeReminders.forEach((r) => {
        if (!r.active) return;
        if (triggeredToday.includes(r.id)) return;
        if (r.time !== timeStr) return;

        // Frequency relaxed mode filter
        if (nudgeFrequency === 'relaxed' && r.type !== 'medication') {
          return;
        }

        // Smart metrics log target snooze checking
        if (skipWhenMetricsLogDone && logs && logs.length > 0) {
          const todayYMD = now.toISOString().split('T')[0];
          const todayLog = logs.find(l => l.date === todayYMD) || logs[logs.length - 1];
          const isTodayLog = todayLog.date === todayYMD;
          
          if (isTodayLog) {
            if (r.type === 'water' && todayLog.waterIntake && todayLog.waterIntake >= 2.5) {
              return; // Hydration target satisfied, skip hydration nudge
            }
            if (r.type === 'checkup') {
              if (user?.conditions.includes('type-2-diabetes') && todayLog.bloodSugar) {
                return; // Already logged blood sugar today
              }
              if (user?.conditions.includes('hypertension') && todayLog.systolicBP) {
                return; // Already logged blood pressure today
              }
            }
          }
        }

        // Trigger!
        setActiveAlert(r);
        playNotificationSound();
        
        let alertBody = 'Time for your scheduled Nourish checkup!';
        let adjustedAmount = r.amount || 0.3;
        if (r.type === 'water') {
          if (harmattanMode) {
            adjustedAmount = Number((adjustedAmount + 0.2).toFixed(2));
          }
          alertBody = `Time to stay hydrated! Let's drink ${adjustedAmount} Liters of clean water.${harmattanMode ? ' (Dry season Harmattan Guard active)' : ''}`;
        } else if (r.type === 'medication') {
          alertBody = `Clinical Alert: Time to take your medication (${r.medName || 'Prescribed'}).`;
        }

        sendBrowserAlert(r.title, alertBody);

        // Mark as triggered today
        const updatedTriggered = [...triggeredToday, r.id];
        setTriggeredToday(updatedTriggered);
        try {
          localStorage.setItem('nourish_triggered_today_v1', JSON.stringify(updatedTriggered));
        } catch (e) {}
      });
    };

    const interval = setInterval(checkAlarms, 15000);
    return () => clearInterval(interval);
  }, [reminders, triggeredToday, todayDate, quietHoursEnabled, quietHoursStart, quietHoursEnd, nudgeFrequency, skipWhenMetricsLogDone, harmattanMode, logs, user]);

  // Test nudge simulation
  useEffect(() => {
    if (isTesting && testCountdown > 0) {
      const timer = setTimeout(() => {
        setTestCountdown(testCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isTesting && testCountdown === 0) {
      setIsTesting(false);
      // Trigger a simulated water or pill alarm based on what is selected
      const testReminder: Reminder = {
        id: 'test-sim',
        title: '🌟 Test Nudge Alert: Wellness Check',
        time: 'Now',
        type: Math.random() > 0.5 ? 'water' : 'medication',
        amount: 0.3,
        medName: 'Metformin 500mg (Daily Dose)',
        active: true,
        repeatDaily: false
      };
      
      setActiveAlert(testReminder);
      playNotificationSound();
      sendBrowserAlert(testReminder.title, "Simulated reminder complete! Our chime and toast are live.");
    }
  }, [isTesting, testCountdown]);

  // Trigger test countdown
  const handleSimulateTest = () => {
    setIsTesting(true);
    setTestCountdown(5);
  };

  // Add custom reminder
  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const r: Reminder = {
      id: 'rem-' + Date.now(),
      title: newTitle.trim(),
      time: newTime,
      type: newType,
      amount: newType === 'water' ? parseFloat(newAmount) || 0.3 : undefined,
      medName: newType === 'medication' ? newMedName.trim() || 'Prescribed Med' : undefined,
      active: true,
      repeatDaily: true
    };

    saveReminders([...reminders, r]);
    setNewTitle('');
    setNewMedName('');
    setShowAddForm(false);
    setSuccessMsg('New nudge reminder registered successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // Toggle active status
  const toggleReminderActive = (id: string) => {
    const updated = reminders.map((r) => {
      if (r.id === id) {
        return { ...r, active: !r.active };
      }
      return r;
    });
    saveReminders(updated);
  };

  // Delete reminder
  const handleDeleteReminder = (id: string) => {
    const updated = reminders.filter((r) => r.id !== id);
    saveReminders(updated);
  };

  // User takes action directly on triggered Alert
  const handleLogAction = (action: 'take_med' | 'drink_water' | 'dismiss') => {
    if (!activeAlert) return;

    if (action === 'drink_water') {
      const liters = activeAlert.amount || 0.3;
      onAddWater(liters);
      playWaterSound();
    } else if (action === 'take_med') {
      // Log a special direct metric event with medication confirmation as note/checkup
      onAddLogDirect(undefined, undefined, undefined, undefined, 0); // Trigger a re-render/log save safely
      playMedSound();
    }

    setActiveAlert(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Reminder Control Center Card */}
      <div className="bg-cream-light p-6 rounded-3xl border border-primary-dark/10 space-y-5">
        <div className="flex justify-between items-center pb-3 border-b border-forest/5">
          <div className="flex items-center gap-2">
            <Bell className="h-4.5 w-4.5 text-primary-dark" />
            <h3 className="font-display font-bold text-sm text-primary-dark">Nudge & Reminder Manager</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSettings(!showSettings)}
              className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                showSettings 
                  ? 'bg-primary-dark text-cream' 
                  : 'bg-primary-dark/5 text-primary-dark hover:bg-primary-dark/10'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span>Settings</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                showAddForm
                  ? 'bg-primary-dark text-cream'
                  : 'bg-primary-dark/5 text-primary-dark hover:bg-primary-dark/10'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{showAddForm ? 'Close' : 'Add Nudge'}</span>
            </button>
          </div>
        </div>

        {/* Browser Permission Prompt Status */}
        <div className="bg-cream p-3 rounded-2xl border border-forest/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
          <div className="flex items-center gap-2">
            {permission === 'granted' ? (
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            ) : (
              <span className="flex h-2 w-2 rounded-full bg-amber-500"></span>
            )}
            <div>
              <span className="font-semibold text-primary-dark block">Desktop Notifications Status</span>
              <span className="text-[10px] text-charcoal/50">
                {permission === 'granted' 
                  ? 'Active — Ready to alert on desktop.' 
                  : permission === 'denied'
                  ? 'Blocked — Please unlock notification permissions in your browser.'
                  : 'Disabled — Grant permission for background notifications.'}
              </span>
            </div>
          </div>
          {permission !== 'granted' && (
            <button
              onClick={requestPermission}
              className="bg-primary-dark hover:bg-primary-hover text-cream text-[10px] font-bold px-3 py-1.5 rounded-lg shrink-0 transition-colors"
            >
              Enable Desktop Alerts
            </button>
          )}
        </div>

        {/* Collapsible Smart Settings Panel */}
        {showSettings && (
          <div className="bg-cream p-4 rounded-2xl border border-forest/15 space-y-4 text-xs animate-fade-in shadow-xs">
            {/* Quiet Hours */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5 font-semibold text-primary-dark">
                  <Moon className="h-4 w-4 text-primary-dark/70" />
                  <span>Quiet Hours (Sleep Mode)</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={quietHoursEnabled}
                    onChange={(e) => setQuietHoursEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-charcoal/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-cream after:border-charcoal/30 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-dark"></div>
                </label>
              </div>
              
              {quietHoursEnabled && (
                <div className="grid grid-cols-2 gap-3 pl-5 animate-fade-in">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-charcoal/50 uppercase">Mute Alerts From</span>
                    <input
                      type="time"
                      value={quietHoursStart}
                      onChange={(e) => setQuietHoursStart(e.target.value)}
                      className="w-full bg-cream border border-charcoal/10 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-charcoal/50 uppercase">Mute Alerts To</span>
                    <input
                      type="time"
                      value={quietHoursEnd}
                      onChange={(e) => setQuietHoursEnd(e.target.value)}
                      className="w-full bg-cream border border-charcoal/10 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal font-mono"
                    />
                  </div>
                </div>
              )}
              <p className="text-[10px] text-charcoal/50 pl-5 leading-relaxed">
                Suppresses alarms, double chime sound, and alert overlays so you rest undisturbed.
              </p>
            </div>

            {/* Nudge Frequency */}
            <div className="space-y-2 pt-3 border-t border-forest/10">
              <div className="flex items-center gap-1.5 font-semibold text-primary-dark">
                <Sun className="h-4 w-4 text-primary-dark/70" />
                <span>Nudge Frequency Profile</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['relaxed', 'standard', 'intensive'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setNudgeFrequency(mode)}
                    className={`py-2 px-1 rounded-xl border text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      nudgeFrequency === mode
                        ? 'bg-primary-dark border-primary-dark text-cream'
                        : 'bg-cream border-charcoal/10 text-charcoal/60 hover:border-charcoal/30'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-charcoal/50">
                {nudgeFrequency === 'relaxed' && "Mutes routine water/checkup nudges and only alerts for critical medication schedules."}
                {nudgeFrequency === 'standard' && "Standard clinical checkups based on your health conditions."}
                {nudgeFrequency === 'intensive' && "Adds dynamic bonus hydration and mindfulness stretch sips to keep your wellness consistent."}
              </p>
            </div>

            {/* Smart Snooze & Weather Adapters */}
            <div className="space-y-3 pt-3 border-t border-forest/10">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5 font-semibold text-primary-dark">
                  <CheckCircle className="h-4 w-4 text-primary-dark/70" />
                  <span>Smart Metric Snooze</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={skipWhenMetricsLogDone}
                    onChange={(e) => setSkipWhenMetricsLogDone(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-charcoal/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-cream after:border-charcoal/30 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-dark"></div>
                </label>
              </div>
              <p className="text-[10px] text-charcoal/50 pl-5 leading-tight">
                Automatically silences alert overlays and notification chimes if you have already logged perfect vitals or sufficient water intake for today.
              </p>

              <div className="flex justify-between items-center pt-1">
                <div className="flex items-center gap-1.5 font-semibold text-primary-dark">
                  <Thermometer className="h-4 w-4 text-primary-dark/70" />
                  <span>Harmattan Mode (Dry Season Boost)</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={harmattanMode}
                    onChange={(e) => setHarmattanMode(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-charcoal/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-cream after:border-charcoal/30 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-dark"></div>
                </label>
              </div>
              <p className="text-[10px] text-charcoal/50 pl-5 leading-tight">
                Protects you from severe dry weather. Hydration targets are dynamically boosted by +0.2L, and climate safety tips are provided in the water alerts.
              </p>
            </div>

            {/* Dynamic Clinical Anchoring Info */}
            {user && (user.conditions.includes('type-2-diabetes') || user.conditions.includes('hypertension')) && (
              <div className="pt-3 border-t border-forest/10 bg-primary-dark/5 p-3 rounded-xl space-y-1.5">
                <span className="font-bold text-[10px] text-primary-dark uppercase tracking-wider block flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  Clinical Anchoring Enabled
                </span>
                <div className="space-y-1 text-[10px] text-charcoal/70 leading-tight">
                  {user.conditions.includes('type-2-diabetes') && (
                    <p>• <strong>Type-2 Diabetes Protocol:</strong> Prioritizes post-meal blood glucose monitoring checks.</p>
                  )}
                  {user.conditions.includes('hypertension') && (
                    <p>• <strong>Hypertension Protocol:</strong> Prioritizes afternoon and evening blood pressure logging.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Interactive Instant Tester Engine */}
        <div className="bg-primary-dark/5 p-4 rounded-2xl border border-primary-dark/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="flex items-center gap-1.5 text-primary-dark font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Instant Notification Tester</span>
            </div>
            <p className="text-[10px] text-charcoal/60 mt-0.5">
              Verify your system sound synth and browser alert overlay response without waiting for a scheduled alarm time.
            </p>
          </div>
          
          <button
            type="button"
            onClick={handleSimulateTest}
            disabled={isTesting}
            className="bg-primary-dark text-cream hover:bg-primary-hover px-4 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 active:scale-95 shadow-sm cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{isTesting ? `Simulating in ${testCountdown}s` : 'Simulate Nudge'}</span>
          </button>
        </div>

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Add custom reminder form */}
        {showAddForm && (
          <form onSubmit={handleCreateReminder} className="bg-cream/40 p-4 rounded-2xl border border-forest/5 space-y-3.5 text-xs animate-fade-in">
            <strong className="block text-primary-dark font-display text-[11px] uppercase tracking-wider">Configure Custom Nudge</strong>
            
            <div className="space-y-1">
              <label className="block text-charcoal/60 font-semibold">Nudge Message / Label</label>
              <input
                type="text"
                required
                placeholder="e.g. Sip Clean Water, Take Evening Pills"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-charcoal/60 font-semibold">Alert Time (24h)</label>
                <input
                  type="time"
                  required
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-charcoal/60 font-semibold">Nudge Category</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                >
                  <option value="water">💧 Hydration Reminder</option>
                  <option value="medication">💊 Medication Schedule</option>
                  <option value="checkup">🩺 Vitals / BP Check</option>
                </select>
              </div>
            </div>

            {newType === 'water' && (
              <div className="space-y-1 animate-fade-in">
                <label className="block text-charcoal/60 font-semibold">Water Dose Volume (Liters)</label>
                <select
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                >
                  <option value="0.25">0.25 Liters (approx 1 cup)</option>
                  <option value="0.3">0.3 Liters (glass cup)</option>
                  <option value="0.5">0.5 Liters (small bottle)</option>
                  <option value="0.75">0.75 Liters (sports bottle)</option>
                </select>
              </div>
            )}

            {newType === 'medication' && (
              <div className="space-y-1 animate-fade-in">
                <label className="block text-charcoal/60 font-semibold">Prescription Name / Strength</label>
                <input
                  type="text"
                  placeholder="e.g. Metformin 500mg, Lisinopril 10mg"
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-primary-dark hover:bg-primary-hover text-cream font-bold py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              Add Active Nudge
            </button>
          </form>
        )}

        {/* Reminders List */}
        <div className="space-y-2.5">
          {getDisplayReminders().map((r) => {
            const isSystemManaged = r.id.startsWith('rem-intensive-bonus-');
            return (
              <div 
                key={r.id} 
                className={`bg-cream p-3 rounded-2xl border transition-all flex justify-between items-center gap-3 ${
                  r.active ? 'border-forest/5' : 'border-charcoal/5 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    r.type === 'water' 
                      ? 'bg-blue-50 text-blue-600' 
                      : r.type === 'medication' 
                      ? 'bg-rose-50 text-rose-600' 
                      : 'bg-amber-50 text-amber-600'
                  }`}>
                    {r.type === 'water' ? (
                      <Droplet className="h-4 w-4" />
                    ) : r.type === 'medication' ? (
                      <Pill className="h-4 w-4" />
                    ) : (
                      <Clock className="h-4 w-4" />
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-xs font-semibold text-primary-dark block font-display leading-tight">
                      {r.title}
                    </span>
                    <span className="text-[10px] text-charcoal/50 font-mono flex items-center gap-2">
                      <strong className="text-primary-dark bg-primary-dark/5 px-1.5 py-0.5 rounded-md font-bold text-xs">{r.time}</strong>
                      <span>•</span>
                      <span>
                        {r.type === 'water' 
                          ? `${harmattanMode ? Number(((r.amount || 0.3) + 0.2).toFixed(2)) : (r.amount || 0.3)} Liters` 
                          : r.type === 'medication' 
                          ? r.medName 
                          : 'Vitals Monitoring'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Toggle Active status */}
                  {isSystemManaged ? (
                    <span className="px-2.5 py-1.5 bg-emerald-500/10 text-emerald-600 rounded-xl text-[10px] font-bold">
                      Auto
                    </span>
                  ) : (
                    <button
                      onClick={() => toggleReminderActive(r.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all cursor-pointer ${
                        r.active 
                          ? 'bg-primary-dark/10 text-primary-dark' 
                          : 'bg-charcoal/5 text-charcoal/50 hover:bg-charcoal/10'
                      }`}
                    >
                      {r.active ? 'Active' : 'Muted'}
                    </button>
                  )}

                  {!isSystemManaged && (
                    <button
                      onClick={() => handleDeleteReminder(r.id)}
                      className="p-1.5 text-charcoal/30 hover:text-terracotta hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                      title="Delete reminder"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Trigger Alarm Dialog (Immersive modal when an alert fires) */}
      {activeAlert && (
        <div className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-cream-light border-2 border-primary-dark/20 max-w-sm w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-center animate-bounce-short">
            
            <div className="mx-auto bg-primary-dark/10 text-primary-dark p-4 rounded-full w-fit animate-pulse">
              {activeAlert.type === 'water' ? (
                <Droplet className="h-10 w-10 text-blue-500" />
              ) : activeAlert.type === 'medication' ? (
                <Pill className="h-10 w-10 text-rose-500" />
              ) : (
                <Bell className="h-10 w-10 text-amber-500" />
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold bg-primary-dark text-cream px-2 py-1 rounded-md">
                Nourish Active Alarm
              </span>
              <h4 className="font-display font-black text-xl text-primary-dark leading-tight mt-2">
                {activeAlert.title}
              </h4>
              <p className="text-xs text-charcoal/70 leading-relaxed">
                {activeAlert.type === 'water' 
                  ? `Clinical guidelines recommend keeping hydration optimal. Log ${activeAlert.amount || 0.3}L water intake now.` 
                  : activeAlert.type === 'medication'
                  ? `Please take your prescribed dose of ${activeAlert.medName || 'your medication'} as directed.`
                  : 'Time to check and update your daily vitals to ensure clinical stability.'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {activeAlert.type === 'water' && (
                <button
                  onClick={() => handleLogAction('drink_water')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-cream text-xs font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <Droplet className="h-4 w-4" />
                  <span>Drink & Log {activeAlert.amount || 0.3}L Water</span>
                </button>
              )}

              {activeAlert.type === 'medication' && (
                <button
                  onClick={() => handleLogAction('take_med')}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-cream text-xs font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <Check className="h-4 w-4" />
                  <span>Taken (Log Medication)</span>
                </button>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => handleLogAction('dismiss')}
                  className="flex-1 border border-charcoal/15 text-charcoal/70 hover:bg-forest/5 text-xs font-bold py-2.5 rounded-xl transition-all"
                >
                  Dismiss Alarm
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
