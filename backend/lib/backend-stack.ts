import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class CustomerManagementStack110420251101 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const customersTable = new dynamodb.Table(this, 'CustomersTable110420251101', {
      tableName: 'Customers110420251101',
      partitionKey: { name: 'customerId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Enable auto scaling
    customersTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    });

    customersTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    });

    // Lambda Layer with dependencies
    const dependenciesLayer = new lambda.LayerVersion(this, 'DependenciesLayer110420251101', {
      code: lambda.Code.fromAsset('./lambda-layer'),
      compatibleRuntimes: [lambda.Runtime.NODEJS_22_X],
      description: 'Dependencies for customer management functions',
    });

    // Lambda execution role
    const lambdaRole = new iam.Role(this, 'CustomerLambdaRole110420251101', {
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AWSLambdaBasicExecutionRole'),
      ],
    });

    // Grant DynamoDB permissions
    customersTable.grantReadWriteData(lambdaRole);

    // Lambda functions
    const createCustomerFunction = new lambda.Function(this, 'CreateCustomerFunction110420251101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      layers: [dependenciesLayer],
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
        const { v4: uuidv4 } = require('uuid');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          if (event.httpMethod === 'OPTIONS') {
            return { statusCode: 200, headers };
          }

          try {
            const body = JSON.parse(event.body);
            const { name, email, phone, address } = body;

            if (!name || !email || !phone || !address) {
              return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'Missing required fields' })
              };
            }

            const customerId = uuidv4();
            const now = new Date().toISOString();

            const customer = {
              customerId,
              name,
              email,
              phone,
              address,
              registrationDate: now,
              createdAt: now,
              updatedAt: now
            };

            await docClient.send(new PutCommand({
              TableName: 'Customers110420251101',
              Item: customer
            }));

            return {
              statusCode: 201,
              headers,
              body: JSON.stringify(customer)
            };
          } catch (error) {
            console.error('Error:', error);
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomersFunction = new lambda.Function(this, 'GetCustomersFunction110420251101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      layers: [dependenciesLayer],
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, ScanCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          if (event.httpMethod === 'OPTIONS') {
            return { statusCode: 200, headers };
          }

          try {
            const customerId = event.pathParameters?.id;

            if (customerId) {
              const result = await docClient.send(new GetCommand({
                TableName: 'Customers110420251101',
                Key: { customerId }
              }));

              if (!result.Item) {
                return {
                  statusCode: 404,
                  headers,
                  body: JSON.stringify({ error: 'Customer not found' })
                };
              }

              return {
                statusCode: 200,
                headers,
                body: JSON.stringify(result.Item)
              };
            } else {
              const result = await docClient.send(new ScanCommand({
                TableName: 'Customers110420251101'
              }));

              return {
                statusCode: 200,
                headers,
                body: JSON.stringify(result.Items || [])
              };
            }
          } catch (error) {
            console.error('Error:', error);
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const updateCustomerFunction = new lambda.Function(this, 'UpdateCustomerFunction110420251101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      layers: [dependenciesLayer],
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, UpdateCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          if (event.httpMethod === 'OPTIONS') {
            return { statusCode: 200, headers };
          }

          try {
            const customerId = event.pathParameters.id;
            const body = JSON.parse(event.body);
            const { name, email, phone, address } = body;

            if (!name || !email || !phone || !address) {
              return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'Missing required fields' })
              };
            }

            const result = await docClient.send(new UpdateCommand({
              TableName: 'Customers110420251101',
              Key: { customerId },
              UpdateExpression: 'SET #name = :name, email = :email, phone = :phone, address = :address, updatedAt = :updatedAt',
              ExpressionAttributeNames: {
                '#name': 'name'
              },
              ExpressionAttributeValues: {
                ':name': name,
                ':email': email,
                ':phone': phone,
                ':address': address,
                ':updatedAt': new Date().toISOString()
              },
              ConditionExpression: 'attribute_exists(customerId)',
              ReturnValues: 'ALL_NEW'
            }));

            return {
              statusCode: 200,
              headers,
              body: JSON.stringify(result.Attributes)
            };
          } catch (error) {
            console.error('Error:', error);
            if (error.name === 'ConditionalCheckFailedException') {
              return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Customer not found' })
              };
            }
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const deleteCustomerFunction = new lambda.Function(this, 'DeleteCustomerFunction110420251101', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      layers: [dependenciesLayer],
      code: lambda.Code.fromInline(`
        const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
        const { DynamoDBDocumentClient, DeleteCommand } = require('@aws-sdk/lib-dynamodb');

        const client = new DynamoDBClient({});
        const docClient = DynamoDBDocumentClient.from(client);

        exports.handler = async (event) => {
          const headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'OPTIONS,POST,GET,PUT,DELETE'
          };

          if (event.httpMethod === 'OPTIONS') {
            return { statusCode: 200, headers };
          }

          try {
            const customerId = event.pathParameters.id;

            await docClient.send(new DeleteCommand({
              TableName: 'Customers110420251101',
              Key: { customerId },
              ConditionExpression: 'attribute_exists(customerId)'
            }));

            return {
              statusCode: 204,
              headers
            };
          } catch (error) {
            console.error('Error:', error);
            if (error.name === 'ConditionalCheckFailedException') {
              return {
                statusCode: 404,
                headers,
                body: JSON.stringify({ error: 'Customer not found' })
              };
            }
            return {
              statusCode: 500,
              headers,
              body: JSON.stringify({ error: 'Internal server error' })
            };
          }
        };
      `),
      role: lambdaRole,
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    // API Gateway
    const api = new apigateway.RestApi(this, 'CustomerApi110420251101', {
      restApiName: 'Customer Management API 110420251101',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    const customers = api.root.addResource('customers');
    const customer = customers.addResource('{id}');

    customers.addMethod('POST', new apigateway.LambdaIntegration(createCustomerFunction));
    customers.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFunction));
    customer.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFunction));
    customer.addMethod('PUT', new apigateway.LambdaIntegration(updateCustomerFunction));
    customer.addMethod('DELETE', new apigateway.LambdaIntegration(deleteCustomerFunction));

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Customer Management API URL',
    });
  }
}
