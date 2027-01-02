import { Link } from "@tanstack/react-router";
import type React from "react";

import { ConfigMenu } from "~/components/config-menu";

import { ComboList } from "./combo-list";
import { GlobalVolumeController } from "./global-volume-controller";
import { Playlist } from "./playlist";
import { RandomModeButton } from "./random-controller";
import { ThemeMenu } from "./theme-menu";

export const Header: React.FC = () => (
  <header className="border-foreground/10 bg-foreground/10 top-safe-top sticky z-40 flex items-center justify-between gap-2 rounded-full border py-1 pr-1.5 pl-5 shadow-md shadow-black/5 backdrop-blur-lg sm:gap-5 sm:py-1.5 sm:pr-2">
    <h1 className="text-foreground text-xl leading-none font-semibold">
      <Link to="/">Noisekun</Link>
    </h1>
    <div className="flex items-center sm:gap-1">
      {/* On phones these live in the bottom bar. */}
      <div className="hidden items-center gap-1 sm:flex">
        <GlobalVolumeController />
        <RandomModeButton />
      </div>
      <ThemeMenu />
      <ComboList />
      <Playlist />
      <ConfigMenu />
    </div>
  </header>
);
