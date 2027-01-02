import {
  Volume1Icon,
  Volume2Icon,
  VolumeIcon,
  VolumeXIcon,
} from "lucide-react";

export function VolumeLevelIcon({ volume }: { volume: number }) {
  if (volume === 0) {
    return <VolumeXIcon />;
  }

  if (volume < 0.25) {
    return <VolumeIcon />;
  }

  if (volume < 0.5) {
    return <Volume1Icon />;
  }

  return <Volume2Icon />;
}
