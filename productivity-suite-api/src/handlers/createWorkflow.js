const { v4: uuidv4 } = require('uuid');
const { createWorkflowSchema } = require('../models/Workflow');
const { successResponse, errorResponse } = require('../utils/response');
const FileStorage = require('../utils/fileStorage');

const storage = new FileStorage();

module.exports.handler = async (event) => {
  console.log('Create Workflow - Event:', JSON.stringify(event, null, 2));

  try {
    // Parse request body
    const body = JSON.parse(event.body || '{}');
    
    // Validate input
    const { error, value: workflowData } = createWorkflowSchema.validate(body);
    if (error) {
      return errorResponse(400, `Validation error: ${error.details[0].message}`);
    }

    // Create workflow object
    const workflow = {
      id: uuidv4(),
      userId: 'default-user', // In a real app, this would come from authentication
      ...workflowData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: 0, // Default progress
      timeSpent: 0, // Default time spent in minutes
      isArchived: false
    };

    // Save to storage
    const createdWorkflow = await storage.create(workflow);
    console.log('Workflow created successfully:', createdWorkflow);

    return successResponse(201, {
      workflow: createdWorkflow,
      message: 'Workflow created successfully'
    });

  } catch (err) {
    console.error('Error creating workflow:', err);
    return errorResponse(500, 'Failed to create workflow');
  }
};
