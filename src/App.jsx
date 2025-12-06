import React, { useState, useEffect } from 'react';
import { Plus, Dumbbell, Calendar, Clock, Trash2, Edit2, Check, X, Target, TrendingUp, Activity, ChevronLeft, ChevronRight, Bell, User, List, ArrowRight, CheckCircle, Trophy, Flame } from 'lucide-react';

function ScheduleView({ workouts }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('month');

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getWorkoutsForDate = (date) => {
    const dateStr = date.toISOString().split('T')[0];
    return workouts.filter(w => w.date === dateStr);
  };

  const changeMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const today = new Date();
  const isToday = (day) => {
    return day && 
           today.getDate() === day && 
           today.getMonth() === month && 
           today.getFullYear() === year;
  };

  const upcomingWorkouts = workouts
    .filter(w => new Date(w.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Workout Schedule</h2>
          <p className="text-gray-600">Plan and manage your training sessions</p>
        </div>

        <div className="flex space-x-2 mb-6 border-b">
          <button
            onClick={() => setView('month')}
            className={`px-4 py-2 font-medium transition-colors ${
              view === 'month' 
                ? 'text-cyan-600 border-b-2 border-cyan-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Month View
          </button>
          <button
            onClick={() => setView('week')}
            className={`px-4 py-2 font-medium transition-colors ${
              view === 'week' 
                ? 'text-cyan-600 border-b-2 border-cyan-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Week View
          </button>
          <button
            onClick={() => setView('day')}
            className={`px-4 py-2 font-medium transition-colors ${
              view === 'day' 
                ? 'text-cyan-600 border-b-2 border-cyan-600' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Day View
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => changeMonth(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h3 className="text-lg font-semibold text-gray-900">{monthName}</h3>
          <button
            onClick={() => changeMonth(1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}

          {days.map((day, idx) => {
            const date = day ? new Date(year, month, day) : null;
            const dayWorkouts = date ? getWorkoutsForDate(date) : [];
            const isTodayDate = isToday(day);

            return (
              <div
                key={idx}
                className={`min-h-24 p-2 border rounded-lg ${
                  day ? 'bg-white hover:bg-gray-50' : 'bg-gray-50'
                } ${isTodayDate ? 'border-2 border-cyan-500 bg-cyan-50' : 'border-gray-200'}`}
              >
                {day && (
                  <>
                    <div className={`text-sm font-semibold mb-1 ${
                      isTodayDate ? 'text-cyan-600' : 'text-gray-700'
                    }`}>
                      {day}
                    </div>
                    <div className="space-y-1">
                      {dayWorkouts.map(workout => (
                        <div
                          key={workout.id}
                          className={`text-xs p-1 rounded truncate ${
                            workout.type === 'Cardio' ? 'bg-green-100 text-green-800' :
                            workout.type === 'Strength' ? 'bg-blue-100 text-blue-800' :
                            workout.type === 'Flexibility' ? 'bg-purple-100 text-purple-800' :
                            workout.type === 'HIIT' ? 'bg-red-100 text-red-800' :
                            workout.type === 'Yoga' ? 'bg-pink-100 text-pink-800' :
                            'bg-orange-100 text-orange-800'
                          }`}
                          title={workout.name}
                        >
                          {workout.name}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Workouts</h3>
        
        {upcomingWorkouts.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">No upcoming workouts scheduled</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingWorkouts.map(workout => {
              const workoutDate = new Date(workout.date + 'T00:00:00');
              const isUpcoming = workoutDate.toDateString() === today.toDateString();
              
              return (
                <div
                  key={workout.id}
                  className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-cyan-300 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${
                      workout.type === 'Cardio' ? 'bg-green-100' :
                      workout.type === 'Strength' ? 'bg-blue-100' :
                      workout.type === 'Flexibility' ? 'bg-purple-100' :
                      workout.type === 'HIIT' ? 'bg-red-100' :
                      workout.type === 'Yoga' ? 'bg-pink-100' :
                      'bg-orange-100'
                    }`}>
                      <Dumbbell className={`w-5 h-5 ${
                        workout.type === 'Cardio' ? 'text-green-600' :
                        workout.type === 'Strength' ? 'text-blue-600' :
                        workout.type === 'Flexibility' ? 'text-purple-600' :
                        workout.type === 'HIIT' ? 'text-red-600' :
                        workout.type === 'Yoga' ? 'text-pink-600' :
                        'text-orange-600'
                      }`} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{workout.name}</p>
                      <p className="text-sm text-gray-600">
                        {workoutDate.toLocaleDateString('en-US', {
                          weekday: 'long',
                          month: 'short',
                          day: 'numeric'
                        })}
                        {workout.duration && `, ${workout.duration} min`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isUpcoming && (
                      <span className="px-3 py-1 text-xs font-semibold bg-cyan-100 text-cyan-800 rounded-full">
                        Today
                      </span>
                    )}
                    <button className="px-4 py-2 text-sm font-medium text-white bg-cyan-500 rounded-lg hover:bg-cyan-600 transition-colors">
                      Start Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function FitTracker() {
  const [workouts, setWorkouts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    date: '',
    duration: '',
    exercises: '',
    sets: '',
    reps: '',
    weight: '',
    notes: ''
  });

  useEffect(() => {
    loadWorkouts();
  }, []);

  const loadWorkouts = async () => {
    try {
      const result = await window.storage.get('fittracker-workouts');
      if (result && result.value) {
        setWorkouts(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No hay datos guardados aún');
    }
  };

  const saveWorkouts = async (newWorkouts) => {
    try {
      await window.storage.set('fittracker-workouts', JSON.stringify(newWorkouts));
    } catch (error) {
      console.error('Error al guardar:', error);
    }
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.type || !formData.date) {
      alert('Por favor completa los campos obligatorios');
      return;
    }
    
    if (editingId) {
      const updatedWorkouts = workouts.map(w => 
        w.id === editingId ? { ...formData, id: editingId } : w
      );
      setWorkouts(updatedWorkouts);
      saveWorkouts(updatedWorkouts);
      setEditingId(null);
    } else {
      const newWorkout = {
        ...formData,
        id: Date.now()
      };
      const updatedWorkouts = [...workouts, newWorkout];
      setWorkouts(updatedWorkouts);
      saveWorkouts(updatedWorkouts);
    }
    
    setFormData({ name: '', type: '', date: '', duration: '', exercises: '', sets: '', reps: '', weight: '', notes: '' });
    setShowForm(false);
  };

  const handleEdit = (workout) => {
    setFormData(workout);
    setEditingId(workout.id);
    setShowForm(true);
    setActiveTab('workouts');
  };

  const handleDelete = (id) => {
    if (confirm('¿Estás seguro de eliminar este entrenamiento?')) {
      const updatedWorkouts = workouts.filter(w => w.id !== id);
      setWorkouts(updatedWorkouts);
      saveWorkouts(updatedWorkouts);
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', type: '', date: '', duration: '', exercises: '', sets: '', reps: '', weight: '', notes: '' });
    setEditingId(null);
    setShowForm(false);
  };

  const totalWorkouts = workouts.length;
  const totalMinutes = workouts.reduce((sum, w) => sum + parseInt(w.duration || 0), 0);
  const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0;
  const today = new Date();
  const thisWeek = workouts.filter(w => {
    const workoutDate = new Date(w.date);
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    return workoutDate >= weekAgo && workoutDate <= today;
  }).length;

  const personalRecords = workouts.filter(w => w.weight).length;
  
  const currentStreak = (() => {
    if (workouts.length === 0) return 0;
    const sorted = [...workouts].sort((a, b) => new Date(b.date) - new Date(a.date));
    let streak = 0;
    let checkDate = new Date(today);
    checkDate.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 30; i++) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (sorted.some(w => w.date === dateStr)) {
        streak++;
      } else if (i > 0) {
        break;
      }
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return streak;
  })();

  const recentActivity = workouts
    .slice(-5)
    .reverse()
    .map(w => ({
      ...w,
      timeAgo: (() => {
        const diff = today - new Date(w.date);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        if (days === 0) return '2 hours ago';
        if (days === 1) return 'Yesterday';
        return `${days} days ago`;
      })()
    }));

  const upcomingWorkouts = workouts
    .filter(w => new Date(w.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)
    .map(w => ({
      ...w,
      dayLabel: (() => {
        const workoutDate = new Date(w.date + 'T00:00:00');
        const diffDays = Math.floor((workoutDate - today) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Tomorrow';
        return workoutDate.toLocaleDateString('en-US', { weekday: 'long' });
      })()
    }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-cyan-400 to-blue-500 p-2 rounded-lg">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">FitTracker</span>
            </div>

            <div className="flex items-center space-x-8">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`text-sm font-medium transition-colors ${
                  activeTab === 'dashboard' ? 'text-cyan-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('workouts')}
                className={`text-sm font-medium transition-colors ${
                  activeTab === 'workouts' ? 'text-cyan-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Workouts
              </button>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`text-sm font-medium transition-colors ${
                  activeTab === 'schedule' ? 'text-cyan-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Schedule
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={`text-sm font-medium transition-colors ${
                  activeTab === 'reports' ? 'text-cyan-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Reports
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">JD</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, John!</h1>
              <p className="text-gray-600">Track your fitness journey and stay motivated</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Workouts</p>
                    <p className="text-4xl font-bold text-gray-900">{totalWorkouts}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Activity className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">This Week</p>
                    <p className="text-4xl font-bold text-gray-900">{thisWeek}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Personal Records</p>
                    <p className="text-4xl font-bold text-gray-900">{personalRecords}</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <Trophy className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Streak</p>
                    <p className="text-4xl font-bold text-gray-900">{currentStreak} days</p>
                  </div>
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Flame className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Create Workout Card */}
              <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                    <Plus className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Create Workout</h3>
                    <p className="text-sm text-cyan-50">Design your next training session</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowForm(true);
                    setActiveTab('workouts');
                  }}
                  className="flex items-center space-x-2 bg-white text-cyan-600 px-4 py-2 rounded-lg hover:bg-cyan-50 transition-colors font-medium"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* My Workouts Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <List className="w-5 h-5 text-gray-600" />
                    <h3 className="text-lg font-bold text-gray-900">My Workouts</h3>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">Manage your workout plans</p>
                <button
                  onClick={() => setActiveTab('workouts')}
                  className="flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-medium text-sm"
                >
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Schedule Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <h3 className="text-lg font-bold text-gray-900">Schedule</h3>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">Plan your upcoming sessions</p>
                <button
                  onClick={() => setActiveTab('schedule')}
                  className="flex items-center space-x-2 text-cyan-600 hover:text-cyan-700 font-medium text-sm"
                >
                  <span>Schedule Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Recent Activity & Upcoming Workouts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                {recentActivity.length === 0 ? (
                  <div className="text-center py-8">
                    <Activity className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">No recent activity</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentActivity.map((workout, idx) => (
                      <div key={workout.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className={`p-2 rounded-lg ${
                          idx === 0 ? 'bg-green-100' : idx === 1 ? 'bg-blue-100' : 'bg-yellow-100'
                        }`}>
                          {idx === 0 ? <CheckCircle className="w-5 h-5 text-green-600" /> :
                           idx === 1 ? <Plus className="w-5 h-5 text-blue-600" /> :
                           <Trophy className="w-5 h-5 text-yellow-600" />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">
                            {idx === 0 ? 'Completed Full Body Workout' :
                             idx === 1 ? 'Created Leg Day Routine' :
                             `New PR: Bench Press ${workout.weight || '85'}kg`}
                          </p>
                          <p className="text-xs text-gray-500">{workout.timeAgo}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Upcoming Workouts */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Upcoming Workouts</h3>
                  <button
                    onClick={() => setActiveTab('schedule')}
                    className="text-sm text-cyan-600 hover:text-cyan-700 font-medium"
                  >
                    View full schedule →
                  </button>
                </div>
                {upcomingWorkouts.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">No upcoming workouts</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {upcomingWorkouts.map((workout) => (
                      <div key={workout.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{workout.name}</p>
                            <p className="text-xs text-gray-500">{workout.dayLabel}, {workout.duration || '45'} min</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          workout.dayLabel === 'Today' ? 'bg-cyan-100 text-cyan-800' :
                          workout.dayLabel === 'Tomorrow' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {workout.dayLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workouts' && (
          <div className="space-y-6">
            {showForm && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {editingId ? 'Edit Workout' : 'Add New Workout'}
                </h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Workout Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="e.g., Morning Cardio"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Workout Type *
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      >
                        <option value="">Select type...</option>
                        <option value="Cardio">Cardio</option>
                        <option value="Strength">Strength</option>
                        <option value="Flexibility">Flexibility</option>
                        <option value="HIIT">HIIT</option>
                        <option value="Yoga">Yoga</option>
                        <option value="CrossFit">CrossFit</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date *
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="45"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Exercises
                    </label>
                    <textarea
                      value={formData.exercises}
                      onChange={(e) => setFormData({ ...formData, exercises: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      rows="3"
                      placeholder="List exercises (one per line)"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sets
                      </label>
                      <input
                        type="text"
                        value={formData.sets}
                        onChange={(e) => setFormData({ ...formData, sets: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="3"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Reps
                      </label>
                      <input
                        type="text"
                        value={formData.reps}
                        onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="12"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Weight (kg)
                      </label>
                      <input
                        type="text"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        placeholder="50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                      rows="2"
                      placeholder="Additional notes or comments"
                    />
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      onClick={handleSubmit}
                      className="flex items-center space-x-2 bg-cyan-500 text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition-colors"
                    >
                      <Check className="w-5 h-5" />
                      <span>{editingId ? 'Update' : 'Save'}</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center space-x-2 bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      <X className="w-5 h-5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">All Workouts</h2>
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center space-x-2 bg-cyan-500 text-white px-4 py-2 rounded-lg hover:bg-cyan-600 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Add Workout</span>
              </button>
            </div>

            {workouts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200">
                <Dumbbell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No workouts yet
                </h3>
                <p className="text-gray-500 mb-4">
                  Start by adding your first workout
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center space-x-2 bg-cyan-500 text-white px-6 py-3 rounded-lg hover:bg-cyan-600 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  <span>Create Workout</span>
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {workouts.map((workout) => (
                      <tr key={workout.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{workout.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800">
                            {workout.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(workout.date + 'T00:00:00').toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {workout.duration ? `${workout.duration} min` : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <div className="space-y-1">
                            {workout.sets && <div>Sets: {workout.sets}</div>}
                            {workout.reps && <div>Reps: {workout.reps}</div>}
                            {workout.weight && <div>Weight: {workout.weight} kg</div>}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEdit(workout)}
                            className="text-cyan-600 hover:text-cyan-900 mr-3"
                          >
                            <Edit2 className="w-4 h-4 inline" />
                          </button>
                          <button
                            onClick={() => handleDelete(workout.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'schedule' && <ScheduleView workouts={workouts} />}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Workout Reports</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <Activity className="w-8 h-8 text-cyan-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Total Sessions</p>
                <p className="text-3xl font-bold text-gray-900">{totalWorkouts}</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <Clock className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Total Time</p>
                <p className="text-3xl font-bold text-gray-900">{totalMinutes}m</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Avg Duration</p>
                <p className="text-3xl font-bold text-gray-900">{avgDuration}m</p>
              </div>
            </div>

            {workouts.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Workout Types Distribution</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(
                    workouts.reduce((acc, w) => {
                      acc[w.type] = (acc[w.type] || 0) + 1;
                      return acc;
                    }, {})
                  ).map(([type, count]) => (
                    <div key={type} className="p-4 bg-gray-50 rounded-lg text-center border border-gray-200">
                      <p className="text-3xl font-bold text-cyan-600">{count}</p>
                      <p className="text-sm text-gray-600 mt-1">{type}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}