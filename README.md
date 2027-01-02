<div align="center">

# ![Noisekun :headphones:](.github/assets/icon.png)

_Listen to combinations of ambient sounds to **relax** or become more **productive** on your task!_

[**Open Noisekun**](https://noisekun.com) · [Report a bug](https://github.com/mateusfg7/Noisekun/issues/new?template=bug_report.yml) · [Request a sound](https://github.com/mateusfg7/Noisekun/issues/new?template=sound_request.yml)

[![Website status](https://img.shields.io/website?style=flat-square&url=https%3A%2F%2Fnoisekun.com)](https://noisekun.com) [![CI status](https://img.shields.io/github/actions/workflow/status/mateusfg7/Noisekun/ci.yml?branch=main&style=flat-square&label=ci)](https://github.com/mateusfg7/Noisekun/actions/workflows/ci.yml) [![Last commit](https://img.shields.io/github/last-commit/mateusfg7/Noisekun?style=flat-square)](https://github.com/mateusfg7/Noisekun/commits/main) [![MIT license](https://img.shields.io/github/license/mateusfg7/Noisekun?style=flat-square)](LICENSE)

<img src=".github/assets/screenshots.png" alt="Noisekun on a desktop and on a phone, playing rain, storm, drops, and coffee shop sounds">

</div>

# ✨ Features

- **23 ambient sounds**, each with its own volume, plus a global volume
- **Random mode** that slowly changes the volume of the sounds that are playing
- **Combos**: save a mix of sounds together with its theme
- **Playlist** of combos, with a timer for each, loop, and shuffle
- **Share** a combo and its theme with a link
- **Pomodoro timer**
- **7 themes**, four of them with animated scenes
- **Works offline** and can be installed as an app
- **English and Brazilian Portuguese**
- Your combos, playlist, theme, sound volumes, and Pomodoro time are saved in the browser

Check the [**issue list**](https://github.com/mateusfg7/Noisekun/issues?q=is%3Aissue+is%3Aopen+label%3Afeat) for more planned features!

## Themes

<img src=".github/assets/themes.webp" alt="The Room, Camping Fire, Train, and Waterfall themes">

## Playlist

<img src=".github/assets/playlist.webp" alt="A playlist with three combos, each with its own time in minutes">

# 🛠️ Development

Noisekun is a [Next.js](https://nextjs.org) app in a [Turborepo](https://turborepo.com) monorepo. You need Node.js 24.15 or newer and [pnpm](https://pnpm.io). With [mise](https://mise.jdx.dev), `mise install` sets up both.

```sh
git clone https://github.com/mateusfg7/Noisekun.git
cd Noisekun
pnpm install
pnpm dev
```

Then open <http://localhost:3000>, or <http://localhost:3001> for the new [TanStack Start](https://tanstack.com/start) app, which is going to replace the Next.js one. The sounds come from the Noisekun CDN, so there are no audio files to set up.

| Command          | What it does                  |
| ---------------- | ----------------------------- |
| `pnpm dev`       | Starts the development server |
| `pnpm build`     | Builds for production         |
| `pnpm start`     | Serves the production build   |
| `pnpm check`     | Checks linting and formatting |
| `pnpm fix`       | Fixes linting and formatting  |
| `pnpm typecheck` | Checks the types              |
| `pnpm test`      | Runs the tests                |

| Path | What is there |
| --- | --- |
| [`apps/web`](apps/web) | The app |
| [`apps/start`](apps/start) | The new app, for Cloudflare Workers |
| [`apps/web/src/data/sounds`](apps/web/src/data/sounds) | The list of sounds and their icons |
| [`apps/web/src/i18n`](apps/web/src/i18n) | The translations |
| [`packages/ui`](packages/ui) | Shared components and the theme styles |
| [`.github/assets/sounds`](.github/assets/sounds) | Copies of the audio files on the CDN |

# 🔧 Contributing

Thanks for your interest in contributing to Noisekun!

- For a new feature or sound, [open an issue](https://github.com/mateusfg7/Noisekun/issues/new/choose) before you start, so we can discuss it first.
- Create a branch from `main` and open a draft pull request early, so others know what you are working on.
- Run `pnpm check`, `pnpm typecheck` and `pnpm test` before you ask for a review.

## Contributors

<!-- Updated by .github/workflows/contributors.yml -->

<!-- prettier-ignore-start -->
<!-- readme: contributors,renovate-bot/-,code-factor/- -start -->
<table>
	<tbody>
		<tr>
            <td align="center">
                <a href="https://github.com/mateusfg7">
                    <img src="https://avatars.githubusercontent.com/u/40613276?v=4" width="80;" alt="mateusfg7"/>
                    <br />
                    <sub><b>mateusfg7</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/Inverseit">
                    <img src="https://avatars.githubusercontent.com/u/67548058?v=4" width="80;" alt="Inverseit"/>
                    <br />
                    <sub><b>Inverseit</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/kmclara">
                    <img src="https://avatars.githubusercontent.com/u/88041461?v=4" width="80;" alt="kmclara"/>
                    <br />
                    <sub><b>kmclara</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/mcgeerdev">
                    <img src="https://avatars.githubusercontent.com/u/29040327?v=4" width="80;" alt="mcgeerdev"/>
                    <br />
                    <sub><b>mcgeerdev</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/kaikyeduardo">
                    <img src="https://avatars.githubusercontent.com/u/73050619?v=4" width="80;" alt="kaikyeduardo"/>
                    <br />
                    <sub><b>kaikyeduardo</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/dananaimi">
                    <img src="https://avatars.githubusercontent.com/u/103209903?v=4" width="80;" alt="dananaimi"/>
                    <br />
                    <sub><b>dananaimi</b></sub>
                </a>
            </td>
		</tr>
		<tr>
            <td align="center">
                <a href="https://github.com/maiconloure">
                    <img src="https://avatars.githubusercontent.com/u/59097467?v=4" width="80;" alt="maiconloure"/>
                    <br />
                    <sub><b>maiconloure</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/nusshkii">
                    <img src="https://avatars.githubusercontent.com/u/103167740?v=4" width="80;" alt="nusshkii"/>
                    <br />
                    <sub><b>nusshkii</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/Ahaxzh">
                    <img src="https://avatars.githubusercontent.com/u/3207810?v=4" width="80;" alt="Ahaxzh"/>
                    <br />
                    <sub><b>Ahaxzh</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/FronkTP">
                    <img src="https://avatars.githubusercontent.com/u/96272954?v=4" width="80;" alt="FronkTP"/>
                    <br />
                    <sub><b>FronkTP</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/jnaraujo">
                    <img src="https://avatars.githubusercontent.com/u/20614119?v=4" width="80;" alt="jnaraujo"/>
                    <br />
                    <sub><b>jnaraujo</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/abdullaalsulaiti">
                    <img src="https://avatars.githubusercontent.com/u/105718555?v=4" width="80;" alt="abdullaalsulaiti"/>
                    <br />
                    <sub><b>abdullaalsulaiti</b></sub>
                </a>
            </td>
		</tr>
		<tr>
            <td align="center">
                <a href="https://github.com/alanouda2">
                    <img src="https://avatars.githubusercontent.com/u/122429524?v=4" width="80;" alt="alanouda2"/>
                    <br />
                    <sub><b>alanouda2</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/hemanth110702">
                    <img src="https://avatars.githubusercontent.com/u/89832451?v=4" width="80;" alt="hemanth110702"/>
                    <br />
                    <sub><b>hemanth110702</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/hyma1806">
                    <img src="https://avatars.githubusercontent.com/u/114981418?v=4" width="80;" alt="hyma1806"/>
                    <br />
                    <sub><b>hyma1806</b></sub>
                </a>
            </td>
            <td align="center">
                <a href="https://github.com/nav-28">
                    <img src="https://avatars.githubusercontent.com/u/54973703?v=4" width="80;" alt="nav-28"/>
                    <br />
                    <sub><b>nav-28</b></sub>
                </a>
            </td>
		</tr>
	<tbody>
</table>
<!-- readme: contributors,renovate-bot/-,code-factor/- -end -->
<!-- prettier-ignore-end -->

# ©️ Credits

## Icons

[rain](https://freeicons.io/weather-4/weather-forecast-rain-wind-strong-cloud-icon-44765) - [storm](https://freeicons.io/weather-4/weather-forecast-storn-lightning-bolt-cloud-storm-icon-44770) - [wind](https://freeicons.io/weather-4/weather-forecast-blow-wind-windy-icon-44746) - [drops](https://freeicons.io/weather-icons/icon-raindrops-icon-6741) - [waves](https://freeicons.io/test/travel-beach-swimming-icon-1279) - [birds-tree](https://freeicons.io/travel-and-holiday/travel-trees-icon-1302) - [leafs](https://freeicons.io/beauty-and-salon/leaf-icon-1202) - [fire](https://freeicons.io/travel-and-holiday/travel-fire-icon-1289) - [cave](https://www.flaticon.com/free-icon/cave_2206606) - [night](https://freeicons.io/weather-4/weather-moon-night-stars-icon-44777) - [coffee](https://freeicons.io/restaurant/restaurant-breakfast-hot-drink-coffee-icon-43370) - [noise-block](https://freeicons.io/computer-devices/headset-headphone-earphone-icon-133586) - [train](https://freeicons.io/vehicles-and-transport-2/vehicles-and-transport-train-sign-rail-tram-travel-icon-44648) - [air-plane](https://freeicons.io/travel-and-holiday/travel-plane-flight-icon-1296) - [underwater](https://freeicons.io/sports-icons-2/icon-diving-goggles-icon-6578) - [washingmachine](https://freeicons.io/cleaning/cleaning-washing-machine-washingmachine-icon-42075#) - [waterfall](https://www.svgrepo.com/svg/215029/waterfall) - [playground](https://freeicons.io/water-park-icon-set-35898/slider-playground-fair-water-park-winter-amusement-icon-1439949) - [boat](https://freeicons.io/sports-icons-2/icon-sailing-boat-icon-6574) - [noise](https://freeicons.io/music-2/music-sound-waveform-wave-icon-43351)

## Sounds

| Sound | Author | License | Edition |
| --- | --- | --- | --- |
| [Pomodoro Alarm](https://freesound.org/people/ZyryTSounds/sounds/219244/) | [ZyryTSounds](https://freesound.org/people/ZyryTSounds/) | CC0 | [Mateus Felipe](https://github.com/mateusfg7) |
| [Airplane](https://www.youtube.com/watch?v=yJrNMM7xvug) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Birds](https://www.youtube.com/watch?v=J6OGbkl4Vrs) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Coffee Shop](https://www.youtube.com/watch?v=2ewwVYoMU5I) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Drops](https://www.youtube.com/watch?v=yLhG21A_9QE) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Fire Wood](https://www.youtube.com/watch?v=aJ21cKAR7-M) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Cave Drops](https://www.youtube.com/watch?v=23INRDlV-1g) | [SFX Producer](https://www.youtube.com/@sfxworld) | CC0 | [Devan McGeer](https://github.com/McGeerDev) |
| [Leaves](https://freesound.org/people/Stek59/sounds/457318/) | [Stek59](https://freesound.org/people/Stek59/) | CC0 | [Mateus Felipe](https://github.com/mateusfg7) |
| [Night](https://www.youtube.com/watch?v=nd1qc_bhMOs) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Rain](https://www.youtube.com/watch?v=3oMcTXhXOpc) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Stream Water](https://www.youtube.com/watch?v=cN5sGvQ_m_c) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Thunder Storm](https://freesound.org/people/Borys_Kozielski/sounds/316831/) | [Borys Kozielski](https://freesound.org/people/Borys_Kozielski/) | CC0 |
| [Train](https://trains.ambient-mixer.com/rainy-train) | [vahid](https://user.ambient-mixer.com/details/sylvanhomestead) | CC Sampling + |
| [Underwater](https://freesound.org/people/Tim_Verberne/sounds/482167/) | [Tim Verberne](https://freesound.org/people/Tim_Verberne/) | CC0 |
| [Washing Machine](https://quicksounds.com/sound/12411/washing-machine-underwater-ambience-2) | [QuickSounds.com](https://quicksounds.com/) | [Standard License](https://quicksounds.com/page/license-agreement) | [Mateus Felipe](https://github.com/mateusfg7) |
| [Waterfall](https://freesound.org/people/straget/sounds/489073/) | [Straget](https://freesound.org/people/straget/) | CC BY | [Mateus Felipe](https://github.com/mateusfg7) |
| [Waves](https://www.youtube.com/watch?v=SL9NdTMsIUk) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 |
| [Wind](https://freesound.org/people/felix.blume/sounds/217506/) | [Felix Blume](https://freesound.org/people/felix.blume/) | CC0 | [Mateus Felipe](https://github.com/mateusfg7) |
| [Brown Noise](https://freesound.org/people/georgedyer/sounds/171552/) | [George Dyer](https://freesound.org/people/georgedyer/) | CC0 | [Mateus Felipe](https://github.com/mateusfg7) |
| [White noise](https://commons.wikimedia.org/w/index.php?title=File%3AWhite-noise-sound-20sec-mono-44100Hz.ogg) | [Jorge Stolfi](https://commons.wikimedia.org/wiki/User:Jorge_Stolfi) | CC BY-SA |
| [Pink Noise](https://es.wikipedia.org/wiki/Archivo:Pink_noise.ogg) | [Omegatron](https://commons.wikimedia.org/wiki/User:Omegatron) | CC BY-SA |
| [Playground](https://www.youtube.com/watch?v=YxGv6o1g-LM) | [SFX Producer](https://www.youtube.com/channel/UCbJpWz8-JnMwVqHZcUE8gaQ) | CC0 | [Mateus Felipe](https://github.com/mateusfg7) |
| [Boat](https://freesound.org/people/Falcet/sounds/439365/) | [Falcet](https://freesound.org/people/Falcet/) | CC0 | [Porrumentzio](https://github.com/Porrumentzio) |
| [Rain on Tent](https://freesound.org/people/Garuda1982/sounds/523397/) | [Garuda1982](https://freesound.org/people/Garuda1982/) | CC BY 4.0 | [Mateus Felipe](https://github.com/mateusfg7) |

# Alternatives

Didn't like Noisekun? Check some alternatives!

## Ambience

- [**Noisli**](https://www.noisli.com/) (Web|Iphone|Android|Chrome) \*_the inspiration for this project_
- [**A Soft Murmur**](https://asoftmurmur.com/) (Web)
- [**Blanket**](https://github.com/rafaelmardojai/blanket) (Linux)
- [**Elpy**](https://vanejung.com/elpy/) (Mac|Windows)
- [**Noiseless**](https://helton.github.io/noiseless/) (Web)
- [**Relax**](http://brunobord.github.io/relax/) (Web)
- [**Noice**](https://trynoice.com/) (Android|Web\*)
- [**Deepfocus**](https://deepfocus.io/) (Web)
- [**Monkemode**](https://monkmode.xyz/) (Web)
- [**Lofi.co**](https://lofi.co) (Web)
- [**I Miss My Bar**](http://imissmybar.com/) (web)
- [**I Miss My Library**](https://www.imissmylibrary.com/) (Web)
- [**I Miss My Cafe**](https://imissmycafe.com/) (Web)
- [**Noises**](https://noises.online/) (Web)
- [**Moodist**](https://moodist.mvze.net/) (Web)

## Other related tools

- [**Flocus**](https://flocus.com/minimalist-pomodoro-timer/) _pomodoro_ (Web)
- [**WonderSpace**](https://www.wonderspace.app/) (Web)
- [**Astrostation**](https://astrostation.me/) (Web)
- [**StudyFoc.us**](https://studyfoc.us/pomodoro) (Web)
- [**ZenFocus**](https://www.zenfocus.io/) (Web)

> _Know a cool alternative? Make a Pull Request and [increase the list](https://github.com/mateusfg7/Noisekun/edit/main/README.md)!_
