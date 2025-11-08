# Design Document

## Architecture Overview

The Product API system follows a serverless architecture using AWS Lambda functions for API endpoints and DynamoDB for data storage. The system provides RESTful endpoints for product data access with flexible JSON schema support.

## System Components

### 1. API Gateway
- **Purpose**: HTTP endpoint routing and request/response handling
- **Configuration**: REST API with CORS enabled
- **Endpoints**:
  - `GET /products` - Retrieve all products
  - `GET /products/{id}` - Retrieve specific product by ID

### 2. Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  - `getProducts` - Handles GET /products requests
  - `getProductById` - Handles GET /products/{id} requests
- **Environment Variables**:
  - `PRODUCTS_TABLE_NAME` - DynamoDB table name

### 3. DynamoDB Table
- **Table Name**: `Products`
- **Partition Key**: `productId` (String)
- **Billing Mode**: On-demand
- **Attributes**: Flexible JSON schema supporting:
  - `productId` (String) - Primary key
  - `name` (String) - Product name
  - `category` (String) - Product category
  - `brand` (String) - Product brand
  - `description` (String) - Product description
  - `price` (Number) - Product price
  - `attributes` (Map) - Additional flexible attributes

## Data Model

### Product Schema
```json
{
  "productId": "string",
  "name": "string",
  "category": "string", 
  "brand": "string",
  "description": "string",
  "price": number,
  "attributes": {
    "color": "string",
    "size": "string",
    "weight": "number",
    "material": "string"
  },
  "createdAt": "string",
  "updatedAt": "string"
}
```

## API Specifications

### GET /products
- **Response**: Array of product objects
- **Status Codes**: 200 (Success), 500 (Internal Error)

### GET /products/{id}
- **Parameters**: `id` - Product identifier
- **Response**: Single product object
- **Status Codes**: 200 (Success), 404 (Not Found), 500 (Internal Error)

## Security Considerations

- API Gateway throttling enabled
- Lambda function timeout: 30 seconds
- DynamoDB access through IAM roles
- Input validation for API parameters

## Deployment Architecture

### Infrastructure as Code
- **Tool**: AWS CDK (TypeScript)
- **Stacks**:
  - `ProductApiStack` - Main infrastructure stack
  - Resources: API Gateway, Lambda functions, DynamoDB table, IAM roles

### Sample Data Initialization
- Lambda function for data seeding
- Executed during CDK deployment
- Creates 10+ sample products with diverse attributes

## Performance Considerations

- DynamoDB on-demand billing for cost optimization
- Lambda cold start mitigation through provisioned concurrency (if needed)
- API Gateway caching disabled for development simplicity
- Efficient DynamoDB query patterns using partition key

## Error Handling

- Standardized error response format
- Proper HTTP status codes
- Lambda function error logging to CloudWatch
- Graceful handling of DynamoDB exceptions

## Monitoring and Logging

- CloudWatch Logs for Lambda functions
- API Gateway access logging
- DynamoDB metrics monitoring
- Custom metrics for API performance tracking
