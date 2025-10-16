#!/usr/bin/env node
import { App, StackProps } from "aws-cdk-lib";
import { MinimalFsStack } from "../lib/stack.js";

const app = new App();
const stackProps: StackProps = {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
};

new MinimalFsStack(app, "MinimalFsStack", stackProps);
