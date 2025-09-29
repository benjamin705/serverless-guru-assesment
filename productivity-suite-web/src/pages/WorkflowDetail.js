import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Grid,
  Divider,
  IconButton,
  Tooltip,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';

const WorkflowDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workflows, actions, mutations } = useWorkflow();
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundWorkflow = workflows.find(w => w.id === id);
    if (foundWorkflow) {
      setWorkflow(foundWorkflow);
      actions.setSelectedWorkflow(foundWorkflow);
    }
    setLoading(false);
  }, [id, workflows, actions]);

  const getStatusColor = (status) => {
    const colors = {
      planning: 'info',
      in_progress: 'warning',
      review: 'secondary',
      completed: 'success',
      on_hold: 'default',
      cancelled: 'error'
    };
    return colors[status] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'success',
      medium: 'warning',
      high: 'error',
      urgent: 'error'
    };
    return colors[priority] || 'default';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this workflow?')) {
      actions.deleteWorkflow(id);
      navigate('/workflows');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (!workflow) {
    return (
      <Alert severity="error">
        Workflow not found
      </Alert>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate('/workflows')} sx={{ mr: 2 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
          {workflow.title}
        </Typography>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/workflows/${id}/edit`)}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Main Content */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" paragraph>
                {workflow.description || 'No description provided'}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>
                Progress
              </Typography>
              <Box display="flex" alignItems="center" gap={2}>
                <Box flexGrow={1}>
                  <Box
                    sx={{
                      width: '100%',
                      height: 8,
                      backgroundColor: 'grey.200',
                      borderRadius: 4,
                      overflow: 'hidden'
                    }}
                  >
                    <Box
                      sx={{
                        width: `${workflow.progress || 0}%`,
                        height: '100%',
                        backgroundColor: 'primary.main',
                        transition: 'width 0.3s ease'
                      }}
                    />
                  </Box>
                </Box>
                <Typography variant="body2" color="textSecondary">
                  {workflow.progress || 0}%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Details
              </Typography>
              
              <Box display="flex" flexDirection="column" gap={2}>
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Status
                  </Typography>
                  <Chip
                    label={workflow.status.replace('_', ' ')}
                    color={getStatusColor(workflow.status)}
                    size="small"
                  />
                </Box>
                
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Priority
                  </Typography>
                  <Chip
                    label={workflow.priority}
                    color={getPriorityColor(workflow.priority)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
                
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Category
                  </Typography>
                  <Chip
                    label={workflow.category}
                    size="small"
                    variant="outlined"
                  />
                </Box>
                
                {workflow.assignee && (
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Assignee
                    </Typography>
                    <Typography variant="body2">
                      {workflow.assignee}
                    </Typography>
                  </Box>
                )}
                
                {workflow.dueDate && (
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Due Date
                    </Typography>
                    <Typography variant="body2">
                      {formatDate(workflow.dueDate)}
                    </Typography>
                  </Box>
                )}
                
                {workflow.estimatedHours && (
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Estimated Hours
                    </Typography>
                    <Typography variant="body2">
                      {workflow.estimatedHours} hours
                    </Typography>
                  </Box>
                )}
                
                {workflow.timeSpent > 0 && (
                  <Box>
                    <Typography variant="subtitle2" color="textSecondary">
                      Time Spent
                    </Typography>
                    <Typography variant="body2">
                      {workflow.timeSpent} minutes
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>

          {workflow.tags.length > 0 && (
            <Card sx={{ mt: 2 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Tags
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  {workflow.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          )}

          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Timeline
              </Typography>
              <Box display="flex" flexDirection="column" gap={1}>
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Created
                  </Typography>
                  <Typography variant="body2">
                    {formatDate(workflow.createdAt)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="subtitle2" color="textSecondary">
                    Last Updated
                  </Typography>
                  <Typography variant="body2">
                    {formatDate(workflow.updatedAt)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WorkflowDetail;
