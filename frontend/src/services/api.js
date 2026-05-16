import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000, // 60s timeout
});

/** Start a workflow — returns immediately with workflow_id */
export const startWorkflow = async (task) => {
  const response = await apiClient.post('/workflow/start', { task });
  return response.data;
};

/** Poll workflow status by ID */
export const getWorkflowStatus = async (workflowId) => {
  const response = await apiClient.get(`/workflow/status/${workflowId}`);
  return response.data;
};

/** Get all workflow history */
export const getWorkflowHistory = async () => {
  const response = await apiClient.get('/workflow/history');
  return response.data;
};

/** Trigger workflow via webhook */
export const triggerWebhook = async (task) => {
  const response = await apiClient.post('/webhook/trigger', { task });
  return response.data;
};

/** Health check */
export const getHealth = async () => {
  const response = await apiClient.get('/health');
  return response.data;
};

export default { startWorkflow, getWorkflowStatus, getWorkflowHistory, triggerWebhook, getHealth };
