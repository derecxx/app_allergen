import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Shield } from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="min-h-screen pt-16 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">User Profile</h1>
          <p className="text-gray-400 mb-8">
            This page is under development. Profile management features will be available soon.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="btn-primary">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </button>
            <button className="btn-secondary">
              <Shield className="w-4 h-4 mr-2" />
              Privacy
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;

