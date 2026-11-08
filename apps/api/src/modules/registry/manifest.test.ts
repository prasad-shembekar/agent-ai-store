import { describe, expect, it } from "vitest";
import { agentManifestSchema } from "./manifest.js";

const validManifest = {
  manifestVersion: "1.0",
  id: "sample-agent",
  name: "Sample Agent",
  description: "An agent manifest used for contract validation tests.",
  version: "1.2.3",
  entrypoint: "src/index.ts",
  runtime: "either",
  capabilities: ["text:generate", "documents:read"],
  permissions: [
    {
      capability: "text:generate",
      scope: "current-run",
      reason: "Generate requested text",
    },
    {
      capability: "documents:read",
      scope: "selected-documents",
      reason: "Read documents selected by the user",
    },
  ],
  resourceLimits: { timeoutSeconds: 120, maxMemoryMb: 512, maxToolCalls: 12 },
};

describe("agent manifest schema", () => {
  it("accepts a valid declarative manifest", () => {
    expect(agentManifestSchema.safeParse(validManifest).success).toBe(true);
  });
  it("rejects undeclared capabilities in permissions", () => {
    const candidate = {
      ...validManifest,
      permissions: [
        { capability: "filesystem:write", scope: "*", reason: "write" },
      ],
    };
    expect(agentManifestSchema.safeParse(candidate).success).toBe(false);
  });
  it("rejects path traversal entrypoints", () => {
    expect(
      agentManifestSchema.safeParse({
        ...validManifest,
        entrypoint: "../secrets",
      }).success,
    ).toBe(false);
  });
  it("rejects duplicate capability declarations", () => {
    expect(
      agentManifestSchema.safeParse({
        ...validManifest,
        capabilities: ["text:generate", "text:generate"],
      }).success,
    ).toBe(false);
  });
  it("rejects unknown manifest properties", () => {
    expect(
      agentManifestSchema.safeParse({
        ...validManifest,
        publisherSecret: "never-in-manifest",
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
});
