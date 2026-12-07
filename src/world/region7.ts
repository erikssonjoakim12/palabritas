import { sfx } from '../engine/sfx';
import { G, flag, setFlag } from '../game/state';
import { trainerBattle } from '../battle/battle';
import { TRAINERS } from '../data/trainers';
import { info } from '../ui/textbox';
import { talk, fight, gymLeader, lines, as, heal, blackout, crossOut, cutTo, gift, pay } from './flows';
import { TOWN7 } from './maps/region7';
import type { Line } from './maps';
import { warp, scriptedStep, refreshNpcs, currentMap, sceneWhen, type ScriptFn } from './world';

/*
  Region 7 (plans/region7-8.md): Ruta 11 through the rainy cloud forest, and Puerto Rayo on its stormy lake. Gym 7 is
  the lighthouse keeper's house: Trueno's Eléctrico team, and the Medalla Rayo, the 7th: with it, Strength.
*/

/** The lighthouse keeper: gym 7 (Eléctrico). */
const trueno = () =>
  gymLeader('trueno', {
    medal: ['Rayo', 'Lightning'],
    intro: [
      ['¡Ahoy, {name}! Pasa, pasa, que afuera llueve a cántaros.', 'Ahoy, {name}! Come in, come in, it’s pouring outside.'],
      ['Soy Trueno, el farero. Cuido la luz que guía a los barcos cuando hay tormenta.', 'I’m Trueno, the lighthouse keeper. I look after the light that guides the boats when there’s a storm.'],
      ['Y la tormenta me enseñó una cosa: la energía hay que usarla bien, o te quema.', 'And the storm taught me one thing: energy has to be used well, or it burns you.'],
    ],
    ready: ['¿Estás list{o/a} para la tormenta?', 'Are you ready for the storm?'],
    notReady: ['Bien pensado. Con este tiempo, nadie sale sin paraguas.', 'Good thinking. In this weather, nobody goes out without an umbrella.'],
    go: ['¡Que caigan los rayos!', 'Let the lightning strike!'],
    outro: ['¡Qué tormenta! Hace años que nadie me apagaba la luz así.', 'What a storm! It’s been years since anyone put my light out like that.'],
    handOver: [['Te ganaste la Medalla Rayo. Brilla como el faro en la noche.', 'You’ve earned the Lightning Medal. It shines like the lighthouse at night.']],
    after: [
      ['Con siete medallas, tus Palabritas más fuertes pueden mover rocas enormes.', 'With seven medals, your strongest Palabritas can move huge boulders.'],
      ['Elige FUERZA en el menú de tus Palabritas, o habla con una roca, y empújala caminando.', 'Choose FUERZA in your Palabritas menu, or talk to a boulder, and push it by walking.'],
      ['¿Viste la roca al lado del gimnasio? Hay algo escondido detrás. ¡Prueba allí!', 'Did you see the boulder next to the gym? There’s something hidden behind it. Try it there!'],
      ['Dicen que junto al volcán hay una ciudad antigua, cerrada por las rocas de la lava. Nadie ha entrado en años.', 'They say there’s an ancient city by the volcano, closed off by the lava’s boulders. Nobody has gone in for years.'],
    ],
    beaten: [['Cuando hay tormenta, enciendo el faro y pienso en nuestra batalla.', 'When there’s a storm, I light the lighthouse and think about our battle.']],
  });

// ---------- The lighthouse in the storm (plans/silencio-finale.md) ----------

/**
 * The light goes out, on your first step out of Trueno's house with the Medalla Rayo: Marisol radios from the
 * lighthouse that Equipo Silencio has taken it, and Trueno asks you to swim out (the channel south of town).
 */
async function faroApagado() {
  sfx('alert');
  await info('De repente, a lo lejos, sobre el lago, la luz del faro se apaga.', { en: 'Suddenly, far away over the lake, the lighthouse’s light goes out.' });
  await info('Trueno sale corriendo de su casa, con la radio en la mano.', { en: 'Trueno runs out of his house, with the radio in his hand.' });
  await as('marinera',
    ['«¡Trueno! ¡Aquí Marisol, en el faro! Llegó gente de negro... Pusieron una máquina arriba, con un pararrayos...»', '"Trueno! Marisol here, at the lighthouse! People in black came... They put a machine up top, with a lightning rod..."'],
    ['«¡Shhh! ¡Ya vienen! ¡Ayúd...!»', '"Shhh! They’re coming! Hel...!"'],
  );
  await info('(La radio se queda en silencio.)', { en: '(The radio goes silent.)' });
  await as('trueno',
    ['¡Equipo Silencio! Quieren los rayos de la tormenta para su máquina.', 'Equipo Silencio! They want the storm’s lightning for their machine.'],
    ['Sin la luz del faro, ningún barco volverá al puerto esta noche. Y con estas olas, mi bote no puede salir.', 'Without the lighthouse’s light, no boat will come back to port tonight. And with these waves, my boat can’t go out.'],
    ['Pero una Palabrita que nade, sí. Al sur del pueblo hay un canal entre las rocas: lleva al faro.', 'But a Palabrita that swims can. South of town there’s a channel between the rocks: it leads to the lighthouse.'],
    ['Por favor, {name}: ¡salva a Marisol y enciende el faro!', 'Please, {name}: save Marisol and light the lighthouse!'],
  );
  setFlag('faroApagado');
}
sceneWhen(() => currentMap().id === 'rayo' && flag('beat:trueno') && !flag('faroApagado') && !G.demo, faroApagado);

/** The channel through the rocks south of town: shut by the waves until the light goes out. */
async function canalFaro() {
  if (!flag('faroApagado')) {
    await info('Más allá de las rocas, las olas son enormes. Mejor no ir.', { en: 'Beyond the rocks, the waves are huge. Better not go.' });
    return scriptedStep('up');
  }
  if (!flag('faroEncendido')) await info('Más allá de las rocas, el lago está oscuro como la noche...', { en: 'Beyond the rocks, the lake is as dark as night...' });
  await warp('lago_faro', 15, 1, 'down');
}

/** The fisherman's hut halfway: a rest by his stove, and a tip about the lightning. */
async function pescadorChoza() {
  await lines(
    ['¡Pasa, pasa! Nadie sale al lago con esta tormenta... menos tú.', 'Come in, come in! Nobody goes out on the lake in this storm... except you.'],
    ['Descansa un poco junto a la estufa. Tus Palabritas también.', 'Rest a bit by the stove. Your Palabritas too.'],
  );
  await heal();
  await info('{name} y sus Palabritas descansaron. ¡Se sienten mucho mejor!', { en: '{name} and their Palabritas rested. They feel much better!' });
  if (!flag('faroEncendido'))
    await lines(['El faro está al sur. Cuando caiga un rayo, mira bien: por un momento verás todo el lago.', 'The lighthouse is to the south. When lightning strikes, look carefully: for a moment you’ll see the whole lake.']);
}

/** The lighthouse's generator: Equipo Silencio switched it off. */
async function generadorFaro() {
  if (flag('faroLuz')) return info('El generador hace «rum, rum, rum». Hay luz en el faro.', { en: 'The generator goes "rum, rum, rum". There’s light in the lighthouse.' });
  await info('Es el generador del faro. Alguien lo apagó.', { en: 'It’s the lighthouse’s generator. Someone switched it off.' });
  sfx('hit');
  setFlag('faroLuz');
  refreshNpcs();
  await info('¡Bajas la palanca! «Rum, rum, rum»... El generador arranca, y se encienden las luces.', { en: 'You pull the lever! "Rum, rum, rum"... The generator starts, and the lights come on.' });
}

/** Marisol, Trueno's assistant, hiding by the radio: in the dark, then lit, then the call to the boats (the future). */
async function marisol() {
  if (flag('faroTerminado')) return lines(['¡Gracias, {name}! Los barcos ya están en el puerto.', 'Thank you, {name}! The boats are in port now.']);
  if (!flag('faroLuz'))
    return lines(
      ['¡Shhh! Soy Marisol, la ayudante de Trueno. Me escondí aquí, en la oscuridad.', 'Shhh! I’m Marisol, Trueno’s assistant. I hid here, in the dark.'],
      ['Apagaron el generador: está en la esquina, junto a la puerta. Sin luz no funciona la radio.', 'They switched off the generator: it’s in the corner, by the door. Without power the radio doesn’t work.'],
    );
  if (!flag('faroEncendido'))
    return lines(
      ['¡Hay luz! Ahora falta la lámpara, arriba. Pero la jefa de Equipo Silencio está allí, con su máquina.', 'There’s light! Now the lamp is left, upstairs. But Equipo Silencio’s boss is there, with her machine.'],
      ['Cuando el faro esté encendido, ven: hablaremos con los barcos por la radio.', 'When the lighthouse is lit, come: we’ll talk to the boats on the radio.'],
    );
  await lines(
    ['¡El faro está encendido! Ahora, la radio. Los barcos están perdidos en la tormenta...', 'The lighthouse is lit! Now, the radio. The boats are lost in the storm...'],
    ['Ayúdame a decirles qué va a pasar. Para eso usamos el futuro: «llegarán», «podrán».', 'Help me tell them what’s going to happen. For that we use the future: "llegarán" (they will arrive), "podrán" (they will be able to).'],
  );
  await crossOut('Completa: «¡Atención, barcos! Con la luz del faro, ustedes ___ volver al puerto.»', 'Attention, boats! With the lighthouse’s light, you ___ come back to port.', 'podrán', [
    ['pudieron', ['«Pudieron» es pasado. Los barcos todavía no volvieron: es futuro, «podrán».', '"Pudieron" is the past. The boats haven’t come back yet: it’s the future, "podrán".']],
    ['podían', ['«Podían» describe cómo era antes. Para lo que va a pasar, usa el futuro: «podrán».', '"Podían" describes how things used to be. For what’s going to happen, use the future: "podrán".']],
  ]);
  await crossOut('Completa: «En diez minutos, todos los barcos ___ a casa.»', 'In ten minutes, all the boats ___ home.', 'llegarán', [
    ['llegaron', ['«Llegaron» ya pasó. «En diez minutos» es el futuro: «llegarán».', '"Llegaron" already happened. "In ten minutes" is the future: "llegarán".']],
    ['llegaban', ['«Llegaban» es algo que pasaba muchas veces antes. Aquí hablamos de lo que va a pasar: «llegarán».', '"Llegaban" is something that happened many times before. Here we talk about what’s going to happen: "llegarán".']],
  ]);
  await info('«Aquí el barco Gaviota. ¡Vemos la luz del faro! Volvemos a casa. ¡Gracias!»', { en: '"This is the boat Gaviota. We see the lighthouse’s light! We’re coming home. Thank you!"' });
  await lines(['¡Lo lograste, {name}! Ven, te llevo al pueblo en el bote de Trueno. Con la luz, ya no hay peligro.', 'You did it, {name}! Come, I’ll take you to town in Trueno’s boat. With the light, there’s no danger anymore.']);
  await cutTo(['A la mañana siguiente...', 'The next morning...'], 'rayo', 45, 30, 'down');
  await as('trueno',
    ['¡{name}! Marisol me contó todo. Gracias: todos los barcos volvieron a casa.', '{name}! Marisol told me everything. Thank you: every boat came home.'],
    ['Esto es para ti. ¡Te lo ganaste!', 'This is for you. You earned it!'],
  );
  await gift('revivir', 3, 'tres Revivires', 'three Revives');
  await pay(3000);
  await as('trueno',
    ['Los pescadores vieron el bote negro anoche. Iba hacia el volcán... hacia la ciudad antigua, Ciudad Ceniza.', 'The fishermen saw the black boat last night. It was heading for the volcano... toward the old city, Ciudad Ceniza.'],
    ['Si Equipo Silencio enciende esa máquina, todo el país se callará. Ten cuidado, {name}.', 'If Equipo Silencio switches that machine on, the whole country will go silent. Be careful, {name}.'],
  );
  setFlag('faroTerminado');
}

/** The lighthouse's lens in the lamp room: it needs the generator, and Callada out of the way (she sees you first). */
async function lenteFaro() {
  if (flag('faroEncendido')) return info('La luz del faro gira y gira sobre el lago.', { en: 'The lighthouse’s light turns and turns over the lake.' });
  if (!flag('faroLuz')) return info('Es la lámpara del faro, apagada. No hay electricidad: el generador está abajo.', { en: 'It’s the lighthouse’s lamp, switched off. There’s no power: the generator is downstairs.' });
  sfx('heal');
  setFlag('faroEncendido');
  refreshNpcs();
  await info('¡Clic! La lámpara se enciende, y su luz empieza a girar sobre el lago.', { en: 'Click! The lamp lights up, and its light starts turning over the lake.' });
  await info('En la luz, a lo lejos, se ve un bote negro... Va hacia el volcán.', { en: 'In the light, far away, you see a black boat... It’s heading for the volcano.' });
  await info('Abajo, Marisol te llama: «¡{name}! ¡Ven a la radio!»', { en: 'Downstairs, Marisol calls you: "{name}! Come to the radio!"' });
}

/** Callada at the top, with the Gran Silenciador charged by the storm. She runs with it to a black boat. */
async function callada2() {
  if (flag('beat:callada2')) return;
  await as('callada',
    ['¡Shhh! ¿Tú otra vez, {name}? ¿Te acuerdas de mí? La playa de las tortugas...', 'Shhh! You again, {name}? Remember me? The turtle beach...'],
    ['Mira esta máquina: el Gran Silenciador. Esta noche, los rayos de la tormenta la cargarán.', 'Look at this machine: the Gran Silenciador. Tonight, the storm’s lightning will charge it.'],
    ['Y mañana, Don Sigilo la encenderá. ¡Todo el país se callará para siempre!', 'And tomorrow, Don Sigilo will switch it on. The whole country will go silent forever!'],
  );
  const res = await trainerBattle(TRAINERS.callada2, { look: 'callada', outro: ['¡Shhh! Otra vez tú...', 'Shhh! You again...'] });
  if (res === 'lose') return blackout();
  await as('callada',
    ['No importa. ¿Ves? La máquina ya está llena de rayos.', 'It doesn’t matter. See? The machine is already full of lightning.'],
    ['Don Sigilo nos espera. ¡Pronto nadie hablará!', 'Don Sigilo is waiting for us. Soon nobody will speak!'],
  );
  setFlag('beat:callada2');
  sfx('door');
  refreshNpcs();
  await info('(Callada se lleva la máquina y baja corriendo por la escalera.)', { en: '(Callada takes the machine and runs down the stairs.)' });
  await info('(Abajo se oye un motor. Un bote se aleja en la tormenta.)', { en: '(Below, an engine starts. A boat speeds off into the storm.)' });
}

/** Someone in Puerto Rayo: before the light goes out, while it's out, and once the boats are home. */
const byLighthouse = (before: Line[], dark: Line[], after: Line[]): ScriptFn => () =>
  lines(...(flag('faroTerminado') ? after : flag('faroApagado') ? dark : before));

export const REGION7: Record<string, ScriptFn> = {
  // ----- Ruta 11 -----
  excursionista_hugo: fight(
    'excursionista_hugo',
    ['¡Qué lluvia! Pero un buen excursionista nunca se queda en casa.', 'What rain! But a good hiker never stays home.'],
    ['¡Uf! Estoy empapado... y derrotado.', 'Phew! I’m soaked... and beaten.'],
    ['Si sigues el camino hacia el este, llegas al lago de las tormentas.', 'If you follow the path east, you reach the lake of storms.'],
  ),
  ornitologa_irene: fight(
    'ornitologa_irene',
    ['¡Shh! Estoy esperando a un quetzal. Bueno... mientras tanto, ¡luchemos!', 'Shh! I’m waiting for a quetzal. Well... in the meantime, let’s battle!'],
    ['¡Ay! Y el quetzal todavía no viene.', 'Oh! And the quetzal still isn’t here.'],
    ['Con la lluvia, los pájaros se esconden. Hay que tener paciencia.', 'In the rain, the birds hide. You have to be patient.'],
  ),
  campista_leo: fight(
    'campista_leo',
    ['Mi tienda de campaña se mojó toda. ¡Por lo menos tengo ganas de pelear!', 'My tent got all wet. At least I feel like battling!'],
    ['Perdí la batalla y la tienda. ¡Qué día!', 'I lost the battle and the tent. What a day!'],
    ['Mañana vuelvo a intentarlo. Con sol, espero.', 'Tomorrow I’ll try again. With sun, I hope.'],
  ),
  pescador_chepe: fight(
    'pescador_chepe',
    ['¡Picó algo! Ah, no... eres tú. ¡Bueno, a pelear!', 'Something bit! Oh, no... it’s you. Well, let’s battle!'],
    ['Se me escapó la batalla, como los peces.', 'The battle got away from me, like the fish.'],
    ['En el pantano hay que tener paciencia. Los peces grandes salen cuando llueve.', 'In the swamp you have to be patient. The big fish come out when it rains.'],
  ),
  pescadora_rosa: fight(
    'pescadora_rosa',
    ['Llevo horas aquí y no pica nada. ¡Por lo menos tú sí viniste!', 'I’ve been here for hours and nothing’s biting. At least you came!'],
    ['¡Qué mala suerte tengo hoy!', 'What bad luck I have today!'],
    ['Mi abuelo pescaba aquí. Decía que en el pantano vive un caimán enorme.', 'My grandpa used to fish here. He said a huge caiman lives in the swamp.'],
  ),
  pescador_memo: fight(
    'pescador_memo',
    ['¡Shh! Vas a asustar a los peces. ¡Ahora tienes que pelear conmigo!', 'Shh! You’re going to scare the fish. Now you have to battle me!'],
    ['Está bien, está bien. De todas formas, ya no hay peces.', 'Fine, fine. There are no fish anyway.'],
    ['Aquí, junto al puente, el agua es más profunda. Ahí se esconden los grandes.', 'Here, by the bridge, the water is deeper. That’s where the big ones hide.'],
  ),
  pintora_luisa: fight(
    'pintora_luisa',
    ['Pinto la lluvia. ¿Sabes lo difícil que es pintar algo que se mueve?', 'I paint the rain. Do you know how hard it is to paint something that moves?'],
    ['Mi cuadro se mojó... pero me gusta cómo quedó.', 'My painting got wet... but I like how it turned out.'],
    ['A veces los errores son los mejores cuadros.', 'Sometimes mistakes are the best paintings.'],
  ),
  guardaparque_tono: fight(
    'guardaparque_tono',
    ['Cuido este bosque. Y a los que pasan por él los pongo a prueba.', 'I look after this forest. And I test the ones who come through it.'],
    ['Pasaste la prueba. El bosque está en buenas manos.', 'You passed the test. The forest is in good hands.'],
    ['El río baja hasta el lago. Allá abajo está ' + TOWN7 + '.', 'The river runs down to the lake. Down there is ' + TOWN7 + '.'],
  ),
  fotografa_nora: fight(
    'fotografa_nora',
    ['¡Quiero una foto de un rayo! Mientras espero... ¿una batalla?', 'I want a photo of a lightning bolt! While I wait... a battle?'],
    ['¡Click! Esa foto de tu victoria quedó perfecta.', 'Click! That photo of your victory came out perfect.'],
    ['Los rayos son rápidos. Hay que estar list{o/a} siempre.', 'Lightning is fast. You always have to be ready.'],
  ),

  // ----- Puerto Rayo: the lake -----
  nadador_kiko: fight(
    'nadador_kiko',
    ['¡Con lluvia o sin lluvia, yo nado todos los días!', 'Rain or no rain, I swim every day!'],
    ['¡Glub! Me tragué medio lago.', 'Glub! I swallowed half the lake.'],
    ['Cuidado con los lagartos. Parecen troncos, pero no lo son.', 'Watch out for the caimans. They look like logs, but they aren’t.'],
  ),
  nadadora_vale: fight(
    'nadadora_vale',
    ['¡Nado de isla en isla! ¿Me alcanzas?', 'I swim from island to island! Can you catch me?'],
    ['¡Eres más rápid{o/a} que una tijereta!', 'You’re faster than a frigatebird!'],
    ['Desde el agua, el faro se ve precioso de noche.', 'From the water, the lighthouse looks beautiful at night.'],
  ),
  pescador_ruben: fight(
    'pescador_ruben',
    ['En esta isla nadie me molesta... ¡hasta ahora!', 'On this island nobody bothers me... until now!'],
    ['Se me escapó el pez y la batalla.', 'Both the fish and the battle got away from me.'],
    ['Un lagarto viejo vive bajo mi isla. Me da consejos cuando no pican los peces.', 'An old caiman lives under my island. It gives me advice when the fish aren’t biting.'],
  ),
  pescadora_rayo: byLighthouse(
    [
      ['Aquí llueve casi todos los días. Las casas están en las islas, y nos movemos por los puentes.', 'It rains here almost every day. The houses are on the islands, and we get around on the bridges.'],
      ['Si nadas con una Palabrita, cuidado: en el lago viven los lagartos.', 'If you swim with a Palabrita, careful: the caimans live in the lake.'],
    ],
    [['¡El faro se apagó! Mi esposo está pescando en el lago... ¿Cómo volverá sin la luz?', 'The lighthouse went out! My husband is fishing on the lake... How will he come back without the light?']],
    [['¡Mi esposo volvió anoche, gracias a la luz del faro! Dice que vio un bote negro ir hacia el volcán.', 'My husband came back last night, thanks to the lighthouse’s light! He says he saw a black boat heading for the volcano.']],
  ),
  nino_rayo: byLighthouse(
    [
      ['¡El farero Trueno es el líder del gimnasio! Habla por la radio con los barcos.', 'Trueno the lighthouse keeper is the gym leader! He talks to the boats on the radio.'],
      ['Sus Palabritas son eléctricas. ¡Una vez apagó todas las luces del pueblo!', 'His Palabritas are electric. Once he turned off all the lights in town!'],
    ],
    [['¡El faro está apagado! ¿Quién lo apagó? ¡Trueno nunca lo apaga!', 'The lighthouse is dark! Who switched it off? Trueno never switches it off!']],
    [['¡Tú encendiste el faro! Cuando sea grande, yo también nadaré hasta allá.', 'You lit the lighthouse! When I grow up, I’ll swim out there too.']],
  ),
  vecino_rayo: talk(
    [`Bienvenid{o/a} a ${TOWN7}. Las tormentas vienen del lago y se van al volcán.`, `Welcome to ${TOWN7}. The storms come from the lake and go off to the volcano.`],
    ['El muelle lleva a las islas. ¡No te resbales!', 'The pier leads to the islands. Don’t slip!'],
  ),
  viajera_rayo: talk(
    ['Al sur de las islas hay un camino que baja hasta la Ruta 3, cerca de Ciudad Brisa.', 'South of the islands there’s a path that goes down to Route 3, near Ciudad Brisa.'],
    ['Hay un saltito que solo se baja. Para subir, hay que cortar el arbolito de al lado.', 'There’s a little ledge you can only jump down. To come up, you have to cut the little tree beside it.'],
  ),
  pescador_casa_rayo: talk(
    ['Mi abuelo construyó esta casa sobre el agua. Cuando hay tormenta, se mueve un poquito.', 'My grandpa built this house over the water. When there’s a storm, it moves a little.'],
  ),
  abuela_rayo: talk(
    ['Antes llegábamos aquí en bote. Ahora los jóvenes vuelan con sus Palabritas.', 'Before, we came here by boat. Now the young people fly with their Palabritas.'],
    ['Yo prefiero el bote. ¡Y una hamaca!', 'I prefer the boat. And a hammock!'],
  ),
  guia_rayo: talk(
    ['¡Hola! Te doy un consejo: las Palabritas eléctricas no le hacen nada a las de tipo Tierra.', 'Hi! Here’s a tip: Electric Palabritas do nothing to Ground types.'],
    ['El equipo del farero se defiende escuchando. ¡Abre bien los oídos!', 'The lighthouse keeper’s crew defends by listening. Keep your ears open!'],
  ),
  electricista_rolando: fight(
    'electricista_rolando',
    ['Yo arreglo los cables del faro. ¿Sabes cuánta electricidad hay aquí?', 'I fix the lighthouse’s cables. Do you know how much electricity there is in here?'],
    ['¡Cortocircuito!', 'Short circuit!'],
    ['El farero es muy fuerte. Su Dantón es como una tormenta.', 'The lighthouse keeper is very strong. His Dantón is like a storm.'],
  ),
  meteorologa_ines: fight(
    'meteorologa_ines',
    ['Pronóstico de hoy: lluvia, viento... ¡y una derrota para ti!', 'Today’s forecast: rain, wind... and a defeat for you!'],
    ['Mi pronóstico falló. Pasa a menudo.', 'My forecast was wrong. It happens often.'],
    ['Mañana: nublado, con probabilidad de revancha.', 'Tomorrow: cloudy, with a chance of a rematch.'],
  ),
  marinera_paz: fight(
    'marinera_paz',
    ['¡Todos a bordo! Esta batalla va a ser movida.', 'All aboard! This battle is going to be rough.'],
    ['¡Hombre al agua! Bueno... mujer al agua.', 'Man overboard! Well... woman overboard.'],
    ['El capitán, digo, el farero, te espera arriba.', 'The captain, I mean, the lighthouse keeper, is waiting for you upstairs.'],
  ),
  trueno,

  // ----- The lighthouse in the storm -----
  canalFaro,
  pescador_choza: pescadorChoza,
  generadorFaro,
  marisol,
  lenteFaro,
  callada2,
  silencioso16: fight(
    'silencioso16',
    ['¡Alto! Nadie pasará al faro esta noche.', 'Stop! Nobody will get through to the lighthouse tonight.'],
    ['¡Shhh! Pasaste...', 'Shhh! You got through...'],
    ['La jefa está en el faro. Allá te esperará.', 'The boss is at the lighthouse. She’ll be waiting for you there.'],
  ),
  silenciosa17: fight(
    'silenciosa17',
    ['Mañana no habrá ruido en todo el país. ¿No será bonito?', 'Tomorrow there will be no noise in the whole country. Won’t that be lovely?'],
    ['¡Ay! Hiciste mucho ruido.', 'Oh! You made a lot of noise.'],
    ['Los rayos cargarán la máquina toda la noche.', 'The lightning will charge the machine all night.'],
  ),
  silencioso18: fight(
    'silencioso18',
    ['¡Mi balsa es pequeña, pero mi equipo es grande!', 'My raft is small, but my team is big!'],
    ['¡Me voy a caer al agua!', 'I’m going to fall in the water!'],
    ['Mañana volveré a tierra... si no me hundo antes.', 'Tomorrow I’ll go back to land... if I don’t sink first.'],
  ),
  silenciosa19: fight(
    'silenciosa19',
    ['Desde mi balsa lo veo todo. ¡Y te vi a ti!', 'From my raft I see everything. And I saw you!'],
    ['La lluvia no me dejó ver bien.', 'The rain didn’t let me see well.'],
    ['Cuando caiga un rayo, mira el lago: verás el camino.', 'When lightning strikes, look at the lake: you’ll see the way.'],
  ),
  silencioso20: fight(
    'silencioso20',
    ['¿Por qué nadas con esta tormenta? ¡Te vas a mojar!', 'Why are you swimming in this storm? You’re going to get wet!'],
    ['El que se mojó fui yo.', 'I’m the one who got wet.'],
    ['Las corrientes te llevarán lejos. Busca el agua tranquila.', 'The currents will carry you far. Look for the calm water.'],
  ),
  silenciosa21: fight(
    'silenciosa21',
    ['Equipo Silencio ganará. Lo dice Don Sigilo.', 'Equipo Silencio will win. Don Sigilo says so.'],
    ['Don Sigilo no dijo nada de esto...', 'Don Sigilo didn’t say anything about this...'],
    ['¿Sabes por qué Don Sigilo odia las palabras? Nadie lo sabe.', 'Do you know why Don Sigilo hates words? Nobody knows.'],
  ),
  silencioso22: fight(
    'silencioso22',
    ['¡Shhh! Ya casi llegas al faro... pero no pasarás.', 'Shhh! You’re almost at the lighthouse... but you won’t get through.'],
    ['Pasaste. ¡Shhh!', 'You got through. Shhh!'],
    ['Mañana todo será silencio. Ya lo verás.', 'Tomorrow everything will be silence. You’ll see.'],
  ),
  silenciosa23: fight(
    'silenciosa23',
    ['¡Alto ahí! Esta puerta está cerrada para ti.', 'Stop right there! This door is closed to you.'],
    ['¡Shhh! Bueno, la puerta está abierta.', 'Shhh! Fine, the door is open.'],
    ['Adentro está oscuro. Apagamos el generador.', 'It’s dark inside. We switched off the generator.'],
  ),
  silencioso24: fight(
    'silencioso24',
    ['¿Llegaste hasta aquí nadando? ¡Qué loc{o/a}!', 'You got all the way here swimming? How crazy!'],
    ['¡Nadas y luchas muy bien!', 'You swim and battle really well!'],
    ['La jefa Callada está arriba, con la máquina.', 'Boss Callada is upstairs, with the machine.'],
  ),
  silencioso25: fight(
    'silencioso25',
    ['¿Quién está ahí? ¡No veo nada!', 'Who’s there? I can’t see a thing!'],
    ['¡Ay! ¡Perdí en la oscuridad!', 'Oh! I lost in the dark!'],
    ['Si enciendes el generador, la jefa se enojará.', 'If you switch on the generator, the boss will get angry.'],
  ),
  silenciosa26: fight(
    'silenciosa26',
    ['¡Shhh! Aquí nadie hablará por la radio.', 'Shhh! Nobody will talk on the radio here.'],
    ['Bueno... habla si quieres.', 'Well... talk if you want.'],
    ['La máquina se cargará con los rayos. ¡Y luego, silencio!', 'The machine will charge with the lightning. And then, silence!'],
  ),
};
