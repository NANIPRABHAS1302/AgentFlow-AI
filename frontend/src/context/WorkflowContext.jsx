import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { startWorkflow, getWorkflowStatus } from '../services/api';

const WorkflowContext = createContext();

export const useWorkflow = () => useContext(WorkflowContext);

const POLL_INTERVAL = 1500; // poll every 1.5s

export const WorkflowProvider = ({ children }) => {
  const [workflows, setWorkflows] = useState(() => {
    const saved = localStorage.getItem('agentflow_workflows');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeWorkflow, setActiveWorkflow] = useState(null);
  const [traces, setTraces] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState(null);
  const pollRef = useRef(null);

  // Persist workflows to localStorage
  useEffect(() => {
    localStorage.setItem('agentflow_workflows', JSON.stringify(workflows));
  }, [workflows]);

  // Stable helper: add a log entry (uses functional updater — safe in closures)
  const addLog = useCallback((level, message) => {
    const time = new Date().toLocaleTimeString([], { hour12: false });
    setLogs((prev) => [...prev, { time, level, message }]);
  }, []);

  // Stable helper: add a trace entry (uses functional updater — safe in closures)
  const addTrace = useCallback((agent, action, status = 'success', duration = '0s', tools = [], workflowId = '') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTraces((prev) => [
      ...prev,
      {
        id: `trace-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        workflowId,
        agent,
        action,
        status,
        timestamp: time,
        duration,
        tools,
      },
    ]);
  }, []);

  // ── Poll-based workflow monitoring ──────────────────────────────────────
  const startPolling = useCallback((workflowId) => {
    // Track the last-seen status for EACH step by index
    // This is the key fix: we detect status CHANGES, not new step additions
    const stepStatusMap = new Map();

    const poll = async () => {
      try {
        const state = await getWorkflowStatus(workflowId);

        // Update active workflow state
        const wfData = {
          id: state.workflow_id,
          name: state.task,
          status: state.status === 'completed' ? 'completed' : state.status === 'failed' ? 'failed' : 'in-progress',
          progress: state.progress,
          agents: state.steps?.length || 4,
          created: new Date().toLocaleString(),
          final_report: state.final_report || null,
          current_agent: state.current_agent,
          artifacts: state.artifacts || [],
          steps: state.steps || [],
        };

        setActiveWorkflow(wfData);
        setWorkflows((prev) => prev.map(wf => wf.id === workflowId ? wfData : wf));

        // ── Generate traces/logs from step STATUS CHANGES ──────────────
        const steps = state.steps || [];
        for (let i = 0; i < steps.length; i++) {
          const step = steps[i];
          const prevStatus = stepStatusMap.get(i);

          // Skip if status hasn't changed since last poll
          if (prevStatus === step.status) continue;

          // Record the new status
          stepStatusMap.set(i, step.status);

          // Don't log the initial "pending" state
          if (step.status === 'pending') continue;

          // ── Running ─────────────────────────────────────────────────
          if (step.status === 'running') {
            addTrace(step.agent, 'Executing...', 'running', '0s', [], workflowId);
            addLog('INFO', `▶ [${step.agent}] Started executing`);
          }

          // ── Retrying ────────────────────────────────────────────────
          if (step.status === 'retrying') {
            addTrace(step.agent, `Retrying (attempt ${step.retry_count + 1})`, 'retrying', '0s', [], workflowId);
            addLog('WARN', `🔄 [${step.agent}] Retrying — attempt ${step.retry_count + 1}`);
          }

          // ── Completed ───────────────────────────────────────────────
          if (step.status === 'completed') {
            const toolsList = step.tools_used || [];
            const toolsStr = toolsList.length > 0 ? toolsList.join(', ') : 'none';
            addTrace(step.agent, 'Completed', 'success', `${step.duration || 0}s`, toolsList, workflowId);
            addLog('INFO', `✅ [${step.agent}] Completed in ${step.duration || 0}s — Tools: ${toolsStr}`);
          }

          // ── Failed ──────────────────────────────────────────────────
          if (step.status === 'failed') {
            addTrace(step.agent, `Failed (${step.retry_count} retries)`, 'failed', '0s', [], workflowId);
            addLog('ERROR', `❌ [${step.agent}] Failed after ${step.retry_count} retries`);
          }
        }

        // ── Log active agent progress ────────────────────────────────
        if (state.current_agent && state.progress > 0) {
          addLog('DEBUG', `⏳ Progress: ${state.progress}% — Active: ${state.current_agent}`);
        }

        // ── Workflow completed ────────────────────────────────────────
        if (state.status === 'completed') {
          addLog('INFO', '🎉 Workflow completed successfully');
          addTrace('System', 'Workflow completed', 'success', '0s', [], workflowId);
          if (state.artifacts?.length > 0) {
            addLog('INFO', `📄 Report saved to: ${state.artifacts[0]}`);
            addTrace('Report Agent', 'File exported', 'success', '0s', ['file_write'], workflowId);
          }
          setIsExecuting(false);
          clearInterval(pollRef.current);
        }

        // ── Workflow failed ──────────────────────────────────────────
        if (state.status === 'failed') {
          addLog('ERROR', `💥 Workflow failed: ${state.error}`);
          setError(state.error || 'Workflow failed');
          setIsExecuting(false);
          clearInterval(pollRef.current);
        }

      } catch (err) {
        // Network error during polling — keep trying
        addLog('ERROR', `⚠ Polling error: ${err.message}`);
      }
    };

    pollRef.current = setInterval(poll, POLL_INTERVAL);
    // First poll immediately
    poll();
  }, [addLog, addTrace]);

  // ── Run a workflow ─────────────────────────────────────────────────────
  const runWorkflow = useCallback(async (taskName) => {
    setIsExecuting(true);
    setError(null);
    setTraces([]);
    setLogs([]);

    addLog('INFO', '🚀 Submitting workflow to backend...');

    try {
      const response = await startWorkflow(taskName);
      const workflowId = response.workflow_id;

      addLog('INFO', `✅ Workflow accepted — ID: ${workflowId}`);
      addTrace('System', 'Workflow initiated', 'success', '0s', [], workflowId);

      // Create initial workflow entry
      const newWorkflow = {
        id: workflowId,
        name: taskName,
        status: 'in-progress',
        progress: 5,
        agents: 4,
        created: new Date().toLocaleString(),
        final_report: null,
      };

      setActiveWorkflow(newWorkflow);
      setWorkflows((prev) => [newWorkflow, ...prev]);

      // Start polling for real-time updates
      startPolling(workflowId);

    } catch (err) {
      addLog('ERROR', `❌ Failed to start workflow: ${err.message}`);
      setError(err.message || 'Failed to start workflow');
      setIsExecuting(false);
    }
  }, [startPolling, addLog, addTrace]);

  const retryWorkflow = useCallback(() => {
    if (activeWorkflow && activeWorkflow.status === 'failed') {
      runWorkflow(activeWorkflow.name);
    }
  }, [activeWorkflow, runWorkflow]);

  // Cleanup polling on unmount
  useEffect(() => {
    return () => { if (pollRef.current) clearInterval(pollRef.current); };
  }, []);

  return (
    <WorkflowContext.Provider value={{ workflows, activeWorkflow, traces, logs, isExecuting, error, runWorkflow, retryWorkflow }}>
      {children}
    </WorkflowContext.Provider>
  );
};
