import React, { useState } from 'react';
import { CalendarIcon, CheckIcon } from 'lucide-react';

interface MonthSidebarProps {
  selectedMonth: string | string[];
  onMonthSelect: (month: string | string[]) => void;
  monthlyScores?: { [key: string]: number };
  multiSelect?: boolean;
}

const MonthSidebar: React.FC<MonthSidebarProps> = ({
  selectedMonth,
  onMonthSelect,
  monthlyScores = {},
  multiSelect = false
}) => {
  // Make selection mode persistent using localStorage
  const [selectionMode, setSelectionMode] = useState<'single' | 'multi'>(() => {
    try {
      const saved = localStorage.getItem('monthSelectionMode');
      return saved === 'multi' ? 'multi' : 'single';
    } catch {
      return multiSelect ? 'multi' : 'single';
    }
  });
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const shortMonths = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const getScoreColor = (score: number) => {
    if (score >= 71) return {
      bg: 'hsl(var(--success) / 0.1)',
      text: 'hsl(var(--success))',
      dot: 'hsl(var(--success))'
    };
    if (score >= 31) return {
      bg: 'hsl(var(--warning) / 0.1)',
      text: 'hsl(var(--warning))',
      dot: 'hsl(var(--warning))'
    };
    return {
      bg: 'hsl(var(--danger) / 0.1)',
      text: 'hsl(var(--danger))',
      dot: 'hsl(var(--danger))'
    };
  };

  const selectedMonths = Array.isArray(selectedMonth)
    ? selectedMonth
    : selectedMonth ? [selectedMonth] : [];

  const handleMonthClick = (month: string) => {
    // Prevent any default behavior
    if (selectionMode === 'single') {
      onMonthSelect(month);
    } else {
      // Handle multi-select mode
      const currentSelected = Array.isArray(selectedMonth)
        ? selectedMonth
        : selectedMonth ? [selectedMonth] : [];

      const isSelected = currentSelected.includes(month);

      if (isSelected) {
        // Remove the month from selection
        const newSelection = currentSelected.filter(m => m !== month);
        onMonthSelect(newSelection); // Always keep as array in multi-select mode
      } else {
        // Add the month to selection
        const newSelection = [...currentSelected, month];
        onMonthSelect(newSelection);
      }
    }
  };

  const toggleSelectionMode = () => {
    const newMode = selectionMode === 'single' ? 'multi' : 'single';
    setSelectionMode(newMode);

    // Save to localStorage
    try {
      localStorage.setItem('monthSelectionMode', newMode);
    } catch {
      // Ignore localStorage errors
    }

    if (newMode === 'single') {
      // Convert to single selection - use first selected month or default
      if (Array.isArray(selectedMonth) && selectedMonth.length > 0) {
        onMonthSelect(selectedMonth[0]);
      } else if (!selectedMonth) {
        onMonthSelect('October'); // Default month
      }
    } else {
      // Convert to multi-selection - ensure we have an array
      if (selectedMonth && !Array.isArray(selectedMonth)) {
        onMonthSelect([selectedMonth]);
      } else if (!selectedMonth) {
        onMonthSelect([]);
      }
    }
  };

  return (
    <div className="w-80 h-fit bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">
            Select Period
          </h3>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSelectionMode();
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
              selectionMode === 'multi'
                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {selectionMode === 'multi' ? <CheckIcon size={12} /> : <CalendarIcon size={12} />}
            {selectionMode === 'multi' ? 'Multi' : 'Single'}
          </button>
        </div>
        <p className="text-sm text-gray-500">
          {selectionMode === 'multi'
            ? 'Select multiple months for comparison'
            : 'Choose a month to view safety metrics'
          }
        </p>
        {selectionMode === 'multi' && selectedMonths.length > 1 && (
          <div className="mt-2 text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {selectedMonths.length} months selected
          </div>
        )}
      </div>

      <div className="space-y-2">
        {months.map((month, index) => {
          const isSelected = selectedMonths.includes(month);
          const score = monthlyScores[month];
          const shortMonth = shortMonths[index];
          const scoreColor = score !== undefined ? getScoreColor(score) : null;

          return (
            <button
              key={month}
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleMonthClick(month);
              }}
              className={`w-full px-4 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                isSelected
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg scale-[1.02]'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 hover:scale-[1.01]'
              }`}
              style={isSelected ? { boxShadow: '0 8px 25px rgba(59, 130, 246, 0.15)' } : {}}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300 relative ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-blue-100 text-blue-600'
                }`}>
                  {shortMonth}
                  {selectionMode === 'multi' && isSelected && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                      <CheckIcon size={8} className="text-blue-600" />
                    </div>
                  )}
                </div>
                <span className={`font-medium transition-all duration-300 ${
                  isSelected ? 'text-white' : 'text-gray-800'
                }`}>
                  {month}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {score !== undefined && score > 0 && (
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isSelected ? 'bg-white/80' : ''
                      }`}
                      style={isSelected ? {} : { backgroundColor: scoreColor?.dot }}
                    />
                    <span
                      className={`text-sm font-semibold transition-all duration-300 ${
                        isSelected ? 'text-white' : ''
                      }`}
                      style={isSelected ? {} : { color: scoreColor?.text }}
                    >
                      {score.toFixed(1)}
                    </span>
                  </div>
                )}

                {selectionMode === 'single' && isSelected && (
                  <div className="w-1.5 h-1.5 bg-white rounded-full opacity-80" />
                )}
              </div>

              {isSelected && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-blue-500/20 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>

      {selectionMode === 'multi' && selectedMonths.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-blue-800">Quick Actions</span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMonthSelect([]);
              }}
              className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMonthSelect(['January', 'February', 'March']);
              }}
              className="text-xs py-1.5 px-2 bg-white rounded text-blue-700 hover:bg-blue-100 transition-colors"
            >
              Q1
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMonthSelect(['April', 'May', 'June']);
              }}
              className="text-xs py-1.5 px-2 bg-white rounded text-blue-700 hover:bg-blue-100 transition-colors"
            >
              Q2
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMonthSelect(['July', 'August', 'September']);
              }}
              className="text-xs py-1.5 px-2 bg-white rounded text-blue-700 hover:bg-blue-100 transition-colors"
            >
              Q3
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onMonthSelect(['October', 'November', 'December']);
              }}
              className="text-xs py-1.5 px-2 bg-white rounded text-blue-700 hover:bg-blue-100 transition-colors"
            >
              Q4
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Performance Levels</span>
          {selectionMode === 'multi' && selectedMonths.length > 1 && (
            <span className="text-blue-600">Comparing {selectedMonths.length} months</span>
          )}
        </div>
        <div className="mt-2 flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(var(--success))' }} />
            <span className="text-gray-600">High (71+)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(var(--warning))' }} />
            <span className="text-gray-600">Medium (31-70)</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(var(--danger))' }} />
            <span className="text-gray-600">Low (0-30)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthSidebar;