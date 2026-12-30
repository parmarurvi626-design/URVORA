
const { withLambda } = require("@netlify/aws-lambda-compat");
const serverless = require("serverless-http");
const app = require("../../backend/server");

const handler = serverless(app);

exports.default = withLambda(handler);
