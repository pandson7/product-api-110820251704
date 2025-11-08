#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { SimpleProductApiStack } from '../lib/simple-stack';

const app = new cdk.App();
new SimpleProductApiStack(app, 'ProductApiStack110820251704', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
