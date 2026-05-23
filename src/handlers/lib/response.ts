import { APIGatewayProxyResult } from "aws-lambda";

export const ok = (data: any) => ({
  statusCode: 200,

  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  },

  body: JSON.stringify(data),
});

export const badRequest = (message: string) => ({
  statusCode: 400,

  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  },

  body: JSON.stringify({
    message,
  }),
});

export const unauthorized = (message: string) => ({
  statusCode: 401,

  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  },

  body: JSON.stringify({
    message,
  }),
});

export const notFound = (message: string) => ({
  statusCode: 404,

  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  },

  body: JSON.stringify({
    message,
  }),
});

export const internalError = (message = "Error interno") => ({
  statusCode: 500,

  headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "*",
  },

  body: JSON.stringify({
    message,
  }),
});
