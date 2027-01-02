import type { ComponentProps } from "react";

import { useMessages } from "~/hooks/use-locale";

const FooterLink = ({ children, ...props }: ComponentProps<"a">) => (
  <a
    className="hover:text-foreground py-1 underline-offset-4 transition-colors hover:underline"
    rel="noreferrer"
    target="_blank"
    {...props}
  >
    {children}
  </a>
);

const Separator = () => <span aria-hidden="true">·</span>;

export function Footer() {
  const messages = useMessages();

  return (
    <footer className="text-foreground/70 mx-auto flex flex-col items-center gap-2 p-4 text-center text-sm">
      <p className="text-balance">{messages.footer.tagline}</p>
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>
          {messages.footer.by}{" "}
          <FooterLink
            data-umami-event="Author Link"
            href="https://github.com/mateusfg7"
          >
            mateusfg7
          </FooterLink>
        </span>
        <Separator />
        <FooterLink
          data-umami-event="Repository Link"
          href="https://github.com/mateusfg7/Noisekun"
        >
          {messages.footer.source}
        </FooterLink>
        <Separator />
        <FooterLink
          data-umami-event="Credits Link"
          href="https://github.com/mateusfg7/Noisekun/?tab=readme-ov-file#%EF%B8%8F-credits"
        >
          {messages.footer.credits}
        </FooterLink>
        <Separator />
        <FooterLink
          data-umami-event="License Link"
          href="https://github.com/mateusfg7/Noisekun/blob/master/LICENSE"
        >
          {messages.footer.license}
        </FooterLink>
      </p>
    </footer>
  );
}
