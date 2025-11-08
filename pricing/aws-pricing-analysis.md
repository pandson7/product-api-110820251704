# AWS Pricing Analysis: Product API System

## Executive Summary

This document provides a comprehensive cost analysis for the Product API system, a serverless architecture built on AWS Lambda, API Gateway, and DynamoDB. The system provides RESTful endpoints for product data access with flexible JSON schema support.

**Key Cost Drivers:**
- API Gateway requests (primary cost driver for high-traffic scenarios)
- Lambda compute time and invocations
- DynamoDB read/write operations and storage

## Architecture Overview

### System Components
1. **API Gateway**: REST API with CORS enabled
   - Endpoints: `GET /products`, `GET /products/{id}`
2. **Lambda Functions**: Node.js 18.x runtime
   - `getProducts` function
   - `getProductById` function
3. **DynamoDB Table**: On-demand billing mode
   - Table: `Products`
   - Partition Key: `productId`

## Pricing Breakdown by Service

### 1. AWS Lambda

**Pricing Model**: Pay-per-use (requests + compute time)

**Current Pricing (US East 1):**
- **Requests**: $0.0000002 per request ($0.20 per 1M requests)
- **Compute Time (GB-Second)**:
  - Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
  - Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second
  - Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second

**Free Tier**: 1M requests and 400,000 GB-seconds per month

### 2. Amazon API Gateway

**Pricing Model**: Pay-per-request with tiered pricing

**Current Pricing (US East 1):**
- **Tier 1** (0-333M requests/month): $3.50 per million requests
- **Tier 2** (333M-1B requests/month): $2.80 per million requests
- **Tier 3** (1B-20B requests/month): $2.38 per million requests
- **Tier 4** (20B+ requests/month): $1.51 per million requests

**Free Tier**: 1M API calls per month for 12 months

### 3. Amazon DynamoDB

**Pricing Model**: On-demand (pay-per-request)

**Current Pricing (US East 1):**
- **Read Request Units**: $0.125 per million RRUs ($0.0000001250 per RRU)
- **Write Request Units**: $0.625 per million WRUs ($0.0000006250 per WRU)
- **Storage**: 
  - First 25 GB: Free
  - Beyond 25 GB: $0.25 per GB-month

**Free Tier**: 25 GB storage, 25 WRUs, 25 RRUs per month (always free)

## Cost Scenarios Analysis

### Scenario 1: Low Usage (Development/Testing)
**Monthly Traffic**: 10,000 API requests

**Assumptions**:
- 7,000 GET /products requests (scan operation)
- 3,000 GET /products/{id} requests (single item lookup)
- Average Lambda execution: 200ms at 128MB memory
- Data size: 5 GB stored, 50KB average response size

**Monthly Costs**:

**API Gateway**:
- 10,000 requests × $0.0000035 = $0.035

**Lambda**:
- Requests: 10,000 × $0.0000002 = $0.002
- Compute: 10,000 × 0.2s × 0.125GB × $0.0000166667 = $0.042
- **Lambda Total**: $0.044

**DynamoDB**:
- Read operations: 10,000 RRUs × $0.0000001250 = $0.00125
- Write operations: Minimal (sample data) = $0.001
- Storage: 5 GB (within free tier) = $0.00
- **DynamoDB Total**: $0.002

**Total Monthly Cost**: $0.081 (~$0.08)

### Scenario 2: Medium Usage (Production - Moderate Traffic)
**Monthly Traffic**: 500,000 API requests

**Assumptions**:
- 350,000 GET /products requests
- 150,000 GET /products/{id} requests
- Average Lambda execution: 250ms at 128MB memory
- Data size: 50 GB stored

**Monthly Costs**:

**API Gateway**:
- 500,000 requests × $0.0000035 = $1.75

**Lambda**:
- Requests: 500,000 × $0.0000002 = $0.10
- Compute: 500,000 × 0.25s × 0.125GB × $0.0000166667 = $2.60
- **Lambda Total**: $2.70

**DynamoDB**:
- Read operations: 500,000 RRUs × $0.0000001250 = $0.0625
- Write operations: 1,000 WRUs × $0.0000006250 = $0.000625
- Storage: (50 GB - 25 GB free) × $0.25 = $6.25
- **DynamoDB Total**: $6.31

**Total Monthly Cost**: $10.76

### Scenario 3: High Usage (Production - High Traffic)
**Monthly Traffic**: 5,000,000 API requests

**Assumptions**:
- 3,500,000 GET /products requests
- 1,500,000 GET /products/{id} requests
- Average Lambda execution: 300ms at 256MB memory
- Data size: 200 GB stored

**Monthly Costs**:

**API Gateway**:
- 5,000,000 requests × $0.0000035 = $17.50

**Lambda**:
- Requests: 5,000,000 × $0.0000002 = $1.00
- Compute: 5,000,000 × 0.3s × 0.25GB × $0.0000166667 = $62.50
- **Lambda Total**: $63.50

**DynamoDB**:
- Read operations: 5,000,000 RRUs × $0.0000001250 = $0.625
- Write operations: 10,000 WRUs × $0.0000006250 = $0.00625
- Storage: (200 GB - 25 GB free) × $0.25 = $43.75
- **DynamoDB Total**: $44.38

**Total Monthly Cost**: $125.38

## Cost Optimization Recommendations

### Immediate Optimizations

1. **Lambda Memory Optimization**
   - Monitor CloudWatch metrics to right-size memory allocation
   - Consider using ARM-based Graviton2 processors (up to 20% cost savings)
   - Implement connection pooling for DynamoDB clients

2. **API Gateway Optimization**
   - Enable response caching for frequently accessed data
   - Consider API Gateway HTTP APIs instead of REST APIs (up to 70% cost reduction)
   - Implement request throttling to prevent cost spikes

3. **DynamoDB Optimization**
   - Use efficient query patterns with partition keys
   - Consider DynamoDB Accelerator (DAX) for read-heavy workloads
   - Implement data archiving for old products

### Long-term Optimizations

1. **Reserved Capacity**
   - For predictable workloads, consider DynamoDB reserved capacity
   - Evaluate Lambda provisioned concurrency for consistent performance

2. **Architecture Alternatives**
   - For very high read traffic, consider adding CloudFront CDN
   - Evaluate batch processing for bulk operations
   - Consider DynamoDB Global Tables for multi-region deployments

## Cost Monitoring and Alerts

### Recommended CloudWatch Alarms

1. **API Gateway**: Alert when monthly requests exceed budget thresholds
2. **Lambda**: Monitor duration and memory utilization
3. **DynamoDB**: Track consumed read/write capacity and storage growth

### Budget Recommendations

- **Development**: $5-10/month
- **Staging**: $20-50/month  
- **Production**: $50-500/month (depending on traffic)

## Assumptions and Exclusions

### Assumptions
- All services deployed in US East (N. Virginia) region
- Standard ON DEMAND pricing model
- No reserved capacity or savings plans
- Average request/response sizes as specified
- No data transfer costs between services (same region)

### Exclusions
- Data transfer costs to/from internet
- CloudWatch Logs storage and analysis
- AWS support costs
- Development and maintenance costs
- Backup and disaster recovery costs
- Security services (WAF, Shield, etc.)

## Regional Pricing Considerations

Pricing may vary by AWS region. US East (N. Virginia) typically offers the lowest prices. Consider the following factors when choosing regions:

- **Cost**: US East 1 is generally most cost-effective
- **Latency**: Choose regions closer to your users
- **Compliance**: Some regions may be required for regulatory compliance
- **Availability**: Ensure all required services are available in chosen region

## Conclusion

The Product API system demonstrates excellent cost efficiency for serverless architectures:

- **Low usage**: Under $0.10/month (ideal for development)
- **Medium usage**: ~$11/month (suitable for small-medium businesses)
- **High usage**: ~$125/month (enterprise-level traffic)

The pay-per-use model ensures costs scale directly with usage, making it ideal for variable workloads. API Gateway represents the largest cost component at scale, making it the primary target for optimization efforts.

For production deployments, implementing caching, monitoring, and right-sizing strategies can significantly reduce costs while maintaining performance and reliability.

---

**Document Information**:
- Generated: November 8, 2025
- Pricing Data Source: AWS Pricing API
- Region: US East (N. Virginia)
- Currency: USD
