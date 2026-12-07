# Region 5: the jungle and the Templo del Jaguar

You arrive at Villa Jaguar by the river (Surf, plans/surf-fly.md): mangroves line the Río Guardabarranco from the
canyon to the town's harbour, so you can't land anywhere before it. From the town a stone gateway leads into the
Selva del Jaguar, a labyrinth, and out onto the temple's clearing; inside the pyramid you climb four floors to the
altar.

## Built (2026-10-29, the user's decisions)

| Map | What |
|---|---|
| `rio` | the river: mangroves on both banks down to Villa Jaguar, five swimmers (Rosa below Ruta 4's bridge, Chema, Ivania, Pancho, Karla). |
| `jaguar` Villa Jaguar | the town: Palacentro, gym, shop, houses, a harbour on the river; a stone gateway (the temple's stone) into the jungle. |
| `selva` Selva del Jaguar | its own place (not in the world): a labyrinth, two-tree-thick jungle walls, tall grass, no loops, three items at dead ends. Four trainers, each in a little clearing beside the way through (Exploradora Inés, Bióloga Maite, Fotógrafo René, a Silencioso on lookout). `lindero` is plain jungle in its old spot in the world. |
| `templo` | the clearing with the stepped pyramid: Federico (from the Cueva del Eco) and the crying cub by the doorway. |
| `templo1`–`templo4` | four floors, 8 trainers: 2 + 2 + 3 (the third floor has rooms and wide halls now) + Comandante Mutis at the top. |

**Rugidito and Rugidón** (the user's art): a black jaguar, Siniestro; the grown form
Siniestro/Planta, the jungle's guardian, at level 40. They borrow the `naturaleza` words until region 5's
Palabritas get their themes (the jaguar's could be the legend, in the past tense).

## The story (built)

1. **Villa Jaguar.** The jungle has gone quiet: no howler monkeys, no birds at dawn. Its people talk about the silence (built), then about the jaguar and her cub; Chepe's mom feeds you gallo pinto (a heal).
2. **The labyrinth.** The trainers mention the silence, and people in black with a machine going to the temple; the
   Silencioso on lookout works for **Comandante Mutis**.
3. **The clearing.** Federico tells the legend (a black jaguar looked after the jungle; every morning she roared and
   the jungle woke) and that Equipo Silencio went in with a machine. A black cub cries by the doorway: it tries to
   roar, and only a «¡Miau!» comes out.
4. **The temple.** Silenciosos everywhere, two treasure hunters, an archaeologist reading the walls (past tense).
5. **The altar.** Mutis has a new Silenciador: it has taken the jaguar's voice («Sin su rugido, la selva no
   despierta»). You beat her; she runs. The machine sparks, and the confused jaguar, Rugidón, leaps at you: a
   **guardian battle** (level 40, where Rugidito becomes her; no catching, no running). Calm again but voiceless, she lies down by the altar and
   **turns to stone**, as in the legend. Her cub comes up the stairs, curls up by the statue, then goes with you:
   **Rugidito, level 25**, to raise. The altar's carving: «Cuando su hijo ruja, la selva despertará».

## Next

- **The hook** ✓ (2026-12-07, the user): Rugidito can only mew until level 30 (`ROAR_LEVEL`), when it learns Rugido.
  On your next step outdoors (so the roar carries), it roars for the first time; far away the statue cracks and its
  mother wakes with her voice (`selvaDespierta`). Nobody has to go back: back at the temple she is alive on the altar,
  Federico gives 3 Ultrabolas and 3 Hiperpociones, Villa Jaguar's people hear the jungle, the monkeys and parrots are
  back in its grass, and the jungle has its own song («La selva despierta»).
- **Floor puzzles** ✓ (2026-12-07, the user): a stone door over each floor's stairs up, opened by the legend in the past
  tense. Floor 1: a carved line missing its verb (*rugía*: what she always did). Floor 2: four carved stones pressed in
  the legend's order (*primero, después, luego, al final*). Floor 3: dark until four torches burn, each lit by the
  right past tense (*jugaba / vio / estaba / llegaron*). Nobody gets stuck: a wrong verb is explained and crossed out
  (`crossOut()` in flows.ts), a wrong stone pops back up alone, and every second miss the archaeologist gives the order.
  Old saves already above a floor have its door open.
- **Gym 5** ✓ (2026-10-30): Ortiga's garden (`gym_jaguar`), shut until the jaguar is saved; Villa Jaguar's Palacentro,
  shop and two houses. The gym is open but empty until the jaguar is saved: Ortiga waits at the temple's clearing.
- **The rainforest's own Palabritas** (feedback-round2.md part 6) replace the placeholder wild ones and teams.

## Also planned

- **The lake:** four swimmers are already in the Lago de las Islas (met once you can swim). The volcano island is
  kept for a **legendary Palabrita at level 50, reached after the 8th gym**.
