import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { POPULAR_TIMES } from '../constants';

const PopularTimes: React.FC = () => {
  // Fix for Recharts "width(-1)" error: ensure component is mounted before rendering chart
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">Popular Times</h3>
        <p className="text-sm text-gray-500">Plan your visit (Peak time: 9 PM)</p>
        <div className="flex items-center space-x-4 text-xs text-gray-400 mt-2">
           <span>Avg stay: 45m - 1.5hr</span>
           <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
           <span>Wait up to 15m</span>
        </div>
      </div>
      
      {/* Container with fixed height and min-width constraints to prevent Recharts -1 width error */}
      <div className="w-full h-[300px] min-w-0">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={POPULAR_TIMES} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <XAxis 
                dataKey="hour" 
                tick={{ fontSize: 10, fill: '#9ca3af' }} 
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <Tooltip 
                cursor={{ fill: '#fff7ed' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              />
              <Bar dataKey="occupancy" radius={[4, 4, 0, 0]}>
                {POPULAR_TIMES.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.occupancy > 80 ? '#C2410C' : '#EAB308'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="w-full h-full bg-gray-50 animate-pulse rounded-lg flex items-center justify-center text-gray-300 text-sm">
            Loading Chart...
          </div>
        )}
      </div>
    </div>
  );
};

export default PopularTimes;