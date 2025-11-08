import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ProductApiStack110820251704 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable110820251704', {
      tableName: 'Products110820251704',
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });
    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10
    });

    // Lambda Functions
    const getProductsFunction = new lambda.Function(this, 'GetProductsFunction110820251704', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': '*'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  try {
    const result = await docClient.send(new ScanCommand({
      TableName: process.env.PRODUCTS_TABLE_NAME
    }));

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify(result.Items || [])
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName
      }
    });

    const getProductByIdFunction = new lambda.Function(this, 'GetProductByIdFunction110820251704', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': '*'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  try {
    const productId = event.pathParameters?.id;
    if (!productId) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Product ID is required' })
      };
    }

    const result = await docClient.send(new GetCommand({
      TableName: process.env.PRODUCTS_TABLE_NAME,
      Key: { productId }
    }));

    if (!result.Item) {
      return {
        statusCode: 404,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Product not found' })
      };
    }

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify(result.Item)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName
      }
    });

    // Sample Data Seeding Function
    const seedDataFunction = new lambda.Function(this, 'SeedDataFunction110820251704', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      timeout: cdk.Duration.minutes(5),
      code: lambda.Code.fromInline(`
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'prod-001',
    name: 'Wireless Bluetooth Headphones',
    category: 'Electronics',
    brand: 'TechSound',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 199.99,
    attributes: {
      color: 'Black',
      batteryLife: '30 hours',
      weight: '250g',
      connectivity: 'Bluetooth 5.0'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-002',
    name: 'Organic Cotton T-Shirt',
    category: 'Clothing',
    brand: 'EcoWear',
    description: 'Comfortable organic cotton t-shirt',
    price: 29.99,
    attributes: {
      color: 'White',
      size: 'Medium',
      material: '100% Organic Cotton',
      careInstructions: 'Machine wash cold'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-003',
    name: 'Stainless Steel Water Bottle',
    category: 'Home & Kitchen',
    brand: 'HydroLife',
    description: 'Insulated stainless steel water bottle',
    price: 24.99,
    attributes: {
      capacity: '500ml',
      material: 'Stainless Steel',
      insulation: 'Double-wall vacuum',
      color: 'Silver'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-004',
    name: 'Gaming Mechanical Keyboard',
    category: 'Electronics',
    brand: 'GameTech',
    description: 'RGB mechanical gaming keyboard',
    price: 149.99,
    attributes: {
      switchType: 'Cherry MX Blue',
      backlighting: 'RGB',
      connectivity: 'USB-C',
      layout: 'Full-size'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-005',
    name: 'Yoga Mat Premium',
    category: 'Sports & Fitness',
    brand: 'FlexFit',
    description: 'Non-slip premium yoga mat',
    price: 39.99,
    attributes: {
      thickness: '6mm',
      material: 'TPE',
      dimensions: '183cm x 61cm',
      color: 'Purple'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

exports.handler = async (event) => {
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: process.env.PRODUCTS_TABLE_NAME,
        Item: product
      }));
    }
    
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Sample data seeded successfully', count: sampleProducts.length })
    };
  } catch (error) {
    console.error('Error seeding data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to seed data' })
    };
  }
};
      `),
      environment: {
        PRODUCTS_TABLE_NAME: productsTable.tableName
      }
    });

    // Grant DynamoDB permissions
    productsTable.grantReadData(getProductsFunction);
    productsTable.grantReadData(getProductByIdFunction);
    productsTable.grantWriteData(seedDataFunction);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi110820251704', {
      restApiName: 'Product API 110820251704',
      description: 'API for accessing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['*']
      }
    });

    const products = api.root.addResource('products');
    products.addMethod('GET', new apigateway.LambdaIntegration(getProductsFunction));

    const productById = products.addResource('{id}');
    productById.addMethod('GET', new apigateway.LambdaIntegration(getProductByIdFunction));

    // Custom Resource for Data Seeding
    const seedDataProvider = new lambda.Function(this, 'SeedDataProvider110820251704', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      timeout: cdk.Duration.minutes(10),
      code: lambda.Code.fromInline(`
const { LambdaClient, InvokeCommand } = require('@aws-sdk/client-lambda');

const lambda = new LambdaClient({});

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));
  
  if (event.RequestType === 'Create' || event.RequestType === 'Update') {
    try {
      const result = await lambda.send(new InvokeCommand({
        FunctionName: process.env.SEED_FUNCTION_NAME,
        Payload: JSON.stringify({})
      }));
      
      console.log('Seed function result:', result);
      
      await sendResponse(event, 'SUCCESS', { Message: 'Data seeded successfully' });
    } catch (error) {
      console.error('Error:', error);
      await sendResponse(event, 'FAILED', { Error: error.message });
    }
  } else {
    await sendResponse(event, 'SUCCESS', { Message: 'Delete operation - no action needed' });
  }
};

async function sendResponse(event, status, data) {
  const responseBody = JSON.stringify({
    Status: status,
    Reason: data.Error || data.Message,
    PhysicalResourceId: 'seed-data-resource',
    StackId: event.StackId,
    RequestId: event.RequestId,
    LogicalResourceId: event.LogicalResourceId,
    Data: data
  });

  const url = event.ResponseURL;
  const https = require('https');
  const { URL } = require('url');
  
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const options = {
      hostname: parsedUrl.hostname,
      port: 443,
      path: parsedUrl.pathname + parsedUrl.search,
      method: 'PUT',
      headers: {
        'Content-Type': '',
        'Content-Length': responseBody.length
      }
    };

    const req = https.request(options, (res) => {
      console.log('Response status:', res.statusCode);
      resolve();
    });

    req.on('error', (error) => {
      console.error('Error sending response:', error);
      reject(error);
    });

    req.write(responseBody);
    req.end();
  });
}
      `),
      environment: {
        SEED_FUNCTION_NAME: seedDataFunction.functionName
      }
    });

    seedDataFunction.grantInvoke(seedDataProvider);

    new cdk.CustomResource(this, 'SeedDataResource110820251704', {
      serviceToken: seedDataProvider.functionArn
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL'
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name'
    });
  }
}
