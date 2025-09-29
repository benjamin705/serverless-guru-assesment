import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Container, Box } from '@mui/material';

import Layout from './components/Layout/Layout';
import WorkflowList from './pages/WorkflowList';
import WorkflowDetail from './pages/WorkflowDetail';
import CreateWorkflow from './pages/CreateWorkflow';
import EditWorkflow from './pages/EditWorkflow';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(120, 119, 198, 0.2) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Layout>
        <Container maxWidth="lg">
          <Box sx={{ py: 3, position: 'relative', zIndex: 1 }}>
            <Routes>
              {/* Default route - redirect to workflows */}
              <Route path="/" element={<Navigate to="/workflows" replace />} />
              
              {/* Workflow management routes */}
              <Route path="/workflows" element={<WorkflowList />} />
              <Route path="/workflows/new" element={<CreateWorkflow />} />
              <Route path="/workflows/:id" element={<WorkflowDetail />} />
              <Route path="/workflows/:id/edit" element={<EditWorkflow />} />
              
              {/* 404 Not Found */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Box>
        </Container>
      </Layout>
    </Box>
  );
}

export default App;
