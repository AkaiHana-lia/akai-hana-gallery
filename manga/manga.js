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
      panel(0,1536,B('Yui toma la mano de Akai. Ren y Kuno permanecen junto a ellas.','Yui takes Akai’s hand. Ren and Kuno remain beside them.'))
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
  {
    "title": {
      "es": "La piedra",
      "en": "The Stone"
    },
    "panels": [
      {
        "y": 0,
        "end": 402,
        "alt": {
          "es": "Kuno y el grupo llegan ante el mural; Nox toca la piedra.",
          "en": "Kuno and the group reach the mural; Nox touches the stone."
        },
        "before": [],
        "after": []
      },
      {
        "y": 405,
        "end": 744,
        "alt": {
          "es": "Nox siente dolor al tocar el mural.",
          "en": "Nox feels pain as he touches the mural."
        },
        "before": [],
        "after": [
          {
            "es": "Su memoria no podía recordarlo, pero todo su ser parecía reconocer aquel lugar.",
            "en": "His mind could not remember it, yet his entire being seemed to recognise this place."
          }
        ]
      },
      {
        "y": 747,
        "end": 1536,
        "alt": {
          "es": "Nox cae de rodillas; Akai se acerca y Kuno lo observa.",
          "en": "Nox falls to his knees; Akai approaches and Kuno watches him."
        },
        "before": [],
        "after": [
          {
            "who": "nox",
            "es": "¿Qué pasó aquí? Yo he estado aquí.",
            "en": "What happened here? I’ve been here before."
          },
          {
            "who": "akaiThought",
            "es": "No soy la única que siente esto…",
            "en": "I’m not the only one who feels this…"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Algo viene",
      "en": "Something Is Coming"
    },
    "panels": [
      {
        "y": 0,
        "end": 449,
        "alt": {
          "es": "Nox se sujeta el pecho con dolor mientras Akai lo observa.",
          "en": "Nox clutches his chest in pain as Akai watches him."
        },
        "before": [
          {
            "es": "El dolor de Nox se intensificó.",
            "en": "Nox’s pain intensified."
          }
        ],
        "after": []
      },
      {
        "y": 451,
        "end": 759,
        "alt": {
          "es": "Yui y Ren se aprietan la mano, asustados.",
          "en": "Yui and Ren squeeze each other’s hands, frightened."
        },
        "before": [],
        "after": [
          {
            "es": "Yui apretó dos veces la mano de Ren. Él le devolvió la señal.",
            "en": "Yui squeezed Ren’s hand twice. He returned the signal."
          }
        ]
      },
      {
        "y": 762,
        "end": 1209,
        "alt": {
          "es": "Kuno protege a los hermanos; Akai está alerta y la Plateada permanece serena.",
          "en": "Kuno protects the siblings; Akai is alert and the Silver Woman remains calm."
        },
        "before": [
          {
            "es": "Kuno se colocó delante de ellos. La Plateada permaneció extrañamente serena.",
            "en": "Kuno positioned himself in front of them. The Silver Woman remained strangely calm."
          }
        ],
        "after": [
          {
            "who": "akaiThought",
            "es": "Algo va a pasar.",
            "en": "Something’s about to happen."
          }
        ]
      },
      {
        "y": 1212,
        "end": 1536,
        "alt": {
          "es": "La tinta del dragón comienza a moverse en el pecho de Nox.",
          "en": "The dragon ink begins to move on Nox’s chest."
        },
        "before": [],
        "after": []
      }
    ]
  },
  {
    "title": {
      "es": "El mismo instante",
      "en": "The Same Moment"
    },
    "panels": [
      {
        "y": 0,
        "end": 1536,
        "alt": {
          "es": "El pequeño dragón emerge de Nox al mismo tiempo que la Plateada recibe un dardo; Akai se pone en alerta y Kuno protege a los niños.",
          "en": "The little dragon emerges from Nox just as a dart strikes the Silver Woman; Akai becomes alert and Kuno protects the children."
        },
        "before": [],
        "after": [
          {
            "who": "dragon",
            "es": "¡Hola, Nox! ¡Hola a todos!",
            "en": "Hi, Nox! Hi, everyone!"
          },
          {
            "who": "silver",
            "es": "No toques…",
            "en": "Don’t touch…"
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Demasiado tarde",
      "en": "Too Late"
    },
    "panels": [
      {
        "y": 0,
        "end": 870,
        "alt": {
          "es": "Akai sostiene a la Plateada herida; Nox y el dragoncito permanecen cerca.",
          "en": "Akai holds the injured Silver Woman; Nox and the little dragon remain nearby."
        },
        "before": [],
        "after": [
          {
            "who": "nox",
            "es": "Te conozco… Pero ¿por qué no consigo recordarte?",
            "en": "I know you… But why can’t I remember you?"
          },
          {
            "who": "silver",
            "es": "Cuidado… No estamos solos.",
            "en": "Careful… We’re not alone."
          }
        ]
      },
      {
        "y": 873,
        "end": 1233,
        "alt": {
          "es": "El dragoncito se queda callado, preocupado.",
          "en": "The little dragon falls silent, worried."
        },
        "before": [],
        "after": []
      },
      {
        "y": 1238,
        "end": 1536,
        "alt": {
          "es": "Un hilo de sangre llega a la pata del lobo tallado en la piedra.",
          "en": "A trickle of blood reaches the paw of the wolf carved in stone."
        },
        "before": [],
        "after": []
      }
    ]
  },
  {
    "title": {
      "es": "La silueta",
      "en": "The Silhouette"
    },
    "panels": [
      {
        "y": 0,
        "end": 567,
        "alt": {
          "es": "Nox se incorpora y mira hacia el pasillo; Akai continúa junto a la Plateada.",
          "en": "Nox gets to his feet and looks towards the passage; Akai stays with the Silver Woman."
        },
        "before": [
          {
            "es": "Unos pasos rompieron el silencio.",
            "en": "Footsteps broke the silence."
          }
        ],
        "after": []
      },
      {
        "y": 570,
        "end": 929,
        "alt": {
          "es": "Una bota, una manga marfil y un broche partido aparecen fugazmente.",
          "en": "A boot, an ivory sleeve and a broken clasp appear for a fleeting moment."
        },
        "before": [],
        "after": [
          {
            "es": "Nox alcanzó a distinguir una figura antes de que desapareciera entre los pilares.",
            "en": "Nox caught a glimpse of a figure before it vanished between the pillars."
          }
        ]
      },
      {
        "y": 932,
        "end": 1536,
        "alt": {
          "es": "Nox corre hacia el pasillo.",
          "en": "Nox runs towards the passage."
        },
        "before": [],
        "after": [
          {
            "es": "Sin pensárselo dos veces, salió tras ella.",
            "en": "Without a second thought, he went after the figure."
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "La inocencia herida",
      "en": "Wounded Innocence"
    },
    "panels": [
      {
        "y": 0,
        "end": 678,
        "alt": {
          "es": "Nox regresa; Kuno y los hermanos se acercan a la Plateada y al dragoncito.",
          "en": "Nox returns; Kuno and the siblings gather near the Silver Woman and the little dragon."
        },
        "before": [],
        "after": [
          {
            "who": "dragon",
            "es": "Puedo salir de tu pecho, Nox, pero soy muy vulnerable en esta forma…",
            "en": "I can leave your chest, Nox, but I’m very vulnerable in this form…"
          }
        ]
      },
      {
        "y": 681,
        "end": 1536,
        "alt": {
          "es": "La Plateada acaricia con ternura al dragoncito, que llora mientras Akai la sostiene.",
          "en": "The Silver Woman gently strokes the tearful little dragon as Akai holds her."
        },
        "before": [],
        "after": [
          {
            "who": "dragon",
            "es": "Lo siento… No pude protegerla.",
            "en": "I’m sorry… I couldn’t protect her."
          },
          {
            "who": "akai",
            "es": "No ha sido culpa tuya, pequeño.",
            "en": "It wasn’t your fault, little one."
          }
        ]
      }
    ]
  },
  {
    "title": {
      "es": "Los que quedan",
      "en": "Those Who Remain"
    },
    "panels": [
      {
        "y": 0,
        "end": 1536,
        "alt": {
          "es": "La Plateada descansa junto al mural mientras Akai, Nox, los hermanos, Kuno y el pequeño dragón se alejan.",
          "en": "The Silver Woman rests beside the mural as Akai, Nox, the siblings, Kuno and the little dragon walk away."
        },
        "before": [
          {
            "es": "Dejaron a la Plateada descansar junto al mural. Se llevaron consigo las preguntas que ella ya no podría responder.",
            "en": "They left the Silver Woman to rest beside the mural, carrying with them the questions she could no longer answer."
          }
        ],
        "after": [
          {
            "who": "akai",
            "es": "Tenemos que encontrar a quien le hizo esto.",
            "en": "We have to find whoever did this to her."
          },
          {
            "who": "nox",
            "es": "Y averiguar por qué.",
            "en": "And find out why."
          }
        ]
      }
    ]
  }
];
  const chapters = {
    1:{title:B('El despertar','The Awakening'),heading:B('Capítulo 1 · El despertar','Chapter 1 · The Awakening'),lead:B('La montaña vuelve a llamar a Akai. Esta vez, la voz no viene de un sueño.','The mountain calls to Akai again. This time, the voice is not from a dream.'),meta:B('7 páginas · 22 viñetas · ES / EN','7 pages · 22 panels · ES / EN'),cover:'./chapter1/cover.webp',alt:B('Akai, guerrera de pétalos carmesí','Akai, warrior of crimson petals'),pages:chapterOne},
    2:{title:B('El eco de los olvidados','Echoes of the Forgotten'),heading:B('Capítulo 2 · El eco de los olvidados','Chapter 2 · Echoes of the Forgotten'),lead:B('En las profundidades de la ciudad perdida, Akai y Nox descubren que sus poderes guardan una conexión que trasciende sus recuerdos.','In the depths of the lost city, Akai and Nox discover a connection between their powers that reaches beyond their memories.'),meta:B('7 páginas · 21 viñetas · ES / EN','7 pages · 21 panels · ES / EN'),cover:'./chapter2/cover.webp',alt:B('Akai y Nox ante la ciudad olvidada','Akai and Nox before the forgotten city'),pages:chapterTwo},
    3:{title:B('Entre dos almas','Between Two Souls'),heading:B('Capítulo 3 · Entre dos almas','Chapter 3 · Between Two Souls'),lead:B("En una ciudad que parece recordarlos, Akai y Nox intentan comprender qué los une. Una presencia misteriosa rompe el silencio.","In a city that seems to remember them, Akai and Nox seek to understand what connects them. A mysterious presence breaks the silence."),meta:B('7 páginas · 22 viñetas · ES / EN','7 pages · 22 panels · ES / EN'),cover:'./chapter3/cover.webp',alt:B('Akai y Nox conversan ante la ciudad iluminada','Akai and Nox converse before the illuminated city'),pages:chapterThree},
    4:{title:B('El guardián de los secretos','The Guardian of Secrets'),heading:B('Capítulo 4 · El guardián de los secretos','Chapter 4 · The Guardian of Secrets'),lead:B('Tras las puertas del santuario, el silencio guarda un secreto que ni Akai ni Nox podían imaginar.','Beyond the sanctuary doors, silence holds a secret neither Akai nor Nox could have imagined.'),meta:B('7 páginas · 18 viñetas · ES / EN','7 pages · 18 panels · ES / EN'),cover:'./chapter4/cover.webp',alt:B('La mujer plateada ante el santuario','The silver-haired woman before the sanctuary'),pages:chapterFour},
    5:{...{"title":{"es":"Ecos del pasado","en":"Echoes of the Past"},"heading":{"es":"Capítulo 5 · Ecos del pasado","en":"Chapter 5 · Echoes of the Past"},"lead":{"es":"En el corazón del santuario, los ecos del pasado despiertan nuevas preguntas para Akai y Nox.","en":"Deep within the sanctuary, echoes of the past awaken new questions for Akai and Nox."},"meta":{"es":"7 páginas · 17 viñetas · ES / EN","en":"7 pages · 17 panels · ES / EN"},"cover":"./chapter5/cover.webp","alt":{"es":"Kuno, el huargo de mirada dorada","en":"Kuno, the golden-eyed direwolf"}},pages:chapterFive},
    6:{
  "title": {
    "es": "Alrededor de una mesa",
    "en": "Around the Table"
  },
  "heading": {
    "es": "Capítulo 6 · Alrededor de una mesa",
    "en": "Chapter 6 · Around the Table"
  },
  "lead": {
    "es": "",
    "en": ""
  },
  "meta": {
    "es": "7 páginas · ES / EN",
    "en": "7 pages · ES / EN"
  },
  "cover": "./chapter6/cover.webp",
  "alt": {
    "es": "Ren, Yui y Kuno",
    "en": "Ren, Yui and Kuno"
  },
  "pages": [
    {
      "title": {
        "es": "El camino olvidado",
        "en": "The Forgotten Path"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo entre las galerías de las catacumbas",
            "en": "The group in the catacomb passages"
          },
          "before": [
            {
              "es": "La puerta de piedra se había cerrado antes de que Nox pudiera alcanzar al desconocido. Volver por aquel camino ya no era una opción.",
              "en": "The stone door had closed before Nox could reach the stranger. Going back that way was no longer an option."
            },
            {
              "es": "Kuno encontró otro acceso a las catacumbas. Avanzaba despacio, olfateando las losas y comprobando de vez en cuando que los pequeños seguían detrás de él.",
              "en": "Kuno found another entrance to the catacombs. He moved slowly, sniffing the stone slabs and occasionally checking that the children were still behind him."
            }
          ],
          "after": [
            {
              "es": "Al llegar a una bifurcación, Nox señaló el camino de la izquierda sin apenas detenerse.",
              "en": "When they reached a fork, Nox pointed towards the passage on the left without so much as pausing."
            },
            {
              "es": "Recordaba su vida. Recordaba el portal que había atravesado. Lo único que no conseguía comprender era por qué aquella ciudad le resultaba tan familiar.",
              "en": "He remembered his life. He remembered crossing the portal. The only thing he couldn't understand was why this city felt so familiar."
            },
            {
              "es": "¿Cómo sabes por dónde tenemos que ir?",
              "en": "How do you know which way to go?",
              "who": "akai"
            },
            {
              "es": "No lo sé.",
              "en": "I don't know.",
              "who": "nox"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "La despensa",
        "en": "The Pantry"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo sale por la trampilla a la despensa",
            "en": "The group emerges through a trapdoor into the pantry"
          },
          "before": [
            {
              "es": "El rastro terminaba al pie de una escalera estrecha. Sobre sus cabezas encontraron una trampilla de madera.",
              "en": "The trail ended at the foot of a narrow staircase. Above their heads, they found a wooden trapdoor."
            },
            {
              "es": "El tirador estaba desgastado por el uso. Aquello no era una salida improvisada, sino un camino que alguien había recorrido muchas veces.",
              "en": "Its handle was worn from use. This was no makeshift escape route, but a passage someone had travelled many times."
            }
          ],
          "after": [
            {
              "es": "Al subir, encontraron estanterías llenas de recipientes, sacos de harina y vasijas de aceite. Habían llegado a una casa.",
              "en": "Climbing through it, they found shelves filled with containers, sacks of flour and jars of oil. They had reached a house."
            },
            {
              "es": "La casa de la mujer plateada.",
              "en": "The Silver Woman's home."
            },
            {
              "es": "Que el rastro terminara allí no significaba que el desconocido siguiera dentro. Pero alguien conocía aquel acceso, y necesitaban descubrir por qué.",
              "en": "The trail ending there did not mean the stranger was still inside. But someone knew about that entrance, and they needed to find out why."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El cuenco",
        "en": "The Bowl"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Akai y los demás comparten la cena",
            "en": "Akai and the others share a meal"
          },
          "before": [
            {
              "es": "Después de comprobar las habitaciones, Akai reparó en el cansancio de los niños. Llevaban demasiado tiempo caminando, asustados y sin saber qué les esperaba.",
              "en": "After checking the rooms, Akai noticed how exhausted the children were. They had been walking for far too long, frightened and unsure of what awaited them."
            },
            {
              "es": "Decidió que las preguntas podían esperar unos minutos.",
              "en": "She decided their questions could wait a few minutes."
            },
            {
              "es": "Encontró arroz y algunos ingredientes en la despensa. Preparó algo sencillo y colocó un cuenco delante de cada uno, sin olvidarse de Kuno.",
              "en": "She found rice and a few ingredients in the pantry. She prepared something simple and placed a bowl in front of everyone, making sure not to forget Kuno."
            }
          ],
          "after": [
            {
              "es": "Yui la observó durante un rato.",
              "en": "Yui watched her for a while."
            },
            {
              "es": "Había algo en aquella mujer que hacía que, por primera vez desde su despertar, no sintiera la necesidad de estar constantemente alerta.",
              "en": "There was something about this woman that, for the first time since waking, made her feel she didn't have to be constantly on guard."
            },
            {
              "es": "¿Siempre cuidas así de la gente?",
              "en": "Do you always take care of people like this?",
              "who": "yui"
            },
            {
              "es": "Antes era yo la que se olvidaba de comer. Una amiga me dejaba el cuenco al lado, sin preguntar.",
              "en": "I used to be the one who forgot to eat. A friend would leave a bowl beside me, without asking.",
              "who": "akai"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Un lugar a su lado",
        "en": "A Place Beside Him"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Akai, Nox y el dragoncito a la mesa",
            "en": "Akai, Nox and the little dragon at the table"
          },
          "before": [
            {
              "es": "Akai había servido a todos, pero su propio cuenco seguía apartado.",
              "en": "Akai had served everyone, but her own bowl remained untouched to one side."
            },
            {
              "es": "Nox lo acercó hasta ella sin decir una palabra.",
              "en": "Nox moved it closer to her without saying a word."
            }
          ],
          "after": [
            {
              "es": "Akai levantó la mirada. Él continuó comiendo como si no hubiera hecho nada especial.",
              "en": "Akai looked up. He carried on eating as though he had done nothing special."
            },
            {
              "es": "El pequeño dragón, que hasta entonces apenas había levantado la cabeza, observaba su reflejo en el cuenco.",
              "en": "The little dragon, who had barely lifted his head until then, stared at his reflection in the bowl."
            },
            {
              "es": "Ojalá me hubiera quedado dentro.",
              "en": "I wish I'd stayed inside.",
              "who": "dragon"
            },
            {
              "es": "Nox dejó sus palillos sobre la mesa y le hizo un hueco a su lado.",
              "en": "Nox set his chopsticks down and made room beside him."
            },
            {
              "es": "El pequeño se acercó.",
              "en": "The little dragon moved closer."
            },
            {
              "es": "No necesitaban decir nada más.",
              "en": "Nothing more needed to be said."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El uno para el otro",
        "en": "There for Each Other"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Ren y Yui juntos, con Kuno cerca",
            "en": "Ren and Yui together, with Kuno nearby"
          },
          "before": [
            {
              "es": "Cuando Ren intentó levantar su cuenco, le tembló la mano. Yui se lo sujetó antes de que derramara el contenido.",
              "en": "When Ren tried to lift his bowl, his hand trembled. Yui steadied it before he could spill anything."
            },
            {
              "es": "Él no protestó. Tampoco intentó disimularlo ante ella.",
              "en": "He didn't protest. Nor did he try to hide it from her."
            },
            {
              "es": "Ren estaba acostumbrado a preocuparse por su hermana, pero Yui también había aprendido a cuidar de él.",
              "en": "Ren was used to looking after his sister, but Yui had also learnt to look after him."
            },
            {
              "es": "Más tarde, mientras registraban las habitaciones en busca de respuestas, Ren se detuvo junto a su hermana.",
              "en": "Later, as they searched the rooms for answers, Ren stopped beside his sister."
            }
          ],
          "after": [
            {
              "es": "¿Quieres que me quede contigo?",
              "en": "Do you want me to stay with you?",
              "who": "ren"
            },
            {
              "es": "Yui asintió y le hizo sitio.",
              "en": "Yui nodded and made room for him."
            },
            {
              "es": "Kuno se acomodó junto a la puerta, vigilando el pasillo.",
              "en": "Kuno settled beside the door, watching the hallway."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Lo que dejó escrito",
        "en": "What She Left Written"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo se reúne en torno al cuaderno de la Plateada",
            "en": "The group gathers around the Silver Woman’s notebook"
          },
          "before": [
            {
              "es": "Entre varios objetos cotidianos, Ren encontró un cuaderno.",
              "en": "Among several everyday belongings, Ren found a notebook."
            },
            {
              "es": "Sus páginas contenían listas de alimentos, cantidades de aceite y recordatorios para comprar velas. Los pequeños detalles de la vida de alguien que, incluso en aquella ciudad, había tenido que preocuparse por las cosas más sencillas.",
              "en": "Its pages contained food lists, quantities of oil and reminders to buy candles. Small details from the life of someone who, even in this city, had needed to concern herself with the simplest things."
            },
            {
              "es": "Hasta que una anotación llamó su atención.",
              "en": "Until one entry caught his attention."
            }
          ],
          "after": [
            {
              "es": "Han cerrado el paso del puente. Si vienen los del barrio bajo, que entren por la despensa.",
              "en": "They've closed the passage across the bridge. If anyone comes from the lower district, let them in through the pantry.",
              "mark": "NOTE"
            },
            {
              "es": "Akai volvió a leer aquella frase.",
              "en": "Akai read the sentence again."
            },
            {
              "es": "La Plateada había abierto su propia casa a quienes ya no podían atravesar el puente. La trampilla no era simplemente una salida: había servido como acceso para aquella gente.",
              "en": "The Silver Woman had opened her own home to those who could no longer cross the bridge. The trapdoor was more than an exit: it had served as an entrance for those people."
            },
            {
              "es": "Y el hombre que la había atacado conocía ese mismo camino.",
              "en": "And the man who had attacked her knew that very same route."
            },
            {
              "es": "Aquello no les decía quién era ni por qué había querido silenciarla. Tampoco explicaba qué había provocado el apagón.",
              "en": "It didn't tell them who he was or why he had wanted to silence her. Nor did it explain what had caused the blackout."
            },
            {
              "es": "Pero, por primera vez, tenían un lugar concreto por el que empezar a buscar.",
              "en": "But for the first time, they had a specific place to start looking."
            },
            {
              "es": "El barrio bajo.",
              "en": "The lower district.",
              "mark": "EMPHASIS"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Por otro camino",
        "en": "Another Way"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Nox señala el plano de la ciudad",
            "en": "Nox points to the map of the city"
          },
          "before": [
            {
              "es": "Extendieron un antiguo plano de la ciudad sobre la mesa.",
              "en": "They spread an old map of the city across the table."
            },
            {
              "es": "Nox recorrió con la mirada sus calles y canales. Apenas tardó unos segundos en señalar el barrio bajo.",
              "en": "Nox studied its streets and canals. It took him barely a few seconds to point towards the lower district."
            }
          ],
          "after": [
            {
              "es": "Akai miró su dedo y después su rostro.",
              "en": "Akai looked at his finger, then at his face."
            },
            {
              "es": "Acabas de leer que cerraron el puente.",
              "en": "You've just read that they closed the bridge.",
              "who": "akai"
            },
            {
              "es": "No he dicho que vayamos por el puente.",
              "en": "I didn't say we were going across the bridge.",
              "who": "nox"
            }
          ]
        }
      ]
    }
  ]
}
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
  const labels={dragon:B('Dragoncito','Little dragon'),akaiThought:B('Akai (para sí)','Akai (to herself)'),akai:B('Akai','Akai'),nox:B('Nox','Nox'),stranger:B('Desconocido','Stranger'),voice:B('Voz desconocida','Unknown voice'),silver:B('Mujer plateada','Silver-haired woman'),boy:B('Muchacho','Boy'),girl:B('Niña','Girl'),ren:B('Ren','Ren'),yui:B('Yui','Yui'),noxQuiet:B('Nox (en voz baja)','Nox (quietly)')};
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
    const n=old?Number(old[1]):modern?Number(modern[2]):0;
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
        bubble.className='speech '+(['stranger','noxQuiet'].includes(item.who)?'nox':item.who==='ren'?'boy':item.who==='yui'?'girl':item.who==='dragon'?'boy':item.who==='akaiThought'?'akai':item.who);
        const label=document.createElement('span');label.className='speaker';localized(label,labels[item.who]);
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
      art.style.aspectRatio='1024 / '+height;
      const image=document.createElement('img');image.width=1024;image.height=1536;
      image.src=full(c,p);image.style.top=(-data.y/height*100)+'%';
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
    document.body.dataset.readerEdition=c===6?'illustrated':'';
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

