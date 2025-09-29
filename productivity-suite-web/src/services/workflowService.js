import { api } from './api';

export const workflowService = {
  // Get all workflows with optional filters
  getWorkflows: async (filters = {}) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== '') {
        params.append(key, value);
      }
    });

    const queryString = params.toString();
    const url = queryString ? `/workflows?${queryString}` : '/workflows';
    
    const response = await api.get(url);
    return response.data;
  },

  // Get a single workflow by ID
  getWorkflow: async (id) => {
    const response = await api.get(`/workflows/${id}`);
    return response.data;
  },

  // Create a new workflow
  createWorkflow: async (workflowData) => {
    const response = await api.post('/workflows', workflowData);
    return response.data;
  },

  // Update an existing workflow
  updateWorkflow: async (id, updateData) => {
    const response = await api.put(`/workflows/${id}`, updateData);
    return response.data;
  },

  // Delete a workflow
  deleteWorkflow: async (id) => {
    const response = await api.delete(`/workflows/${id}`);
    return response.data;
  },

  // Get workflow statistics
  getWorkflowStats: async () => {
    const workflows = await workflowService.getWorkflows();
    
    const stats = {
      total: workflows.workflows.length,
      byStatus: {},
      byPriority: {},
      byCategory: {},
      completionRate: 0,
      averageProgress: 0
    };

    // Calculate status distribution
    workflows.workflows.forEach(workflow => {
      stats.byStatus[workflow.status] = (stats.byStatus[workflow.status] || 0) + 1;
      stats.byPriority[workflow.priority] = (stats.byPriority[workflow.priority] || 0) + 1;
      stats.byCategory[workflow.category] = (stats.byCategory[workflow.category] || 0) + 1;
    });

    // Calculate completion rate
    const completedCount = stats.byStatus.completed || 0;
    stats.completionRate = stats.total > 0 ? (completedCount / stats.total) * 100 : 0;

    // Calculate average progress
    const totalProgress = workflows.workflows.reduce((sum, workflow) => sum + (workflow.progress || 0), 0);
    stats.averageProgress = stats.total > 0 ? totalProgress / stats.total : 0;

    return stats;
  },

  // Get workflows by status
  getWorkflowsByStatus: async (status) => {
    return workflowService.getWorkflows({ status });
  },

  // Get workflows by priority
  getWorkflowsByPriority: async (priority) => {
    return workflowService.getWorkflows({ priority });
  },

  // Get workflows by category
  getWorkflowsByCategory: async (category) => {
    return workflowService.getWorkflows({ category });
  },

  // Search workflows
  searchWorkflows: async (query) => {
    const workflows = await workflowService.getWorkflows();
    
    if (!query) return workflows;
    
    const searchTerm = query.toLowerCase();
    const filteredWorkflows = workflows.workflows.filter(workflow => 
      workflow.title.toLowerCase().includes(searchTerm) ||
      workflow.description.toLowerCase().includes(searchTerm) ||
      workflow.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      workflow.assignee.toLowerCase().includes(searchTerm)
    );

    return {
      ...workflows,
      workflows: filteredWorkflows,
      count: filteredWorkflows.length
    };
  }
};
