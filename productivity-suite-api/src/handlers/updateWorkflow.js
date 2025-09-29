const { updateWorkflowSchema } = require('../models/Workflow');
const { successResponse, errorResponse } = require('../utils/response');
const FileStorage = require('../utils/fileStorage');

const storage = new FileStorage();

module.exports.handler = async (event) => {
  console.log('Update Workflow - Event:', JSON.stringify(event, null, 2));

  try {
    const { id } = event.pathParameters || {};
    
    if (!id) {
      return errorResponse(400, 'Workflow ID is required');
    }

    // Parse request body
    const body = JSON.parse(event.body || '{}');
    
    // Validate input
    const { error, value: updateData } = updateWorkflowSchema.validate(body);
    if (error) {
      return errorResponse(400, `Validation error: ${error.details[0].message}`);
    }

    console.log(`Updating workflow with ID: ${id}`);

    // Check if workflow exists
    const existingWorkflow = await storage.getById(id);
    if (!existingWorkflow) {
      return errorResponse(404, 'Workflow not found');
    }

    // Check if workflow belongs to the user
    if (existingWorkflow.userId !== 'default-user') {
      return errorResponse(403, 'Access denied');
    }

    // Update workflow
    const updatedWorkflow = await storage.update(id, {
      ...updateData,
      updatedAt: new Date().toISOString()
    });

    console.log('Workflow updated successfully:', updatedWorkflow);

    return successResponse(200, {
      workflow: updatedWorkflow,
      message: 'Workflow updated successfully'
    });

  } catch (err) {
    console.error('Error updating workflow:', err);
    return errorResponse(500, 'Failed to update workflow');
  }
};
