import { useEffect, useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { LAUNCH_ROADMAP } from '../data/hjmData';

const STORAGE_KEY = 'hjm_launch_roadmap_completed_v1';

export function RoadmapSection() {
  const [completedStages, setCompletedStages] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['Stage 02'];
    } catch {
      return ['Stage 02'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedStages));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedStages]);

  const toggleStage = (phase: string) => {
    setCompletedStages((prev) =>
      prev.includes(phase) ? prev.filter((item) => item !== phase) : [...prev, phase],
    );
  };

  return (
    <section id="roadmap" className="bg-white border-b border-slate-200 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
              style={{ textWrap: 'balance' }}
            >
              Business Launch Roadmap
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              A practical step-by-step path to take HJM Logistics &amp; Investment from an
              idea to registered trucks and buses on the road. Click any stage to track
              your progress.
            </p>
          </div>

          <div className="font-mono text-xs font-medium text-slate-600 tabular-figures whitespace-nowrap shrink-0">
            {completedStages.length} of {LAUNCH_ROADMAP.length} Stages Checked
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th scope="col" className="py-3.5 px-6 whitespace-nowrap">
                    Progress
                  </th>
                  <th scope="col" className="py-3.5 px-6 whitespace-nowrap">
                    Stage
                  </th>
                  <th scope="col" className="py-3.5 px-6 whitespace-nowrap">
                    Milestone
                  </th>
                  <th scope="col" className="py-3.5 px-6">
                    Practical Action
                  </th>
                  <th scope="col" className="py-3.5 px-6 whitespace-nowrap">
                    Focus
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {LAUNCH_ROADMAP.map((item) => {
                  const isDone = completedStages.includes(item.phase);
                  return (
                    <tr
                      key={item.phase}
                      onClick={() => toggleStage(item.phase)}
                      className="hover:bg-slate-50 transition-colors duration-150 cursor-pointer"
                    >
                      <td className="py-4 px-6 whitespace-nowrap">
                        <button
                          type="button"
                          aria-pressed={isDone}
                          aria-label={`Mark ${item.phase} ${item.step} as ${isDone ? 'incomplete' : 'complete'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStage(item.phase);
                          }}
                          className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 rounded-sm"
                        >
                          {isDone ? (
                            <>
                              <CheckSquare
                                className="w-4 h-4 text-amber-700 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-amber-800 font-semibold">Completed</span>
                            </>
                          ) : (
                            <>
                              <Square
                                className="w-4 h-4 text-slate-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-slate-600">{item.status}</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-4 px-6 font-mono text-xs font-medium text-slate-900 whitespace-nowrap tabular-figures">
                        {item.phase}
                      </td>
                      <td className="py-4 px-6 font-semibold text-slate-900 whitespace-nowrap">
                        {item.step}
                      </td>
                      <td className="py-4 px-6 text-slate-600 max-w-md">{item.deliverable}</td>
                      <td className="py-4 px-6 text-xs font-medium text-slate-700 whitespace-nowrap">
                        {item.priority}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
