# Product API System - AWS Architecture Diagram

## Generated Diagram
- **File**: `product-api-architecture.png`
- **Location**: `/home/pandson/echo-architect-artifacts/product-api-110820251704/generated-diagrams/generated-diagrams/product-api-architecture.png`
- **Generated**: 2025-11-08T17:06:48.707-05:00

## Architecture Components Visualized

### Core Services
1. **API Gateway** - REST API endpoint with CORS enabled
2. **Lambda Functions** - Two serverless functions:
   - `getProducts` - Handles GET /products requests
   - `getProductById` - Handles GET /products/{id} requests
3. **DynamoDB** - Products table with flexible JSON schema
4. **CloudWatch** - Monitoring and logging service
5. **IAM Roles** - Lambda execution permissions

### Data Flow
- API Clients → API Gateway → Lambda Functions → DynamoDB
- All services connected to CloudWatch for monitoring
- IAM roles provide secure access to Lambda functions

### Key Features Represented
- Serverless architecture pattern
- RESTful API design
- Scalable data storage with DynamoDB
- Comprehensive monitoring setup
- Security through IAM roles

## Technical Specifications
- **Runtime**: Node.js 18.x for Lambda functions
- **Database**: DynamoDB with on-demand billing
- **API**: REST API with standardized error handling
- **Monitoring**: CloudWatch Logs and metrics
- **Security**: IAM-based access control
