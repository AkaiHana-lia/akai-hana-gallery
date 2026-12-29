(() => {
  const B = (es,en) => ({es,en});
  const say = (who,es,en) => ({who,es,en});
  const panel = (y,end,alt,before=[],after=[]) => ({y,end,alt,before,after});
  // Coordinates describe the original unaltered page art; the reader presents each
  // panel at native aspect ratio with accessible, independently translated text.
  const chapterOne = [
    {title:B('La llamada de la montaña','The Call of the Mountain'),panels:[
      panel(0,336,B('Montaña, santuario y bosque de arces bajo la luna.','A mountain shrine and maple forest beneath the moon.'),[B('Aquella noche, la montaña volvió a llamarla. Desde niña, Akai había escuchado aquella voz en sueños, pero nunca había conseguido comprender sus palabras.','That night, the mountain called to her once more. Ever since childhood, Akai had heard that voice in her dreams, yet she had never understood its words.')]),
      panel(347,1058,B('Akai mira hacia el santuario desde los escalones.','Akai looks up at the shrine from the stairs.'),[B('Esta vez, el susurro no nacía de su memoria. Venía de algún lugar más allá de los árboles.','This time, the whisper did not come from her memories. It came from somewhere beyond the trees.')]),
      panel(1068,1536,B('Akai vuelve el rostro al oír la llamada.','Akai turns her face towards the call.'),[],[say('akai','¿Por qué ahora?','Why now?')])
    ]},
    {title:B('El umbral del silencio','The Threshold of Silence'),panels:[
      panel(0,397,B('Los pasos de Akai por los últimos peldaños.','Akai’s steps climb the final stairs.'),[B('Akai ascendió los últimos peldaños. Cuanto más se acercaba al santuario, más profundo era el silencio. Ni siquiera el viento parecía atreverse a cruzar sus puertas.','Akai climbed the final steps. The closer she drew to the shrine, the deeper the silence became. Not even the wind seemed to dare cross its doors.')]),
      panel(407,944,B('Akai hace una reverencia ante la entrada del santuario.','Akai bows at the entrance to the shrine.'),[B('Hizo una reverencia antes de entrar. Tras el umbral, la esperaba algo que jamás habría imaginado.','She bowed before entering. Beyond the threshold, something she could never have imagined awaited her.')]),
      panel(953,1536,B('El interior del santuario está inundado y en ruinas.','The interior of the shrine is flooded and in ruins.'),[],[say('akai','¿Qué ha ocurrido aquí?','What happened here?')])
    ]},
    {title:B('El primer sello','The First Seal'),panels:[
      panel(0,325,B('Ondas misteriosas vibran en el agua.','Mysterious ripples tremble across the water.'),[B('Bajo la superficie del agua, algo comenzó a vibrar. Las columnas temblaron y varios fragmentos de piedra se desprendieron del techo.','Something began to tremble beneath the water. The pillars shook, and fragments of stone broke loose from the ceiling.')]),
      panel(333,693,B('Akai reacciona al desprendimiento de las piedras.','Akai reacts to the falling stones.'),[B('Akai levantó instintivamente la mano. Antes de que las piedras alcanzaran el suelo, quedaron suspendidas en el aire.','Akai instinctively raised her hand. Before the stones could reach the floor, they stopped in mid-air.')]),
      panel(701,1536,B('Las piedras flotan mientras las peonías de Akai brillan en carmesí.','Stones float as Akai’s peony tattoos shine crimson.'),[],[B('Una extraña luz carmesí recorrió las peonías de su brazo.','A strange crimson light travelled through the peonies on her arm.'),say('akai','¿He sido yo?','Did I do that?')])
    ]},
    {title:B('El desconocido','The Stranger'),panels:[
      panel(0,323,B('Las piedras caen y una luz dorada atraviesa el agua.','The stones fall as golden light pierces the water.'),[B('Las piedras cayeron de golpe. Una luz dorada atravesó las aguas del santuario, dibujando un círculo imposible entre las ruinas.','The stones fell all at once. A golden light pierced the waters of the shrine, tracing an impossible circle among the ruins.')]),
      panel(330,739,B('Akai ve una silueta en el portal dorado.','Akai sees a silhouette in the golden portal.'),[]),
      panel(746,1536,B('Nox emerge con su dragón mágico sellado en el pecho.','Nox emerges with the magical dragon sealed across his chest.'),[B('De aquella abertura emergió un hombre de ojos dorados. Sobre su pecho, la figura de un dragón parecía respirar.','A golden-eyed man emerged from the opening. Across his chest, the image of a dragon seemed to breathe.')],[B('Sus miradas se encontraron. Por un instante, ambos sintieron algo inexplicablemente familiar.','Their eyes met. For a moment, they both felt something inexplicably familiar.'),say('stranger','No deberías estar aquí.','You shouldn’t be here.')])
    ]},
    {title:B('Una alianza inesperada','An Unexpected Alliance'),panels:[
      panel(0,388,B('Akai desenvaina parcialmente su katana, desconfiada.','Akai partially draws her katana, wary.'),[],[say('akai','¿Y tú sí? ¿Quién eres?','And you should be? Who are you?')]),
      panel(395,754,B('Nox extiende su mano en señal de paz.','Nox extends a hand in a gesture of peace.'),[],[say('nox','Me llaman Nox. Baja la espada. No soy tu enemigo.','They call me Nox. Lower your sword. I’m not your enemy.')]),
      panel(760,1109,B('Akai y Nox se miran con atención.','Akai and Nox regard one another intently.'),[],[say('akai','Entonces, ¿por qué me has traído hasta aquí?','Then why did you bring me here?'),say('nox','Yo no te he llamado.','I wasn’t the one who called you.')]),
      panel(1116,1536,B('Ambos advierten nuevas ondas en el agua.','Both notice new ripples in the water.'),[],[B('La mirada de Nox se desvió hacia algo situado detrás de ella. El agua comenzó a estremecerse nuevamente.','Nox’s gaze shifted towards something behind her. The water began to tremble once more.')])
    ]},
    {title:B('La ciudad olvidada','The Forgotten City'),panels:[
      panel(0,308,B('Las aguas se aclaran y revelan una ciudad bajo la superficie.','The water clears to reveal a city beneath the surface.'),[B('Las ondas se expandieron entre las columnas. La oscuridad del agua desapareció, dejando al descubierto un mundo oculto bajo sus pies.','The ripples spread between the pillars. The darkness of the water faded, revealing a hidden world beneath their feet.')]),
      panel(314,717,B('Akai y Nox miran sorprendidos hacia las profundidades.','Akai and Nox stare into the depths in astonishment.'),[],[say('akai','Conozco este lugar…','I know this place…'),say('nox','¿Cómo es posible?','How is that possible?')]),
      panel(723,1536,B('Una civilización sumergida de templos, puentes y luces doradas.','A submerged civilisation of temples, bridges and golden lights.'),[B('Torres, templos y puentes de una civilización perdida descansaban en las profundidades. Miles de luces doradas comenzaron a encenderse.','Towers, temples and bridges of a lost civilisation lay in the depths. Thousands of golden lights began to awaken.')],[say('akai','Lo he visto en mis sueños.','I’ve seen it in my dreams.')])
    ]},
    {title:B('Lo que duerme bajo el agua','What Sleeps Beneath the Water'),panels:[
      panel(0,460,B('Las puertas del templo sumergido, adornadas con peonías y un dragón, se abren.','The gates of the submerged temple, adorned with peonies and a dragon, begin to open.'),[B('En las profundidades de la ciudad, las puertas de un antiguo templo comenzaron a abrirse.','Deep within the city, the gates of an ancient temple began to open.')]),
      panel(467,1023,B('Los sellos de Akai y Nox resplandecen a la vez.','Akai’s and Nox’s seals glow at the same moment.'),[],[B('El sello carmesí de Akai y el dragón de Nox resplandecieron al mismo tiempo. Entonces, una voz rompió el silencio.','Akai’s crimson seal and Nox’s dragon shone at the same moment. Then, a voice broke the silence.')]),
      panel(1028,1536,B('Akai y Nox miran sorprendidos hacia las puertas iluminadas.','Akai and Nox look in surprise towards the illuminated gates.'),[],[say('voice','Akai…','Akai…'),say('akai','¿Has oído eso?','Did you hear that?'),say('nox','Sí.','Yes.'),B('No era un sueño. Algo, en las profundidades, conocía su nombre.','It was no dream. Something in the depths knew her name.')])
    ]}
  ];
  const chapterTwo = [
  {
    "title": {
      "es": "El descenso",
      "en": "The Descent"
    },
    "panels": [
      {
        "y": 0,
        "end": 420,
        "alt": {
          "es": "Las aguas se apartan y revelan una escalera antigua.",
          "en": "The waters part to reveal an ancient staircase."
        },
        "before": [
          {
            "es": "Aquella voz no volvió a pronunciar su nombre. Sin embargo, las aguas comenzaron a apartarse, dejando al descubierto una escalera que descendía hacia la ciudad perdida.",
            "en": "The voice did not call her name again. Yet the waters began to part, revealing a stairway descending towards the lost city."
          }
        ],
        "after": []
      },
      {
        "y": 425,
        "end": 1026,
        "alt": {
          "es": "Akai y Nox contemplan las ruinas desde la escalinata.",
          "en": "Akai and Nox look at the ruins from the steps."
        },
        "before": [],
        "after": [
          {
            "es": "No sabemos qué nos espera ahí abajo.",
            "en": "We don't know what awaits us down there.",
            "who": "nox"
          },
          {
            "es": "Llevo toda mi vida soñando con este lugar. No pienso dar media vuelta ahora.",
            "en": "I've dreamed of this place my whole life. I'm not turning back now.",
            "who": "akai"
          }
        ]
      },
      {
        "y": 1030,
        "end": 1536,
        "alt": {
          "es": "Los dos descienden hacia la ciudad.",
          "en": "The two descend into the city."
        },
        "before": [],
        "after": [
          {
            "es": "Sin volver la vista atrás, Akai dio el primer paso. Nox la siguió.",
            "en": "Without looking back, Akai took the first step. Nox followed her."
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Los recuerdos del agua",
      "en": "Memories in the Water"
    },
    "panels": [
      {
        "y": 0,
        "end": 589,
        "alt": {
          "es": "La ciudad perdida se extiende bajo la luz dorada.",
          "en": "The lost city stretches out beneath golden light."
        },
        "before": [
          {
            "es": "Las calles permanecían desiertas. Sin embargo, Akai podía escuchar el murmullo de una ciudad que parecía seguir respirando.",
            "en": "The streets lay deserted. Yet Akai could hear the murmur of a city that seemed to still be breathing."
          }
        ],
        "after": []
      },
      {
        "y": 594,
        "end": 963,
        "alt": {
          "es": "Akai señala el reflejo del agua.",
          "en": "Akai points to the reflection in the water."
        },
        "before": [
          {
            "es": "Nox… Mira el agua.",
            "en": "Nox… Look at the water.",
            "who": "akai"
          }
        ],
        "after": [
          {
            "es": "En su reflejo aparecían personas que no estaban allí.",
            "en": "In its reflection appeared people who were not there."
          }
        ]
      },
      {
        "y": 967,
        "end": 1536,
        "alt": {
          "es": "Los reflejos muestran a los antiguos habitantes.",
          "en": "The reflections reveal the former inhabitants."
        },
        "before": [],
        "after": [
          {
            "es": "Quizá este lugar esté recordando a quienes lo habitaron.",
            "en": "Perhaps this place is remembering those who once lived here.",
            "who": "nox"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "La advertencia",
      "en": "The Warning"
    },
    "panels": [
      {
        "y": 0,
        "end": 257,
        "alt": {
          "es": "El agua se agita entre las ruinas.",
          "en": "The water churns among the ruins."
        },
        "before": [
          {
            "es": "Los reflejos desaparecieron de golpe. Los faroles comenzaron a apagarse y el agua se agitó con una fuerza imposible.",
            "en": "The reflections vanished in an instant. The lanterns began to go out, and the water churned with an impossible force."
          }
        ],
        "after": []
      },
      {
        "y": 262,
        "end": 758,
        "alt": {
          "es": "Una ola se acerca a los protagonistas.",
          "en": "A wave approaches the two protagonists."
        },
        "before": [],
        "after": [
          {
            "es": "¡Akai, cuidado!",
            "en": "Akai, look out!",
            "who": "nox"
          }
        ]
      },
      {
        "y": 765,
        "end": 1536,
        "alt": {
          "es": "Nox forma una barrera dorada contra el agua.",
          "en": "Nox forms a golden barrier against the water."
        },
        "before": [
          {
            "es": "Una barrera de luz dorada surgió ante ellos, deteniendo la enorme ola.",
            "en": "A barrier of golden light sprang up before them, stopping the enormous wave."
          }
        ],
        "after": [
          {
            "es": "¿También tú puedes hacer eso?",
            "en": "You can do that too?",
            "who": "akai"
          },
          {
            "es": "Ya tendremos tiempo de hablar. Ahora no.",
            "en": "There'll be time to talk. Not now.",
            "who": "nox"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Dos fuerzas",
      "en": "Two Forces"
    },
    "panels": [
      {
        "y": 0,
        "end": 383,
        "alt": {
          "es": "Un bloque de piedra obstruye el canal.",
          "en": "A stone slab blocks the canal."
        },
        "before": [
          {
            "es": "La barrera de Nox resistía, pero el agua seguía acumulándose contra ella. Akai descubrió un enorme bloque de piedra que obstruía el canal.",
            "en": "Nox's barrier held, but the water kept building against it. Akai spotted a huge slab of stone blocking the canal."
          }
        ],
        "after": []
      },
      {
        "y": 388,
        "end": 1128,
        "alt": {
          "es": "Akai eleva la piedra mediante su sello de peonías.",
          "en": "Akai raises the slab using her peony seal."
        },
        "before": [
          {
            "es": "¡Aguanta un poco más!",
            "en": "Hold on a little longer!",
            "who": "akai"
          }
        ],
        "after": [
          {
            "es": "Las peonías de su brazo resplandecieron. La piedra comenzó a elevarse lentamente y la corriente recuperó su curso.",
            "en": "The peonies on her arm began to glow. The stone slowly rose, and the water returned to its course."
          }
        ]
      },
      {
        "y": 1133,
        "end": 1536,
        "alt": {
          "es": "El agua vuelve a fluir por el canal.",
          "en": "The water flows through the canal again."
        },
        "before": [],
        "after": [
          {
            "es": "Nada mal, espadachina.",
            "en": "Not bad, swordswoman.",
            "who": "nox"
          },
          {
            "es": "Tú tampoco lo haces mal.",
            "en": "You're not so bad yourself.",
            "who": "akai"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "La resonancia",
      "en": "Resonance"
    },
    "panels": [
      {
        "y": 0,
        "end": 465,
        "alt": {
          "es": "Akai y Nox llegan a un jardín cubierto de musgo.",
          "en": "Akai and Nox arrive in a moss-covered garden."
        },
        "before": [
          {
            "es": "La corriente, ya en calma, los condujo hasta un antiguo jardín oculto entre las ruinas.",
            "en": "The current, now calm, led them to an ancient garden hidden among the ruins."
          }
        ],
        "after": []
      },
      {
        "y": 468,
        "end": 961,
        "alt": {
          "es": "Los sellos de ambos resplandecen.",
          "en": "Both of their seals glow."
        },
        "before": [],
        "after": [
          {
            "es": "Cuando usaste tu poder, sentí que el mío crecía. Nunca me había ocurrido.",
            "en": "When you used your power, I felt mine grow stronger. That's never happened to me before.",
            "who": "nox"
          },
          {
            "es": "Yo también lo sentí. Desde que apareciste, algo está despertando en mí.",
            "en": "I felt it too. Ever since you appeared, something has been awakening within me.",
            "who": "akai"
          }
        ]
      },
      {
        "y": 965,
        "end": 1536,
        "alt": {
          "es": "Un altar muestra los símbolos del dragón y la peonía.",
          "en": "An altar bears the symbols of the dragon and the peony."
        },
        "before": [
          {
            "es": "Ante ellos descansaba una piedra con dos símbolos: una peonía y un dragón. Al acercarse juntos, ambos comenzaron a brillar.",
            "en": "Before them lay a stone bearing two symbols: a peony and a dragon. As they approached together, both began to glow."
          }
        ],
        "after": [
          {
            "es": "Esto no puede ser una coincidencia.",
            "en": "This can't be a coincidence.",
            "who": "nox"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Una memoria compartida",
      "en": "A Shared Memory"
    },
    "panels": [
      {
        "y": 0,
        "end": 379,
        "alt": {
          "es": "Las puertas se abren al interior del santuario.",
          "en": "The doors open into the sanctuary."
        },
        "before": [
          {
            "es": "Las puertas del santuario se abrieron. En su interior, una antigua piedra palpitaba como un corazón.",
            "en": "The sanctuary doors opened. Inside, an ancient stone pulsed like a heartbeat."
          }
        ],
        "after": []
      },
      {
        "y": 384,
        "end": 941,
        "alt": {
          "es": "Akai toca la piedra mientras sus sellos se iluminan.",
          "en": "Akai touches the stone as their seals light up."
        },
        "before": [
          {
            "es": "Siento que me llama.",
            "en": "I feel it calling to me.",
            "who": "akai"
          }
        ],
        "after": [
          {
            "es": "Al tocarla, la luna creciente de su hombro se iluminó. El dragón del pecho de Nox respondió al instante.",
            "en": "As she touched it, the crescent moon on her shoulder lit up. The dragon on Nox's chest responded instantly."
          }
        ]
      },
      {
        "y": 945,
        "end": 1536,
        "alt": {
          "es": "Una visión muestra una ciudad ancestral, una mujer y un dragón negro.",
          "en": "A vision reveals an ancient city, a woman and a black dragon."
        },
        "before": [
          {
            "es": "Durante un breve instante, ambos contemplaron la misma visión: una ciudad llena de vida, una misteriosa mujer con el rostro de Akai y un inmenso dragón negro.",
            "en": "For a fleeting moment, they both witnessed the same vision: a thriving city, a mysterious woman with Akai's face, and an immense black dragon."
          }
        ],
        "after": [
          {
            "es": "Espera… ¿Tú también has visto eso?",
            "en": "Wait… Did you see that too?",
            "who": "nox"
          },
          {
            "es": "Sí. Pero no era uno de mis recuerdos.",
            "en": "Yes. But it wasn't one of my memories.",
            "who": "akai"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "El despertar de la ciudad",
      "en": "The Awakening of the City"
    },
    "panels": [
      {
        "y": 0,
        "end": 473,
        "alt": {
          "es": "Akai aparta la mano del relicario.",
          "en": "Akai withdraws her hand from the relic."
        },
        "before": [
          {
            "es": "La visión se desvaneció. Cuando Akai retiró su mano de la piedra, un estremecimiento recorrió los cimientos del santuario.",
            "en": "The vision faded. As Akai withdrew her hand from the stone, a tremor rippled through the sanctuary's foundations."
          }
        ],
        "after": []
      },
      {
        "y": 477,
        "end": 1064,
        "alt": {
          "es": "La ciudad olvidada se ilumina ante ambos.",
          "en": "The forgotten city lights up before them."
        },
        "before": [
          {
            "es": "Desde su terraza, contemplaron cómo miles de luces doradas devolvían la vida a la ciudad olvidada.",
            "en": "From its terrace, they watched thousands of golden lights bring the forgotten city back to life."
          }
        ],
        "after": [
          {
            "es": "¿Qué hemos hecho?",
            "en": "What have we done?",
            "who": "akai"
          },
          {
            "es": "Creo que hemos despertado algo más que un recuerdo.",
            "en": "I think we've awakened more than a memory.",
            "who": "nox"
          }
        ]
      },
      {
        "y": 1068,
        "end": 1536,
        "alt": {
          "es": "Una figura de cabello plateado observa el santuario desde lejos.",
          "en": "A silver-haired figure watches the sanctuary from afar."
        },
        "before": [
          {
            "es": "Entre las sombras, alguien llevaba tiempo esperando su llegada.",
            "en": "In the shadows, someone had long been awaiting their arrival."
          }
        ],
        "after": [
          {
            "es": "Al fin habéis vuelto…",
            "en": "At last, you have returned…",
            "who": "voice"
          }
        ]
      }
    ]
  }
];
  const chapterThree = [
  {
    "title": {
      "es": "Una presencia entre las sombras",
      "en": "A Presence in the Shadows"
    },
    "panels": [
      {
        "y": 0,
        "end": 487,
        "alt": {
          "es": "La mujer plateada abandona el balcón de la ciudad.",
          "en": "The silver-haired woman leaves the balcony overlooking the city."
        },
        "before": [
          {
            "es": "La mujer de cabello plateado se apartó del balcón. Por primera vez en mucho tiempo, descendió hacia las calles iluminadas de la ciudad.",
            "en": "The silver-haired woman stepped away from the balcony. For the first time in a long while, she descended towards the illuminated streets of the city."
          }
        ],
        "after": []
      },
      {
        "y": 491,
        "end": 986,
        "alt": {
          "es": "Akai y Nox caminan juntos por las calles iluminadas.",
          "en": "Akai and Nox walk together through the illuminated streets."
        },
        "before": [
          {
            "es": "Ajena a aquella presencia, Akai caminaba junto a Nox. Tenía demasiadas preguntas y muy pocas respuestas.",
            "en": "Unaware of that presence, Akai walked beside Nox. She had far too many questions and far too few answers."
          }
        ],
        "after": [
          {
            "es": "Bueno, misterioso señor del dragón… ¿De dónde vienes exactamente?",
            "en": "Well, mysterious dragon man… Where exactly do you come from?",
            "who": "akai"
          }
        ]
      },
      {
        "y": 990,
        "end": 1536,
        "alt": {
          "es": "Akai y Nox conversan con sonrisas cómplices.",
          "en": "Akai and Nox exchange knowing smiles as they talk."
        },
        "before": [],
        "after": [
          {
            "es": "¿Esto es una conversación o un interrogatorio?",
            "en": "Is this a conversation or an interrogation?",
            "who": "nox"
          },
          {
            "es": "Depende de tus respuestas.",
            "en": "That depends on your answers.",
            "who": "akai"
          },
          {
            "es": "Nox esbozó una sonrisa.",
            "en": "Nox smiled faintly."
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "La llamada de Nox",
      "en": "Nox's Calling"
    },
    "panels": [
      {
        "y": 0,
        "end": 455,
        "alt": {
          "es": "Akai escucha a Nox en un pabellón.",
          "en": "Akai listens to Nox in a pavilion."
        },
        "before": [
          {
            "es": "La sonrisa de Nox se desvaneció lentamente.",
            "en": "Nox's smile slowly faded."
          }
        ],
        "after": [
          {
            "es": "Venía de un valle al norte. Viajaba solo cuando el dragón de mi pecho comenzó a arder.",
            "en": "I came from a valley to the north. I was travelling alone when the dragon on my chest began to burn.",
            "who": "nox"
          },
          {
            "es": "¿Te dolía?",
            "en": "Did it hurt?",
            "who": "akai"
          },
          {
            "es": "No. Era una sensación difícil de explicar. Como si algo me llamara desde muy lejos.",
            "en": "No. It was a feeling I couldn't quite explain. As though something were calling me from far away.",
            "who": "nox"
          }
        ]
      },
      {
        "y": 459,
        "end": 1023,
        "alt": {
          "es": "Nox recuerda un portal dorado en el bosque nevado.",
          "en": "Nox recalls a golden portal in a snowy forest."
        },
        "before": [
          {
            "es": "Recordó aquella luz dorada que había aparecido entre los árboles. Algo dentro de él le impulsó a atravesarla.",
            "en": "He remembered the golden light that had appeared among the trees. Something within him urged him to step through it."
          }
        ],
        "after": []
      },
      {
        "y": 1027,
        "end": 1536,
        "alt": {
          "es": "Nox y Akai se miran a los ojos.",
          "en": "Nox and Akai look into each other’s eyes."
        },
        "before": [
          {
            "es": "¿Y cuándo desapareció esa sensación?",
            "en": "And when did that feeling disappear?",
            "who": "akai"
          }
        ],
        "after": [
          {
            "es": "Nox la miró a los ojos.",
            "en": "Nox looked into her eyes."
          },
          {
            "es": "Cuando te encontré.",
            "en": "When I found you.",
            "who": "nox"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Lo que no sabemos explicar",
      "en": "What We Cannot Explain"
    },
    "panels": [
      {
        "y": 0,
        "end": 495,
        "alt": {
          "es": "Akai conversa con Nox en el pabellón.",
          "en": "Akai talks with Nox in the pavilion."
        },
        "before": [
          {
            "es": "Akai permaneció en silencio unos instantes. No esperaba aquella respuesta.",
            "en": "Akai remained silent for a moment. She hadn't expected that answer."
          }
        ],
        "after": [
          {
            "es": "Desde pequeña he podido sentir la energía de las personas. Pero contigo es diferente.",
            "en": "Ever since I was a child, I've been able to sense people's energy. But with you, it's different.",
            "who": "akai"
          },
          {
            "es": "¿Y qué te ha contado mi alma?",
            "en": "And what has my soul told you?",
            "who": "nox"
          },
          {
            "es": "Que tienes un ego considerable.",
            "en": "That you have quite an ego.",
            "who": "akai"
          },
          {
            "es": "Qué don tan extraordinario.",
            "en": "What an extraordinary gift.",
            "who": "nox"
          }
        ]
      },
      {
        "y": 498,
        "end": 1031,
        "alt": {
          "es": "Akai ríe mientras Nox sonríe.",
          "en": "Akai laughs while Nox smiles."
        },
        "before": [
          {
            "es": "Akai soltó una carcajada.",
            "en": "Akai burst out laughing."
          }
        ],
        "after": [
          {
            "es": "Continuaron caminando hasta un puente donde cientos de faroles se reflejaban en el agua.",
            "en": "They walked on until they reached a bridge where hundreds of lanterns shimmered in the water."
          }
        ]
      },
      {
        "y": 1035,
        "end": 1536,
        "alt": {
          "es": "Los dos atraviesan el puente de faroles.",
          "en": "The two walk across the lantern-lit bridge."
        },
        "before": [],
        "after": [
          {
            "es": "Nox… ¿Por qué este lugar nos resulta tan familiar si nunca hemos estado aquí?",
            "en": "Nox… Why does this place feel so familiar when we've never been here before?",
            "who": "akai"
          },
          {
            "es": "No lo sé. Es como echar de menos algo que no recuerdo haber vivido.",
            "en": "I don't know. It's like missing something I can't remember experiencing.",
            "who": "nox"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "La memoria que permanece",
      "en": "What Memory Leaves Behind"
    },
    "panels": [
      {
        "y": 0,
        "end": 468,
        "alt": {
          "es": "Nox levanta el pie sobre una tabla suelta sin mirar abajo; Akai la observa.",
          "en": "Nox steps over a loose plank without looking down; Akai notices it."
        },
        "before": [
          {
            "es": "Continuaron cruzando el puente.",
            "en": "They continued across the bridge."
          }
        ],
        "after": []
      },
      {
        "y": 474,
        "end": 730,
        "alt": {
          "es": "Akai observa con atención en silencio.",
          "en": "Akai watches attentively in silence."
        },
        "before": [],
        "after": []
      },
      {
        "y": 736,
        "end": 1094,
        "alt": {
          "es": "La mujer plateada hace una reverencia al otro lado del puente.",
          "en": "The silver-haired woman bows at the far end of the bridge."
        },
        "before": [
          {
            "es": "Al llegar al otro extremo del puente, una mujer de cabello plateado les esperaba. Hizo una leve reverencia.",
            "en": "At the far end of the bridge, a silver-haired woman awaited them. She bowed slightly."
          }
        ],
        "after": [
          {
            "es": "Akai. Nox.",
            "en": "Akai. Nox.",
            "who": "silver"
          }
        ]
      },
      {
        "y": 1100,
        "end": 1536,
        "alt": {
          "es": "La mujer plateada se dirige a Akai y Nox.",
          "en": "The silver-haired woman addresses Akai and Nox."
        },
        "before": [
          {
            "es": "Akai se detuvo.",
            "en": "Akai stopped."
          }
        ],
        "after": [
          {
            "es": "¿Nos conocemos?",
            "en": "Do we know each other?",
            "who": "akai"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Una ciudad sin voces",
      "en": "A City Without Voices"
    },
    "panels": [
      {
        "y": 0,
        "end": 517,
        "alt": {
          "es": "La mujer plateada baja la mirada, junto a Akai y Nox.",
          "en": "The silver-haired woman lowers her gaze beside Akai and Nox."
        },
        "before": [],
        "after": [
          {
            "es": "Yo sí os conozco. Pero ignoro por qué no me recordáis.",
            "en": "I do know you. But I don't know why you cannot remember me.",
            "who": "silver"
          },
          {
            "es": "Entonces estamos en desventaja.",
            "en": "Then we're at a disadvantage.",
            "who": "nox"
          },
          {
            "es": "Akai percibió una profunda tristeza en aquella mujer.",
            "en": "Akai sensed a profound sadness within the woman."
          },
          {
            "es": "Acompañadme.",
            "en": "Come with me.",
            "who": "silver"
          }
        ]
      },
      {
        "y": 522,
        "end": 997,
        "alt": {
          "es": "Los tres recorren una calle de tiendas cerradas.",
          "en": "The three walk down a street of shuttered shops."
        },
        "before": [
          {
            "es": "Los condujo por un antiguo mercado. Los faroles iluminaban los puestos desiertos.",
            "en": "She led them through an ancient marketplace. Lanterns illuminated the deserted stalls."
          }
        ],
        "after": []
      },
      {
        "y": 1001,
        "end": 1536,
        "alt": {
          "es": "Los tres contemplan un mercado iluminado y desierto.",
          "en": "The three look across an illuminated, deserted marketplace."
        },
        "before": [],
        "after": [
          {
            "es": "¿Dónde está todo el mundo?",
            "en": "Where is everyone?",
            "who": "akai"
          },
          {
            "es": "Las luces han vuelto. Las voces, todavía no.",
            "en": "The lights have returned. The voices have not.",
            "who": "silver"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "El primer sonido",
      "en": "The First Sound"
    },
    "panels": [
      {
        "y": 0,
        "end": 434,
        "alt": {
          "es": "Una antigua campana resplandece sobre la ciudad.",
          "en": "An ancient bell glows above the city."
        },
        "before": [
          {
            "es": "Una campana resonó en la distancia.",
            "en": "A bell echoed in the distance."
          }
        ],
        "after": []
      },
      {
        "y": 438,
        "end": 912,
        "alt": {
          "es": "La mujer plateada reacciona sorprendida mientras Akai y Nox la observan.",
          "en": "The silver-haired woman reacts in surprise while Akai and Nox watch her."
        },
        "before": [
          {
            "es": "La mujer plateada se quedó inmóvil.",
            "en": "The silver-haired woman froze."
          }
        ],
        "after": [
          {
            "es": "Por tu cara, diría que eso no estaba previsto.",
            "en": "Judging by your expression, I'd say that wasn't expected.",
            "who": "nox"
          },
          {
            "es": "El santuario interior… Es imposible.",
            "en": "The inner sanctuary… It's impossible.",
            "who": "silver"
          }
        ]
      },
      {
        "y": 917,
        "end": 1536,
        "alt": {
          "es": "Akai cierra los ojos ante las puertas del santuario.",
          "en": "Akai closes her eyes before the sanctuary doors."
        },
        "before": [
          {
            "es": "Los tres se dirigieron hacia el santuario.",
            "en": "The three of them made their way towards the sanctuary."
          }
        ],
        "after": [
          {
            "es": "Akai cerró los ojos un instante. Entre toda aquella energía, había percibido algo diferente.",
            "en": "Akai closed her eyes for a moment. Amid all that energy, she had sensed something different."
          },
          {
            "es": "Nox… Hay alguien ahí.",
            "en": "Nox… There's someone in there.",
            "who": "akai"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Los desconocidos",
      "en": "The Strangers"
    },
    "panels": [
      {
        "y": 0,
        "end": 493,
        "alt": {
          "es": "Dos hermanos descansan sobre las losas del santuario.",
          "en": "Two siblings lie asleep on the sanctuary’s stone floor."
        },
        "before": [
          {
            "es": "En el interior del santuario, dos jóvenes comenzaron a despertar.",
            "en": "Inside the sanctuary, two young figures began to awaken."
          }
        ],
        "after": []
      },
      {
        "y": 498,
        "end": 992,
        "alt": {
          "es": "El muchacho despierta a su hermana con cuidado.",
          "en": "The boy gently wakes his sister."
        },
        "before": [
          {
            "es": "El muchacho abrió los ojos y, al ver a la niña junto a él, se apresuró a despertarla.",
            "en": "The boy opened his eyes and, seeing the girl beside him, hurried to wake her."
          }
        ],
        "after": [
          {
            "es": "¿Estás bien?",
            "en": "Are you all right?",
            "who": "boy"
          },
          {
            "es": "Creo que sí… ¿Dónde estamos?",
            "en": "I think so… Where are we?",
            "who": "girl"
          },
          {
            "es": "Buscó en su memoria alguna explicación. No encontró ninguna.",
            "en": "He searched his memory for an explanation. He found none."
          },
          {
            "es": "No lo sé.",
            "en": "I don't know.",
            "who": "boy"
          }
        ]
      },
      {
        "y": 997,
        "end": 1536,
        "alt": {
          "es": "Los hermanos se cogen de la mano y miran hacia las puertas iluminadas.",
          "en": "The siblings hold hands and look towards the illuminated doors."
        },
        "before": [
          {
            "es": "Entonces escucharon unos pasos al otro lado de las puertas.",
            "en": "Then they heard footsteps on the other side of the doors."
          }
        ],
        "after": [
          {
            "es": "La niña le apretó la mano dos veces. Sin mirarla, él le devolvió los dos apretones.",
            "en": "The girl squeezed his hand twice. Without looking at her, he squeezed hers twice in return."
          }
        ]
      }
    ]
  }
];
  const chapterFour = [
    {title:B('El guardián oculto','The Hidden Guardian'),panels:[
      panel(0,294,B('Ren y Yui se sujetan de la mano ante la puerta cerrada.','Ren and Yui hold hands before the closed door.')),
      panel(298,709,B('Akai lleva la mano a su espada; Nox y la Plateada se ponen en alerta.','Akai reaches for her sword; Nox and the silver-haired woman become alert.'),[B('Un gruñido profundo resonó al otro lado de las puertas. Akai llevó instintivamente la mano a la empuñadura de su katana. Nox se puso en alerta.','A deep growl echoed from beyond the doors. Akai instinctively reached for the hilt of her katana. Nox became alert.')]),
      panel(711,1083,B('Las puertas se abren y descubren a los dos niños.','The doors open, revealing the two children.'),[],[B('Al abrir las puertas, encontraron algo que ninguno de los dos esperaba. Dos niños.','When the doors opened, they found something neither of them had expected. Two children.')]),
      panel(1086,1536,B('Kuno se interpone entre los niños y los desconocidos.','Kuno steps between the children and the strangers.'),[B('Antes de que pudieran acercarse, una enorme figura surgió de la oscuridad y se interpuso entre ellos.','Before they could approach, an enormous figure emerged from the darkness, placing itself between them.')])
    ]},
    {title:B('Un protector fiel','A Faithful Protector'),panels:[
      panel(0,517,B('Akai y Nox se acercan a los niños mientras Kuno vigila a la mujer plateada.','Akai and Nox approach the children while Kuno watches the silver-haired woman.'),[B('Akai y Nox se acercaron despacio a los niños, procurando no asustarlos. El huargo seguía gruñendo, pero su atención estaba puesta en la mujer de cabello plateado.','Akai and Nox slowly approached the children, careful not to frighten them. The direwolf was still growling, but his attention was fixed on the silver-haired woman.')]),
      panel(521,951,B('Yui acaricia a Kuno junto a Ren.','Yui strokes Kuno beside Ren.'),[],[say('yui','No le hagáis daño. Solo nos protege','Don’t hurt him. He’s just protecting us.')]),
      panel(955,1536,B('Akai y Kuno intercambian una mirada en silencio.','Akai and Kuno exchange a silent look.'))
    ]},
    {title:B('Dos nombres','Two Names'),panels:[
      panel(0,557,B('Akai se arrodilla para hablar con los niños a su altura.','Akai kneels to speak to the children at their eye level.'),[B('Akai se arrodilló frente a los pequeños. Ren permaneció junto a su hermana, todavía desconfiado.','Akai knelt before the children. Ren stayed beside his sister, still wary.')],[say('akai','Tranquilos. No vamos a haceros daño.','It’s all right. We’re not going to hurt you.'),say('akai','¿Cómo os llamáis?','What are your names?')]),
      panel(560,1044,B('Yui presenta a su hermano Ren.','Yui introduces her brother Ren.'),[],[say('yui','Yo soy Yui. Él es mi hermano, Ren.','I’m Yui. He’s my brother, Ren.')]),
      panel(1047,1536,B('Nox advierte la reacción de la mujer plateada.','Nox notices the silver-haired woman’s reaction.'))
    ]},
    {title:B('Un nombre olvidado','A Forgotten Name'),panels:[
      panel(0,945,B('Akai habla con los niños mientras Nox se aparta con la Plateada.','Akai speaks to the children while Nox steps aside with the silver-haired woman.'),[],[say('akai','Ren, ¿hay alguien más con vosotros?','Ren, is anyone else here with you?'),say('ren','Solo Kuno.','Just Kuno.')]),
      panel(948,1536,B('Nox observa a la Plateada mientras Kuno permanece atento.','Nox watches the silver-haired woman as Kuno remains vigilant.'),[],[say('noxQuiet','Has reaccionado al oír su nombre. ¿Lo conoces?','You reacted when you heard his name. Do you know him?'),say('silver','Hacía mucho tiempo que no oía ese nombre aquí.','It’s been a long time since I heard that name here.')])
    ]},
    {title:B('Una mano tendida','An Outstretched Hand'),panels:[
      panel(0,1536,B('Yui toma la mano de Akai. Ren y Kuno permanecen junto a ellas.','Yui takes Akai’s hand. Ren and Kuno remain beside them.'),[B('En cuanto Yui tomó su mano, la luna del hombro de Akai comenzó a brillar. Había percibido muchas energías a lo largo de su vida, pero aquella le resultaba extrañamente familiar.','As soon as Yui took her hand, the crescent moon on Akai’s shoulder began to glow. She had sensed many kinds of energy throughout her life, but this one felt strangely familiar.')],[say('akaiThought','No sé quiénes sois. Ni por qué ese huargo me mira como si me conociera. Pero… ¿por qué siento tanto miedo de perderos, si apenas os acabo de encontrar?','I don’t know who you are. Or why that direwolf looks at me as though he knows me. But… why am I so afraid of losing you when I’ve only just found you?')])
    ]},
    {title:B('Uno de los nuestros','One of Us'),panels:[
      panel(0,397,B('Akai se incorpora sin soltar a Yui.','Akai stands without letting go of Yui’s hand.'),[],[say('akai','Venid con nosotros. Aquí no podéis quedaros solos','Come with us. You can’t stay here alone.')]),
      panel(400,704,B('Ren pide que Kuno pueda acompañarlos y Nox lo acepta.','Ren asks if Kuno can join them, and Nox agrees.'),[],[say('ren','¿Kuno también puede venir?','Can Kuno come too?'),say('nox','Por supuesto. Él también es de los nuestros','Of course. He’s one of us too.')]),
      panel(707,1536,B('El grupo se dirige a la puerta de piedra entreabierta.','The group heads towards the ajar stone door.'),[say('silver','Seguidme. Hay algo que debéis ver','Follow me. There’s something you need to see.')])
    ]},
    {title:B('El secreto de la piedra','The Secret in the Stone'),panels:[
      panel(0,384,B('Kuno guía al grupo hacia la cámara.','Kuno leads the group towards the chamber.'),[B('Kuno se adelantó a todos. Avanzó sin vacilar, como si supiera exactamente adónde iba.','Kuno walked ahead of them all. He moved forward without hesitation, as though he knew exactly where he was going.')]),
      panel(389,1536,B('Un enorme relieve antiguo del dragón y el huargo domina la cámara.','An enormous ancient relief of the dragon and direwolf dominates the chamber.'))
    ]}
  ];
  const chapterFive = [
    {title:B("Lo que guarda la piedra","What the Stone Keeps"),panels:[
      panel(0,554,B("La Plateada junto al relieve del dragón y el huargo, mientras Akai y Nox escuchan.","The Silver Woman stands by the dragon and direwolf relief as Akai and Nox listen."),[B("Kuno no apartaba la mirada del relieve. La piedra parecía recordar lo que ninguno de ellos podía explicar.","Kuno could not take his eyes off the relief. The stone seemed to remember what none of them could explain.")],[]),
      panel(554,974,B("La Plateada junto al relieve del dragón y el huargo, mientras Akai y Nox escuchan.","The Silver Woman stands by the dragon and direwolf relief as Akai and Nox listen."),[],[say("silver","Esta ciudad no está bajo vuestro mundo. Está al otro lado. El santuario guarda uno de los lugares por donde ambos mundos pueden tocarse.","This city is not beneath your world. It lies beyond it. The sanctuary guards one of the places where our worlds can touch.")]),
      panel(974,1536,B("La Plateada junto al relieve del dragón y el huargo, mientras Akai y Nox escuchan.","The Silver Woman stands by the dragon and direwolf relief as Akai and Nox listen."),[],[say("akai","Dijiste que habíamos vuelto. ¿Qué sabías de nosotros antes de que llegáramos?","You said we had returned. What did you know about us before we arrived?"),say("silver","Más de lo que desearía recordar.","More than I wish I could remember.")])
    ]},
    {title:B("La luz robada","Stolen Light"),panels:[
      panel(0,326,B("Los faroles vibran, sus luces son absorbidas; la Plateada reconoce el peligro y una figura enmascarada aparece.","Lanterns shudder, their light is drawn away; the Silver Woman senses danger and a masked figure appears."),[B("Un estruendo recorrió la cámara, como si algo hubiera golpeado la piedra desde el otro lado. Los faroles más cercanos al arco temblaron. La luz se desprendió de ellos en hilos dorados y se perdió en la oscuridad.","A thunderous sound shook the chamber, as though something had struck the stone from the other side. The lanterns nearest the archway trembled. Threads of golden light tore free and vanished into the darkness.")],[]),
      panel(326,679,B("Los faroles vibran, sus luces son absorbidas; la Plateada reconoce el peligro y una figura enmascarada aparece.","Lanterns shudder, their light is drawn away; the Silver Woman senses danger and a masked figure appears."),[],[say("silver","Nos han encontrado.","They have found us."),say("ren","Yui, detrás de mí.","Yui, behind me.")]),
      panel(679,1536,B("Los faroles vibran, sus luces son absorbidas; la Plateada reconoce el peligro y una figura enmascarada aparece.","Lanterns shudder, their light is drawn away; the Silver Woman senses danger and a masked figure appears."),[B("Una figura aguardaba bajo el arco. No miró a los niños. Solo a Akai y Nox.","A figure waited beneath the archway. It did not look at the children. Only at Akai and Nox.")],[])
    ]},
    {title:B("Prométemelo","Promise Me"),panels:[
      panel(0,520,B("Akai se despide de Yui y Ren; la Plateada conduce a los hermanos y Kuno a un refugio y sella la entrada desde dentro.","Akai says goodbye to Yui and Ren; the Silver Woman leads the siblings and Kuno into shelter and seals the entrance from inside."),[],[say("silver","Hay un refugio. El sello solo se mantiene desde dentro. Yo me quedaré con ellos.","There is a refuge. Its seal can only be held from within. I will stay with them."),say("yui","¿Vais a volver?","Will you come back?"),say("akai","Voy a hacer todo lo que pueda. Te lo prometo.","I will do everything I can. I promise.")]),
      panel(520,970,B("Akai se despide de Yui y Ren; la Plateada conduce a los hermanos y Kuno a un refugio y sella la entrada desde dentro.","Akai says goodbye to Yui and Ren; the Silver Woman leads the siblings and Kuno into shelter and seals the entrance from inside."),[B("Ren se mantuvo junto a su hermana. Esta vez fue Yui quien dio el primer paso hacia el refugio. Kuno cerró la marcha. Al otro lado de la puerta, la Plateada tendría que mantener el sello desde dentro.","Ren stayed close to his sister. This time Yui took the first step towards the refuge. Kuno brought up the rear. Beyond the door, the Silver Woman would have to hold the seal from within.")],[say("silver","Cuando salgamos de aquí, os contaré lo que sé.","When we leave this place, I will tell you what I know.")]),
      panel(970,1536,B("Akai se despide de Yui y Ren; la Plateada conduce a los hermanos y Kuno a un refugio y sella la entrada desde dentro.","Akai says goodbye to Yui and Ren; the Silver Woman leads the siblings and Kuno into shelter and seals the entrance from inside."),[],[say("nox","Están con Kuno. Ahora nos toca a nosotros.","They are with Kuno. Now it's our turn."),say("akaiThought","Protegerlos también significa saber dejarlos ir.","Protecting them also means knowing when to let them go.")])
    ]},
    {title:B("Un mismo pulso","A Shared Pulse"),panels:[
      panel(0,527,B("Akai salta para esquivar un fragmento; su creciente y el dragón de Nox laten juntos y ambos atacan.","Akai leaps to evade a shard; her crescent and Nox’s dragon pulse together, and both attack."),[B("El desconocido alzó la mano. Una losa estalló bajo uno de los fragmentos. Akai desenvainó en pleno salto; Nox esquivó la lluvia de esquirlas, preparando su respuesta.","The stranger raised his hand. A slab burst beneath one of the shards. Akai drew her blade in mid-leap; Nox dodged the shower of debris, preparing his response.")],[]),
      panel(527,970,B("Akai salta para esquivar un fragmento; su creciente y el dragón de Nox laten juntos y ambos atacan.","Akai leaps to evade a shard; her crescent and Nox’s dragon pulse together, and both attack."),[B("El creciente de Akai respondió al fulgor del dragón en el pecho de Nox. El mismo pulso que habían sentido junto a la reliquia volvió a recorrerlos.","Akai’s crescent answered the glow of the dragon on Nox’s chest. The same pulse they had felt beside the relic surged through them again.")],[say("nox","Otra vez. ¿Lo sientes?","Again. Can you feel it?"),say("akai","Sí. Pero no sé por qué.","Yes. But I don’t know why.")]),
      panel(970,1536,B("Akai salta para esquivar un fragmento; su creciente y el dragón de Nox laten juntos y ambos atacan.","Akai leaps to evade a shard; her crescent and Nox’s dragon pulse together, and both attack."),[],[B("Atacaron a la vez. El emisario clavó los pies contra el suelo y los tres fragmentos desviaron ambas descargas hacia sí. Ni una chispa alcanzó al desconocido.","They attacked at once. The emissary planted his feet, and the three shards drew both bursts towards themselves. Not a single spark reached the stranger.")])
    ]},
    {title:B("Lo que no puede devorar","What He Cannot Devour"),panels:[
      panel(0,628,B("Akai combina una esquiva y un golpe de katana con la magia de Nox; una esquirla física golpea la tela del emisario.","Akai combines an evasive sword strike with Nox’s magic; a physical chip strikes the emissary’s robe."),[B("Akai cambió de ritmo en un giro fluido: acero contra piedra, un paso fuera del alcance del contraataque. Desde el lado opuesto, Nox volvió a presionar al emisario con su magia.","Akai changed her rhythm in a fluid turn: steel against stone, a step beyond the counterattack. From the opposite side, Nox pressed the emissary again with his magic.")],[say("akai","¡No deja de absorber tu magia!","He won’t stop absorbing your magic!")]),
      panel(628,1008,B("Akai combina una esquiva y un golpe de katana con la magia de Nox; una esquirla física golpea la tela del emisario.","Akai combines an evasive sword strike with Nox’s magic; a physical chip strikes the emissary’s robe."),[B("Mientras los fragmentos devoraban la descarga, una esquirla de un pilar golpeó el hombro del desconocido. La piedra no se desvió. Nox lo vio.","While the shards swallowed the burst, a chip from a pillar struck the stranger’s shoulder. The stone did not change course. Nox saw it.")],[]),
      panel(1008,1536,B("Akai combina una esquiva y un golpe de katana con la magia de Nox; una esquirla física golpea la tela del emisario.","Akai combines an evasive sword strike with Nox’s magic; a physical chip strikes the emissary’s robe."),[],[say("nox","La piedra le ha alcanzado. Parece que solo intercepta lo que lanzamos con magia… y tiene que concentrarse.","The stone hit him. It seems he only intercepts the magic we send out… and he has to concentrate."),say("akai","Entonces probemos con algo que no pueda devorar.","Then let’s try something he can’t devour.")])
    ]},
    {title:B("Sin magia","Without Magic"),panels:[
      panel(0,455,B("Nox mantiene una descarga intensa mientras Akai salta por el flanco vacío y parte un fragmento con su katana.","Nox sustains an intense burst as Akai leaps through the exposed flank and cleaves a shard with her katana."),[],[say("nox","Yo le distraigo. ¿Confías en mí?","I’ll distract him. Do you trust me?"),say("akai","No hagas que me arrepienta.","Don’t make me regret it.")]),
      panel(455,1014,B("Nox mantiene una descarga intensa mientras Akai salta por el flanco vacío y parte un fragmento con su katana.","Nox sustains an intense burst as Akai leaps through the exposed flank and cleaves a shard with her katana."),[B("Nox sostuvo la descarga. El emisario concentró cuanto le quedaba en contenerla; los fragmentos temblaban, saturados de luz. Akai vio el hueco y se lanzó.","Nox sustained the burst. The emissary poured what strength he had left into containing it; the shards trembled, saturated with light. Akai saw the opening and sprang.")],[]),
      panel(1014,1536,B("Nox mantiene una descarga intensa mientras Akai salta por el flanco vacío y parte un fragmento con su katana.","Nox sustains an intense burst as Akai leaps through the exposed flank and cleaves a shard with her katana."),[B("Recordó los inviernos en que ni siquiera podía cerrar los dedos de frío, y aun así volvía a empuñar la espada. El cuerpo recordó cada lección. No necesitaba magia.","She remembered the winters when her fingers were too cold to close, yet she picked up her sword again. Her body remembered every lesson. She needed no magic.")],[B("Un solo corte. El fragmento se partió.","One stroke. The shard split.")])
    ]},
    {title:B("La resonancia","The Resonance"),panels:[
      panel(0,530,B("El emisario agotado conserva dos fragmentos, decide retirarse y Akai y Nox se miran sin hablar, fatigados e ilesos.","The exhausted emissary retains two shards, chooses to withdraw, and Akai and Nox exchange a silent look, tired but unhurt."),[B("El tercer fragmento cayó partido en dos. Akai y Nox recuperaban el aliento, cubiertos de polvo. El emisario se inclinó, exhausto; apenas conseguía sostener los otros dos.","The third shard fell, split in two. Akai and Nox caught their breath, covered in dust. The emissary bent forward, exhausted; he could barely keep the other two aloft.")],[say("akai","Se acabó.","It’s over.")]),
      panel(530,1009,B("El emisario agotado conserva dos fragmentos, decide retirarse y Akai y Nox se miran sin hablar, fatigados e ilesos.","The exhausted emissary retains two shards, chooses to withdraw, and Akai and Nox exchange a silent look, tired but unhurt."),[B("El desconocido se enderezó con esfuerzo. Reunió los fragmentos intactos junto a su mano y se volvió hacia el arco. Había dejado de luchar por decisión propia.","The stranger straightened with effort. He drew the intact shards close to his hand and turned towards the arch. He had chosen to stop fighting.")],[say("stranger","Así que era cierto. La resonancia ha vuelto.","So it was true. The resonance has returned.")]),
      panel(1009,1536,B("El emisario agotado conserva dos fragmentos, decide retirarse y Akai y Nox se miran sin hablar, fatigados e ilesos.","The exhausted emissary retains two shards, chooses to withdraw, and Akai and Nox exchange a silent look, tired but unhurt."),[],[])
    ]}
  ];

  const chapterSix = [
    {title:B("El silencio de la victoria","The Silence of Victory"),panels:[
      panel(0,322,B("El santuario queda en silencio después del combate.","The sanctuary falls silent after the battle.")),
      panel(328,824,B("Akai limpia su katana.","Akai cleans her katana."),[],[say("akai","Qué tipo más raro.","What a strange fellow."),say("nox","Nunca quiso matarnos.","He never meant to kill us."),say("akai","Pues podría haber avisado.","He could’ve said so.")]),
      panel(831,1312,B("Nox sonríe.","Nox smiles."),[],[say("nox","¿Y habrías dejado que terminara de hablar?","Would you have let him finish talking?"),say("akai","No prometo nada.","No promises.")])
    ]},
    {title:B("Una ciudad que recuerda","A City That Remembers"),panels:[
      panel(0,381,B("Akai y Nox exploran las calles de la ciudad.","Akai and Nox explore the city streets."),[B("En algún tiempo olvidado, aquellas calles habían estado llenas de vida.","In some forgotten time, those streets had been full of life.")]),
      panel(386,798,B("Akai abre un compartimento oculto.","Akai opens a hidden compartment."),[],[say("nox","¿Cómo sabías que estaba ahí?","How did you know that was there?")]),
      panel(805,1312,B("Dos cuencos con un koi y una luna.","Two bowls adorned with a koi and a moon."),[],[say("akai","No lo sabía.","I didn’t."),B("Akai no recordaba aquellas calles. Pero sus manos parecían haber estado allí antes.","Akai did not remember those streets. Yet her hands seemed to have been there before.")])
    ]},
    {title:B("El jardín de las promesas","The Garden of Promises"),panels:[
      panel(0,547,B("El árbol ancestral y los cristales del jardín.","The ancient tree and the garden’s crystals.")),
      panel(551,1312,B("Un cristal brilla sobre la mano de Akai.","A crystal glows above Akai’s hand."),[B("Los cristales guardaban algo más que luz. Al acercarse, Akai sintió la emoción de alguien a quien nunca había conocido.","The crystals held more than light. As Akai drew closer, she felt the emotion of someone she had never known.")],[say("voice","No tengas miedo. Volveré a buscarte.","Don’t be afraid. I’ll come back for you.")])
    ]},
    {title:B("Aquello que no debería regresar","What Should Not Return"),panels:[
      panel(3,458,B("Akai y Nox sienten la resonancia.","Akai and Nox feel their resonance."),[],[say("akai","Alguien esperaba volver.","Someone hoped to return.")]),
      panel(471,856,B("Las figuras del pasado regresan al jardín.","Figures from the past return to the garden.")),
      panel(869,1309,B("Una flor blanca comienza a desvanecerse.","A white flower begins to disappear."),[B("Por un instante, el jardín recuperó las voces que había perdido. Pero mientras el pasado volvía, algo del presente empezaba a desaparecer.","For a moment, the garden regained the voices it had lost. But as the past returned, something in the present began to disappear.")],[say("nox","Akai... mira el suelo.","Akai... look at the ground.")])
    ]},
    {title:B("El precio de un recuerdo","The Price of a Memory"),panels:[
      panel(1,302,B("Una mujer sostiene un cascabel.","A woman holds a bell.")),
      panel(312,601,B("Akai reconoce el sonido del cascabel.","Akai recognises the sound of the bell."),[],[say("akai","Conozco ese sonido.","I know that sound.")]),
      panel(611,901,B("Nox y Akai se enfrentan al peligro del recuerdo.","Nox and Akai confront the danger of remembering."),[],[say("akai","Espera... un poco más.","Wait... just a little longer."),say("nox","No sé qué estamos haciendo desaparecer.","I don’t know what we’re making disappear.")]),
      panel(912,1312,B("Akai devuelve el cristal; la flor no regresa.","Akai returns the crystal; the flower does not return."),[B("Akai quería saber de dónde venía aquel sonido. Sin embargo, la flor ya no estaba. ¿Qué más podrían perder si continuaban?","Akai wanted to know where that sound came from. Yet the flower was gone. What else might they lose if they went on?")],[say("akai","Entonces todavía no.","Then not yet.")])
    ]},
    {title:B("Quiénes queremos ser","Who We Want to Be"),panels:[
      panel(0,606,B("Akai y Nox contemplan la ciudad al anochecer.","Akai and Nox look out over the city at nightfall."),[],[say("akai","¿Y si no nos gusta descubrir quiénes éramos?","What if we don’t like finding out who we used to be?"),say("nox","Entonces tendremos que decidir quiénes queremos ser.","Then we’ll have to decide who we want to be.")]),
      panel(613,1312,B("Akai ríe y Nox sonríe.","Akai laughs and Nox smiles."),[],[say("akai","¿Así de fácil?","Just like that?"),say("nox","No he dicho que sea fácil.","I never said it would be easy.")])
    ]},
    {title:B("La promesa olvidada","The Forgotten Promise"),panels:[
      panel(0,486,B("Rogo, pequeño dragón negro y dorado, se posa sobre una raíz.","Rogo, the small black-and-gold dragon, rests on a root."),[],[say("nox","¿Qué has encontrado, pequeño?","What have you found, little one?")]),
      panel(495,822,B("Dos cristales suspendidos, unidos por un hilo oscuro, se iluminan.","Two suspended crystals linked by a dark thread begin to glow."),[],[{...say("nox","Si alguna vez vuelvo a este lugar, no me permitas recordar.","If I ever return to this place, don’t let me remember."),speaker:B("Voz de Nox","Nox’s voice")}]),
      panel(830,1312,B("Nox mira con miedo y desconcierto.","Nox looks frightened and bewildered."),[],[{...say("akai","Aunque vuelvas a pedírmelo. Te lo prometo.","Even if you ask me to. I promise."),speaker:B("Voz de Akai","Akai’s voice")}])
    ]}
  ];
  const chapterSeven = [
    {title:B("El peso de una promesa","The weight of a promise"),width:1199,height:1312,panels:[
      panel(0,420,B("Akai y Nox bajo los cristales.","Akai and Nox beneath the crystals."),[],[B("No recordaba haber pronunciado aquellas palabras. Sin embargo, reconocía perfectamente el miedo de su propia voz.","He did not remember uttering those words. Yet he recognised the fear in his own voice perfectly.")]),
      panel(424,863,B("Akai consuela a Nox.","Akai comforts Nox."),[],[say("nox","¿Qué me ocurrió para desear olvidar tanto?","What happened to me that made me want to forget so badly?"),say("akai","No lo sé, Nox. Pero no tendrás que descubrirlo solo.","I don’t know, Nox. But you won’t have to find out alone.")]),
      panel(870,1312,B("Rogo se acerca a la mano de Nox.","Rogo approaches Nox’s hand."),[],[])
    ]},
    {title:B("Las respuestas pueden esperar","The answers can wait"),width:1108,height:1420,panels:[
      panel(0,474,B("Nox se incorpora y Rogo sube a su hombro.","Nox rises and Rogo climbs onto his shoulder."),[],[B("Nox se incorporó despacio. Rogo trepó hasta su hombro, como si supiera que necesitaba compañía.","Nox slowly rose to his feet. Rogo climbed onto his shoulder, as though he knew Nox needed company.")]),
      panel(480,884,B("Akai propone regresar.","Akai suggests returning."),[],[say("akai","Tenemos que volver con los niños. Les prometí que regresaríamos.","We need to get back to the children. I promised we would return.")]),
      panel(890,1420,B("Akai y Nox emprenden el regreso.","Akai and Nox begin their journey back."),[],[B("Nox miró los cristales por última vez.","Nox looked at the crystals one last time."),say("nox","Las respuestas pueden esperar.","The answers can wait.")])
    ]},
    {title:B("El refugio","The refuge"),width:1065,height:1477,panels:[
      panel(0,451,B("La Plateada ofrece té a los niños en su casa.","The Silver Woman offers the children tea in her home."),[],[B("En casa de la Plateada, el calor del té no conseguía calmar la inquietud de Yui. Ren le apretó la mano dos veces, su señal de siempre.","In the Silver Woman’s home, the warmth of the tea could not ease Yui’s anxiety. Ren squeezed her hand twice, their familiar signal.")]),
      panel(458,915,B("Ren toma la mano de Yui.","Ren takes Yui’s hand."),[],[say("ren","Akai prometió volver. Y yo no pienso soltarte.","Akai promised to come back. And I’m not letting go of you.")]),
      panel(922,1477,B("Kuno se pone alerta.","Kuno becomes alert."),[],[B("De pronto, Kuno se puso alerta.","Suddenly, Kuno became alert.")])
    ]},
    {title:B("Un olor familiar","A familiar scent"),width:1065,height:1477,panels:[
      panel(0,480,B("Akai y Nox se acercan a la casa junto al estanque.","Akai and Nox approach the house beside the pond."),[],[B("Antes de que nadie oyera sus pasos, Kuno levantó la cabeza. Aquel olor era inconfundible.","Before anyone heard their footsteps, Kuno lifted his head. He knew that scent unmistakably.")]),
      panel(485,944,B("Kuno reconoce su olor desde el interior.","Kuno recognises their scent from inside."),[],[say("yui","¡Son ellos!","It’s them!")]),
      panel(950,1477,B("Akai y Nox llegan a la puerta.","Akai and Nox reach the door."),[],[B("Al otro lado de la puerta, Akai sonrió. Por fin podía cumplir su promesa.","On the other side of the door, Akai smiled. At last she could keep her promise.")])
    ]},
    {title:B("La promesa cumplida","A promise kept"),width:1065,height:1477,panels:[
      panel(0,496,B("Yui corre hacia Akai.","Yui runs towards Akai."),[],[B("Yui no esperó a que Akai cruzara la puerta. Corrió a sus brazos.","Yui did not wait for Akai to cross the threshold. She ran into her arms.")]),
      panel(502,997,B("Akai abraza a Yui.","Akai hugs Yui."),[],[say("yui","Creí que no volverías…","I thought you wouldn’t come back…"),say("akai","Te lo prometí, ¿recuerdas?","I promised you, remember?")]),
      panel(1003,1477,B("El grupo se reúne en la casa.","The group reunites in the house."),[],[B("Akai la abrazó con fuerza. Por un instante, nadie necesitó saber qué había ocurrido fuera.","Akai held her tightly. For a moment, no one needed to know what had happened outside.")])
    ]},
    {title:B("La resonancia","The resonance"),width:1065,height:1477,panels:[
      panel(0,489,B("Todos escuchan a Nox alrededor de la mesa.","Everyone listens to Nox around the table."),[],[B("Nox rompió el silencio.","Nox broke the silence."),say("nox","Antes de marcharse, aquel hombre dijo que la resonancia había vuelto. ¿Qué significa?","Before he left, that man said the resonance had returned. What does that mean?")]),
      panel(495,965,B("La Plateada baja la mirada.","The Silver Woman lowers her gaze."),[],[B("La Plateada bajó la mirada hacia su taza.","The Silver Woman lowered her eyes to her cup."),say("silver","Hubo un tiempo en que vuestra presencia mantenía unida esta ciudad. No sé cuánto recordáis de aquello, pero él no ha venido a mataros. Ha venido a comprobar que habéis regresado.","There was a time when your presence held this city together. I don’t know how much you remember, but he did not come to kill you. He came to make sure you had returned.")]),
      panel(972,1477,B("Akai y Nox escuchan la revelación.","Akai and Nox listen to the revelation."),[],[B("Akai y Nox se miraron. Ahora comprendían por qué el emisario había abandonado el combate.","Akai and Nox exchanged a look. Now they understood why the emissary had withdrawn from the fight.")])
    ]},
    {title:B("El informe","The report"),width:1044,height:1506,panels:[
      panel(0,471,B("El emisario camina por una sala oscura.","The emissary walks through a dark hall."),[],[B("Lejos de la casa, el emisario se arrodilló ante una presencia oculta entre las sombras. Abrió la mano y mostró los restos del fragmento destruido durante el combate.","Far from the house, the emissary knelt before a presence hidden in the shadows. He opened his hand to reveal the remains of the shard destroyed during the fight.")]),
      panel(476,942,B("El emisario muestra los restos de su fragmento.","The emissary reveals the remains of his shard."),[],[{...say("stranger","Lo he confirmado. Han vuelto los dos.","I have confirmed it. Both have returned."),speaker:B("Emisario","Emissary")}]),
      panel(947,1506,B("El emisario se arrodilla ante una presencia oculta.","The emissary kneels before a hidden presence."),[],[B("Una voz surgió de la oscuridad.","A voice emerged from the darkness."),say("voice","Entonces, todavía estamos a tiempo.","Then there is still time.")])
    ]}
  ];
  const chapters = {
    1:{title:B('El despertar','The Awakening'),heading:B('Capítulo 1 · El despertar','Chapter 1 · The Awakening'),lead:B('La montaña vuelve a llamar a Akai. Esta vez, la voz no viene de un sueño.','The mountain calls to Akai again. This time, the voice is not from a dream.'),meta:B('7 páginas · 22 viñetas · ES / EN','7 pages · 22 panels · ES / EN'),cover:'./chapter1/cover.webp',alt:B('Akai, guerrera de pétalos carmesí','Akai, warrior of crimson petals'),pages:chapterOne},
    2:{title:B('El eco de los olvidados','Echoes of the Forgotten'),heading:B('Capítulo 2 · El eco de los olvidados','Chapter 2 · Echoes of the Forgotten'),lead:B('En las profundidades de la ciudad perdida, Akai y Nox descubren que sus poderes guardan una conexión que trasciende sus recuerdos.','In the depths of the lost city, Akai and Nox discover a connection between their powers that reaches beyond their memories.'),meta:B('7 páginas · 21 viñetas · ES / EN','7 pages · 21 panels · ES / EN'),cover:'./chapter2/cover.webp',alt:B('Akai y Nox ante la ciudad olvidada','Akai and Nox before the forgotten city'),pages:chapterTwo},
    3:{title:B('Entre dos almas','Between Two Souls'),heading:B('Capítulo 3 · Entre dos almas','Chapter 3 · Between Two Souls'),lead:B("En una ciudad que parece recordarlos, Akai y Nox intentan comprender qué los une. Una presencia misteriosa rompe el silencio.","In a city that seems to remember them, Akai and Nox seek to understand what connects them. A mysterious presence breaks the silence."),meta:B('7 páginas · 22 viñetas · ES / EN','7 pages · 22 panels · ES / EN'),cover:'./chapter3/cover.webp',alt:B('Akai y Nox conversan ante la ciudad iluminada','Akai and Nox converse before the illuminated city'),pages:chapterThree},
    4:{title:B('El guardián de los secretos','The Guardian of Secrets'),heading:B('Capítulo 4 · El guardián de los secretos','Chapter 4 · The Guardian of Secrets'),lead:B('Tras las puertas del santuario, el silencio guarda un secreto que ni Akai ni Nox podían imaginar.','Beyond the sanctuary doors, silence holds a secret neither Akai nor Nox could have imagined.'),meta:B('7 páginas · 18 viñetas · ES / EN','7 pages · 18 panels · ES / EN'),cover:'./chapter4/cover.webp',alt:B('La mujer plateada ante el santuario','The silver-haired woman before the sanctuary'),pages:chapterFour},
    5:{title:B("El devorador de luz","The Light Eater"),heading:B("Capítulo 5 · El devorador de luz","Chapter 5 · The Light Eater"),lead:B("Hay victorias que no le pertenecen a quien empuña la espada.","Some victories do not belong to the one who wields the sword."),meta:B("7 páginas · 21 viñetas · ES / EN","7 pages · 21 panels · ES / EN"),cover:'./chapter5/cover.webp',alt:B("Akai y Nox ante el emisario enmascarado","Akai and Nox facing the masked emissary"),pages:chapterFive},
    6:{title:B('Lo que el alma no olvida','What the Soul Never Forgets'),heading:B('Capítulo 6 · Lo que el alma no olvida','Chapter 6 · What the Soul Never Forgets'),lead:B('Hay lugares que recuerdan lo que nosotros hemos olvidado.','Some places remember what we have forgotten.'),meta:B('7 páginas · 23 viñetas · ES / EN','7 pages · 23 panels · ES / EN'),cover:'./chapter6/cover.webp',alt:B('El jardín de las promesas, con cristales, flores blancas y peces koi','The garden of promises, with crystals, white flowers and koi'),pages:chapterSix},
    7:{title:B("Dos promesas","Two Promises"),heading:B("Capítulo 7 · Dos promesas","Chapter 7 · Two Promises"),lead:B("Hay promesas que nos devuelven a quienes amamos. Otras nos enfrentan a lo que hemos olvidado.","Some promises lead us back to those we love. Others confront us with what we have forgotten."),meta:B("7 páginas · 21 viñetas · ES / EN","7 pages · 21 panels · ES / EN"),cover:"./chapter7/cover.webp",alt:B("Rogo emerge del pecho de Nox bajo el árbol ancestral","Rogo emerges from Nox’s chest beneath the ancient tree"),pages:chapterSeven}
  };
  const cover = document.querySelector('#cover');
  const reader = document.querySelector('#reader');
  const sheet = document.querySelector('#sheet');
  const jump = document.querySelector('#jump');
  const prev = document.querySelector('#prev');
  const next = document.querySelector('#next');
  const status = document.querySelector('#status');
  const pageError = document.querySelector('#page-error');
  const loaded = new Map();
  const labels={rogo:B('Rogo','Rogo'),dragon:B('Dragoncito','Little dragon'),akaiThought:B('Akai (para sí)','Akai (to herself)'),akai:B('Akai','Akai'),nox:B('Nox','Nox'),stranger:B('Desconocido','Stranger'),voice:B('Voz desconocida','Unknown voice'),silver:B('Mujer plateada','Silver-haired woman'),boy:B('Muchacho','Boy'),girl:B('Niña','Girl'),ren:B('Ren','Ren'),yui:B('Yui','Yui'),noxQuiet:B('Nox (en voz baja)','Nox (quietly)')};
  let locale = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
  const chapterIds=Object.keys(chapters).map(Number).sort((a,b)=>a-b);
  const latestChapter=chapterIds.at(-1), stamp='akaihana:ultima-portada';
  let last=latestChapter;
  try {const saved=Number(localStorage.getItem(stamp));if(chapters[saved])last=saved;} catch {}
  const picker=document.querySelector('.chapter-picker');
  chapterIds.forEach(n=>{
    const a=document.createElement('a');a.className='chapter-choice';a.dataset.chapterSelect=String(n);a.href='#portada-'+n;
    const im=document.createElement('img');im.src=chapters[n].cover;im.alt='';im.width=100;im.height=150;im.decoding='async';
    const b=document.createElement('span');b.className='chapter-number';b.textContent=String(n).padStart(2,'0');b.setAttribute('aria-hidden','true');
    a.append(im,b);picker.append(a);
  });
  let previousRoute, chapter=latestChapter, pages=chapters[chapter].pages;
  const full = (c,n) => './chapter'+c+'/'+n+'.webp';
  const hashFor=(c,p)=>p?(c===1?'#pagina-'+p:'#capitulo-'+c+'-pagina-'+p):'#portada-'+c;
  function readRoute(){
    const h=location.hash;
    const old=/^#pagina-(\d+)$/.exec(h);
    const modern=/^#capitulo-(\d+)-pagina-(\d+)$/.exec(h);
    const entrance=/^#portada-(\d+)$/.exec(h);
    const c=old?1:modern?Number(modern[1]):entrance?Number(entrance[1]):last;
    const ch=chapters[c]?c:latestChapter;
    const n=!chapters[c]?0:old?Number(old[1]):modern?Number(modern[2]):0;
    return {c:ch,p:Number.isInteger(n)&&n>=1&&n<=chapters[ch].pages.length?n:0};
  }
  const pageFromHash=()=>readRoute().p;
  function localized(node,item){node.dataset.es=item.es;node.dataset.en=item.en;node.textContent=item[locale];return node}
  function renderText(container,items){
    let narr=null,speech=null;
    for(const item of items){
      if(item.mark==='NOTE'){
        narr=null;speech=null;
        const note=document.createElement('aside');note.className='edition-note';
        const label=document.createElement('span');localized(label,B('Cuaderno de la Plateada · Día del apagón','The Silver Woman’s notebook · Day of the blackout'));
        const quote=document.createElement('blockquote');localized(quote,item);note.append(label,quote);container.append(note);
      }else if(item.who){
        narr=null;
        if(!speech){speech=document.createElement('div');speech.className='speech-group';container.append(speech)}
        const bubble=document.createElement('div');
        bubble.className='speech '+(['stranger','noxQuiet'].includes(item.who)?'nox':item.who==='ren'?'boy':item.who==='yui'?'girl':['dragon','rogo'].includes(item.who)?'boy':item.who==='akaiThought'?'akai':item.who);
        const label=document.createElement('span');label.className='speaker';localized(label,item.speaker||labels[item.who]);
        const text=document.createElement('p');localized(text,item);bubble.append(label,text);speech.append(bubble);
      }else{
        speech=null;
        if(!narr){narr=document.createElement('div');narr.className='narration';container.append(narr)}
        const text=document.createElement('p');if(item.mark==='EMPHASIS')text.className='edition-emphasis';localized(text,item);narr.append(text);
      }
    }
  }
  function buildPage(c,p){
    pageError.hidden=true;
    const frag=document.createDocumentFragment();
    const item=pages[p-1];
    // All images for a page share one lossless original; CSS presents individual
    // regions without resizing, recompressing, or altering any of the source pixels.
    for(const data of item.panels){
      const section=document.createElement('section');section.className='page-panel';
      renderText(section,data.before);
      const art=document.createElement('div');art.className='panel-art';
      const height=data.end-data.y;
      const width=item.width||(c===6?1199:1024), originalHeight=item.height||(c===6?1312:1536);
      art.style.aspectRatio=width+' / '+height;
      const image=document.createElement('img');image.width=width;image.height=originalHeight;
      image.src=data.art||full(c,p);image.style.top=(-data.y/height*100)+'%';
      // Chapter 9 split pages use the same source art, clipped to their own panel.
      // The illustrated reader uses static, full-height art for earlier chapters.
      if(c===9&&height<1536){
        art.classList.add('cap9-crop');
        art.style.setProperty('aspect-ratio','1024 / '+height,'important');
        art.style.overflow='hidden';
        art.style.outline='1px solid #aa794d55';
        image.style.position='absolute';
        image.style.width='100%';
        image.style.maxWidth='none';
        image.style.maxHeight='none';
        image.style.height='auto';
        image.style.margin='0';
        image.style.outline='none';
      }
      image.dataset.altEs=data.alt.es;image.dataset.altEn=data.alt.en;image.alt=data.alt[locale];
      image.addEventListener('error',()=>{if(readRoute().c===c&&pageFromHash()===p)pageError.hidden=false});
      art.append(image);section.append(art);
      renderText(section,data.after);frag.append(section);
    }
    if(p===pages.length){
      const ending=document.createElement('div');ending.className='chapter-end';
      const title=document.createElement('div');localized(title,B('✦  FIN DEL CAPÍTULO '+c+'  ✦','✦  END OF CHAPTER '+c+'  ✦'));
      const sub=document.createElement('small');localized(sub,B('Continuará…','To be continued…'));
      ending.append(title,sub);frag.append(ending);
    }
    sheet.replaceChildren(frag);
    const target=p<pages.length?[c,p+1]:chapters[c+1]?[c+1,1]:null;
    if(target){const path=full(...target);if(!loaded.has(path)){const preload=new Image();preload.src=path;loaded.set(path,preload)}}
  }
  function go(c,p){const hash=hashFor(c,p);if(location.hash!==hash)location.hash=hash}
  function move(delta){
    const {c,p}=readRoute();
    if(!p)return;
    const length=chapters[c].pages.length;
    if(delta>0&&p===length){if(chapters[c+1])go(c+1,1);else go(c,0);}
    else if(delta<0&&p===1){if(chapters[c-1])go(c-1,chapters[c-1].pages.length);}
    else go(c,p+delta);
  }
  function render(){
    const {c,p}=readRoute(),en=locale==='en',pageLabel=en?'Page':'Página',route=c+':'+p;
    chapter=c;const active=chapters[c];pages=active.pages;
    document.body.dataset.readerEdition='';
    last=c;try {localStorage.setItem(stamp,String(c));} catch {}
    picker.setAttribute('aria-label',en?'Chapters':'Capítulos');
    cover.hidden=Boolean(p);reader.hidden=!p;
    if(p&&route!==previousRoute)buildPage(c,p);
    document.documentElement.lang=locale;
    const coverImage=document.querySelector('#cover-art');
    if(coverImage.getAttribute('src')!==active.cover)coverImage.src=active.cover;
    coverImage.alt=active.alt[locale];
    localized(document.querySelector('#cover-heading'),active.heading);
    localized(document.querySelector('#cover-lead'),active.lead);
    localized(document.querySelector('#cover-meta'),active.meta);
    const read=document.querySelector('#read-chapter');
    localized(read,B('Leer capítulo '+c,'Read chapter '+c));read.href=hashFor(c,1);
    document.querySelectorAll('[data-chapter-select]').forEach(a=>{const selected=Number(a.dataset.chapterSelect)===c; a.setAttribute('aria-current',selected?'true':'false'); const n=Number(a.dataset.chapterSelect);a.setAttribute('aria-label',(en?'Chapter ':'Capítulo ')+n+': '+chapters[n].title[locale]);});
    document.querySelectorAll('[data-es][data-en]').forEach(el=>{el.textContent=el.dataset[locale]});
    document.querySelectorAll('[data-alt-es][data-alt-en]').forEach(el=>{el.alt=en?el.dataset.altEn:el.dataset.altEs});
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===locale)));
    document.querySelectorAll('[data-gallery]').forEach(a=>{const base=document.body.dataset.live==='true'?'../':'https://akai-hana-gallery.pages.dev/';a.href=base+'?lang='+locale+'#'+a.dataset.gallery});
    document.querySelector('#manga-link').href='./?lang='+locale;
    document.querySelector('#reader-back').href=hashFor(c,0);
    localized(document.querySelector('#reader-title'),active.title);
    if(p){
      document.querySelector('#counter').textContent=p+' / '+pages.length;
      document.querySelector('#progress').style.width=(p/pages.length*100)+'%';
      status.textContent=active.heading[locale]+' · '+pageLabel+' '+p+(en?' of ':' de ')+pages.length+' · '+pages[p-1].title[locale];
      sheet.setAttribute('aria-label',pages[p-1].title[locale]);
      jump.replaceChildren(...pages.map((_,i)=>{const option=document.createElement('option');option.value=i+1;option.textContent=pageLabel+' '+(i+1);return option}));
      jump.value=p;prev.disabled=p===1&&!chapters[c-1];
      prev.textContent=p===1&&chapters[c-1]?(en?'← Ch. '+(c-1):'← Cap. '+(c-1)):(en?'← Previous':'← Anterior');
      next.textContent=p===pages.length?(chapters[c+1]?(en?'Ch. '+(c+1)+' →':'Cap. '+(c+1)+' →'):(en?'Cover →':'Portada →')):(en?'Next →':'Siguiente →');
    }
    if(route!==previousRoute){if(previousRoute!==undefined||p)window.scrollTo(0,0);if(p&&previousRoute!==undefined)document.querySelector('#reader-title').focus({preventScroll:true});previousRoute=route}
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{locale=b.dataset.lang;const url=new URL(location.href);url.searchParams.set('lang',locale);history.replaceState(null,'',url);render()}));
  jump.addEventListener('change',()=>go(chapter,Number(jump.value)));
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  window.addEventListener('hashchange',render);
  document.addEventListener('keydown',e=>{const p=pageFromHash();if(!p||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.('select,input,textarea,button,a'))return;if(e.key==='ArrowLeft'&&!prev.disabled){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}});
  render();
})();


