import React from 'react';
import HalfCircleGauge from './HalfCircleGauge';

const GaugeExamples: React.FC = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          EHS Dashboard - Half Circle Gauges
        </h1>

        {/* Row 1 - Different Performance Levels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={25}
              target={100}
              label="Safety Training Completion"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={55}
              target={100}
              label="Incident Reporting"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={87}
              target={100}
              label="Equipment Inspections"
            />
          </div>
        </div>

        {/* Row 2 - Different Targets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={97}
              target={100}
              label="PPE Compliance"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={48}
              target={50}
              label="Mock Drills Completed"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={15}
              target={20}
              label="Safety Meetings"
            />
          </div>
        </div>

        {/* Row 3 - Different Sizes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={85.6}
              target={100}
              label="Overall KPI Achievement"
              size={280}
              strokeWidth={20}
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <HalfCircleGauge
              actual={42}
              target={60}
              label="Compact Gauge"
              size={150}
              strokeWidth={8}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaugeExamples;