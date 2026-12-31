import { Button } from "@noisekun/ui/components/button";

import { VolumeControllerSlider } from "~/components/ui/volume-controller-slider";
import { VolumeLevelIcon } from "~/components/ui/volume-level-icon";
import { useGlobalVolumeStore } from "~/stores/global-volume-store";

const MAX_VALUE = 1000;

export function GlobalVolumeController() {
  const globalVolume = useGlobalVolumeStore((state) => state.globalVolume);
  const toggleMuted = useGlobalVolumeStore((state) => state.toggleMuted);

  const setGlobalVolume = useGlobalVolumeStore(
    (state) => state.setGlobalVolume
  );

  return (
    <div className="group/volume flex items-center gap-2">
      <div className="group relative hidden h-max w-28 items-center md:group-focus-within/volume:flex md:group-hover/volume:flex">
        <VolumeControllerSlider
          handleVolume={(value) => setGlobalVolume(value / MAX_VALUE)}
          label="Global volume"
          maxValue={MAX_VALUE}
          minValue={0}
          rangeValue={Math.round(globalVolume * MAX_VALUE)}
          title={`Global volume in ${Number(globalVolume * 100).toFixed(1)}%`}
        />
      </div>
      <Button
        data-umami-event="Mute/Unmute global volume"
        onClick={toggleMuted}
        size="icon-pill"
        title="Enable/disable sound"
        variant="ghost"
      >
        <VolumeLevelIcon volume={globalVolume} />
      </Button>
    </div>
  );
}
