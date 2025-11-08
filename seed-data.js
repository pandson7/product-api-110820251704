const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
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

async function seedData() {
  try {
    for (const product of sampleProducts) {
      await docClient.send(new PutCommand({
        TableName: 'Products110820251704',
        Item: product
      }));
      console.log(`Added product: ${product.name}`);
    }
    console.log('Sample data seeded successfully!');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
}

seedData();
