import React, { useState } from 'react';
import { ItineraryData, DayPlan } from '../App';

interface ItineraryDisplayProps {
  data: ItineraryData;
}

export default function ItineraryDisplay({ data }: ItineraryDisplayProps) {
  const [selectedDay, setSelectedDay] = useState<number>(1);

  // Find exact active tracking index pointer safely
  const activeDayPlan: DayPlan = 
    data.itinerary.find((d) => d.day === selectedDay) || data.itinerary[0];

  // Map functional color arrays to explicit domain tags
  const getCategoryStyles = (category: string): string => {
    const cat = category.toLowerCase();
    if (cat.includes('food')) return 'bg-amber-50 text-amber-800 border-amber-200';
    if (cat.includes('nature') || cat.includes('outdoor')) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (cat.includes('anime') || cat.includes('culture') || cat.includes('pop')) return 'bg-purple-50 text-purple-800 border-purple-200';
    return 'bg-slate-50 text-slate-800 border-slate-200';
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden transition-all">
      {/* Top Header Card Widget */}
      <div className="bg-slate-900 px-6 py-8 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400 block mb-1">
            Generated Execution Itinerary
          </span>
          <h2 className="text-3xl font-bold tracking-tight">{data.destination}</h2>
          <p className="text-slate-400 text-sm mt-1">{data.durationDays} Days Compiled Successfully</p>
        </div>
        <div className="bg-slate-800 rounded-xl px-5 py-3 border border-slate-700 min-w-[140px]">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wide block">Allocated Limit</span>
          <span className="text-2xl font-mono font-bold text-emerald-400">${data.totalBudgetUSD}</span>
        </div>
      </div>

      {/* Tab bar Navigation Layer */}
      <div className="flex border-b border-slate-200 bg-slate-50/70 overflow-x-auto scrollbar-none">
        {data.itinerary.map((dayPlan) => (
          <button
            key={dayPlan.day}
            type="button"
            onClick={() => setSelectedDay(dayPlan.day)}
            className={`py-4 px-6 text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
              selectedDay === dayPlan.day
                ? 'border-indigo-600 text-indigo-600 bg-white shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
            }`}
          >
            Day {dayPlan.day}
          </button>
        ))}
      </div>

      {/* Content Rendering Framework Block */}
      <div className="p-6 sm:p-8">
        <div className="mb-6 pb-4 border-b border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
            Day Focus Objective
          </span>
          <h3 className="text-xl font-bold text-slate-800">
            {activeDayPlan.theme}
          </h3>
        </div>

        {/* Procedural Interactive Timeline Display */}
        <div className="relative border-l-2 border-slate-200 pl-6 ml-3 space-y-8">
          {activeDayPlan.activities.map((activity, index) => (
            <div key={index} className="relative group">
              {/* Custom Timeline Anchor Bullet */}
              <span className="absolute -left-[31px] top-1.5 bg-indigo-600 rounded-full w-3.5 h-3.5 border-2 border-white ring-4 ring-slate-50 transition-transform group-hover:scale-125" />
              
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-sm font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  {activity.time}
                </span>
                <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${getCategoryStyles(activity.category)}`}>
                  {activity.category}
                </span>
              </div>

              <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                {activity.title}
              </h4>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                {activity.description}
              </p>
              
              {activity.estimatedCostUSD > 0 ? (
                <div className="mt-2.5 inline-flex items-center space-x-1 font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                  <span>Cost Impact:</span>
                  <span>${activity.estimatedCostUSD}</span>
                </div>
              ) : (
                <div className="mt-2.5 inline-flex items-center font-mono text-xs font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                  Free Event
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}