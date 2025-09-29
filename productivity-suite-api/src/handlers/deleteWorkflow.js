const { successResponse, errorResponse } = require('../utils/response');
const FileStorage = require('../utils/fileStorage');

const storage = new FileStorage();

module.exports.handler = async (event) => {
  console.log('Delete Workflow - Event:', JSON.stringify(event, null, 2));

  try {
    const { id } = event.pathParameters || {};
    
    if (!id) {
      return errorResponse(400, 'Workflow ID is required');
    }

    console.log(`Deleting workflow with ID: ${id}`);

    // Check if workflow exists
    const existingWorkflow = await storage.getById(id);
    if (!existingWorkflow) {
      return errorResponse(404, 'Workflow not found');
    }

    // Check if workflow belongs to the user
    if (existingWorkflow.userId !== 'default-user') {
      return errorResponse(403, 'Access denied');
    }

    // Delete workflow
    const deletedWorkflow = await storage.delete(id);

    console.log('Workflow deleted successfully:', deletedWorkflow);

    return successResponse(200, {
      workflow: deletedWorkflow,
      message: 'Workflow deleted successfully'
    });

  } catch (err) {
    console.error('Error deleting workflow:', err);
    return errorResponse(500, 'Failed to delete workflow');
  }
};
