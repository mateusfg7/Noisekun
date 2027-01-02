import { AirPlaneIcon } from "./icons/air-plane";
import { BirdsTreeIcon } from "./icons/birds-tree";
import { BoatIcon } from "./icons/boat";
import { BrownNoiseIcon } from "./icons/brown-noise";
import { CaveIcon } from "./icons/cave";
import { CoffeeIcon } from "./icons/coffee";
import { DropsIcon } from "./icons/drops";
import { FireIcon } from "./icons/fire";
import { LeavesIcon } from "./icons/leaves";
import { NightIcon } from "./icons/night";
import { PinkNoiseIcon } from "./icons/pink-noise";
import { PlaygroundIcon } from "./icons/playground";
import { RainIcon } from "./icons/rain";
import { RainOnTentIcon } from "./icons/rain-on-tent";
import { StormIcon } from "./icons/storm";
import { StreamWaterIcon } from "./icons/stream-water";
import { TrainIcon } from "./icons/train";
import { UnderwaterIcon } from "./icons/underwater";
import { WashingMachineIcon } from "./icons/washing-machine";
import { WaterfallIcon } from "./icons/waterfall";
import { WavesIcon } from "./icons/waves";
import { WhiteNoiseIcon } from "./icons/white-noise";
import { WindIcon } from "./icons/wind";

export const sounds = [
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/rain.ogg",
    },
    icon: RainIcon,
    id: "rain",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/storm.ogg",
    },
    icon: StormIcon,
    id: "storm",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/drops.ogg",
    },
    icon: DropsIcon,
    id: "drops",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/wind.ogg",
    },
    icon: WindIcon,
    id: "wind",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/waves.ogg",
    },
    icon: WavesIcon,
    id: "waves",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/underwater.ogg",
    },
    icon: UnderwaterIcon,
    id: "underwater",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/stream-water.ogg",
    },
    icon: StreamWaterIcon,
    id: "stream-water",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/waterfall.ogg",
    },
    icon: WaterfallIcon,
    id: "waterfall",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/birds-tree.ogg",
    },
    icon: BirdsTreeIcon,
    id: "birds-tree",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/leaves.ogg",
    },
    icon: LeavesIcon,
    id: "leaves",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/fire.ogg",
    },
    icon: FireIcon,
    id: "fire",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/cave-drops.ogg",
    },
    icon: CaveIcon,
    id: "cave",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/night.ogg",
    },
    icon: NightIcon,
    id: "night",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/coffee.ogg",
    },
    icon: CoffeeIcon,
    id: "coffee",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/train.ogg",
    },
    icon: TrainIcon,
    id: "train",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/air-plane.ogg",
    },
    icon: AirPlaneIcon,
    id: "air-plane",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/washing-machine.ogg",
    },
    icon: WashingMachineIcon,
    id: "washing-machine",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/playground.ogg",
    },
    icon: PlaygroundIcon,
    id: "playground",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/boat.ogg",
    },
    icon: BoatIcon,
    id: "boat",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/rain-on-tent.ogg",
    },
    icon: RainOnTentIcon,
    id: "rain-on-tent",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/brown-noise.ogg",
    },
    icon: BrownNoiseIcon,
    id: "brown-noise",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/white-noise.ogg",
    },
    icon: WhiteNoiseIcon,
    id: "white-noise",
  },
  {
    file: {
      type: "audio/ogg",
      url: "https://cdn.noisekun.com/sounds/pink-noise.ogg",
    },
    icon: PinkNoiseIcon,
    id: "pink-noise",
  },
] as const;

export type Sound = (typeof sounds)[number];
