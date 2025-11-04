#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { CustomerManagementStack110420251101 } from '../lib/backend-stack';

const app = new cdk.App();
new CustomerManagementStack110420251101(app, 'CustomerManagementStack110420251101', {});
