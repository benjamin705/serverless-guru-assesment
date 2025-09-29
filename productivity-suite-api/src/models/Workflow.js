const Joi = require('joi');

// Workflow status options
const WORKFLOW_STATUS = {
  PLANNING: 'planning',
  IN_PROGRESS: 'in_progress',
  REVIEW: 'review',
  COMPLETED: 'completed',
  ON_HOLD: 'on_hold',
  CANCELLED: 'cancelled'
};

// Priority levels
const PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

// Workflow categories
const CATEGORY = {
  PROJECT: 'project',
  TASK: 'task',
  MEETING: 'meeting',
  RESEARCH: 'research',
  DEVELOPMENT: 'development',
  DESIGN: 'design',
  MARKETING: 'marketing',
  SALES: 'sales',
  SUPPORT: 'support',
  OTHER: 'other'
};

// Validation schemas
const createWorkflowSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().max(1000).allow(''),
  status: Joi.string().valid(...Object.values(WORKFLOW_STATUS)).default(WORKFLOW_STATUS.PLANNING),
  priority: Joi.string().valid(...Object.values(PRIORITY)).default(PRIORITY.MEDIUM),
  category: Joi.string().valid(...Object.values(CATEGORY)).default(CATEGORY.TASK),
  dueDate: Joi.date().iso().allow(null),
  estimatedHours: Joi.number().min(0).max(1000).allow(null),
  tags: Joi.array().items(Joi.string().max(50)).max(10).default([]),
  assignee: Joi.string().max(100).allow(''),
  dependencies: Joi.array().items(Joi.string().uuid()).max(20).default([]),
  attachments: Joi.array().items(Joi.object({
    name: Joi.string().required(),
    url: Joi.string().uri().required(),
    type: Joi.string().valid('image', 'document', 'link', 'other').required()
  })).max(10).default([])
});

const updateWorkflowSchema = Joi.object({
  title: Joi.string().min(1).max(200),
  description: Joi.string().max(1000).allow(''),
  status: Joi.string().valid(...Object.values(WORKFLOW_STATUS)),
  priority: Joi.string().valid(...Object.values(PRIORITY)),
  category: Joi.string().valid(...Object.values(CATEGORY)),
  dueDate: Joi.date().iso().allow(null),
  estimatedHours: Joi.number().min(0).max(1000).allow(null),
  tags: Joi.array().items(Joi.string().max(50)).max(10),
  assignee: Joi.string().max(100).allow(''),
  dependencies: Joi.array().items(Joi.string().uuid()).max(20),
  attachments: Joi.array().items(Joi.object({
    name: Joi.string().required(),
    url: Joi.string().uri().required(),
    type: Joi.string().valid('image', 'document', 'link', 'other').required()
  })).max(10)
}).min(1);

const querySchema = Joi.object({
  status: Joi.string().valid(...Object.values(WORKFLOW_STATUS)),
  priority: Joi.string().valid(...Object.values(PRIORITY)),
  category: Joi.string().valid(...Object.values(CATEGORY)),
  assignee: Joi.string(),
  tags: Joi.string(),
  limit: Joi.number().integer().min(1).max(100).default(20),
  lastEvaluatedKey: Joi.string()
});

module.exports = {
  WORKFLOW_STATUS,
  PRIORITY,
  CATEGORY,
  createWorkflowSchema,
  updateWorkflowSchema,
  querySchema
};
