
import { withLambda } from "@netlify/aws-lambda-compat";
import serverless from "serverless-http";

import app from "../../backend/server.js";

const handler = serverless(app, {
  request: (req) => {
    if (Buffer.isBuffer(req.body)) {
      try {
        req.body = JSON.parse(req.body.toString("utf8"));
      } catch (error) {
        console.error("Request body parsing failed:", error);
      }
    }
  },
});

export default withLambda(handler);
