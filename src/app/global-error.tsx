"use client";

const FACE_CSS = `
  .err-face{display:block;width:12em;height:auto;max-width:100%}
  .err-face__eyes,.err-face__eye-lid,.err-face__mouth-left,.err-face__mouth-right,.err-face__nose,.err-face__pupil{animation:err-eyes 1s .3s cubic-bezier(.65,0,.35,1) forwards}
  .err-face__eye-lid,.err-face__pupil{animation-duration:4s;animation-delay:1.3s;animation-iteration-count:infinite}
  .err-face__eye-lid{animation-name:err-eye-lid}
  .err-face__mouth-left,.err-face__mouth-right{animation-timing-function:cubic-bezier(.33,1,.68,1)}
  .err-face__mouth-left{animation-name:err-mouth-left}
  .err-face__mouth-right{animation-name:err-mouth-right}
  .err-face__nose{animation-name:err-nose}
  .err-face__pupil{animation-name:err-pupil}
  @keyframes err-eye-lid{from,40%,45%,to{transform:translateY(0)}42.5%{transform:translateY(17.5px)}}
  @keyframes err-eyes{from{transform:translateY(112.5px)}to{transform:translateY(15px)}}
  @keyframes err-pupil{from,37.5%,40%,45%,87.5%,to{stroke-dashoffset:0;transform:translate(0,0)}12.5%,25%,62.5%,75%{stroke-dashoffset:0;transform:translate(-35px,0)}42.5%{stroke-dashoffset:35;transform:translate(0,17.5px)}}
  @keyframes err-mouth-left{from,50%{stroke-dashoffset:-102}to{stroke-dashoffset:0}}
  @keyframes err-mouth-right{from,50%{stroke-dashoffset:102}to{stroke-dashoffset:0}}
  @keyframes err-nose{from{transform:translate(0,0)}to{transform:translate(0,22.5px)}}
  @media (prefers-reduced-motion:reduce){.err-face__eyes,.err-face__eye-lid,.err-face__mouth-left,.err-face__mouth-right,.err-face__nose,.err-face__pupil{animation:none}}
`;

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <style dangerouslySetInnerHTML={{ __html: FACE_CSS }} />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0a0a0a",
          color: "#f4f1ec",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ display: "grid", placeItems: "center" }}>
          <div style={{ color: "#f4f1ec" }}>
            <svg className="err-face" viewBox="0 0 320 380" role="img" aria-label="خطا">
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="25"
              >
                <g className="err-face__eyes" transform="translate(0, 112.5)">
                  <g transform="translate(15, 0)">
                    <polyline className="err-face__eye-lid" points="37,0 0,120 75,120" />
                    <polyline className="err-face__pupil" points="55,120 55,155" strokeDasharray="35 35" />
                  </g>
                  <g transform="translate(230, 0)">
                    <polyline className="err-face__eye-lid" points="37,0 0,120 75,120" />
                    <polyline className="err-face__pupil" points="55,120 55,155" strokeDasharray="35 35" />
                  </g>
                </g>
                <rect className="err-face__nose" rx="4" ry="4" x="132.5" y="112.5" width="55" height="155" />
                <g strokeDasharray="102 102" transform="translate(65, 334)">
                  <path className="err-face__mouth-left" d="M 0 30 C 0 30 40 0 95 0" strokeDashoffset="-102" />
                  <path className="err-face__mouth-right" d="M 95 0 C 150 0 190 30 190 30" strokeDashoffset="102" />
                </g>
              </g>
            </svg>
          </div>
          <p style={{ opacity: 0.6, letterSpacing: "0.2em", fontSize: "0.8rem" }}>۵۰۰</p>
          <h1 style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", margin: "1rem 0 0.5rem" }}>
            یک‌جایی از خط افتاد.
          </h1>
          <p style={{ opacity: 0.7, maxWidth: "28rem", margin: "0 auto" }}>
            تقصیر خودمان است، نه تو. یک بار دیگر امتحان کن.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: "2rem",
              padding: "0.9rem 1.8rem",
              border: "2px solid #d4ff00",
              background: "#d4ff00",
              color: "#0a0a0a",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            دوباره تلاش کن
          </button>
        </div>
      </body>
    </html>
  );
}