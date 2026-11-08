import { createHash, sign, type KeyLike } from "node:crypto";
export interface ArtifactStore {
  put(input: {
    key: string;
    bytes: Uint8Array;
    contentType: string;
  }): Promise<{ uri: string }>;
}
export function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}
export function signArtifactDigest(
  digest: string,
  privateKey: KeyLike,
): string {
  return sign(null, Buffer.from(digest, "hex"), privateKey).toString(
    "base64url",
  );
}
