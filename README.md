# Animal Dash — Frontend

**Animal Dash** is an all-ages animal racing game concept built around colourful worlds, expressive animal racers and exciting competitions. The experience is designed for both quick, accessible play and deeper racing challenges.

## Game experience

- **Offline racing:** Play solo against computer-controlled animal racers without needing an internet connection.
- **Online multiplayer:** Create or join private racing rooms and compete in real time with 2–6 human players.
- **Championship races:** Compete to reach the finish line first and earn rewards.
- **Endless adventure:** Run as far as possible, avoid obstacles and collect items.
- **Animal selection and customisation:** Choose racers and unlock visual accessories.
- **Worlds and environments:** Explore settings such as jungle, snowy mountains, tropical islands, candy-themed tracks and fantasy worlds.
- **Progress and rankings:** View race results, achievements and leaderboard positions.

## Planned gameplay

Players will steer their chosen animal through lively tracks, dodge obstacles and collect rewards. Track hazards may include fallen logs, mud puddles, rolling rocks, swinging vines, gaps and moving environmental objects. Controls and difficulty will be designed to be approachable while offering more demanding challenges.

## Technology direction

- **Game engine:** Phaser
- **Language:** TypeScript
- **Realtime multiplayer:** Socket.IO client
- **Backend:** Animal Dash Backend
- **Database:** TiDB, accessed through the backend
- **Offline support:** Local game assets and locally stored progress, with appropriate synchronisation when connectivity returns

## Project structure

This repository contains the player-facing game: menus, animal selection, world and track presentation, gameplay controls, animations, audio, race HUD and results screens.

The backend is maintained separately:

[Animal Dash Backend](https://github.com/chinazasuccess437-cloud/animal-dash-backend)

## Development status

This README describes the intended product and architecture. Features are planned and should not be considered implemented until they are present and tested in the repository.

## Product principles

- Designed for children, teenagers and adults.
- Easy to start playing, with no compulsory traditional account registration for basic play.
- Online features use private invitations and age-appropriate safety protections.
- Offline play remains available without an internet connection.
- Fair competition, reliable race results and a welcoming experience for all players.

**Animal Dash — Race Wild. Race Free.** 🏁
