import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import DokuState from "@/components/doku/DokuState";
import SEO from "@/components/common/SEO";

const NotFound = () => {
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  // The first entry of a visit has nothing to go back to.
  const canGoBack = key !== "default";

  return (
    <>
      <SEO title="Page not found - DaemonDoc" />
      <div className="bg-background text-foreground relative flex min-h-screen flex-col overflow-hidden px-6 py-6 font-sans">
        <div className="pointer-events-none absolute top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl dark:bg-blue-950/60" />

        <Link
          to="/home"
          className="relative flex items-center gap-2 self-start text-lg font-black tracking-tight"
        >
          <img src="/mascot-bust.png" alt="" className="h-8 w-auto" />
          DaemonDoc
        </Link>

        <main className="relative flex flex-1 flex-col items-center justify-center">
          <h1 className="sr-only">Error 404: page not found</h1>
          <p
            aria-hidden="true"
            className="text-foreground/10 mb-2 text-[7rem] leading-none font-black tracking-tighter sm:text-[11rem]"
          >
            404
          </p>
          <DokuState
            pose="oops"
            size="w-36"
            className="-mt-2"
            title="This page doesn't exist"
            description="The link may be old, or the address may have a typo."
            detail={pathname}
            action={{ label: "Go to repositories", to: "/home" }}
            secondaryAction={
              canGoBack
                ? { label: "Go back", onClick: () => navigate(-1) }
                : undefined
            }
          />
        </main>
      </div>
    </>
  );
};

export default NotFound;
