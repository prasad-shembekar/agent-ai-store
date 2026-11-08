import { describe, expect, it } from "vitest";
import { agentManifestSchema, executionRequestSchema } from "./index.js";

const validManifest = {
  manifestVersion: "1.0",
  id: "sample-agent",
  name: "Sample Agent",
  description: "A sample agent used to validate the package contract.",
  version: "1.0.0",
  entrypoint: "src/index.ts",
  runtime: "either",
  capabilities: ["text:generate"],
  permissions: [
    {
      capability: "text:generate",
      scope: "execution",
      reason: "Generate the requested response",
    },
  ],
  resourceLimits: { timeoutSeconds: 120, maxMemoryMb: 512, maxToolCalls: 10 },
};

describe("agent package contracts", () => {
  it("accepts a valid manifest", () => {
    expect(agentManifestSchema.safeParse(validManifest).success).toBe(true);
  });
  it("rejects unknown fields", () => {
    expect(
      agentManifestSchema.safeParse({
        ...validManifest,
        publisherSecret: "invalid",
      }).success,
    ).toBe(false);
  });
  it("rejects excessive execution budgets", () => {
    expect(
      agentManifestSchema.safeParse({
        ...validManifest,
        resourceLimits: {
          ...validManifest.resourceLimits,
          timeoutSeconds: 99999,
        },
      }).success,
    ).toBe(false);
  });
  it("requires version and installation context", () => {
    expect(
      executionRequestSchema.safeParse({
        agentId: "sample-agent",
        version: "1.0.0",
        installationId: "install-1",
        input: {},
      }).success,
    ).toBe(true);
    expect(
      executionRequestSchema.safeParse({ agentId: "sample-agent", input: {} })
        .success,
    ).toBe(false);
  });
});
