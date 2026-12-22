"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import type { Locale, UiLabels } from "@/lib/types";
import type { CommandMenuDialogProps } from "./command-menu-dialog";

const CommandMenuDialog = dynamic(() =>
  import("./command-menu-dialog").then((mod) => mod.CommandMenuDialog)
);

type Props = Pick<CommandMenuDialogProps, "links" | "email"> & {
  locale: Locale;
  ui: UiLabels;
};

export const CommandMenu = ({ links, email, locale, ui }: Props) => {
  const [open, setOpen] = React.useState<boolean | null>(null);
  const [isMac, setIsMac] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  React.useEffect(() => {
    setIsMac(window.navigator.userAgent.includes("Mac"));

    const down = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ((key === "j" || key === "k") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const switchHref = locale === "en" ? "/zh" : "/";

  return (
    <>
      <p className="fixed bottom-0 left-0 right-0 hidden bg-gradient-to-t from-background to-transparent p-1 pt-6 text-center text-sm text-muted-foreground xl:block print:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <span>{ui.commandHintPrefix}</span>
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 text-[10px] font-medium text-foreground">
            <span className="text-xs">{isMac ? "⌘" : "Ctrl"}</span>+J
          </kbd>
          <span>/</span>
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 text-[10px] font-medium text-foreground">
            <span className="text-xs">{isMac ? "⌘" : "Ctrl"}</span>+K
          </kbd>
          <span>{ui.commandHintSuffix}</span>
        </button>
      </p>
      {open !== null && (
        <CommandMenuDialog
          links={links}
          email={email}
          switchHref={switchHref}
          ui={ui}
          open={open}
          setOpen={setOpen}
        />
      )}
    </>
  );
};
