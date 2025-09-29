const { successResponse, errorResponse } = require('../utils/response');
const FileStorage = require('../utils/fileStorage');

const storage = new FileStorage();

module.exports.handler = async (event) => {
  console.log('Get Workflow - Event:', JSON.stringify(event, null, 2));

  try {
    const { id } = event.pathParameters || {};
    
    if (!id) {
      return errorResponse(400, 'Workflow ID is required');
    }

    console.log(`Fetching workflow with ID: ${id}`);

    // Get workflow from storage
    const workflow = await storage.getById(id);
    
    if (!workflow) {
      return errorResponse(404, 'Workflow not found');
    }

    // Check if workflow belongs to the user
    if (workflow.userId !== 'default-user') {
      return errorResponse(403, 'Access denied');
    }

    console.log('Workflow found:', workflow);

    return successResponse(200, {
      workflow
    });

  } catch (err) {
    console.error('Error fetching workflow:', err);
    return errorResponse(500, 'Failed to fetch workflow');
  }
};
