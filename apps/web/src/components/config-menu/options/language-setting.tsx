import { Field, FieldTitle } from "@noisekun/ui/components/field";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@noisekun/ui/components/toggle-group";
import { cn } from "@noisekun/ui/lib/utils";

import { useMessages } from "~/hooks/use-locale";
import { locales } from "~/i18n";
import type { Locale } from "~/i18n";

type Props = {
  onChange: (locale: Locale) => void;
  value: Locale;
  wasChanged: boolean;
};

export function LanguageSetting({ onChange, value, wasChanged }: Props) {
  const messages = useMessages();

  return (
    <Field orientation="horizontal">
      <span
        aria-hidden="true"
        className={cn(
          "bg-foreground size-1.5 shrink-0 rounded-full opacity-0 transition-opacity",
          wasChanged && "opacity-100"
        )}
      />
      <FieldTitle className="flex-1">{messages.settings.language}</FieldTitle>
      <ToggleGroup
        aria-label={messages.settings.language}
        onValueChange={([id]) => {
          // Empty when the current language is pressed again.
          const picked = locales.find((locale) => locale.id === id);

          if (picked) {
            onChange(picked.id);
          }
        }}
        value={[value]}
      >
        {locales.map(({ id, name }) => (
          <ToggleGroupItem
            className="h-11 sm:h-9"
            data-umami-event={`Select ${id} language`}
            key={id}
            lang={id}
            value={id}
          >
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Field>
  );
}
