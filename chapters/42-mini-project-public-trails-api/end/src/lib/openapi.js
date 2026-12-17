import { LEVELS, REGIONS } from "@/lib/trails";

const query = (name, description, schema) => ({ name, in: "query", description, schema });
const slug = { name: "slug", in: "path", required: true, schema: { type: "string" } };

// The answers that every endpoint can give
const gate = {
  401: { description: "A missing or invalid key" },
  429: { description: "Over the limit of the key" },
};

// The description of the api, for tools
export const spec = {
  openapi: "3.1.0",
  info: { title: "Trailhead API", version: "1.0.0" },
  servers: [{ url: "/api/v1" }],
  components: {
    securitySchemes: { ApiKey: { type: "apiKey", in: "header", name: "x-api-key" } },
  },
  security: [{ ApiKey: [] }],
  paths: {
    "/trails": {
      get: {
        summary: "List the trails",
        parameters: [
          query("region", "Only this region", { enum: REGIONS }),
          query("level", "Only this level", { enum: LEVELS }),
          query("page", "The page, from 1", { type: "integer", minimum: 1 }),
          query("limit", "Trails per page", { type: "integer", maximum: 50 }),
        ],
        responses: {
          200: { description: "A page of trails" },
          400: { description: "A wrong filter" },
          ...gate,
        },
      },
    },
    "/trails/{slug}": {
      get: {
        summary: "One trail",
        parameters: [slug],
        responses: {
          200: { description: "The trail" },
          404: { description: "No such trail" },
          ...gate,
        },
      },
    },
    "/trails/{slug}/reviews": {
      get: {
        summary: "The reviews of a trail",
        parameters: [slug],
        responses: { 200: { description: "The newest reviews" }, ...gate },
      },
      post: {
        summary: "Write a review, as a client",
        parameters: [slug],
        responses: {
          201: { description: "Created" },
          400: { description: "A bad body" },
          404: { description: "No such trail" },
          ...gate,
        },
      },
    },
  },
};
