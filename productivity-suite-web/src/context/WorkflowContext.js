import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { enqueueSnackbar } from 'notistack';
import { workflowService } from '../services/workflowService';

// Initial state
const initialState = {
  workflows: [],
  loading: false,
  error: null,
  selectedWorkflow: null,
  filters: {
    status: '',
    priority: '',
    category: '',
    assignee: '',
    tags: ''
  },
  sortBy: 'createdAt',
  sortOrder: 'desc'
};

// Action types
const ActionTypes = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_WORKFLOWS: 'SET_WORKFLOWS',
  SET_SELECTED_WORKFLOW: 'SET_SELECTED_WORKFLOW',
  SET_FILTERS: 'SET_FILTERS',
  SET_SORT: 'SET_SORT',
  ADD_WORKFLOW: 'ADD_WORKFLOW',
  UPDATE_WORKFLOW: 'UPDATE_WORKFLOW',
  DELETE_WORKFLOW: 'DELETE_WORKFLOW'
};

// Reducer
const workflowReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
    case ActionTypes.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case ActionTypes.SET_WORKFLOWS:
      return { ...state, workflows: action.payload, loading: false, error: null };
    case ActionTypes.SET_SELECTED_WORKFLOW:
      return { ...state, selectedWorkflow: action.payload };
    case ActionTypes.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case ActionTypes.SET_SORT:
      return { ...state, sortBy: action.payload.sortBy, sortOrder: action.payload.sortOrder };
    case ActionTypes.ADD_WORKFLOW:
      return { ...state, workflows: [action.payload, ...state.workflows] };
    case ActionTypes.UPDATE_WORKFLOW:
      return {
        ...state,
        workflows: state.workflows.map(workflow =>
          workflow.id === action.payload.id ? action.payload : workflow
        ),
        selectedWorkflow: state.selectedWorkflow?.id === action.payload.id ? action.payload : state.selectedWorkflow
      };
    case ActionTypes.DELETE_WORKFLOW:
      return {
        ...state,
        workflows: state.workflows.filter(workflow => workflow.id !== action.payload),
        selectedWorkflow: state.selectedWorkflow?.id === action.payload ? null : state.selectedWorkflow
      };
    default:
      return state;
  }
};

// Context
const WorkflowContext = createContext();

// Provider component
export const WorkflowProvider = ({ children }) => {
  const [state, dispatch] = useReducer(workflowReducer, initialState);
  const queryClient = useQueryClient();

  // Calculate workflow counts
  const workflows = state.workflows || [];
  const workflowCounts = {
    total: workflows.length,
    planning: workflows.filter(w => w.status === 'planning').length,
    in_progress: workflows.filter(w => w.status === 'in_progress').length,
    review: workflows.filter(w => w.status === 'review').length,
    completed: workflows.filter(w => w.status === 'completed').length,
    on_hold: workflows.filter(w => w.status === 'on_hold').length,
    cancelled: workflows.filter(w => w.status === 'cancelled').length
  };

  // Fetch workflows
  const { data: workflowsData, isLoading, error } = useQuery(
    ['workflows', state.filters],
    () => workflowService.getWorkflows(state.filters),
    {
      onSuccess: (data) => {
        const workflows = data?.data?.workflows || data?.workflows || [];
        dispatch({ type: ActionTypes.SET_WORKFLOWS, payload: workflows });
      },
      onError: (error) => {
        dispatch({ type: ActionTypes.SET_ERROR, payload: error.message });
        enqueueSnackbar('Failed to fetch workflows', { variant: 'error' });
      }
    }
  );

  // Create workflow mutation
  const createWorkflowMutation = useMutation(workflowService.createWorkflow, {
    onSuccess: (data) => {
      const workflow = data?.data?.workflow || data?.workflow || data;
      dispatch({ type: ActionTypes.ADD_WORKFLOW, payload: workflow });
      queryClient.invalidateQueries('workflows');
      enqueueSnackbar('Workflow created successfully', { variant: 'success' });
    },
    onError: (error) => {
      enqueueSnackbar('Failed to create workflow', { variant: 'error' });
    }
  });

  // Update workflow mutation
  const updateWorkflowMutation = useMutation(
    ({ id, data }) => workflowService.updateWorkflow(id, data),
    {
      onSuccess: (data) => {
        const workflow = data?.data?.workflow || data?.workflow || data;
        dispatch({ type: ActionTypes.UPDATE_WORKFLOW, payload: workflow });
        queryClient.invalidateQueries('workflows');
        enqueueSnackbar('Workflow updated successfully', { variant: 'success' });
      },
      onError: (error) => {
        enqueueSnackbar('Failed to update workflow', { variant: 'error' });
      }
    }
  );

  // Delete workflow mutation
  const deleteWorkflowMutation = useMutation(workflowService.deleteWorkflow, {
    onSuccess: (data, variables) => {
      // For delete, we use the ID that was passed to the mutation
      dispatch({ type: ActionTypes.DELETE_WORKFLOW, payload: variables });
      queryClient.invalidateQueries('workflows');
      enqueueSnackbar('Workflow deleted successfully', { variant: 'success' });
    },
    onError: (error) => {
      enqueueSnackbar('Failed to delete workflow', { variant: 'error' });
    }
  });

  // Actions
  const actions = {
    setSelectedWorkflow: (workflow) => {
      dispatch({ type: ActionTypes.SET_SELECTED_WORKFLOW, payload: workflow });
    },
    setFilters: (filters) => {
      dispatch({ type: ActionTypes.SET_FILTERS, payload: filters });
    },
    setSort: (sortBy, sortOrder) => {
      dispatch({ type: ActionTypes.SET_SORT, payload: { sortBy, sortOrder } });
    },
    createWorkflow: createWorkflowMutation.mutate,
    updateWorkflow: updateWorkflowMutation.mutate,
    deleteWorkflow: deleteWorkflowMutation.mutate
  };

  const value = {
    ...state,
    workflowCounts,
    isLoading,
    error,
    actions,
    mutations: {
      createWorkflow: createWorkflowMutation,
      updateWorkflow: updateWorkflowMutation,
      deleteWorkflow: deleteWorkflowMutation
    }
  };

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  );
};

// Hook to use workflow context
export const useWorkflow = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
};
