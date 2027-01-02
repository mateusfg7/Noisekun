import { Button } from "@noisekun/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@noisekun/ui/components/dropdown-menu";
import { useIsPhone } from "@noisekun/ui/hooks/use-is-phone";
import { ListMusicIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

import { useIsClient } from "~/hooks/use-is-client";
import { useMessages } from "~/hooks/use-locale";
import { useComboStore } from "~/stores/combo-store";
import { useSoundsStateStore } from "~/stores/sounds-state-store";
import { useThemeStore } from "~/stores/theme-store";

import { ComboDrawer } from "./combo-drawer";

export function ComboList() {
  const isPhone = useIsPhone();
  const messages = useMessages();

  const setTheme = useThemeStore((set) => set.setTheme);
  const sounds = useSoundsStateStore((state) => state.sounds);
  const bulkUpdateSounds = useSoundsStateStore((state) => state.bulkUpdate);
  const combos = useComboStore((state) => state.combos);
  const deleteCombo = useComboStore((state) => state.deleteCombo);

  // Combos are persisted in localStorage, so the server always renders the
  // list as empty; keep it that way until hydration finishes.
  const isClient = useIsClient();
  const isEmpty = !isClient || combos.length === 0;

  // A combo is playing when exactly its sounds are on. Volumes don't count, as
  // they can be adjusted while it plays. Combos can share the same sounds, so
  // the last one picked wins.
  const [lastPickedId, setLastPickedId] = useState<string | null>(null);

  const activeSoundIds = new Set(
    sounds.flatMap((sound) => (sound.active ? [sound.id] : []))
  );

  const matchingIds = combos.flatMap((combo) =>
    activeSoundIds.size > 0 &&
    combo.sounds.length === activeSoundIds.size &&
    combo.sounds.every((sound) => activeSoundIds.has(sound.id))
      ? [combo.id]
      : []
  );

  const playingId =
    matchingIds.find((id) => id === lastPickedId) ?? matchingIds[0] ?? null;

  function updateCombo(id: string) {
    const combo = combos.find((item) => item.id === id);

    if (!combo) {
      return;
    }

    const comboSounds = combo.sounds;

    const activeSoundsIds = new Set(comboSounds.map((sound) => sound.id));

    const disabledSounds = sounds.flatMap((sound) =>
      activeSoundsIds.has(sound.id) ? [] : [{ ...sound, active: false }]
    );

    bulkUpdateSounds([...disabledSounds, ...comboSounds]);
    setTheme(combo.theme);
  }

  function toggleCombo(id: string) {
    if (id === playingId) {
      bulkUpdateSounds(sounds.map((sound) => ({ ...sound, active: false })));

      return;
    }

    setLastPickedId(id);
    updateCombo(id);
  }

  if (isPhone) {
    return (
      <ComboDrawer
        combos={combos}
        isEmpty={isEmpty}
        onDelete={deleteCombo}
        onToggle={toggleCombo}
        playingId={playingId}
      />
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-testid="combo-list"
        disabled={isEmpty}
        render={
          <Button
            data-umami-event="Open combo list"
            size="icon-pill"
            title={messages.combos.toggle}
            variant="ghost"
          />
        }
      >
        <ListMusicIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52"
        data-testid="combo-list-modal"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>{messages.combos.title}</DropdownMenuLabel>
          {combos.map((combo) => (
            <DropdownMenuItem
              data-umami-event="Select combo"
              key={combo.id}
              onClick={() => {
                updateCombo(combo.id);
              }}
            >
              <span className="truncate font-semibold">{combo.name}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Trash2Icon />
            {messages.combos.deleteMenu}
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent className="w-52">
            <DropdownMenuGroup>
              {combos.map((combo) => (
                <DropdownMenuItem
                  closeOnClick={false}
                  data-testid={`${combo.id}_delete_button`}
                  data-umami-event="Delete combo"
                  key={combo.id}
                  onClick={() => {
                    deleteCombo(combo.id);
                  }}
                  variant="destructive"
                >
                  <Trash2Icon />
                  <span className="truncate">{combo.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
