import { CfnOutput, Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import * as path from "node:path";
import { Runtime } from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import * as apigw from "aws-cdk-lib/aws-apigateway";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";

export class MinimalFsStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const table = new dynamodb.Table(this, "TodosTable", {
      partitionKey: { name: "id", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: this.node.tryGetContext("removalPolicy") ?? undefined,
    });

    const handler = new NodejsFunction(this, "TodosHandler", {
      entry: path.join(__dirname, "../lambda/handlers/todos.ts"),
      runtime: Runtime.NODEJS_18_X,
      environment: {
        TABLE_NAME: table.tableName,
      },
      bundling: {
        externalModules: ["aws-sdk"],
        format: "esm",
      },
    });

    table.grantReadWriteData(handler);

    const api = new apigw.RestApi(this, "MinimalFsApi", {
      restApiName: "MinimalFsApi",
      defaultCorsPreflightOptions: {
        allowHeaders: apigw.Cors.DEFAULT_HEADERS,
        allowMethods: apigw.Cors.ALL_METHODS,
        allowOrigins: apigw.Cors.ALL_ORIGINS,
      },
    });

    const integration = new apigw.LambdaIntegration(handler);
    const todos = api.root.addResource("todos");
    todos.addMethod("GET", integration);
    todos.addMethod("POST", integration);

    new CfnOutput(this, "ApiUrl", {
      value: api.url,
      exportName: "MinimalFsApiUrl",
    });
  }
}
