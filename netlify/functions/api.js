
import { withLambda } from "@netlify/aws-lambda-compat";
import serverless from "serverless-http";
import app from "../../backend/server.js";

const handler = serverless(app);

export default withLambda(handler);
