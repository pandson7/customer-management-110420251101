# Customer Management System

A comprehensive customer information management system built with AWS CDK, React, and TypeScript. This system provides a scalable, secure, and cost-effective solution for managing customer data with real-time capabilities.

## 🏗️ Architecture Overview

![Architecture Diagram](./generated-diagrams/generated-diagrams/customer-management-architecture.png)

The system follows a serverless architecture pattern using AWS services:

- **Frontend**: React TypeScript application with Tailwind CSS
- **Backend**: AWS Lambda functions with API Gateway
- **Database**: Amazon DynamoDB for scalable NoSQL storage
- **Authentication**: AWS Cognito for user management
- **File Storage**: Amazon S3 for document storage
- **Real-time**: WebSocket API for live updates
- **Monitoring**: CloudWatch for logging and metrics

## 📋 Features

- **Customer Management**: Create, read, update, and delete customer records
- **Document Storage**: Upload and manage customer documents
- **Real-time Updates**: Live synchronization across multiple clients
- **User Authentication**: Secure login and user management
- **Responsive Design**: Mobile-friendly interface
- **Search & Filter**: Advanced customer search capabilities
- **Data Export**: Export customer data in various formats
- **Audit Trail**: Track all customer data changes

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured with appropriate permissions
- AWS CDK CLI installed globally

### Backend Deployment

```bash
cd backend
npm install
npm run build
cdk bootstrap  # First time only
cdk deploy
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
customer-management-110420251101/
├── backend/                 # AWS CDK Infrastructure
│   ├── lib/                # CDK stack definitions
│   ├── lambda-layer/       # Shared Lambda dependencies
│   ├── bin/                # CDK app entry point
│   └── test/               # Infrastructure tests
├── frontend/               # React TypeScript application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service layer
│   │   └── types/          # TypeScript type definitions
│   └── public/             # Static assets
├── specs/                  # Technical specifications
├── pricing/                # Cost analysis documentation
├── generated-diagrams/     # Architecture diagrams
├── qr-code/               # QR code for quick access
└── jira-stories-summary.md # Development stories
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

### Backend
- **AWS CDK** - Infrastructure as Code
- **AWS Lambda** - Serverless compute
- **Amazon API Gateway** - REST and WebSocket APIs
- **Amazon DynamoDB** - NoSQL database
- **Amazon S3** - Object storage
- **AWS Cognito** - Authentication service

### Development Tools
- **Jest** - Testing framework
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **AWS CLI** - AWS command line interface

## 📊 Cost Analysis

The system is designed for cost optimization:

- **Development Environment**: ~$15-25/month
- **Production Environment**: ~$50-150/month (depending on usage)
- **Enterprise Scale**: ~$200-500/month

Detailed cost breakdown available in [pricing/cost-analysis.md](./pricing/cost-analysis.md)

## 🔧 Configuration

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend (.env)**
```
AWS_REGION=us-east-1
STAGE=dev
```

**Frontend (.env)**
```
REACT_APP_API_URL=https://your-api-gateway-url
REACT_APP_COGNITO_USER_POOL_ID=your-user-pool-id
REACT_APP_COGNITO_CLIENT_ID=your-client-id
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📈 Monitoring & Logging

The system includes comprehensive monitoring:

- **CloudWatch Logs** - Application logs
- **CloudWatch Metrics** - Performance metrics
- **X-Ray Tracing** - Distributed tracing
- **Custom Dashboards** - Business metrics

## 🔒 Security Features

- **Authentication**: AWS Cognito integration
- **Authorization**: Role-based access control
- **Data Encryption**: At rest and in transit
- **API Security**: Rate limiting and validation
- **CORS Configuration**: Secure cross-origin requests

## 🚀 Deployment

### Automated Deployment

The project includes CI/CD pipeline configuration for automated deployments:

1. **Development**: Automatic deployment on push to `develop` branch
2. **Staging**: Manual approval required
3. **Production**: Tagged releases only

### Manual Deployment

```bash
# Deploy backend infrastructure
cd backend
cdk deploy --all

# Build and deploy frontend
cd frontend
npm run build
aws s3 sync build/ s3://your-frontend-bucket
```

## 📚 Documentation

- [Technical Specifications](./specs/)
- [API Documentation](./specs/api-documentation.md)
- [Development Guide](./specs/development-guide.md)
- [Deployment Guide](./specs/deployment-guide.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in this repository
- Check the [documentation](./specs/)
- Review the [FAQ](./specs/faq.md)

## 🎯 Roadmap

- [ ] Mobile application (React Native)
- [ ] Advanced analytics dashboard
- [ ] Integration with CRM systems
- [ ] Multi-tenant support
- [ ] Advanced reporting features

---

**Built with ❤️ using AWS CDK and React**
