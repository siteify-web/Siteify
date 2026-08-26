export function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escape "</script" breakouts and U+2028/2029 so embedded JSON can never
  // terminate the script block early (JSON injection hardening).
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}