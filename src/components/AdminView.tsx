/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  Users,
  Activity,
  Search,
  Filter,
  UserPlus,
  Trash2,
  ArrowLeft,
  MapPin,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Download,
  Check,
  RotateCcw,
  Plus,
  Heart
} from 'lucide-react';
import { Page, UserProfile } from '../types';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Seed data of 16 highly realistic, diverse Nigerian user profiles for an immediate premium dashboard look
const INITIAL_SIMULATED_USERS: UserProfile[] = [
  { name: 'Chinedu Okeke', age: 45, dob: '1981-04-12', sex: 'Male', country: 'Nigeria', state: 'Lagos', conditions: ['hypertension'], allergies: 'None', isCompleted: true },
  { name: 'Amina Yusuf', age: 29, dob: '1997-09-02', sex: 'Female', country: 'Nigeria', state: 'Kano', conditions: ['none'], allergies: 'Shellfish', isCompleted: true },
  { name: 'Olufunke Adebayo', age: 58, dob: '1968-11-23', sex: 'Female', country: 'Nigeria', state: 'Oyo', conditions: ['type-2-diabetes', 'hypertension'], allergies: 'Peanuts', isCompleted: true },
  { name: 'Emeka Obi', age: 34, dob: '1992-06-15', sex: 'Male', country: 'Nigeria', state: 'Rivers', conditions: ['none'], allergies: 'None', isCompleted: true },
  { name: 'Fatima Ibrahim', age: 41, dob: '1985-01-30', sex: 'Female', country: 'Nigeria', state: 'FCT Abuja', conditions: ['type-2-diabetes'], allergies: 'None', isCompleted: true },
  { name: 'Babajide Soyinka', age: 62, dob: '1964-05-18', sex: 'Male', country: 'Nigeria', state: 'Lagos', conditions: ['hypertension'], allergies: 'None', isCompleted: true },
  { name: 'Chioma Nwachukwu', age: 31, dob: '1995-08-08', sex: 'Female', country: 'Nigeria', state: 'Enugu', conditions: ['none'], allergies: 'None', isCompleted: true },
  { name: 'Ibrahim Musa', age: 67, dob: '1959-10-04', sex: 'Male', country: 'Nigeria', state: 'Kaduna', conditions: ['type-2-diabetes'], allergies: 'None', isCompleted: true },
  { name: 'Yetunde Alao', age: 38, dob: '1988-03-27', sex: 'Female', country: 'Nigeria', state: 'Lagos', conditions: ['none'], allergies: 'None', isCompleted: true },
  { name: 'Uche Okafor', age: 52, dob: '1974-07-14', sex: 'Male', country: 'Nigeria', state: 'Anambra', conditions: ['hypertension'], allergies: 'Shrimp', isCompleted: true },
  { name: 'Zainab Bello', age: 48, dob: '1978-02-19', sex: 'Female', country: 'Nigeria', state: 'Kwara', conditions: ['type-2-diabetes'], allergies: 'None', isCompleted: true },
  { name: 'Tunde Bakare', age: 36, dob: '1990-12-01', sex: 'Male', country: 'Nigeria', state: 'Lagos', conditions: ['none'], allergies: 'None', isCompleted: true },
  { name: 'Blessing Udoh', age: 26, dob: '2000-05-10', sex: 'Female', country: 'Nigeria', state: 'Akwa Ibom', conditions: ['none'], allergies: 'Soya beans', isCompleted: true },
  { name: 'Abubakar Garba', age: 60, dob: '1966-08-22', sex: 'Male', country: 'Nigeria', state: 'Kano', conditions: ['hypertension', 'type-2-diabetes'], allergies: 'None', isCompleted: true },
  { name: 'Ngozi Ezekwesili', age: 43, dob: '1983-10-15', sex: 'Female', country: 'Nigeria', state: 'Delta', conditions: ['type-2-diabetes'], allergies: 'None', isCompleted: true },
  { name: 'Kabiru Sanusi', age: 50, dob: '1976-06-09', sex: 'Male', country: 'Nigeria', state: 'Sokoto', conditions: ['hypertension'], allergies: 'None', isCompleted: true }
];

const NIGERIAN_STATES = ['Lagos', 'Kano', 'FCT Abuja', 'Oyo', 'Rivers', 'Anambra', 'Enugu', 'Kaduna', 'Kwara', 'Delta', 'Akwa Ibom', 'Sokoto'];
const FIRST_NAMES_MALE = ['Seyi', 'Chidi', 'Nasir', 'Okey', 'Mustafa', 'Femi', 'Tochukwu', 'Usman', 'Biyi', 'Kenechi'];
const FIRST_NAMES_FEMALE = ['Kemi', 'Amaka', 'Halima', 'Ebere', 'Ronke', 'Nkechi', 'Hadiza', 'Tolani', 'Funmi', 'Ifeoma'];
const LAST_NAMES = ['Adeyemi', 'Okonkwo', 'Sani', 'Eze', 'Ogunleye', 'Bello', 'Nwachukwu', 'Alabi', 'Abubakar', 'Danjuma', 'Chukwu'];

interface AdminViewProps {
  setCurrentPage: (page: Page) => void;
  currentUser: UserProfile;
}

export default function AdminView({ setCurrentPage, currentUser }: AdminViewProps) {
  const [users, setUsers] = useState<UserProfile[]>(() => {
    try {
      const saved = localStorage.getItem('nourish_simulated_users_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return INITIAL_SIMULATED_USERS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [conditionFilter, setConditionFilter] = useState<string>('all');
  const [genderFilter, setGenderFilter] = useState<string>('all');
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // New simulated user state form
  const [newName, setNewName] = useState('');
  const [newDob, setNewDob] = useState('1990-01-01');
  const [newSex, setNewSex] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [newState, setNewState] = useState('Lagos');
  const [newConditions, setNewConditions] = useState<string[]>(['none']);

  // Sync users to localStorage
  const saveUsers = (updatedList: UserProfile[]) => {
    setUsers(updatedList);
    try {
      localStorage.setItem('nourish_simulated_users_v1', JSON.stringify(updatedList));
    } catch (e) {}
  };

  // Dynamic calculations for age from dob
  const calculateAge = (dobString: string): number => {
    if (!dobString) return 30;
    const today = new Date();
    const birthDate = new Date(dobString);
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    return calculatedAge >= 0 ? calculatedAge : 0;
  };

  // Add a single custom user
  const handleAddCustomUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const userAge = calculateAge(newDob);
    const newUser: UserProfile = {
      name: newName,
      age: userAge,
      dob: newDob,
      sex: newSex,
      country: 'Nigeria',
      state: newState,
      conditions: newConditions,
      allergies: 'None',
      isCompleted: true
    };

    const updated = [newUser, ...users];
    saveUsers(updated);

    // Reset Form
    setNewName('');
    setNewDob('1990-01-01');
    setNewSex('Female');
    setNewState('Lagos');
    setNewConditions(['none']);
    setIsAddingUser(false);
  };

  // Generate 5 random Nigerian users at once to show immediate responsiveness
  const handleBulkSimulateUsers = () => {
    const newBatch: UserProfile[] = [];
    for (let i = 0; i < 5; i++) {
      const isMale = Math.random() > 0.5;
      const firstName = isMale 
        ? FIRST_NAMES_MALE[Math.floor(Math.random() * FIRST_NAMES_MALE.length)]
        : FIRST_NAMES_FEMALE[Math.floor(Math.random() * FIRST_NAMES_FEMALE.length)];
      const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
      
      // Random DOB between 1955 and 2005
      const birthYear = 1955 + Math.floor(Math.random() * 50);
      const birthMonth = 1 + Math.floor(Math.random() * 12);
      const birthDay = 1 + Math.floor(Math.random() * 28);
      const dobStr = `${birthYear}-${String(birthMonth).padStart(2, '0')}-${String(birthDay).padStart(2, '0')}`;
      
      const randomState = NIGERIAN_STATES[Math.floor(Math.random() * NIGERIAN_STATES.length)];
      
      // Conditions distribution
      const randVal = Math.random();
      let randConditions = ['none'];
      if (randVal < 0.25) {
        randConditions = ['hypertension'];
      } else if (randVal < 0.5) {
        randConditions = ['type-2-diabetes'];
      } else if (randVal < 0.65) {
        randConditions = ['type-2-diabetes', 'hypertension'];
      }

      newBatch.push({
        name: `${firstName} ${lastName}`,
        age: calculateAge(dobStr),
        dob: dobStr,
        sex: isMale ? 'Male' : 'Female',
        country: 'Nigeria',
        state: randomState,
        conditions: randConditions,
        allergies: 'None',
        isCompleted: true
      });
    }

    saveUsers([...newBatch, ...users]);
  };

  // Reset to initial seeds
  const handleResetUsers = () => {
    if (window.confirm('Reset directory to default simulated state?')) {
      saveUsers(INITIAL_SIMULATED_USERS);
    }
  };

  // Delete a user
  const handleDeleteUser = (indexToDelete: number) => {
    if (window.confirm('Are you sure you want to delete this user record?')) {
      const updated = users.filter((_, idx) => idx !== indexToDelete);
      saveUsers(updated);
    }
  };

  // Export mock report
  const handleExportCSV = () => {
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2500);
  };

  // Filtered users for table
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            u.state.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesGender = genderFilter === 'all' || u.sex === genderFilter;
      
      const matchesCondition = conditionFilter === 'all' || 
        (conditionFilter === 'none' && u.conditions.includes('none')) ||
        (conditionFilter !== 'all' && conditionFilter !== 'none' && u.conditions.includes(conditionFilter));

      return matchesSearch && matchesGender && matchesCondition;
    });
  }, [users, searchTerm, conditionFilter, genderFilter]);

  // Visual calculations for charts
  const conditionStats = useMemo(() => {
    let diabetesCount = 0;
    let hypertensionCount = 0;
    let wellnessCount = 0;

    users.forEach((u) => {
      if (u.conditions.includes('type-2-diabetes')) diabetesCount++;
      if (u.conditions.includes('hypertension')) hypertensionCount++;
      if (u.conditions.includes('none')) wellnessCount++;
    });

    return [
      { name: 'Type 2 Diabetes', count: diabetesCount, color: '#1F5C4A' },
      { name: 'Hypertension', count: hypertensionCount, color: '#C85A32' },
      { name: 'Wellness / Prevention', count: wellnessCount, color: '#E5A93C' }
    ];
  }, [users]);

  const stateStats = useMemo(() => {
    const stateMap: Record<string, number> = {};
    users.forEach((u) => {
      stateMap[u.state] = (stateMap[u.state] || 0) + 1;
    });

    return Object.entries(stateMap)
      .map(([state, count]) => ({ state, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6); // Top 6 states
  }, [users]);

  const ageDistribution = useMemo(() => {
    let young = 0; // 18-35
    let middle = 0; // 36-50
    let senior = 0; // 51-65
    let elder = 0; // 66+

    users.forEach((u) => {
      if (u.age <= 35) young++;
      else if (u.age <= 50) middle++;
      else if (u.age <= 65) senior++;
      else elder++;
    });

    return [
      { range: '18-35 yrs', count: young },
      { range: '36-50 yrs', count: middle },
      { range: '51-65 yrs', count: senior },
      { range: '66+ yrs', count: elder }
    ];
  }, [users]);

  // Simulated registration growth over the past 6 calendar weeks
  const registrationTrend = useMemo(() => {
    const baseCount = users.length;
    return [
      { week: 'Week 1', registered: Math.max(2, Math.round(baseCount * 0.4)) },
      { week: 'Week 2', registered: Math.max(4, Math.round(baseCount * 0.55)) },
      { week: 'Week 3', registered: Math.max(7, Math.round(baseCount * 0.7)) },
      { week: 'Week 4', registered: Math.max(10, Math.round(baseCount * 0.82)) },
      { week: 'Week 5', registered: Math.max(12, Math.round(baseCount * 0.9)) },
      { week: 'Current', registered: baseCount }
    ];
  }, [users]);

  return (
    <div className="animate-fade-in bg-cream min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Breadcrumb / Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="group flex items-center gap-1.5 text-xs font-mono text-primary-dark/85 hover:text-primary-dark transition-colors mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Dashboard</span>
            </button>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-primary-dark leading-none">
              Nourish Admin Panel
            </h1>
            <p className="text-xs text-charcoal/70 max-w-xl">
              Confidential clinical insights and metrics portal. Track chronic disease distributions and regional cohorts.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleBulkSimulateUsers}
              className="bg-primary-dark hover:bg-primary-hover text-cream px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>Add +5 Users</span>
            </button>

            <button
              onClick={handleResetUsers}
              className="bg-cream border border-charcoal/10 hover:bg-forest/5 text-charcoal/80 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="Reset simulated data"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset State</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="bg-cream border border-charcoal/10 hover:bg-forest/5 text-charcoal/80 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              {exportSuccess ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Exported Report!</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Executive Stats KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-cream-light p-5 rounded-2xl border border-primary-dark/10 flex items-center gap-4">
            <div className="p-3 bg-primary-dark/10 text-primary-dark rounded-xl shrink-0">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Total Monitored Users</span>
              <strong className="block text-2xl text-primary-dark font-display">{users.length} Users</strong>
            </div>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-primary-dark/10 flex items-center gap-4">
            <div className="p-3 bg-terracotta/10 text-terracotta rounded-xl shrink-0">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Hypertension Cohort</span>
              <strong className="block text-2xl text-terracotta font-display">
                {users.filter(u => u.conditions.includes('hypertension')).length} Patients
              </strong>
            </div>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-primary-dark/10 flex items-center gap-4">
            <div className="p-3 bg-forest/10 text-forest rounded-xl shrink-0">
              <Heart className="h-6 w-6 text-primary-dark" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Diabetes Cohort</span>
              <strong className="block text-2xl text-primary-dark font-display">
                {users.filter(u => u.conditions.includes('type-2-diabetes')).length} Patients
              </strong>
            </div>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-primary-dark/10 flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 text-amber-700 rounded-xl shrink-0">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-charcoal/50">Average Registered Age</span>
              <strong className="block text-2xl text-charcoal font-display">
                {Math.round(users.reduce((acc, curr) => acc + curr.age, 0) / users.length) || 0} years
              </strong>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* User Registration Trend */}
          <div className="bg-cream-light p-6 rounded-2xl border border-primary-dark/10 space-y-4">
            <div>
              <h3 className="font-display font-bold text-base text-primary-dark">Cumulative User Registration Curve</h3>
              <p className="text-[11px] text-charcoal/60">Simulated growth trend reflecting intake speed over key clinical checkpoints.</p>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={registrationTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="adminCurve" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1F5C4A" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#1F5C4A" stopOpacity={0.01}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(31, 92, 74, 0.08)" />
                  <XAxis dataKey="week" stroke="#2E3033" fontSize={10} tickLine={false} />
                  <YAxis stroke="#2E3033" fontSize={10} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="registered" name="Total Users" stroke="#1F5C4A" fillOpacity={1} fill="url(#adminCurve)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chronic Conditions breakdown */}
          <div className="bg-cream-light p-6 rounded-2xl border border-primary-dark/10 space-y-4">
            <div>
              <h3 className="font-display font-bold text-base text-primary-dark">Cohort Distribution</h3>
              <p className="text-[11px] text-charcoal/60">Registered cohort sizes breakdown by medical prevention target.</p>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conditionStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(31, 92, 74, 0.08)" />
                  <XAxis dataKey="name" stroke="#2E3033" fontSize={9} tickLine={false} />
                  <YAxis stroke="#2E3033" fontSize={10} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="Patient Count" radius={[4, 4, 0, 0]} maxBarSize={32}>
                    {conditionStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Regional Densities (State distribution) */}
          <div className="bg-cream-light p-6 rounded-2xl border border-primary-dark/10 space-y-4">
            <div>
              <h3 className="font-display font-bold text-base text-primary-dark">Top Nigerian Regional Hubs</h3>
              <p className="text-[11px] text-charcoal/60">Top user densities classified by residence state.</p>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stateStats} layout="vertical" margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(31, 92, 74, 0.08)" />
                  <XAxis type="number" stroke="#2E3033" fontSize={10} tickLine={false} />
                  <YAxis dataKey="state" type="category" stroke="#2E3033" fontSize={9} tickLine={false} width={70} />
                  <Tooltip />
                  <Bar dataKey="count" name="Users" fill="#C85A32" radius={[0, 4, 4, 0]} maxBarSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Age Demographics distribution */}
          <div className="bg-cream-light p-6 rounded-2xl border border-primary-dark/10 space-y-4">
            <div>
              <h3 className="font-display font-bold text-base text-primary-dark">User Cohort Age Spans</h3>
              <p className="text-[11px] text-charcoal/60">Demographic age brackets showing user split ranges.</p>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(31, 92, 74, 0.08)" />
                  <XAxis dataKey="range" stroke="#2E3033" fontSize={10} tickLine={false} />
                  <YAxis stroke="#2E3033" fontSize={10} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="Users" fill="#E5A93C" radius={[4, 4, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* User Directory - Core Section */}
        <div className="bg-cream-light rounded-2xl border border-primary-dark/10 overflow-hidden">
          
          <div className="p-6 border-b border-forest/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="font-display font-bold text-lg text-primary-dark">Registered Users Directory</h3>
              <p className="text-xs text-charcoal/60">Search, filter, edit, or delete active health profiles.</p>
            </div>

            <button
              onClick={() => setIsAddingUser(!isAddingUser)}
              className="bg-primary-dark hover:bg-primary-hover text-cream px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <UserPlus className="h-4 w-4" />
              <span>{isAddingUser ? 'Close Form' : 'Register New User'}</span>
            </button>
          </div>

          {/* Create User Form Section */}
          {isAddingUser && (
            <form onSubmit={handleAddCustomUser} className="p-6 bg-cream/35 border-b border-forest/5 grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in text-xs">
              <div className="space-y-1">
                <label className="block font-semibold uppercase tracking-wider text-charcoal/70">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Seyi Johnson"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-dark"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold uppercase tracking-wider text-charcoal/70">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={newDob}
                  onChange={(e) => setNewDob(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-semibold uppercase tracking-wider text-charcoal/70">Biological Sex</label>
                <select
                  value={newSex}
                  onChange={(e) => setNewSex(e.target.value as any)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-semibold uppercase tracking-wider text-charcoal/70">State of Residence</label>
                <select
                  value={newState}
                  onChange={(e) => setNewState(e.target.value)}
                  className="w-full bg-cream border border-charcoal/10 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
                >
                  {NIGERIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 space-y-1">
                <label className="block font-semibold uppercase tracking-wider text-charcoal/70">Target Preventive Cohort</label>
                <div className="flex flex-wrap gap-4 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={newConditions.includes('none')}
                      onChange={() => setNewConditions(['none'])}
                      className="text-primary-dark focus:ring-primary-dark"
                    />
                    <span>General Wellness / Prevention</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={newConditions.includes('type-2-diabetes') && !newConditions.includes('hypertension')}
                      onChange={() => setNewConditions(['type-2-diabetes'])}
                      className="text-primary-dark focus:ring-primary-dark"
                    />
                    <span>Type 2 Diabetes Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={newConditions.includes('hypertension') && !newConditions.includes('type-2-diabetes')}
                      onChange={() => setNewConditions(['hypertension'])}
                      className="text-primary-dark focus:ring-primary-dark"
                    />
                    <span>Hypertension Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      checked={newConditions.includes('type-2-diabetes') && newConditions.includes('hypertension')}
                      onChange={() => setNewConditions(['type-2-diabetes', 'hypertension'])}
                      className="text-primary-dark focus:ring-primary-dark"
                    />
                    <span>Both Cohorts (Comorbidities)</span>
                  </label>
                </div>
              </div>

              <div className="flex items-end pt-2">
                <button
                  type="submit"
                  className="w-full bg-primary-dark hover:bg-primary-hover text-cream py-2.5 rounded-xl font-bold transition-all shadow-sm"
                >
                  Confirm Registration
                </button>
              </div>
            </form>
          )}

          {/* Search and Filters panel */}
          <div className="p-6 bg-cream/20 border-b border-forest/5 flex flex-col md:flex-row gap-4 text-xs">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-charcoal/40" />
              <input
                type="text"
                placeholder="Search user profiles by name or state..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-cream border border-charcoal/10 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal"
              />
            </div>

            {/* Condition Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <Filter className="h-3.5 w-3.5 text-charcoal/50" />
              <select
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal font-semibold"
              >
                <option value="all">All Health Profiles</option>
                <option value="type-2-diabetes">Type 2 Diabetes Cohort</option>
                <option value="hypertension">Hypertension Cohort</option>
                <option value="none">General Wellness Cohort</option>
              </select>
            </div>

            {/* Gender Filter */}
            <div className="flex items-center gap-2 shrink-0">
              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="bg-cream border border-charcoal/10 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-dark text-charcoal font-semibold"
              >
                <option value="all">All Sexes</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>

          {/* Table Directory */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-cream/40 uppercase tracking-wider font-mono text-[10px] text-charcoal/60 border-b border-forest/5">
                  <th className="px-6 py-4">User Name</th>
                  <th className="px-6 py-4">Date of Birth</th>
                  <th className="px-6 py-4">Age / Sex</th>
                  <th className="px-6 py-4">State Location</th>
                  <th className="px-6 py-4">Active Cohorts</th>
                  <th className="px-6 py-4">Allergies</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/5 text-charcoal/90">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((u, index) => {
                    return (
                      <tr key={index} className="hover:bg-cream/20 transition-all">
                        <td className="px-6 py-4.5 font-semibold text-primary-dark font-display text-sm">
                          {u.name}
                        </td>
                        <td className="px-6 py-4.5 font-mono text-charcoal/70">
                          {u.dob || '1991-07-11'}
                        </td>
                        <td className="px-6 py-4.5">
                          <span className="font-bold">{u.age}</span> yrs
                          <span className="text-charcoal/50 font-mono ml-1">({u.sex})</span>
                        </td>
                        <td className="px-6 py-4.5 flex items-center gap-1.5 text-charcoal/80">
                          <MapPin className="h-3.5 w-3.5 text-charcoal/30" />
                          <span>{u.state}</span>
                        </td>
                        <td className="px-6 py-4.5">
                          <div className="flex flex-wrap gap-1">
                            {u.conditions.map((cond) => {
                              let label = 'Wellness';
                              let style = 'bg-amber-50 text-amber-800 border-amber-200/40';
                              if (cond === 'type-2-diabetes') {
                                label = 'Diabetes 2';
                                style = 'bg-emerald-50 text-emerald-800 border-emerald-200/40';
                              } else if (cond === 'hypertension') {
                                label = 'Hypertension';
                                style = 'bg-rose-50 text-rose-800 border-rose-200/40';
                              }
                              return (
                                <span key={cond} className={`px-2 py-0.5 rounded-full text-[9px] font-semibold border ${style}`}>
                                  {label}
                                </span>
                              );
                            })}
                          </div>
                        </td>
                        <td className="px-6 py-4.5 text-charcoal/60 italic max-w-[120px] truncate" title={u.allergies}>
                          {u.allergies || 'None'}
                        </td>
                        <td className="px-6 py-4.5 text-center">
                          <button
                            onClick={() => handleDeleteUser(index)}
                            className="p-1.5 text-charcoal/40 hover:text-terracotta hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete user"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-charcoal/50 italic">
                      No registered user profiles found matching filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-cream/10 border-t border-forest/5 flex justify-between items-center text-[10px] text-charcoal/50 font-mono">
            <span>Showing {filteredUsers.length} of {users.length} registered profiles</span>
            <span>Last synchronized: Just now</span>
          </div>

        </div>

      </div>
    </div>
  );
}
