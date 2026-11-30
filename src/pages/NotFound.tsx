import { useEffect } from "react";
import { LinkButton } from "../components/ui";

export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div className="container-content py-20">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">That page is not here</h1>
        <p className="mt-3 text-sm leading-6 text-ink-mute">
          The link may be old, or the page has not been built yet. Start from the assessment or go
          back home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <LinkButton to="/">Go home</LinkButton>
          <LinkButton to="/assessment" variant="secondary">
            Start the assessment
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
