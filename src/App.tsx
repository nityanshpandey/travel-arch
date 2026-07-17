import React, { useState } from 'react';
import ItineraryDisplay from './components/ItineraryDisplay';

export interface Activity {
  time: string;
  title: string;
  description: string;
  estimatedCostUSD: number;
  category: string;
}

export interface DayPlan {
  day: number;
  theme: string;
  activities: Activity[];
}

export interface ItineraryData {
  destination: string;
  totalBudgetUSD: number;
  durationDays: number;
  itinerary: DayPlan[];
}

export default function App() {
  const [prompt, setPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryData | null>(null);

  const handleFormSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setItinerary(null);

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Network execution boundary fault occurred.');
      }

      const parsedResult: ItineraryData = await response.json();
      setItinerary(parsedResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown compilation fault occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            AI Travel Architect
          </h1>
          <p className="mt-2 text-md text-slate-600">
            Structural itinerary data engine. No chat dialogue interfaces.
          </p>
        </header>

        {/* Action Entry Form block */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
          <form onSubmit={handleFormSubmission}>
            <label htmlFor="prompt-input" className="block text-sm font-semibold text-slate-700 mb-2">
              Enter your trip configuration parameters:
            </label>
            <textarea
              id="prompt-input"
              rows={4}
              className="w-full block w-full rounded-xl border border-slate-300 p-4 font-normal text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-inner resize-none transition-all"
              placeholder="e.g., Plan a 5 day trip to Japan in April with a budget of $2000. I like anime, food and nature."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={loading}
            />
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
              >
                {loading ? (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Parsing Target System Data...</span>
                  </span>
                ) : (
                  'Build Structural Dashboard'
                )}
              </button>
            </div>
          </form>
        </section>

        {/* State Error Boundary Fallback View */}
        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 mb-8">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-rose-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-rose-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Frame View Block */}
        {itinerary && <ItineraryDisplay data={itinerary} />}
      </div>
    </div>
  );
}