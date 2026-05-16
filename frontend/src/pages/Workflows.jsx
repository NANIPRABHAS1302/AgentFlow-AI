import React from 'react';
import WorkflowRow from '../components/WorkflowRow';
import { useWorkflow } from '../context/WorkflowContext';

const Workflows = () => {
  const { workflows } = useWorkflow();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">Workflows History</h2>
          <p className="text-slate-400 text-sm mt-1">Review your previously executed multi-agent workflows.</p>
        </div>
      </div>

      <div className="bg-dark-800 border border-dark-700 rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-dark-900 border-b border-dark-700 text-xs font-semibold text-slate-400 uppercase tracking-wider">
          <div className="col-span-4">Workflow Name</div>
          <div className="col-span-3 text-right pr-6">Progress</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Configuration</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>
        <div className="divide-y divide-dark-700">
          {workflows.length === 0 ? (
             <div className="p-8 text-center text-slate-500 text-sm">No workflows executed yet.</div>
          ) : (
            workflows.map(wf => (
              <WorkflowRow key={wf.id} workflow={wf} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Workflows;
