const { querySchema } = require('../models/Workflow');
const { successResponse, errorResponse } = require('../utils/response');
const FileStorage = require('../utils/fileStorage');

const storage = new FileStorage();

module.exports.handler = async (event) => {
  console.log('Get Workflows - Event:', JSON.stringify(event, null, 2));

  try {
    // Parse query parameters
    const queryParams = event.queryStringParameters || {};
    
    // Validate query parameters
    const { error, value: validatedParams } = querySchema.validate(queryParams);
    if (error) {
      return errorResponse(400, `Validation error: ${error.details[0].message}`);
    }

    const { limit, lastEvaluatedKey, ...filters } = validatedParams;
    
    console.log(`Fetching workflows for user: default-user with filters:`, filters);

    // Get workflows from storage
    const result = await storage.getByUserId('default-user', filters);
    
    // Apply limit if specified
    const workflows = limit ? result.slice(0, limit) : result;
    
    console.log(`Found ${workflows.length} workflows for user default-user`);

    return successResponse(200, {
      workflows,
      count: workflows.length,
      filters: { userId: 'default-user', ...filters }
    });

  } catch (err) {
    console.error('Error fetching workflows:', err);
    return errorResponse(500, 'Failed to fetch workflows');
  }
};
