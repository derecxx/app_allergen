import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Plus, Search } from 'lucide-react';

const AllergyRecordsPage = () => {
  return (
    <div className="min-h-screen pt-16 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Allergy Records</h1>
          <p className="text-gray-400 mb-8">
            This page is under development. Allergy record management features will be available soon.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="btn-primary">
              <Plus className="w-4 h-4 mr-2" />
              Add Record
            </button>
            <button className="btn-secondary">
              <Search className="w-4 h-4 mr-2" />
              Search Records
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AllergyRecordsPage;

