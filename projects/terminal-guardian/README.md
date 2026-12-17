# Guardião do Terminal / Terminal Guardian

Jogo Core Defense com XP, missões, conquistas e automações locais.

*The Core Defense game with XP, missions, achievements, and local automations.*

```sh
cd projects/terminal-guardian
npm start        # http://localhost:8080
npm test
npm run check
```

## Uso / Usage

Mova com ← →, A/D ou arrastando; espaço ou toque lança e pausa. O progresso fica no navegador; exporte um backup em Ajustes.

*Move with ← →, A/D, or by dragging; space or tap launches and pauses. Progress stays in the browser; export a backup under Settings.*

## XP

Bloco 1; nível 50; partida 10 + pontos/100; missões e conquistas uma única vez. O nível n começa em 50·n·(n−1) XP.

*Block 1; level 50; game 10 + score/100; missions and achievements once. Level n starts at 50·n·(n−1) XP.*

## Segurança e limites / Security and limits

O servidor atende apenas `127.0.0.1` e só executa `scripts/check-repo.js`, quando você pede. Ainda não há missões diárias, partículas, tela de vitória (os níveis não têm fim) nem tema claro.

*The server listens on `127.0.0.1` only and runs nothing but `scripts/check-repo.js`, on request. There are no daily missions, particles, victory screen (levels are endless), or light theme yet.*

woundinjury / made by w.
