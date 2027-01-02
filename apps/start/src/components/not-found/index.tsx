import { Link } from "@tanstack/react-router";

import { useMessages } from "~/hooks/use-locale";

export function NotFound() {
  const messages = useMessages();

  return (
    <main className="text-foreground flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-semibold">{messages.notFound.title}</h1>
      <Link className="underline underline-offset-4" to="/">
        {messages.notFound.goHome}
      </Link>
    </main>
  );
}
