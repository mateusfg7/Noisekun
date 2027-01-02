import { Button } from "@noisekun/ui/components/button";

import { VolumeControllerSlider } from "~/components/ui/volume-controller-slider";
import { VolumeLevelIcon } from "~/components/ui/volume-level-icon";
import { useLocale, useMessages } from "~/hooks/use-locale";
import { formatPercent } from "~/i18n";
import { useGlobalVolumeStore } from "~/stores/global-volume-store";

const MAX_VALUE = 1000;

export function GlobalVolumeController() {
  const locale = useLocale();
  const messages = useMessages();
  const globalVolume = useGlobalVolumeStore((state) => state.globalVolume);
  const toggleMuted = useGlobalVolumeStore((state) => state.toggleMuted);

  const setGlobalVolume = useGlobalVolumeStore(
    (state) => state.setGlobalVolume
  );

  return (
    <div className="group/volume flex items-center gap-2">
      <div className="group transition-reveal relative hidden h-max w-28 origin-right items-center opacity-0 motion-safe:scale-97 md:group-focus-within/volume:flex md:group-focus-within/volume:scale-100 md:group-focus-within/volume:opacity-100 md:group-hover/volume:flex md:group-hover/volume:scale-100 md:group-hover/volume:opacity-100 md:group-focus-within/volume:starting:opacity-0 md:group-hover/volume:starting:opacity-0 md:group-focus-within/volume:motion-safe:starting:scale-97 md:group-hover/volume:motion-safe:starting:scale-97">
        <VolumeControllerSlider
          handleVolume={(value) => {
            setGlobalVolume(value / MAX_VALUE);
          }}
          label={messages.volume.global}
          maxValue={MAX_VALUE}
          minValue={0}
          rangeValue={Math.round(globalVolume * MAX_VALUE)}
          title={messages.volume.globalLevel(
            formatPercent(locale, globalVolume)
          )}
        />
      </div>
      <Button
        data-umami-event="Mute/Unmute global volume"
        onClick={toggleMuted}
        size="icon-pill"
        title={messages.volume.toggle}
        variant="ghost"
      >
        <VolumeLevelIcon volume={globalVolume} />
      </Button>
    </div>
  );
}
