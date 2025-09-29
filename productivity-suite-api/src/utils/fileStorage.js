const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.resolve(__dirname, '../../.data/workflows.json');

class FileStorage {
  constructor() {
    this.ensureDataFileExists();
  }

  async ensureDataFileExists() {
    const dir = path.dirname(DATA_FILE);
    try {
      await fs.mkdir(dir, { recursive: true });
      await fs.access(DATA_FILE);
    } catch (error) {
      if (error.code === 'ENOENT') {
        await fs.writeFile(DATA_FILE, JSON.stringify([]));
      } else {
        console.error("Error ensuring data file exists:", error);
      }
    }
  }

  async readWorkflows() {
    try {
      const data = await fs.readFile(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return [];
      }
      console.error("Error reading workflows from file:", error);
      return [];
    }
  }

  async writeWorkflows(workflows) {
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify(workflows, null, 2), 'utf8');
    } catch (error) {
      console.error("Error writing workflows to file:", error);
    }
  }

  async create(item) {
    const workflows = await this.readWorkflows();
    workflows.push(item);
    await this.writeWorkflows(workflows);
    return item;
  }

  async getById(id) {
    const workflows = await this.readWorkflows();
    return workflows.find(workflow => workflow.id === id) || null;
  }

  async getByUserId(userId, filters = {}) {
    let workflows = await this.readWorkflows();
    let userWorkflows = workflows.filter(workflow => workflow.userId === userId);

    if (filters.status) {
      userWorkflows = userWorkflows.filter(workflow => workflow.status === filters.status);
    }
    if (filters.priority) {
      userWorkflows = userWorkflows.filter(workflow => workflow.priority === filters.priority);
    }
    if (filters.category) {
      userWorkflows = userWorkflows.filter(workflow => workflow.category === filters.category);
    }
    if (filters.assignee) {
      userWorkflows = userWorkflows.filter(workflow => 
        workflow.assignee && workflow.assignee.toLowerCase().includes(filters.assignee.toLowerCase())
      );
    }
    if (filters.tags) {
      userWorkflows = userWorkflows.filter(workflow => 
        workflow.tags.some(tag => tag.toLowerCase().includes(filters.tags.toLowerCase()))
      );
    }

    return userWorkflows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async update(id, updates) {
    let workflows = await this.readWorkflows();
    const index = workflows.findIndex(workflow => workflow.id === id);
    if (index === -1) {
      throw new Error("Workflow not found");
    }

    workflows[index] = { ...workflows[index], ...updates, updatedAt: new Date().toISOString() };
    await this.writeWorkflows(workflows);
    return workflows[index];
  }

  async delete(id) {
    let workflows = await this.readWorkflows();
    const index = workflows.findIndex(workflow => workflow.id === id);
    if (index === -1) {
      throw new Error("Workflow not found");
    }

    const deletedWorkflow = workflows[index];
    workflows.splice(index, 1);
    await this.writeWorkflows(workflows);
    return deletedWorkflow;
  }

  async getAll(limit = 50, lastEvaluatedKey = null) {
    const workflows = await this.readWorkflows();
    return {
      items: workflows.slice(0, limit),
      lastEvaluatedKey: null
    };
  }
}

module.exports = FileStorage;
