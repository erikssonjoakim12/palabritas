import type { Mode } from './species';

export interface TrainerDef {
  id: string;
  name: string;
  /**
   * How you answer when they attack (to take less damage). The questions themselves come
   * from each opponent Palabrita's theme, at its level.
   */
  defenseMode: Mode;
  team: [string, number][];
  /** A few on every route: asks for a rematch once a day when you talk to them (game/rematch.ts). */
  rematch?: boolean;
}

export const TRAINERS: Record<string, TrainerDef> = {
  sofia: { id: 'sofia', name: 'Niña Sofía', defenseMode: 'choose', team: [['conejito', 3]], rematch: true },
  // Ruta 2's two first, very easy trainers (the user).
  rosita: { id: 'rosita', name: 'Niña Rosita', defenseMode: 'choose', team: [['gusanito', 3]] },
  javi: { id: 'javi', name: 'Niño Javi', defenseMode: 'choose', team: [['pajarito', 3], ['conejito', 3]] },
  mateo: { id: 'mateo', name: 'Joven Mateo', defenseMode: 'choose', team: [['gusanito', 3], ['pajarito', 3]] },
  tomas: { id: 'tomas', name: 'Excursionista Tomás', defenseMode: 'choose', team: [['conejito', 4], ['pajarito', 4]] },
  valeria: { id: 'valeria', name: 'Pintora Valeria', defenseMode: 'choose', team: [['gusanito', 5], ['capullito', 5]], rematch: true },
  andres: { id: 'andres', name: 'Joven Andrés', defenseMode: 'type', team: [['pajarito', 5], ['conejito', 6], ['gusanito', 6]], rematch: true },
  ivan: { id: 'ivan', name: 'Aprendiz Iván', defenseMode: 'choose', team: [['pajarito', 7], ['capullito', 7]] },
  paloma: { id: 'paloma', name: 'Líder Paloma', defenseMode: 'type', team: [['colibri', 9], ['palomon', 12]] },
  // Ruta 3
  rodrigo: { id: 'rodrigo', name: 'Excursionista Rodrigo', defenseMode: 'type', team: [['conejito', 9], ['pajarito', 9]] },
  isabel: { id: 'isabel', name: 'Pintora Isabel', defenseMode: 'type', team: [['capullito', 9], ['hojadillo', 9]], rematch: true },
  pablo: { id: 'pablo', name: 'Joven Pablo', defenseMode: 'type', team: [['pajarito', 10], ['conejito', 10]] },
  kevin: { id: 'kevin', name: 'Turista Kevin', defenseMode: 'choose', team: [['pajarito', 10], ['mariposita', 10]] },
  camila: { id: 'camila', name: 'Niña Camila', defenseMode: 'type', team: [['hojadillo', 10], ['mariposita', 11]] },
  ernesto: { id: 'ernesto', name: 'Excursionista Ernesto', defenseMode: 'type', team: [['conejito', 10], ['hojadillo', 11], ['pajarito', 11]], rematch: true },
  marcos: { id: 'marcos', name: 'Joven Marcos', defenseMode: 'listen', team: [['cojincito', 11], ['pajarito', 11]] },
  // Cueva del Eco: here you defend by listening (it's the cave of echoes).
  raul: { id: 'raul', name: 'Espeleólogo Raúl', defenseMode: 'listen', team: [['ecolin', 11], ['ecolin', 12]] },
  daniela: { id: 'daniela', name: 'Exploradora Daniela', defenseMode: 'listen', team: [['ochopatas', 12], ['cuernito', 13]] },
  federico: { id: 'federico', name: 'Arqueólogo Federico', defenseMode: 'listen', team: [['cuernito', 13], ['ochopatas', 14]], rematch: true },
  javier: { id: 'javier', name: 'Espeleólogo Javier', defenseMode: 'listen', team: [['ecolin', 14], ['ecolin', 14], ['ochopatas', 15]] },
  rocio: { id: 'rocio', name: 'Exploradora Rocío', defenseMode: 'listen', team: [['ochopatas', 14], ['cuernito', 15]] },
  // Region 2: the mine (Equipo Silencio) and Petra's gym. You defend by listening in the mine, by typing in the gym.
  silencioso1: { id: 'silencioso1', name: 'Silencioso', defenseMode: 'listen', team: [['ollita', 15], ['piedrita', 15]] },
  silencioso2: { id: 'silencioso2', name: 'Silenciosa', defenseMode: 'listen', team: [['ecolin', 15], ['ochopatas', 16]] },
  silencioso3: { id: 'silencioso3', name: 'Silencioso', defenseMode: 'listen', team: [['piedrita', 16], ['ecolin', 16]] },
  silencioso4: { id: 'silencioso4', name: 'Silenciosa', defenseMode: 'listen', team: [['ollita', 16], ['ochopatas', 17]] },
  capataz: { id: 'capataz', name: 'Capataz Silencioso', defenseMode: 'listen', team: [['piedrita', 16], ['ollita', 17], ['piedrita', 17]] },
  tito: { id: 'tito', name: 'Alfarero Tito', defenseMode: 'type', team: [['ollita', 17], ['piedrita', 17]] },
  rosario: { id: 'rosario', name: 'Minera Rosario', defenseMode: 'type', team: [['piedrita', 17], ['ollita', 18]] },
  // Only grown Palabritas (the user): her trainers bring the young ones, so the leader stands apart.
  petra: { id: 'petra', name: 'Líder Petra', defenseMode: 'type', team: [['tinajon', 21], ['petroglifon', 22]] },
  // Ruta 4 and the canyon (you defend by listening in the highlands).
  armando: { id: 'armando', name: 'Leñador Armando', defenseMode: 'listen', team: [['ardillita', 12], ['pajarito', 12]], rematch: true },
  elena: { id: 'elena', name: 'Campista Elena', defenseMode: 'listen', team: [['colibri', 12], ['espinita', 13]] },
  julio: { id: 'julio', name: 'Pescador Julio', defenseMode: 'listen', team: [['hojadillo', 13], ['colibri', 13]], rematch: true },
  rosa: { id: 'rosa', name: 'Campista Rosa', defenseMode: 'listen', team: [['espinita', 13], ['ardillita', 14]] },
  // Your rival. His first Palabrita is the starter strong against yours (game/mon.ts lucasStarter).
  lucas1: { id: 'lucas1', name: 'Lucas', defenseMode: 'type', team: [['gotita', 15], ['pajarito', 12]] },
  // Region 3: Ruta 5, Ruta 6, the turtle beach and Marina's surf school (the A2 listening level: defend by listening).
  ramon: { id: 'ramon', name: 'Leñador Ramón', defenseMode: 'listen', team: [['ardillita', 17], ['colibri', 17]] },
  laura: { id: 'laura', name: 'Campista Laura', defenseMode: 'listen', team: [['espinita', 17], ['ardillita', 18]] },
  esteban: { id: 'esteban', name: 'Vaquero Esteban', defenseMode: 'listen', team: [['conejito', 17], ['hojadillo', 18]] },
  juana: { id: 'juana', name: 'Vaquera Juana', defenseMode: 'listen', team: [['liebron', 19]] },
  hugo: { id: 'hugo', name: 'Observador Hugo', defenseMode: 'listen', rematch: true, team: [['colibri', 18], ['palomon', 19]] },
  mario: { id: 'mario', name: 'Pescador Mario', defenseMode: 'listen', rematch: true, team: [['tilapita', 17], ['tilapita', 18], ['tilapita', 18]] },
  andrea: { id: 'andrea', name: 'Campista Andrea', defenseMode: 'listen', team: [['ollita', 18], ['espinita', 19]] },
  tono: { id: 'tono', name: 'Vaquero Toño', defenseMode: 'listen', team: [['liebron', 19], ['hojadillo', 19]] },
  surfista1: { id: 'surfista1', name: 'Surfista Nico', defenseMode: 'listen', team: [['cangrejito', 19], ['pelicanito', 19]] },
  banista1: { id: 'banista1', name: 'Bañista Sara', defenseMode: 'listen', team: [['coquito', 19], ['cangrejito', 20]] },
  pescador_r7: { id: 'pescador_r7', name: 'Pescador Chalo', defenseMode: 'listen', rematch: true, team: [['tilapita', 19], ['espadon', 20]] },
  surfista2: { id: 'surfista2', name: 'Surfista Vale', defenseMode: 'listen', team: [['pelicanito', 20], ['mordisquito', 20]] },
  banista2: { id: 'banista2', name: 'Bañista Maripaz', defenseMode: 'listen', team: [['coquito', 20], ['cangrejito', 20]] },
  turista_r7: { id: 'turista_r7', name: 'Turista Jenny', defenseMode: 'choose', rematch: true, team: [['pelicanito', 20], ['coquito', 20]] },
  silencioso8: { id: 'silencioso8', name: 'Silencioso', defenseMode: 'listen', team: [['cangrejito', 19], ['ecolin', 20]] },
  silencioso9: { id: 'silencioso9', name: 'Silenciosa', defenseMode: 'listen', team: [['ochopatas', 20], ['petroglifon', 20]] },
  silencioso10: { id: 'silencioso10', name: 'Silencioso', defenseMode: 'listen', team: [['ecolin', 20], ['ollita', 20]] },
  callada: { id: 'callada', name: 'Callada', defenseMode: 'listen', team: [['ochopatas', 22], ['murcielon', 22], ['petroglifon', 23]] },
  surfista_gym: { id: 'surfista_gym', name: 'Surfista Kike', defenseMode: 'type', team: [['cangrejito', 21], ['mojarrita', 21]] },
  salvavidas: { id: 'salvavidas', name: 'Salvavidas Fer', defenseMode: 'type', team: [['pelicanito', 21], ['cangrejito', 21]] },
  banista_gym: { id: 'banista_gym', name: 'Bañista Tere', defenseMode: 'type', team: [['coquito', 22], ['pelicanito', 21]] },
  marina: { id: 'marina', name: 'Líder Marina', defenseMode: 'type', team: [['maleticano', 23], ['mordisquito', 24], ['cangrejon', 25]] },
  // Rival #2: his starter's second form (region3.ts lucasPlaya builds the team).
  lucas2: { id: 'lucas2', name: 'Lucas', defenseMode: 'type', team: [['nubarron', 22], ['hojadillo', 19], ['palomon', 20]] },
  lucia: { id: 'lucia', name: 'Pintora Lucía', defenseMode: 'listen', team: [['hojadillo', 13], ['mariposita', 13]], rematch: true },
  // Region 4: Ruta 7, the volcano, Ruta 8 and the fireworks workshop (route trainers 18-26, the user).
  campesino: { id: 'campesino', name: 'Campesino Rigo', defenseMode: 'listen', rematch: true, team: [['liebron', 18], ['hormiguita', 18]] },
  vaquera_r8: { id: 'vaquera_r8', name: 'Vaquera Chela', defenseMode: 'listen', team: [['liebron', 19], ['zopilotito', 19]] },
  pescadora_r8: { id: 'pescadora_r8', name: 'Pescadora Iris', defenseMode: 'listen', team: [['tilapita', 18], ['tilapita', 19], ['espadon', 20]] },
  turista_r8: { id: 'turista_r8', name: 'Turista Mike', defenseMode: 'choose', team: [['pelicanito', 19], ['coquito', 19]] },
  cortador: { id: 'cortador', name: 'Cortador Juan', defenseMode: 'listen', team: [['hormiguita', 19], ['zopilotito', 20]] },
  cortadora: { id: 'cortadora', name: 'Cortadora Lidia', defenseMode: 'listen', rematch: true, team: [['zopilotito', 20], ['hormiguita', 20]] },
  granjero: { id: 'granjero', name: 'Granjero Pancho', defenseMode: 'listen', team: [['conejito', 20], ['liebron', 21]] },
  ciclista: { id: 'ciclista', name: 'Ciclista Óscar', defenseMode: 'listen', team: [['liebron', 21], ['zopilotito', 21]] },
  guardaparque1: { id: 'guardaparque1', name: 'Guardaparque Raquel', defenseMode: 'listen', team: [['chispita', 21], ['zopilotito', 22]] },
  vulcanologa1: { id: 'vulcanologa1', name: 'Vulcanóloga Clara', defenseMode: 'listen', rematch: true, team: [['chispita', 22], ['zopilotito', 22]] },
  guardaparque2: { id: 'guardaparque2', name: 'Guardaparque Mauricio', defenseMode: 'listen', team: [['chocoyito', 22], ['zopilotito', 23]] },
  vulcanologo2: { id: 'vulcanologo2', name: 'Vulcanólogo Erick', defenseMode: 'listen', team: [['ecolin', 23], ['taranton', 23]] },
  silencioso5: { id: 'silencioso5', name: 'Silencioso', defenseMode: 'listen', team: [['ecolin', 23], ['piedrita', 24]] },
  silencioso6: { id: 'silencioso6', name: 'Silenciosa', defenseMode: 'listen', team: [['ochopatas', 24], ['ollita', 24]] },
  silencioso7: { id: 'silencioso7', name: 'Silencioso', defenseMode: 'listen', team: [['petroglifon', 24], ['murcielon', 25]] },
  polvorera: { id: 'polvorera', name: 'Polvorera Gloria', defenseMode: 'type', team: [['chispita', 25], ['chispita', 25]] },
  malabarista: { id: 'malabarista', name: 'Malabarista Ricky', defenseMode: 'type', team: [['chocoyito', 25], ['lamparita', 26]] },
  fritanguero: { id: 'fritanguero', name: 'Fritanguero Neno', defenseMode: 'type', team: [['zopilotito', 26], ['chispita', 26]] },
  campesina_r9: { id: 'campesina_r9', name: 'Campesina Tula', defenseMode: 'listen', team: [['zopilotito', 24], ['liebron', 25]] },
  ciclista_r9: { id: 'ciclista_r9', name: 'Ciclista Bruno', defenseMode: 'listen', rematch: true, team: [['zopilotito', 25], ['hormigon', 25]] },
  excursionista_r9: { id: 'excursionista_r9', name: 'Excursionista Lila', defenseMode: 'listen', team: [['palomon', 25], ['liebron', 26]] },
  // Optional trainers where the climb to Don Tizón is steepest (the sugarcane fields and the volcano's side terraces).
  cortadora_marta: { id: 'cortadora_marta', name: 'Cortadora Marta', defenseMode: 'listen', team: [['hormigon', 23], ['hormiguita', 22], ['zopilotito', 22]] },
  cortador_wilmer: { id: 'cortador_wilmer', name: 'Cortador Wilmer', defenseMode: 'listen', team: [['liebron', 22], ['hormiguita', 23]] },
  excursionista_noel: { id: 'excursionista_noel', name: 'Excursionista Noel', defenseMode: 'listen', team: [['chocoyito', 23], ['chispita', 23], ['zopilotito', 24]] },
  vulcanologa_sara: { id: 'vulcanologa_sara', name: 'Vulcanóloga Sara', defenseMode: 'listen', rematch: true, team: [['chispita', 24], ['chocoyote', 25]] },
  fotografo_max: { id: 'fotografo_max', name: 'Fotógrafo Max', defenseMode: 'choose', team: [['zopilotito', 24], ['chocoyito', 24], ['liebron', 25]] },
  // Region 4's bosses. Lucas #3: region4.ts builds his team from his starter's second form. Brasita's family only
  // appears on bosses (the user): Don Tizón's ace is Brasaurio.
  // Ruta 9, down the volcano's west side (reached from the crater).
  vulcanologo_oscar: { id: 'vulcanologo_oscar', name: 'Vulcanólogo Óscar', defenseMode: 'listen', team: [['chispita', 26], ['taranton', 27]] },
  excursionista_lidia: { id: 'excursionista_lidia', name: 'Excursionista Lidia', defenseMode: 'type', rematch: true, team: [['hormigon', 27], ['chocoyote', 27]] },
  guardaparque_ivan: { id: 'guardaparque_ivan', name: 'Guardaparque Iván', defenseMode: 'listen', team: [['zopilotito', 27], ['liebron', 28]] },
  // The Lago de las Islas: swimmers, met once you can swim (plans/surf-fly.md).
  nadador_tomas: { id: 'nadador_tomas', name: 'Nadador Tomás', defenseMode: 'listen', team: [['mojarrita', 27], ['mordisquito', 28]] },
  nadadora_elena: { id: 'nadadora_elena', name: 'Nadadora Elena', defenseMode: 'type', rematch: true, team: [['paslamita', 28], ['cangrejon', 28]] },
  nadador_rodolfo: { id: 'nadador_rodolfo', name: 'Nadador Rodolfo', defenseMode: 'listen', rematch: true, team: [['pelicanito', 28], ['mordisquito', 29]] },
  nadadora_lucia: { id: 'nadadora_lucia', name: 'Nadadora Lucía', defenseMode: 'speak', team: [['mojarrita', 28], ['cangrejito', 28], ['mordisquito', 30]] },
  // The Río Guardabarranco, down to Villa Jaguar (once you can swim).
  nadadora_rosa: { id: 'nadadora_rosa', name: 'Nadadora Rosa', defenseMode: 'listen', team: [['tilapita', 27], ['mojarrita', 27]] },
  nadador_chema: { id: 'nadador_chema', name: 'Nadador Chema', defenseMode: 'type', rematch: true, team: [['mordisquito', 28], ['tilapita', 28]] },
  nadadora_ivania: { id: 'nadadora_ivania', name: 'Nadadora Ivania', defenseMode: 'speak', rematch: true, team: [['pelicanito', 28], ['mojarrita', 29]] },
  nadador_pancho: { id: 'nadador_pancho', name: 'Nadador Pancho', defenseMode: 'listen', team: [['cangrejon', 29], ['mordisquito', 29]] },
  nadadora_karla: { id: 'nadadora_karla', name: 'Nadadora Karla', defenseMode: 'type', team: [['mojarrita', 29], ['pelicanito', 29], ['mordisquito', 30]] },
  // The Selva del Jaguar's labyrinth (region 5).
  exploradora_ines: { id: 'exploradora_ines', name: 'Exploradora Inés', defenseMode: 'listen', team: [['ranojito', 29], ['pestanita', 29]] },
  biologa_maite: { id: 'biologa_maite', name: 'Bióloga Maite', defenseMode: 'type', rematch: true, team: [['mariposita', 29], ['dardito', 30]] },
  fotografo_rene: { id: 'fotografo_rene', name: 'Fotógrafo René', defenseMode: 'choose', rematch: true, team: [['colibri', 30], ['ranojito', 31], ['perezosito', 30]] },
  silencioso11: { id: 'silencioso11', name: 'Silencioso', defenseMode: 'listen', team: [['murcielon', 30], ['taranton', 31]] },
  // The Templo del Jaguar (region 5): Equipo Silencio has taken it over; two treasure hunters and an archaeologist.
  silenciosa12: { id: 'silenciosa12', name: 'Silenciosa', defenseMode: 'listen', team: [['ochopatas', 31], ['murcielon', 31]] },
  buscatesoros_leo: { id: 'buscatesoros_leo', name: 'Buscatesoros Leo', defenseMode: 'choose', team: [['petroglifon', 32], ['ardillon', 31]] },
  silencioso13: { id: 'silencioso13', name: 'Silencioso', defenseMode: 'listen', team: [['taranton', 32], ['ecolin', 31]] },
  arqueologo_tito: { id: 'arqueologo_tito', name: 'Arqueólogo Tito', defenseMode: 'type', rematch: true, team: [['tinajon', 32], ['petroglifon', 32]] },
  silenciosa14: { id: 'silenciosa14', name: 'Silenciosa', defenseMode: 'listen', team: [['murcielon', 32], ['ochopatas', 33]] },
  silencioso15: { id: 'silencioso15', name: 'Silencioso', defenseMode: 'type', team: [['taranton', 33], ['murcielon', 32]] },
  buscatesoros_vero: { id: 'buscatesoros_vero', name: 'Buscatesoros Vero', defenseMode: 'speak', rematch: true, team: [['dardito', 32], ['puercoespin', 33]] },
  mutis: { id: 'mutis', name: 'Comandante Mutis', defenseMode: 'type', team: [['murcielon', 33], ['tinajon', 33], ['petroglifon', 34], ['taranton', 35]] },
  // Ortiga's garden, gym 5 (plans/gym5.md).
  jardinera_azucena: { id: 'jardinera_azucena', name: 'Jardinera Azucena', defenseMode: 'choose', team: [['pestanita', 32], ['coquito', 32]] },
  yerbero_chepe: { id: 'yerbero_chepe', name: 'Yerbero Chepe', defenseMode: 'listen', team: [['hojadillo', 33], ['coquito', 34]] },
  botanica_iris: { id: 'botanica_iris', name: 'Botánica Iris', defenseMode: 'type', team: [['ranojito', 33], ['cocotero', 34]] },
  ortiga: { id: 'ortiga', name: 'Líder Ortiga', defenseMode: 'type', team: [['dardito', 36], ['hojarasco', 37], ['ranojon', 37], ['oropelon', 39]] },
  sigilo: { id: 'sigilo', name: 'Don Sigilo', defenseMode: 'type', team: [['murcielon', 27], ['taranton', 28], ['petroglifon', 29]] },
  lucas3: { id: 'lucas3', name: 'Lucas', defenseMode: 'type', team: [['nubarron', 28], ['hojarasco', 25], ['palomon', 25], ['cangrejon', 26]] },
  tizon: { id: 'tizon', name: 'Líder Don Tizón', defenseMode: 'type', team: [['chocoyote', 27], ['coheton', 28], ['brasaurio', 32]] },
  // Region 6: Ruta 10, up to Villa Bruma (29-34, rising as it climbs; the lookout's Vicky is optional).
  campista_noemi: { id: 'campista_noemi', name: 'Campista Noemí', defenseMode: 'listen', rematch: true, team: [['mariposita', 29], ['murcielon', 30]] },
  excursionista_diego: { id: 'excursionista_diego', name: 'Excursionista Diego', defenseMode: 'listen', team: [['venadito', 29], ['ardillon', 30], ['taranton', 30]] },
  cafetalero_ramiro: { id: 'cafetalero_ramiro', name: 'Cafetalero Ramiro', defenseMode: 'type', rematch: true, team: [['ranojito', 30], ['hojarasco', 31]] },
  recolector_wilber: { id: 'recolector_wilber', name: 'Recolector Wilber', defenseMode: 'choose', team: [['perezosito', 30], ['ranojito', 31]] },
  lenador_mauro: { id: 'lenador_mauro', name: 'Leñador Mauro', defenseMode: 'listen', team: [['hojarasco', 31], ['ardillon', 32]] },
  pescador_beto: { id: 'pescador_beto', name: 'Pescador Beto', defenseMode: 'type', team: [['espadon', 31], ['mordisquito', 32]] },
  guardaparque_sonia: { id: 'guardaparque_sonia', name: 'Guardaparque Sonia', defenseMode: 'listen', rematch: true, team: [['torovenado', 32], ['zopiloton', 32]] },
  exploradora_vicky: { id: 'exploradora_vicky', name: 'Exploradora Vicky', defenseMode: 'type', rematch: true, team: [['taranton', 33], ['petroglifon', 33], ['ardillon', 34]] },
  ornitologa_celia: { id: 'ornitologa_celia', name: 'Ornitóloga Celia', defenseMode: 'choose', team: [['palomon', 32], ['zumbador', 33]] },
  pintora_gaby: { id: 'pintora_gaby', name: 'Pintora Gaby', defenseMode: 'choose', team: [['mariposita', 33], ['chocoyote', 34]] },
  // Lost in the fog north of Villa Bruma: seven on the black dog's road, three on the way back. The only battles
  // there you can't run from.
  campista_lorena: { id: 'campista_lorena', name: 'Campista Lorena', defenseMode: 'choose', team: [['ardillon', 29], ['murcielon', 29]] },
  excursionista_rodrigo: { id: 'excursionista_rodrigo', name: 'Excursionista Rodrigo', defenseMode: 'listen', team: [['murcielon', 30], ['taranton', 31]] },
  lenador_abel: { id: 'lenador_abel', name: 'Leñador Abel', defenseMode: 'type', team: [['taranton', 30], ['torovenado', 31]] },
  espeleologo_ismael: { id: 'espeleologo_ismael', name: 'Espeleólogo Ismael', defenseMode: 'type', team: [['lamparita', 31], ['zopiloton', 31]] },
  observadora_marta: { id: 'observadora_marta', name: 'Observadora Marta', defenseMode: 'listen', team: [['zumbador', 31], ['zopiloton', 31]] },
  cafetalero_julio: { id: 'cafetalero_julio', name: 'Cafetalero Julio', defenseMode: 'choose', team: [['perezosito', 31], ['ardillon', 32]] },
  ciclista_kevin: { id: 'ciclista_kevin', name: 'Ciclista Kevin', defenseMode: 'type', team: [['zumbador', 32], ['murcielon', 32]] },
  guardaparque_elena: { id: 'guardaparque_elena', name: 'Guardaparque Elena', defenseMode: 'listen', team: [['torovenado', 31], ['perezosito', 31]] },
  musico_rafa: { id: 'musico_rafa', name: 'Músico Rafa', defenseMode: 'choose', team: [['lamparita', 32], ['murcielon', 31]] },
  turista_paola: { id: 'turista_paola', name: 'Turista Paola', defenseMode: 'type', team: [['zopiloton', 32], ['taranton', 32]] },
  // Gym 6, Doña Esperanza's café in Villa Bruma: her students, then her (Psíquico; plans/palabritas.md). Like every gym,
  // the students bring other Palabritas than their leader, or the young forms of hers (the user, 2026-11-04).
  barista_joel: { id: 'barista_joel', name: 'Barista Joel', defenseMode: 'listen', team: [['perezosito', 36], ['petroglifon', 37]] },
  sonadora_alba: { id: 'sonadora_alba', name: 'Soñadora Alba', defenseMode: 'speak', team: [['lamparita', 36], ['hojaluna', 37]] },
  adivino_teo: { id: 'adivino_teo', name: 'Adivino Teo', defenseMode: 'choose', team: [['quetzalito', 36], ['carablanquita', 37]] },
  esperanza: { id: 'esperanza', name: 'Líder Esperanza', defenseMode: 'type', team: [['duende', 40], ['polilluna', 41], ['quetzalon', 41], ['carablanca', 43]] },
  // Ruta 11, from Ruta 10 high up down to the stormy lake (plans/region7-8.md): about 8 below Esperanza at first,
  // rising to 11 below Trueno's 50 (the user: a few levels easier than the rule).
  excursionista_hugo: { id: 'excursionista_hugo', name: 'Excursionista Hugo', defenseMode: 'choose', team: [['hojaluna', 35], ['basiliquito', 35]] },
  ornitologa_irene: { id: 'ornitologa_irene', name: 'Ornitóloga Irene', defenseMode: 'listen', team: [['quetzalito', 35], ['fragaton', 36]], rematch: true },
  // The swamp's fishers (the user): water Palabritas, each by a bridge's end.
  pescador_chepe: { id: 'pescador_chepe', name: 'Pescador Chepe', defenseMode: 'type', team: [['lagartito', 35], ['espadon', 36]] },
  pescadora_rosa: { id: 'pescadora_rosa', name: 'Pescadora Rosa', defenseMode: 'listen', team: [['maleticano', 36], ['mordisquito', 37], ['ranojon', 37]], rematch: true },
  pescador_memo: { id: 'pescador_memo', name: 'Pescador Memo', defenseMode: 'choose', team: [['mordiscon', 38], ['ranojon', 38]] },
  campista_leo: { id: 'campista_leo', name: 'Campista Leo', defenseMode: 'type', team: [['dantito', 36], ['carablanquita', 36], ['gequito', 37]], rematch: true },
  pintora_luisa: { id: 'pintora_luisa', name: 'Pintora Luisa', defenseMode: 'choose', team: [['polilluna', 37], ['basiliquito', 37]] },
  guardaparque_tono: { id: 'guardaparque_tono', name: 'Guardaparque Toño', defenseMode: 'listen', team: [['danton', 38], ['garrobon', 38]], rematch: true },
  fotografa_nora: { id: 'fotografa_nora', name: 'Fotógrafa Nora', defenseMode: 'type', team: [['tigrillo', 39], ['hojaluna', 38]] },
  // Puerto Rayo's lake: two swimmers, and a fisherman on an islet you reach by Surf.
  nadador_kiko: { id: 'nadador_kiko', name: 'Nadador Kiko', defenseMode: 'choose', team: [['lagartito', 39], ['mordiscon', 39]] },
  nadadora_vale: { id: 'nadadora_vale', name: 'Nadadora Vale', defenseMode: 'listen', team: [['tijeretita', 39], ['lagartito', 40]] },
  pescador_ruben: { id: 'pescador_ruben', name: 'Pescador Rubén', defenseMode: 'type', team: [['espadon', 40], ['lagarton', 41]], rematch: true },
  // Gym 7, the lighthouse keeper's in Puerto Rayo (Eléctrico): his crew with the young forms, then his own.
  electricista_rolando: { id: 'electricista_rolando', name: 'Electricista Rolando', defenseMode: 'listen', team: [['gequito', 41], ['zumbador', 42]] },
  meteorologa_ines: { id: 'meteorologa_ines', name: 'Meteoróloga Inés', defenseMode: 'type', team: [['tijeretita', 41], ['dantito', 42]] },
  marinera_paz: { id: 'marinera_paz', name: 'Marinera Paz', defenseMode: 'speak', team: [['dantito', 42], ['zumbador', 42]] },
  // After gym 7: the lighthouse in the storm (plans/silencio-finale.md), Equipo Silencio's Silenciosos and Callada.
  silencioso16: { id: 'silencioso16', name: 'Silencioso', defenseMode: 'listen', team: [['murcielon', 42], ['taranton', 42]] },
  silenciosa17: { id: 'silenciosa17', name: 'Silenciosa', defenseMode: 'listen', team: [['mordiscon', 42], ['murcielon', 43]] },
  silencioso18: { id: 'silencioso18', name: 'Silencioso', defenseMode: 'type', team: [['petroglifon', 42], ['tinajon', 43]] },
  silenciosa19: { id: 'silenciosa19', name: 'Silenciosa', defenseMode: 'listen', team: [['lagarton', 43], ['taranton', 43]] },
  silencioso20: { id: 'silencioso20', name: 'Silencioso', defenseMode: 'listen', team: [['murcielon', 43], ['garrobon', 44]] },
  silenciosa21: { id: 'silenciosa21', name: 'Silenciosa', defenseMode: 'type', team: [['tinajon', 43], ['mordiscon', 44]] },
  silencioso22: { id: 'silencioso22', name: 'Silencioso', defenseMode: 'listen', team: [['taranton', 44], ['petroglifon', 44]] },
  silenciosa23: { id: 'silenciosa23', name: 'Silenciosa', defenseMode: 'type', team: [['fragaton', 44], ['murcielon', 45]] },
  silencioso24: { id: 'silencioso24', name: 'Silencioso', defenseMode: 'listen', team: [['garrobon', 44], ['lagarton', 45]] },
  silencioso25: { id: 'silencioso25', name: 'Silencioso', defenseMode: 'listen', team: [['taranton', 45], ['mordiscon', 45], ['murcielon', 45]] },
  silenciosa26: { id: 'silenciosa26', name: 'Silenciosa', defenseMode: 'type', team: [['tinajon', 45], ['garrobon', 46]] },
  callada2: { id: 'callada2', name: 'Callada', defenseMode: 'listen', team: [['murcielon', 46], ['taranton', 46], ['mordiscon', 47], ['lagarton', 47], ['garrobon', 48]] },
  trueno: { id: 'trueno', name: 'Líder Trueno', defenseMode: 'listen', team: [['fragaton', 47], ['garrobon', 48], ['tigrillo', 48], ['danton', 50]] },
  // Ciudad Ceniza's lava fields: about 8 below Trueno at first, rising to 9 below Aurora's 58 (the user).
  bombero_julio: { id: 'bombero_julio', name: 'Bombero Julio', defenseMode: 'choose', team: [['salamandrita', 42], ['garrobon', 43]] },
  vulcanologa_eva: { id: 'vulcanologa_eva', name: 'Vulcanóloga Eva', defenseMode: 'listen', team: [['salamandrita', 43], ['zopiloton', 44]], rematch: true },
  arqueologo_saul: { id: 'arqueologo_saul', name: 'Arqueólogo Saúl', defenseMode: 'type', team: [['petroglifon', 44], ['culebrita', 44]] },
  excursionista_pili: { id: 'excursionista_pili', name: 'Excursionista Pili', defenseMode: 'choose', team: [['basiliquito', 45], ['tinajon', 45]], rematch: true },
  guardaparque_nestor: { id: 'guardaparque_nestor', name: 'Guardaparque Néstor', defenseMode: 'listen', team: [['lagarton', 46], ['garrobon', 46]] },
  cronista_amalia: { id: 'cronista_amalia', name: 'Cronista Amalia', defenseMode: 'type', team: [['culebrita', 47], ['salamandron', 48], ['carablanca', 49]], rematch: true },
  // Gym 8, the old capital's archive (Dragón): Doña Aurora's students with the young forms, then her.
  historiadora_clara: { id: 'historiadora_clara', name: 'Historiadora Clara', defenseMode: 'type', team: [['culebrita', 49], ['basiliquito', 50]] },
  restaurador_efren: { id: 'restaurador_efren', name: 'Restaurador Efrén', defenseMode: 'listen', team: [['salamandrita', 49], ['lagartito', 50]] },
  archivera_luz: { id: 'archivera_luz', name: 'Archivera Luz', defenseMode: 'speak', team: [['basiliquito', 50], ['culebrita', 50]] },
  aurora: { id: 'aurora', name: 'Líder Aurora', defenseMode: 'type', team: [['gliptodon', 54], ['lagarton', 55], ['basilisco', 55], ['salamandron', 56], ['emplumon', 58]] },
};

/**
 * Every trainer in the order you meet them on the way through the story, leg by leg (each leg ends at a gym), for the
 * battles page (batallas.html) to show the difficulty curve. Optional trainers sit where you can first reach them.
 * The data test checks that every trainer is here once.
 */
export const BATTLE_ORDER: { leg: string; en: string; trainers: string[] }[] = [
  { leg: 'Rutas 1–2 → Gimnasio Brisa', en: 'Routes 1–2 → gym 1', trainers: ['sofia', 'rosita', 'javi', 'mateo', 'tomas', 'valeria', 'andres', 'ivan', 'paloma'] },
  {
    leg: 'Ruta 3 → Cueva del Eco',
    en: 'Route 3 and the cave',
    trainers: ['rodrigo', 'isabel', 'pablo', 'kevin', 'camila', 'ernesto', 'marcos', 'raul', 'daniela', 'federico', 'javier', 'rocio'],
  },
  {
    leg: 'Ruta 4, el cañón → Villa Ocote',
    en: 'Route 4, the canyon, the mine → gym 2',
    trainers: ['armando', 'elena', 'lucia', 'julio', 'rosa', 'lucas1', 'silencioso1', 'silencioso2', 'silencioso3', 'silencioso4', 'capataz', 'tito', 'rosario', 'petra'],
  },
  {
    leg: 'Rutas 5–6 → Playa Carey',
    en: 'Routes 5–6, the turtle beach → gym 3',
    trainers: [
      'ramon', 'laura', 'esteban', 'juana', 'hugo', 'mario', 'andrea', 'tono',
      'surfista1', 'banista1', 'pescador_r7', 'surfista2', 'banista2', 'turista_r7',
      'lucas2', 'silencioso8', 'silencioso9', 'silencioso10', 'callada',
      'surfista_gym', 'salvavidas', 'banista_gym', 'marina',
    ],
  },
  {
    leg: 'Ruta 7, el volcán, Rutas 8–9 → Ciudad Chispa',
    en: 'Route 7, the volcano, Routes 8–9 → gym 4',
    trainers: [
      'campesino', 'vaquera_r8', 'pescadora_r8', 'turista_r8', 'cortador', 'cortadora', 'granjero', 'ciclista', 'cortadora_marta', 'cortador_wilmer',
      'guardaparque1', 'vulcanologa1', 'guardaparque2', 'excursionista_noel', 'vulcanologa_sara', 'fotografo_max', 'vulcanologo2',
      'lucas3', 'silencioso5', 'silencioso6', 'silencioso7', 'sigilo',
      'campesina_r9', 'ciclista_r9', 'excursionista_r9', 'vulcanologo_oscar', 'excursionista_lidia', 'guardaparque_ivan',
      'polvorera', 'malabarista', 'fritanguero', 'tizon',
    ],
  },
  {
    leg: 'El río, el lago, la selva, el templo → Villa Jaguar',
    en: 'Surf: the river and the lake, the jungle, the temple → gym 5',
    trainers: [
      'nadadora_rosa', 'nadador_chema', 'nadadora_ivania', 'nadador_pancho', 'nadadora_karla',
      'nadador_tomas', 'nadadora_elena', 'nadador_rodolfo', 'nadadora_lucia',
      'exploradora_ines', 'biologa_maite', 'fotografo_rene', 'silencioso11',
      'silenciosa12', 'buscatesoros_leo', 'silencioso13', 'arqueologo_tito', 'silenciosa14', 'silencioso15', 'buscatesoros_vero', 'mutis',
      'jardinera_azucena', 'yerbero_chepe', 'botanica_iris', 'ortiga',
    ],
  },
  {
    leg: 'Ruta 10, la niebla → Villa Bruma',
    en: 'Route 10 up to Villa Bruma, the fog north of it → gym 6',
    trainers: [
      'campista_noemi', 'excursionista_diego', 'cafetalero_ramiro', 'recolector_wilber', 'lenador_mauro', 'pescador_beto',
      'guardaparque_sonia', 'exploradora_vicky', 'ornitologa_celia', 'pintora_gaby',
      'campista_lorena', 'excursionista_rodrigo', 'lenador_abel', 'espeleologo_ismael', 'observadora_marta', 'cafetalero_julio',
      'ciclista_kevin', 'guardaparque_elena', 'musico_rafa', 'turista_paola',
      'barista_joel', 'sonadora_alba', 'adivino_teo', 'esperanza',
    ],
  },
  {
    leg: 'Ruta 11, el lago de la tormenta → Puerto Rayo',
    en: 'Route 11 from Route 10, the stormy lake → gym 7',
    trainers: [
      'excursionista_hugo', 'ornitologa_irene', 'campista_leo', 'pescador_chepe', 'pescadora_rosa', 'pintora_luisa', 'guardaparque_tono',
      'pescador_memo', 'fotografa_nora',
      'nadador_kiko', 'nadadora_vale', 'pescador_ruben',
      'electricista_rolando', 'meteorologa_ines', 'marinera_paz', 'trueno',
    ],
  },
  {
    leg: 'El faro en la tormenta',
    en: 'After gym 7: the lake in the storm, out to the lighthouse',
    trainers: [
      'silencioso16', 'silenciosa17', 'silencioso18', 'silenciosa19', 'silencioso20', 'silenciosa21', 'silencioso22',
      'silencioso24', 'silenciosa23', 'silencioso25', 'silenciosa26', 'callada2',
    ],
  },
  {
    leg: 'Los campos de lava → Ciudad Ceniza',
    en: 'Strength, the lava fields of the old capital → gym 8',
    trainers: [
      'bombero_julio', 'vulcanologa_eva', 'arqueologo_saul', 'excursionista_pili', 'guardaparque_nestor', 'cronista_amalia',
      'historiadora_clara', 'restaurador_efren', 'archivera_luz', 'aurora',
    ],
  },
];
