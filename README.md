# Productivity Suite

A modern, full-stack productivity management application built with serverless architecture and advanced workflow automation.

## 🚀 Features

- **Advanced Workflow Management**: Create, track, and manage complex workflows with multiple statuses and priorities
- **Intelligent Analytics**: Real-time insights into productivity metrics and workflow performance
- **Modern UI/UX**: Beautiful, responsive interface with gradient themes and smooth animations
- **Serverless Architecture**: Scalable backend built with AWS Lambda and DynamoDB
- **Real-time Updates**: Live data synchronization across all connected clients
- **Advanced Filtering**: Powerful search and filter capabilities for workflow management
- **Progress Tracking**: Visual progress indicators and time tracking
- **Tag System**: Flexible tagging system for better organization
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🏗️ Architecture

### Backend (productivity-suite-api)
- **Framework**: Serverless Framework
- **Runtime**: Node.js 18.x
- **Database**: AWS DynamoDB with local development support
- **API**: RESTful API with comprehensive CRUD operations
- **Storage**: File-based storage for local development
- **Validation**: Joi schema validation for data integrity

### Frontend (productivity-suite-web)
- **Framework**: React 18 with modern hooks
- **UI Library**: Material-UI (MUI) with custom theme
- **State Management**: React Query for server state, Context API for client state
- **Routing**: React Router v6
- **Styling**: Emotion with gradient themes and animations
- **Notifications**: Notistack for toast notifications

## 📁 Project Structure

```
productivity-suite/
├── productivity-suite-api/          # Backend API
│   ├── src/
│   │   ├── handlers/               # Lambda function handlers
│   │   ├── models/                 # Data models and validation
│   │   └── utils/                  # Utility functions
│   ├── seed-data/                  # Sample data
│   ├── package.json
│   └── serverless.yml
├── productivity-suite-web/          # Frontend application
│   ├── src/
│   │   ├── components/             # Reusable components
│   │   ├── pages/                  # Page components
│   │   ├── services/               # API services
│   │   ├── context/                # React context providers
│   │   └── config/                 # Configuration files
│   ├── public/
│   └── package.json
└── README.md
```

## 🛠️ Development Setup

### Prerequisites
- Node.js 18.x or higher
- npm or yarn
- AWS CLI (for deployment)

### Backend Setup

1. Navigate to the API directory:
   ```bash
   cd productivity-suite-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start local development server:
   ```bash
   npm run offline
   ```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to the web directory:
   ```bash
   cd productivity-suite-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3001`

## 🚀 Deployment

### Backend Deployment

1. Configure AWS credentials:
   ```bash
   aws configure
   ```

2. Deploy to AWS:
   ```bash
   npm run deploy:dev    # Deploy to development
   npm run deploy:prod   # Deploy to production
   ```

### Frontend Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

## 📊 API Endpoints

### Workflows
- `GET /workflows` - Get all workflows with optional filtering
- `POST /workflows` - Create a new workflow
- `GET /workflows/{id}` - Get a specific workflow
- `PUT /workflows/{id}` - Update a workflow
- `DELETE /workflows/{id}` - Delete a workflow

### Query Parameters
- `status` - Filter by workflow status
- `priority` - Filter by priority level
- `category` - Filter by category
- `assignee` - Filter by assignee
- `tags` - Filter by tags
- `limit` - Limit number of results
- `lastEvaluatedKey` - Pagination support

## 🎨 Customization

### Theme Customization
The application uses a custom Material-UI theme with gradient backgrounds and modern styling. You can customize the theme in `src/index.js`.

### Adding New Features
1. Create new handlers in `productivity-suite-api/src/handlers/`
2. Add corresponding frontend components in `productivity-suite-web/src/`
3. Update the API service in `productivity-suite-web/src/services/`
4. Add new routes in the React Router configuration

## 🧪 Testing

### Backend Testing
```bash
cd productivity-suite-api
npm test
```

### Frontend Testing
```bash
cd productivity-suite-web
npm test
```

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.

---

**Productivity Suite** - Empowering teams with intelligent workflow management and productivity insights.
