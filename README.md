# Product API System

A complete AWS serverless Product API system that provides RESTful endpoints for accessing product specifications stored in DynamoDB with flexible JSON schema support.

## 🚀 Quick Start

### API Base URL
```
https://24rimmp334.execute-api.us-east-1.amazonaws.com/prod/
```

### Available Endpoints
- `GET /products` - Retrieve all products
- `GET /products/{id}` - Retrieve specific product by ID

### Example Usage
```bash
# Get all products
curl -X GET "https://24rimmp334.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl -X GET "https://24rimmp334.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"
```

## 📋 Project Overview

This project implements a serverless Product API system using AWS services including:
- **DynamoDB** for data storage with flexible JSON schema
- **Lambda Functions** for API logic
- **API Gateway** for RESTful endpoints
- **IAM** for security and permissions

## 🏗️ Architecture

### AWS Resources
- **DynamoDB Table**: `Products110820251704`
- **Lambda Functions**: 
  - `GetProducts110820251704` (GET /products)
  - `GetProductById110820251704` (GET /products/{id})
- **API Gateway**: `ProductApi110820251704`
- **IAM Role**: `ProductApiLambdaRole110820251704`

### Data Schema
Products support flexible JSON structure with core fields:
```json
{
  "productId": "string",
  "name": "string",
  "category": "string",
  "brand": "string",
  "description": "string",
  "price": "number",
  "attributes": {
    "key": "value"
  },
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## 📁 Project Structure

```
product-api-110820251704/
├── README.md                    # This file
├── PROJECT_SUMMARY.md          # Detailed project summary
├── package.json                # Node.js dependencies
├── lambda/                     # Lambda function code
│   ├── get-products.js
│   ├── get-product-by-id.js
│   └── *.zip                   # Deployment packages
├── cdk/                        # AWS CDK infrastructure code
│   ├── lib/
│   ├── bin/
│   └── test/
├── cloudformation/             # CloudFormation templates
│   └── product-api.yaml
├── generated-diagrams/         # Architecture diagrams
├── pricing/                    # AWS cost analysis
├── specs/                      # Requirements and design docs
├── jira-stories-summary.md     # Development stories
└── qr-code/                    # QR code for quick access
```

## 🛠️ Development

### Prerequisites
- Node.js 22.x
- AWS CLI configured
- AWS CDK installed

### Local Development
```bash
# Install dependencies
npm install

# Install CDK dependencies
cd cdk && npm install

# Deploy infrastructure
cdk deploy
```

### Testing
The project includes comprehensive test data with 5 sample products across different categories:
- Electronics (Headphones, Gaming Keyboard)
- Clothing (Organic T-Shirt)
- Home & Kitchen (Water Bottle)
- Sports & Fitness (Yoga Mat)

## 📊 API Documentation

### GET /products
Retrieve all products from the database.

**Response:**
```json
[
  {
    "productId": "prod-001",
    "name": "Wireless Bluetooth Headphones",
    "category": "Electronics",
    "brand": "TechSound",
    "price": 199.99,
    "attributes": {
      "color": "Black",
      "batteryLife": "30 hours",
      "weight": "250g"
    }
  }
]
```

### GET /products/{id}
Retrieve a specific product by ID.

**Parameters:**
- `id` (path) - Product identifier

**Response:**
```json
{
  "productId": "prod-001",
  "name": "Wireless Bluetooth Headphones",
  "category": "Electronics",
  "brand": "TechSound",
  "description": "High-quality wireless headphones with noise cancellation",
  "price": 199.99,
  "attributes": {
    "color": "Black",
    "batteryLife": "30 hours",
    "weight": "250g",
    "connectivity": "Bluetooth 5.0"
  },
  "createdAt": "2024-11-08T22:16:00.000Z",
  "updatedAt": "2024-11-08T22:16:00.000Z"
}
```

**Error Responses:**
- `404` - Product not found
- `400` - Bad request
- `500` - Internal server error

## 🔧 Configuration

### Environment Variables
Lambda functions use the following environment variables:
- `TABLE_NAME` - DynamoDB table name
- `AWS_REGION` - AWS region (us-east-1)

### CORS Configuration
API Gateway is configured with CORS enabled for:
- All origins (`*`)
- Methods: GET, OPTIONS
- Headers: Content-Type, X-Amz-Date, Authorization, X-Api-Key

## 📈 Performance

- **Response Time**: < 1 second for all endpoints
- **Throughput**: 5 RCU/5 WCU with auto-scaling
- **Availability**: 99.9% (AWS SLA)

## 🔒 Security

- IAM roles with least privilege access
- API Gateway throttling enabled
- DynamoDB encryption at rest
- Lambda function isolation

## 📋 Monitoring

AWS CloudWatch provides monitoring for:
- Lambda function metrics
- API Gateway request/response metrics
- DynamoDB performance metrics
- Error rates and latency

## 🚀 Deployment

The project supports multiple deployment methods:

### AWS CDK (Recommended)
```bash
cd cdk
npm install
cdk deploy
```

### CloudFormation
```bash
aws cloudformation deploy \
  --template-file cloudformation/product-api.yaml \
  --stack-name product-api-stack \
  --capabilities CAPABILITY_IAM
```

## 📝 Documentation

- [Project Summary](PROJECT_SUMMARY.md) - Detailed implementation overview
- [Requirements](specs/requirements.md) - Original requirements
- [Design](specs/design.md) - System design decisions
- [Tasks](specs/tasks.md) - Development tasks breakdown
- [Jira Stories](jira-stories-summary.md) - User stories and acceptance criteria
- [Pricing Analysis](pricing/aws-pricing-analysis.md) - Cost breakdown

## 🎯 Features

✅ **Flexible JSON Schema** - Dynamic product attributes  
✅ **RESTful API Design** - Standard HTTP methods and status codes  
✅ **CORS Support** - Cross-origin requests enabled  
✅ **Error Handling** - Comprehensive error responses  
✅ **Sample Data** - 5 diverse product examples  
✅ **Performance Optimized** - Sub-second response times  
✅ **Fully Tested** - End-to-end validation completed  

## 📞 Support

For questions or issues, please refer to:
- Project documentation in the `specs/` directory
- AWS CloudWatch logs for debugging
- API Gateway console for endpoint monitoring

## 📄 License

This project is part of the Echo Architect system and follows internal licensing guidelines.

---

**Project ID**: product-api-110820251704  
**Created**: November 8, 2024  
**Status**: ✅ Production Ready
