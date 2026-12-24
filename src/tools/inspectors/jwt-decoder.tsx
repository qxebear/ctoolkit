import { useEffect, useMemo, useRef, useState } from "react";
import { TextArea, TextField } from "@/components/fields";
import { CopyButton } from "@/components/copy-button";
import { Icon } from "@/components/icon";
import { Surface } from "@/components/surface";

const SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkJlYXIiLCJpYXQiOjE1MTYyMzkwMjJ9.dQw4w9WgXcQ-rDoTn3EYCVMH6JctVjTQklWtV7C6ZHY";

function base64UrlDecode(input: string): string {
  const padded = input
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(input.length + ((4 - (input.length % 4)) % 4), "=");
  return decodeURIComponent(escape(atob(padded)));
}

function prettyJson(raw: string): { text: string; error: string | null } {
  try {
    return { text: JSON.stringify(JSON.parse(raw), null, 2), error: null };
  } catch {
    return { text: raw, error: "Could not parse as JSON" };
  }
}

const HMAC_ALGOS: Record<string, string> = {
  HS256: "SHA-256",
  HS384: "SHA-384",
  HS512: "SHA-512",
};

export function JwtDecoder(): React.JSX.Element {
  const [token, setToken] = useState(SAMPLE);
  const [secret, setSecret] = useState("");
  // Only the outcome of an async verification is stored in state, tagged with the
  // input key it belongs to — the displayed status is derived during render so the
  // effect never needs to set an "idle"/"checking" state synchronously.
  const [asyncResult, setAsyncResult] = useState<{
    key: string;
    status: "valid" | "invalid" | "unsupported";
  } | null>(null);
  const requestRef = useRef(0);

  const parts = useMemo(() => {
    const segments = token.trim().split(".");
    if (segments.length !== 3) return null;
    try {
      const header = prettyJson(base64UrlDecode(segments[0]));
      const payload = prettyJson(base64UrlDecode(segments[1]));
      const alg = (JSON.parse(base64UrlDecode(segments[0])) as { alg?: string })
        .alg;
      return { header, payload, signature: segments[2], raw: segments, alg };
    } catch {
      return null;
    }
  }, [token]);

  const algName = parts?.alg ? HMAC_ALGOS[parts.alg] : undefined;
  const verifyKey =
    parts && secret.trim()
      ? `${parts.raw[0]}.${parts.raw[1]}.${parts.raw[2]}::${secret}`
      : null;

  useEffect(() => {
    if (!verifyKey || !algName || !parts) return;
    const resultKey = verifyKey;
    const requestId = ++requestRef.current;
    async function verify(): Promise<void> {
      try {
        const key = await crypto.subtle.importKey(
          "raw",
          new TextEncoder().encode(secret),
          { name: "HMAC", hash: algName },
          false,
          ["sign"],
        );
        const data = new TextEncoder().encode(
          `${parts!.raw[0]}.${parts!.raw[1]}`,
        );
        const sig = await crypto.subtle.sign("HMAC", key, data);
        const expected = btoa(String.fromCharCode(...new Uint8Array(sig)))
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");
        if (requestRef.current === requestId)
          setAsyncResult({
            key: resultKey,
            status: expected === parts!.signature ? "valid" : "invalid",
          });
      } catch {
        if (requestRef.current === requestId)
          setAsyncResult({ key: resultKey, status: "unsupported" });
      }
    }
    void verify();
  }, [verifyKey, algName, parts, secret]);

  const verifyStatus:
    | "idle"
    | "valid"
    | "invalid"
    | "unsupported"
    | "checking" = !verifyKey
    ? "idle"
    : !algName
      ? "unsupported"
      : asyncResult?.key === verifyKey
        ? asyncResult.status
        : "checking";

  const exp = useMemo(() => {
    if (!parts?.payload.text) return null;
    try {
      const obj = JSON.parse(parts.payload.text) as {
        exp?: number;
        iat?: number;
      };
      return obj;
    } catch {
      return null;
    }
  }, [parts]);

  return (
    <div className="flex flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-on-surface-variant text-sm font-medium">JWT</span>
        <TextArea
          rows={4}
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
      </label>

      {!parts ? (
        <div className="border-error/40 bg-error-container/40 text-on-error-container flex items-start gap-2 rounded-md border p-4 text-sm">
          <Icon name="error" size={20} className="mt-0.5 shrink-0" />
          <span>
            That doesn't look like a valid JWT (expected three dot-separated
            parts).
          </span>
        </div>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant text-sm font-medium">
                  Header
                </span>
                <CopyButton getText={() => parts.header.text} />
              </div>
              <TextArea readOnly rows={8} value={parts.header.text} />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant text-sm font-medium">
                  Payload
                </span>
                <CopyButton getText={() => parts.payload.text} />
              </div>
              <TextArea readOnly rows={8} value={parts.payload.text} />
            </div>
          </div>

          {exp?.exp ? (
            <Surface
              tone="low"
              className="border-outline-variant border p-4 text-sm"
            >
              <span className="text-on-surface-variant">Expires: </span>
              <span
                className={
                  new Date(exp.exp * 1000) < new Date()
                    ? "text-error font-medium"
                    : "text-on-surface"
                }
              >
                {new Date(exp.exp * 1000).toLocaleString()}
                {new Date(exp.exp * 1000) < new Date() ? " (expired)" : ""}
              </span>
            </Surface>
          ) : null}

          <div className="flex flex-col gap-2">
            <span className="text-on-surface-variant text-sm font-medium">
              Verify signature (HMAC only — HS256/384/512)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <TextField
                className="min-w-56 flex-1"
                type="password"
                placeholder="Secret key"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
              />
              {verifyStatus === "valid" ? (
                <span className="text-primary flex items-center gap-1 text-sm">
                  <Icon name="check_circle" size={18} />
                  Signature valid
                </span>
              ) : null}
              {verifyStatus === "invalid" ? (
                <span className="text-error flex items-center gap-1 text-sm">
                  <Icon name="cancel" size={18} />
                  Signature invalid
                </span>
              ) : null}
              {verifyStatus === "unsupported" ? (
                <span className="text-on-surface-variant text-sm">
                  Only HMAC algorithms (HS256/384/512) can be verified
                  client-side without a public key
                </span>
              ) : null}
              {verifyStatus === "checking" ? (
                <span className="text-on-surface-variant text-sm">
                  Checking…
                </span>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
