import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  MessageCircle, 
  FileText, 
  Bell, 
  TrendingUp,
  AlertTriangle,
  Calendar,
  Activity
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();

  const stats = [
    {
      icon: Shield,
      label: 'Active Allergies',
      value: '5',
      change: '+1 this month',
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: MessageCircle,
      label: 'Chat Sessions',
      value: '12',
      change: '+3 this week',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: FileText,
      label: 'Allergy Records',
      value: '8',
      change: '+2 this month',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Bell,
      label: 'Notifications',
      value: '3',
      change: 'New alerts',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
    },
  ];

  const recentActivities = [
    {
      type: 'chat',
      message: 'Asked about peanut allergy symptoms',
      time: '2 hours ago',
      icon: MessageCircle,
    },
    {
      type: 'record',
      message: 'Added new allergy record for shellfish',
      time: '1 day ago',
      icon: FileText,
    },
    {
      type: 'alert',
      message: 'High pollen count alert for your area',
      time: '2 days ago',
      icon: AlertTriangle,
    },
    {
      type: 'profile',
      message: 'Updated allergy profile',
      time: '1 week ago',
      icon: Shield,
    },
  ];

  const upcomingReminders = [
    {
      title: 'Allergy Medication Refill',
      date: 'Tomorrow',
      time: '2:00 PM',
      type: 'medication',
    },
    {
      title: 'Doctor Appointment',
      date: 'Friday',
      time: '10:30 AM',
      type: 'appointment',
    },
    {
      title: 'Allergy Test Results',
      date: 'Next Monday',
      time: '9:00 AM',
      type: 'results',
    },
  ];

  return (
    <div className="min-h-screen pt-16 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, {user?.username || 'User'}!
          </h1>
          <p className="text-gray-400">
            Here's your allergy management overview for today.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                <p className="text-xs text-green-400">{stat.change}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
                <Activity className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-3 bg-dark-800/50 rounded-lg"
                  >
                    <div className="p-2 bg-primary-600/20 rounded-lg">
                      <activity.icon className="w-4 h-4 text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white text-sm">{activity.message}</p>
                      <p className="text-gray-400 text-xs">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6">
                <button className="btn-secondary w-full">View All Activity</button>
              </div>
            </div>
          </motion.div>

          {/* Upcoming Reminders */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Upcoming</h2>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-4">
                {upcomingReminders.map((reminder, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="p-3 bg-dark-800/50 rounded-lg border-l-4 border-primary-500"
                  >
                    <h3 className="text-white text-sm font-medium mb-1">
                      {reminder.title}
                    </h3>
                    <p className="text-gray-400 text-xs">
                      {reminder.date} at {reminder.time}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6">
                <button className="btn-primary w-full">Manage Reminders</button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 bg-gradient-to-r from-primary-600 to-blue-600 rounded-lg text-white text-left"
              >
                <MessageCircle className="w-6 h-6 mb-2" />
                <h3 className="font-medium mb-1">Start Chat Session</h3>
                <p className="text-sm opacity-90">Ask about allergies or symptoms</p>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white text-left"
              >
                <FileText className="w-6 h-6 mb-2" />
                <h3 className="font-medium mb-1">Add Allergy Record</h3>
                <p className="text-sm opacity-90">Document a new allergy incident</p>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg text-white text-left"
              >
                <Shield className="w-6 h-6 mb-2" />
                <h3 className="font-medium mb-1">Update Profile</h3>
                <p className="text-sm opacity-90">Manage your allergy information</p>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;

