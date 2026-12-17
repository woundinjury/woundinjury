# Guardião do Terminal / Terminal Guardian

Terminal Guardian is a local-first arcade and automation app with Core Defense, XP, missions, achievements, and event history.

*The Core Defense game with XP, missions, achievements, and local automations.*

```sh
cd projects/terminal-guardian
npm start        # http://localhost:8080
npm test
npm run check
```

## Navigation

The app opens with an optional ASCII boot sequence, then a welcome screen. **START** opens the main menu; **START** on the menu opens the dashboard. The main menu and persistent side navigation provide access to:

- **Dashboard** — current level, XP, high score, and recent events.
- **Arcade** — Core Defense, with game state preserved while switching sections.
- **Automations** — local workflow controls and the on-demand repository check.
- **Achievements** — unlocked and locked achievements and missions.
- **Statistics** — saved game, score, progression, and check totals.
- **Activity** — the application’s actual local event history.
- **Settings** — PT-BR/EN, sound, animations, boot sequence, reduced motion, backup import/export, and confirmed progress reset.

Navigation stays in the same page; browser back and the in-app back-to-menu control are supported. Progress and preferences are stored locally in the browser.

## Uso / Usage

Mova com ← →, A/D ou arrastando; espaço ou toque lança e pausa. O progresso fica no navegador; exporte um backup em Ajustes.

*Move with ← →, A/D, or by dragging; space or tap launches and pauses. Progress stays in the browser; export a backup under Settings.*

The interface adapts to mobile screens and supports keyboard navigation in the section list with arrow keys, Home, and End. The footer identity is **woundinjury / made by w.**

## XP

Bloco 1; nível 50; partida 10 + pontos/100; missões e conquistas uma única vez. O nível n começa em 50·n·(n−1) XP.

*Block 1; level 50; game 10 + score/100; missions and achievements once. Level n starts at 50·n·(n−1) XP.*

## Segurança e limites / Security and limits

O servidor atende apenas `127.0.0.1` e só executa `scripts/check-repo.js`, quando você pede. Ainda não há missões diárias, partículas, tela de vitória (os níveis não têm fim) nem tema claro.

*The server listens on `127.0.0.1` only and runs nothing but `scripts/check-repo.js`, on request. There are no daily missions, particles, victory screen (levels are endless), or light theme yet.*

woundinjury / made by w.
