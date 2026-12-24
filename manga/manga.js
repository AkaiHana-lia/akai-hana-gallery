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
},
    7:{
  "title": {
    "es": "Lo que guarda la casa",
    "en": "What the House Keeps"
  },
  "heading": {
    "es": "Capítulo 7 · Lo que guarda la casa",
    "en": "Chapter 7 · What the House Keeps"
  },
  "lead": {
    "es": "",
    "en": ""
  },
  "meta": {
    "es": "7 páginas · ES / EN",
    "en": "7 pages · ES / EN"
  },
  "cover": "./chapter7/cover.webp",
  "alt": {
    "es": "Akai, Kuno, Ren y Yui junto al estanque de koi",
    "en": "Akai, Kuno, Ren and Yui by the koi pond"
  },
  "pages": [
    {
      "title": {
        "es": "Un poco más",
        "en": "A Little Longer"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "La familia en casa de la Plateada",
            "en": "The group in the Silver Woman’s home"
          },
          "before": [
            {
              "es": "Aún tenían el mapa sobre la mesa. El barrio bajo les ofrecía una dirección, pero no sabían qué les esperaba al llegar.",
              "en": "The map still lay on the table. The lower district gave them a direction, but they had no idea what awaited them there."
            },
            {
              "es": "Akai miró alrededor. Hasta hacía poco, alguien había vivido allí. Había dejado alimentos en la despensa y notas entre las páginas de un cuaderno. La mujer que les había guiado por aquella ciudad había tenido una vida que ellos apenas conocían.",
              "en": "Akai looked around. Until recently, someone had lived here. She had left food in the pantry and notes between the pages of a notebook. The woman who had guided them through the city had lived a life they barely knew."
            }
          ],
          "after": [
            {
              "es": "Antes de salir, nos queda el jardín y las dependencias del fondo.",
              "en": "Before we leave, we still have the garden and the rooms at the back to explore.",
              "who": "akai"
            },
            {
              "es": "¿Crees que nos dejó algo más?",
              "en": "Do you think she left us something else?",
              "who": "nox"
            },
            {
              "es": "Creo que todavía no sabemos a quién hemos perdido.",
              "en": "I think we still don’t know who we’ve lost.",
              "who": "akai"
            },
            {
              "es": "Nox dobló el plano y asintió. La salida podía esperar unas horas. Los niños también necesitaban descansar.",
              "en": "Nox folded the map and nodded. Leaving could wait a few hours. The children needed some rest, too."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El jardín",
        "en": "The Garden"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Los niños, Rogo y los koi en el jardín",
            "en": "The children, Rogo and koi in the garden"
          },
          "before": [
            {
              "es": "Al otro lado de una puerta encontraron un jardín que había sobrevivido al silencio de la ciudad.",
              "en": "On the other side of a door, they found a garden that had survived the city’s silence."
            },
            {
              "es": "Ren cruzó primero el pequeño puente. Al notar que una tabla se movía, se apartó y señaló dónde podía pisar Yui.",
              "en": "Ren crossed the little bridge first. When a board shifted beneath his feet, he stepped aside and showed Yui where to tread."
            }
          ],
          "after": [
            {
              "es": "¡Mira, ese koi parece llevar una corona!",
              "en": "Look! That koi looks as though it’s wearing a crown!",
              "who": "yui"
            },
            {
              "es": "Primero mira dónde pisas.",
              "en": "Look where you’re going first.",
              "who": "ren"
            },
            {
              "es": "Yui le hizo caso y después le señaló el pez de nuevo. Esta vez, Ren también sonrió.",
              "en": "Yui listened, then pointed out the fish again. This time, Ren smiled too."
            },
            {
              "es": "Rogo se inclinó sobre el estanque, fascinado por los colores. Una carpa dio un coletazo y salpicó a Nox.",
              "en": "Rogo leaned over the pond, fascinated by its colours. A carp flicked its tail and splashed Nox."
            },
            {
              "es": "¡Eso no ha sido culpa mía!",
              "en": "That wasn’t my fault!",
              "who": "rogo"
            },
            {
              "es": "Qué alivio.",
              "en": "What a relief.",
              "who": "nox"
            },
            {
              "es": "Por primera vez desde que habían llegado a la casa, los pequeños se rieron sin mirar hacia la puerta.",
              "en": "For the first time since arriving at the house, the children laughed without looking towards the door."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Lo que cuesta aprender",
        "en": "The Cost of Learning"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Akai enseña su tatuaje de koi a los niños",
            "en": "Akai shows the children her koi tattoo"
          },
          "before": [],
          "after": [
            {
              "es": "¡Tienes uno de esos peces dibujado en la piel!",
              "en": "You have one of those fish drawn on your skin!",
              "who": "yui"
            },
            {
              "es": "Akai sonrió y se sentó junto a ella.",
              "en": "Akai smiled and sat beside her."
            },
            {
              "es": "El koi me recuerda que, aunque la corriente vaya en tu contra, siempre puedes seguir adelante.",
              "en": "The koi reminds me that even when the current is against you, you can still keep going.",
              "who": "akai"
            },
            {
              "es": "¿Y las flores?",
              "en": "And the flowers?",
              "who": "ren"
            },
            {
              "es": "Me demuestran que incluso después del invierno podemos volver a florecer.",
              "en": "They show me that even after winter, we can bloom again.",
              "who": "akai"
            },
            {
              "es": "Ren observó entonces su katana.",
              "en": "Ren then looked at her katana."
            },
            {
              "es": "¿Quién te enseñó a luchar?",
              "en": "Who taught you to fight?",
              "who": "ren"
            },
            {
              "es": "Alguien a quien jamás habrías imaginado empuñando una espada. Era tremendamente exigente. En invierno repetíamos el mismo movimiento hasta que me temblaban los brazos. Y al día siguiente, otra vez.",
              "en": "Someone you’d never imagine wielding a sword. They were incredibly demanding. In winter, we practised the same movement until my arms shook. And the next day, we did it all over again.",
              "who": "akai"
            }
          ]
        },
        {
          "y": 0,
          "end": 1536,
          "art": "./chapter7/3-flashback.webp",
          "alt": {
            "es": "Akai entrenando en el invierno",
            "en": "Akai training in winter"
          },
          "before": [],
          "after": [
            {
              "es": "Aunque debo admitir que yo tampoco era una alumna fácil.",
              "en": "Though I have to admit, I wasn’t an easy pupil either.",
              "who": "akai"
            },
            {
              "es": "Ren miró las manos de Akai como si acabara de descubrir que no siempre habían sabido empuñar una espada.",
              "en": "Ren looked at Akai’s hands as though he had only just realised that they hadn’t always known how to wield a sword."
            },
            {
              "es": "Eso último no me sorprende.",
              "en": "That last part doesn’t surprise me.",
              "who": "nox"
            },
            {
              "es": "Akai le lanzó una mirada desafiante.",
              "en": "Akai gave him a challenging look."
            },
            {
              "es": "¿Quieres comprobar lo buena alumna que fui?",
              "en": "Want to find out what a good pupil I was?",
              "who": "akai"
            },
            {
              "es": "Nox sonrió.",
              "en": "Nox smiled."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Rogo",
        "en": "Rogo"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Nox recuerda el primer encuentro con Rogo",
            "en": "Nox remembers first hearing Rogo"
          },
          "before": [
            {
              "es": "Yui miró al dragoncito y después a Nox.",
              "en": "Yui looked at the little dragon, then at Nox."
            }
          ],
          "after": [
            {
              "es": "¿Y cómo se llama?",
              "en": "And what’s his name?",
              "who": "yui"
            },
            {
              "es": "Rogo.",
              "en": "Rogo.",
              "who": "nox"
            },
            {
              "es": "¿Siempre ha estado contigo?",
              "en": "Has he always been with you?",
              "who": "ren"
            },
            {
              "es": "Nox se quedó mirando el agua.",
              "en": "Nox gazed at the water."
            },
            {
              "es": "La primera vez que oí su voz, estaba solo en el valle del norte. Había encendido una hoguera. De repente, alguien me dijo: «Se te está quemando la bota».",
              "en": "The first time I heard his voice, I was alone in the northern valley. I’d lit a fire. All of a sudden, someone said, “Your boot’s burning.”",
              "who": "nox"
            },
            {
              "es": "¡Y todavía no ha aprendido a escucharme!",
              "en": "And he still hasn’t learnt to listen to me!",
              "who": "rogo"
            },
            {
              "es": "Aprendí a apreciar tus silencios.",
              "en": "I’ve learnt to appreciate your silences.",
              "who": "nox"
            },
            {
              "es": "Rogo abrió mucho los ojos, indignado. Yui se echó a reír.",
              "en": "Rogo’s eyes widened in outrage. Yui burst out laughing."
            },
            {
              "es": "No había nadie más en el valle aquella noche. Nox recordaba con absoluta claridad lo extraño que le había resultado oír otra voz junto al fuego.",
              "en": "There had been no one else in the valley that night. Nox remembered exactly how strange it had felt to hear another voice beside the fire."
            },
            {
              "es": "Rogo se acomodó junto a Nox. Bajo aquella complicidad había una intimidad que ninguno de los niños había imaginado.",
              "en": "Rogo settled beside Nox. Beneath their banter was a closeness neither child had imagined."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Lo que escondía",
        "en": "What She Hid"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Kuno y los niños descubren un escondite",
            "en": "Kuno and the children discover a hiding place"
          },
          "before": [
            {
              "es": "Kuno llevaba un rato olfateando junto a una puerta estrecha del jardín. Entró y se detuvo frente a un estante cubierto de polvo.",
              "en": "Kuno had been sniffing around a narrow door in the garden for some time. He went inside and stopped in front of a dusty shelf."
            },
            {
              "es": "Ren se agachó. Debajo había un panel de madera ligeramente separado de los demás.",
              "en": "Ren crouched. Beneath it, one wooden panel stood slightly apart from the others."
            }
          ],
          "after": [
            {
              "es": "Esto no encaja.",
              "en": "This doesn’t fit.",
              "who": "ren"
            },
            {
              "es": "Yui le sujetó el panel mientras él lo levantaba. Dentro encontraron un retrato envuelto con cuidado y, entre el marco y su respaldo, un papel doblado.",
              "en": "Yui held the panel while he lifted it. Inside they found a carefully wrapped portrait and, between the frame and its backing, a folded sheet of paper."
            },
            {
              "es": "¿Por qué querría alguien esconder un cuadro?",
              "en": "Why would someone want to hide a painting?",
              "who": "yui"
            },
            {
              "es": "Ren no supo qué responder. Llevó ambos objetos al pabellón, donde los esperaban Akai y Nox.",
              "en": "Ren had no answer. He carried both objects to the pavilion, where Akai and Nox were waiting."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El desconocido",
        "en": "The Unknown Man"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El retrato y el plano oculto",
            "en": "The portrait and the hidden map"
          },
          "before": [
            {
              "es": "En el retrato, varias personas posaban junto a una escalinata. Akai no reconoció ninguna de sus caras. Sin embargo, al detenerse en uno de los hombres, sintió el mismo desasosiego que la había acompañado en el santuario.",
              "en": "In the portrait, several people posed beside a flight of steps. Akai recognised none of their faces. But when her gaze settled on one of the men, she felt the same unease that had accompanied her in the shrine."
            }
          ],
          "after": [
            {
              "es": "No me gusta.",
              "en": "I don’t like it.",
              "who": "akai"
            },
            {
              "es": "¿El cuadro?",
              "en": "The painting?",
              "who": "nox"
            },
            {
              "es": "Él.",
              "en": "Him.",
              "who": "akai"
            },
            {
              "es": "Nox volvió a observar al desconocido.",
              "en": "Nox looked at the stranger again."
            },
            {
              "es": "Curioso. Iba a decir exactamente lo mismo.",
              "en": "Funny. I was about to say the very same thing.",
              "who": "nox"
            },
            {
              "es": "¿Lo conoces?",
              "en": "Do you know him?",
              "who": "akai"
            },
            {
              "es": "No. Y eso es lo que me preocupa.",
              "en": "No. And that’s what worries me.",
              "who": "nox"
            },
            {
              "es": "Ren desplegó el papel. Era un antiguo plano de las acequias que abastecían el jardín y las casas cercanas. Al compararlo con el mapa de la ciudad, encontraron una escalinata de servicio que desembocaba cerca del barrio bajo. Confirmaba la intuición de Nox: no hacía falta atravesar el puente cerrado.",
              "en": "Ren unfolded the sheet. It was an old plan of the irrigation channels that supplied the garden and nearby houses. Comparing it with the city map, they found a service stairway that emerged near the lower district. It confirmed Nox’s hunch: they could avoid the closed bridge."
            },
            {
              "es": "Por aquí. Podemos llegar por aquí.",
              "en": "Here. We can get there this way.",
              "who": "ren"
            },
            {
              "es": "Kuno permaneció inmóvil frente al retrato. Rogo no hizo ningún comentario.",
              "en": "Kuno remained motionless before the portrait. Rogo made no comment."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Fuera del refugio",
        "en": "Beyond the Shelter"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo abandona la casa",
            "en": "The group leaves the house"
          },
          "before": [
            {
              "es": "Antes de abrir la puerta, Nox miró al dragoncito. Fuera de la casa no podían saber qué peligro les esperaba.",
              "en": "Before opening the door, Nox looked at the little dragon. Beyond the house, they had no way of knowing what dangers awaited them."
            },
            {
              "es": "Mejor quédate cerca.",
              "en": "Best stay close.",
              "who": "nox"
            },
            {
              "es": "¿Vas a volver?",
              "en": "Will you come back?",
              "who": "yui"
            },
            {
              "es": "¡¿Y perderme la próxima comida?!",
              "en": "And miss the next meal?!",
              "who": "rogo"
            },
            {
              "es": "Rogo se despidió de los pequeños. Yui extendió la mano, pero él se adelantó, rozando suavemente sus dedos con el hocico.",
              "en": "Rogo said goodbye to the children. Yui held out her hand, but he moved first, gently brushing her fingers with his snout."
            },
            {
              "es": "Luego regresó al pecho de Nox. La figura del dragón volvió a marcarse sobre su piel.",
              "en": "Then he returned to Nox’s chest. The image of the dragon appeared on his skin once more."
            },
            {
              "es": "Nox apoyó la mano sobre ella un instante.",
              "en": "Nox rested his hand over it for a moment."
            }
          ],
          "after": [
            {
              "es": "Akai guardó el plano junto al cuaderno de la Plateada. Ahora sabían por dónde empezar, aunque desconocían qué relación guardaba aquel retrato con la mujer que los había llevado hasta allí.",
              "en": "Akai tucked the plan away with the Silver Woman’s notebook. Now they knew where to begin, although they had no idea how the portrait was connected to the woman who had led them here."
            },
            {
              "es": "Vamos. Y esta vez, que nadie se adelante.",
              "en": "Come on. And this time, no one goes on ahead.",
              "who": "akai"
            },
            {
              "es": "Kuno cruzó el umbral.",
              "en": "Kuno crossed the threshold."
            },
            {
              "es": "Al otro lado, la ciudad seguía esperando.",
              "en": "Beyond it, the city was still waiting."
            }
          ]
        }
      ]
    }
  ]
},
    8:{
  "title": {
    "es": "Los que esperaban",
    "en": "Those Who Waited"
  },
  "heading": {
    "es": "Capítulo 8 · Los que esperaban",
    "en": "Chapter 8 · Those Who Waited"
  },
  "lead": {
    "es": "",
    "en": ""
  },
  "meta": {
    "es": "7 páginas · ES / EN",
    "en": "7 pages · ES / EN"
  },
  "cover": "./chapter8/cover.webp",
  "alt": {
    "es": "Ren, Yui y Kuno junto a la acequia",
    "en": "Ren, Yui and Kuno alongside the channel"
  },
  "pages": [
    {
      "title": {
        "es": "La ruta",
        "en": "The route"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Nox guía al grupo junto a la acequia.",
            "en": "Nox leads the group alongside the channel."
          },
          "before": [
            {
              "es": "El puente no era el único camino hacia el barrio bajo. El agua había encontrado otro mucho antes que ellos. Y la Plateada lo había dejado dibujado.",
              "en": "The bridge was not the only way into the lower district. Water had found another long before they had, and the Silver Woman had left it drawn on a map."
            }
          ],
          "after": [
            {
              "es": "Por aquí. Si seguimos la acequia, llegaremos a la escalinata de servicio.",
              "en": "This way. If we follow the channel, we'll reach the service stairway.",
              "who": "nox"
            },
            {
              "es": "Sí, está justo al otro lado del puente.",
              "en": "Yes, it's just on the other side of the bridge.",
              "who": "ren"
            },
            {
              "es": "La Plateada esperaba gente de ese barrio. Si alguien sabe quién la mató, quizá esté allí.",
              "en": "The Silver Woman was expecting people from that district. If anyone knows who killed her, they might be there.",
              "who": "nox"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Una ciudad que respira",
        "en": "A city that breathes"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Yui, el paño y el reflejo en el agua.",
            "en": "Yui, the cloth and the reflection in the water."
          },
          "before": [
            {
              "es": "Habían visto demasiadas puertas cerradas como para esperar que alguien las abriera. Pero Yui dejó de mirar las puertas y empezó a mirar todo lo demás.",
              "en": "They had seen too many closed doors to expect anyone to open them. But Yui stopped looking at the doors and started looking at everything else."
            }
          ],
          "after": [
            {
              "es": "Eso no lleva ahí siglos, ¿verdad?",
              "en": "That hasn't been there for centuries, has it?",
              "who": "yui"
            },
            {
              "es": "Entre los reflejos de la acequia, una figura pareció llevarse un dedo a los labios. Cuando Nox levantó la vista, solo encontró una contraventana cerrada.",
              "en": "Among the reflections in the channel, a figure seemed to raise a finger to its lips. When Nox looked up, all he saw was a closed shutter."
            },
            {
              "es": "Como aquella vez en el agua…",
              "en": "Just like that time in the water…",
              "who": "nox"
            },
            {
              "es": "No sabemos qué significa. Sigamos juntos.",
              "en": "We don't know what it means. Let's stay together.",
              "who": "akai"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Lo que no pudo hacer",
        "en": "What she couldn't do"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Akai confía a Nox el recuerdo de su amiga.",
            "en": "Akai confides in Nox about her friend."
          },
          "before": [
            {
              "es": "A Akai no le asustaba la posibilidad de tener que luchar. Le asustaba haber llegado tarde una vez más.",
              "en": "Akai wasn't afraid of having to fight. She was afraid of being too late again."
            }
          ],
          "after": [
            {
              "es": "Desde que salimos de la casa apenas has dicho nada.",
              "en": "You've hardly said anything since we left the house.",
              "who": "nox"
            },
            {
              "es": "Hace tiempo perdí a una amiga. Por mucho que entrenara, no pude salvarla.",
              "en": "I lost a friend a long time ago. No matter how hard I'd trained, I couldn't save her.",
              "who": "akai"
            },
            {
              "es": "Akai…",
              "en": "Akai…",
              "who": "nox"
            },
            {
              "es": "Y ahora ni siquiera sé el nombre de la mujer que acabamos de perder.",
              "en": "And now I don't even know the name of the woman we've just lost.",
              "who": "akai"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "No dejar a nadie atrás",
        "en": "Leaving no one behind"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Kuno da un pequeño empujón a Ren y Yui sonríe.",
            "en": "Kuno gently nudges Ren and Yui smiles."
          },
          "before": [
            {
              "es": "El canal se estrechó hasta obligarlos a pasar de uno en uno. Nox les indicó por dónde cruzar. Ren pasó con cuidado y se quedó esperando a su hermana. Kuno tampoco se movió hasta que los dos estuvieron juntos.",
              "en": "The channel narrowed until they had to cross one at a time. Nox showed them the way across. Ren crossed carefully and stayed to wait for his sister. Kuno did not move either until the two were together."
            }
          ],
          "after": [
            {
              "es": "Cuando Yui se despertaba asustada por las noches, Kuno se tumbaba a su lado hasta que volvía a dormirse. Después se quedaba vigilando la puerta.",
              "en": "When Yui woke up frightened at night, Kuno would lie beside her until she fell asleep again. Then he'd stay by the door, keeping watch.",
              "who": "ren"
            },
            {
              "es": "¡Y también te cuidaba a ti!",
              "en": "And he looked after you too!",
              "who": "yui"
            },
            {
              "es": "Ya… pero yo no tenía miedo.",
              "en": "Yeah… but I wasn't scared.",
              "who": "ren"
            },
            {
              "es": "Kuno le dio un pequeño empujón con el hocico. Ren sonrió.",
              "en": "Kuno gave him a gentle nudge with his nose. Ren smiled."
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El barrio bajo",
        "en": "The lower district"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo ve una contraventana cerrarse en el barrio bajo.",
            "en": "The group sees a shutter closing in the lower district."
          },
          "before": [
            {
              "es": "Al llegar al barrio, una contraventana se cerró de golpe. Después, nada.",
              "en": "As they reached the district, a shutter snapped shut. Then, nothing."
            }
          ],
          "after": [
            {
              "es": "Esperad. Hay miedo aquí. No es el mío.",
              "en": "Wait. There's fear here. It's not mine.",
              "who": "akai"
            },
            {
              "es": "¿Nos están viendo?",
              "en": "Are they watching us?",
              "who": "nox"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "La voz",
        "en": "The voice"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Kuno ante la puerta cerrada, acompañado por el grupo.",
            "en": "Kuno waits by the closed door, with the group."
          },
          "before": [
            {
              "es": "Kuno se sentó ante una de las puertas. Akai apartó la mano de la empuñadura y dio un paso atrás. No pensaba entrar por la fuerza.",
              "en": "Kuno sat before one of the doors. Akai moved her hand away from the hilt and stepped back. She had no intention of forcing her way in."
            }
          ],
          "after": [
            {
              "es": "¿De dónde venís?",
              "en": "Where have you come from?",
              "who": "voice",
              "speaker": {
                "es": "Voz",
                "en": "Voice"
              }
            },
            {
              "es": "De la casa del jardín.",
              "en": "The house with the garden.",
              "who": "nox"
            },
            {
              "es": "Silencio.",
              "en": "Silence."
            },
            {
              "es": "¿Dónde está ella?",
              "en": "Where is she?",
              "who": "voice",
              "speaker": {
                "es": "Voz",
                "en": "Voice"
              }
            },
            {
              "es": "¿La Plateada?",
              "en": "The Silver Woman?",
              "who": "yui"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Los que esperaban",
        "en": "Those who waited"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Una puerta entreabierta deja pasar la luz.",
            "en": "Warm light spills through a partly open door."
          },
          "before": [
            {
              "es": "Akai buscó las palabras y comprendió que no había ninguna que pudiera hacer aquello más fácil.",
              "en": "Akai searched for the words and realised there were none that could make this any easier."
            }
          ],
          "after": [
            {
              "es": "Lo siento. No volverá.",
              "en": "I'm sorry. She won't be coming back.",
              "who": "akai"
            },
            {
              "es": "Pero… era ella quien nos traía lo que necesitábamos.",
              "en": "But… she was the one who brought us what we needed.",
              "who": "voice",
              "speaker": {
                "es": "Voz",
                "en": "Voice"
              }
            },
            {
              "es": "La puerta se abrió un poco más.",
              "en": "The door opened a little further."
            },
            {
              "es": "Entrad. No podemos hablar de ella en la calle.",
              "en": "Come inside. We can't talk about her out here.",
              "who": "voice",
              "speaker": {
                "es": "Voz",
                "en": "Voice"
              }
            },
            {
              "es": "La ciudad no estaba muerta. Había aprendido a esconder a los vivos.",
              "en": "The city wasn't dead. It had learnt to hide the living."
            }
          ]
        }
      ]
    }
  ]
},
    9:{
  "title": {
    "es": "La deuda de los vivos",
    "en": "The Debt of the Living"
  },
  "pages": [
    {
      "title": {
        "es": "Un lugar en la mesa",
        "en": "A Place at the Table"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "El grupo entra en una sala de refugiados.",
            "en": "The group enters the refugees’ room."
          },
          "before": [],
          "after": [
            {
              "es": "Al otro lado de la puerta no había armas esperando, sino vidas que habían aprendido a sobrevivir juntas. Una mujer dejó una taza más sobre la mesa, como hacía cada vez que esperaba a la Plateada. Nadie se atrevió a retirarla.",
              "en": "Beyond the door, no weapons lay in wait, only people who had learned to survive together. A woman set an extra cup on the table, as she always did when she was expecting the Silver Woman. No one dared take it away."
            },
            {
              "es": "—Ella nunca dejaba a nadie fuera —dijo la mujer—. Vosotros tampoco os quedaréis fuera hoy.",
              "en": "“She never left anyone outside,” the woman said. “And you won’t be left outside today either.”",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El legado de la Plateada",
        "en": "The Silver Woman’s Legacy"
      },
      "panels": [
        {
          "y": 0,
          "end": 803,
          "alt": {
            "es": "La Plateada cruza la ciudad de noche.",
            "en": "The Silver Woman walks through the city at night."
          },
          "before": [],
          "after": [
            {
              "es": "«Cuando la ciudad quedó en silencio, ella fue la única que permaneció despierta. Recorrió sus calles durante mucho tiempo, hasta que encontró al primer despertado. Después llegaron otros. Algunos recordaban sus vidas perfectamente; otros solo querían volver a encontrar a sus familias.»",
              "en": "“When the city fell silent, she was the only one who remained awake. She wandered its streets for a long time before finding the first person to awaken. Others followed. Some remembered their lives perfectly; others just wanted to find their families again.”"
            }
          ]
        },
        {
          "y": 803,
          "end": 1536,
          "alt": {
            "es": "La Plateada conversa con los refugiados.",
            "en": "The Silver Woman speaks with survivors."
          },
          "before": [],
          "after": [
            {
              "es": "—¿Y nunca intentó marcharse? —preguntó Nox.",
              "en": "“Didn’t she ever try to leave?” Nox asked.",
              "who": "nox"
            },
            {
              "es": "—Pudo hacerlo. Pero cada vez que aparecía alguien más, decidía quedarse.",
              "en": "“She could have. But every time someone else appeared, she chose to stay.”",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "El registro de los despertados",
        "en": "The Register of the Awakened"
      },
      "panels": [
        {
          "y": 0,
          "end": 872,
          "alt": {
            "es": "Nox y Akai examinan el registro.",
            "en": "Nox and Akai examine the register."
          },
          "before": [],
          "after": [
            {
              "es": "La Plateada había anotado los nombres, oficios, lugares donde aparecieron y los últimos recuerdos de cada persona. Nox comprendió que no todos habían perdido la memoria. Algunos, de hecho, recordaban demasiado bien.",
              "en": "The Silver Woman had recorded each person’s name, occupation, where they had appeared, and their last memories. Nox realised that not everyone had lost their memory. Some, in fact, remembered all too well."
            }
          ]
        },
        {
          "y": 872,
          "end": 1536,
          "alt": {
            "es": "Dos vistas de la ciudad y sus canales.",
            "en": "Two views of the city and its canals."
          },
          "before": [],
          "after": [
            {
              "es": "—En esa calle había un canal. Pescaba allí desde niño —dijo el anciano.",
              "en": "“There was a canal on that street. I’d fished there since I was a boy,” the old man said.",
              "who": "voice",
              "speaker": {
                "es": "Anciano",
                "en": "Elder"
              }
            },
            {
              "es": "—Imposible. Yo vivía al lado. Allí siempre hubo un jardín —respondió la mujer.",
              "en": "“Impossible. I lived next door. There was always a garden there,” the woman replied.",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            },
            {
              "es": "Nox comparó ambas anotaciones.",
              "en": "Nox compared the two entries."
            },
            {
              "es": "—Es el mismo lugar… pero no la misma ciudad.",
              "en": "“It’s the same place… but not the same city.”",
              "who": "nox"
            },
            {
              "es": "Akai levantó la mirada.",
              "en": "Akai looked up."
            },
            {
              "es": "—¿Y si ninguno de los dos está equivocado?",
              "en": "“What if neither of them is wrong?”",
              "who": "akai"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Un lugar conocido",
        "en": "A Familiar Place"
      },
      "panels": [
        {
          "y": 0,
          "end": 768,
          "alt": {
            "es": "Yui se acerca a los niños sentados ante una mesa con pan.",
            "en": "Yui approaches the children sitting at a table with bread."
          },
          "before": [],
          "after": [
            {
              "es": "Un niño había apartado su trozo de pan para su hermana. Yui dejó junto a él el suyo.",
              "en": "A boy had set aside his piece of bread for his sister. Yui placed her own beside it."
            },
            {
              "es": "—Así tendréis uno cada uno.",
              "en": "“That way, you’ll have one each.”",
              "who": "yui"
            },
            {
              "es": "Ren sonrió. Hacía tiempo que no veía a su hermana hablar con tanta tranquilidad.",
              "en": "Ren smiled. It had been a long time since he’d heard his sister speak with such ease."
            }
          ]
        },
        {
          "y": 768,
          "end": 1536,
          "alt": {
            "es": "Kuno permanece ante un paso oscuro.",
            "en": "Kuno stands by a dark passage."
          },
          "before": [],
          "after": [
            {
              "es": "Mientras tanto, Kuno se detuvo frente a un corredor oscuro. No olfateaba buscando el camino. Permanecía inmóvil, como si supiera perfectamente qué había al otro lado.",
              "en": "Meanwhile, Kuno stopped in front of a dark passage. He was not sniffing for a trail. He stood motionless, as though he knew exactly what lay on the other side."
            },
            {
              "es": "—Yui… Nosotros nunca hemos estado aquí, ¿verdad?",
              "en": "“Yui… We’ve never been here before, have we?”",
              "who": "ren"
            },
            {
              "es": "—Entonces, ¿cómo conoce Kuno este lugar?",
              "en": "“Then how does Kuno know this place?”",
              "who": "ren"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Los que aún faltan",
        "en": "Those Still Missing"
      },
      "panels": [
        {
          "y": 0,
          "end": 1536,
          "alt": {
            "es": "Akai observa los recuerdos que guarda una mujer.",
            "en": "Akai examines memories kept by a woman."
          },
          "before": [],
          "after": [
            {
              "es": "Al fondo del corredor encontraron una habitación repleta de pequeños objetos: juguetes, telas, peines y recuerdos. Cada uno llevaba una etiqueta. No eran tesoros, sino pertenencias de quienes todavía no habían regresado.",
              "en": "At the end of the passage, they found a room full of small objects: toys, pieces of cloth, combs and keepsakes. Each bore a label. These were not treasures, but belongings of those who had yet to return."
            },
            {
              "es": "—Ella guardaba lo que encontraba. No quería que nadie desapareciese dos veces —explicó la mujer, sosteniendo un caballo de madera.",
              "en": "“She kept whatever she found. She didn’t want anyone to disappear twice,” the woman explained, holding a wooden horse.",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            },
            {
              "es": "La luna de Akai se iluminó. El dolor de aquella mujer era profundo, pero bajo él seguía latiendo algo más: la esperanza.",
              "en": "Akai’s crescent moon began to glow. The woman’s pain ran deep, but beneath it something else still stirred: hope."
            },
            {
              "es": "—No sabemos qué les ocurrió. Pero no dejaremos de buscar respuestas.",
              "en": "“We don’t know what happened to them. But we won’t stop looking for answers.”",
              "who": "akai"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Dos caminos, una puerta",
        "en": "Two Paths, One Door"
      },
      "panels": [
        {
          "y": 0,
          "end": 989,
          "alt": {
            "es": "Nox y Ren examinan varios documentos.",
            "en": "Nox and Ren examine several documents."
          },
          "before": [],
          "after": [
            {
              "es": "Entre las anotaciones, Nox encontró dos testimonios de personas que habían despertado el mismo día, en lugares distintos de la ciudad. Ambos habían dibujado una puerta con el mismo símbolo tallado.",
              "en": "Among the entries, Nox found two accounts from people who had awakened on the same day, in different parts of the city. Each had drawn a door bearing the same carved symbol."
            }
          ]
        },
        {
          "y": 989,
          "end": 1536,
          "alt": {
            "es": "Testimonios y plano antiguo.",
            "en": "Written accounts and an old map."
          },
          "before": [],
          "after": [
            {
              "es": "Ren desplegó el plano de las acequias.",
              "en": "Ren unfolded the map of the waterways."
            },
            {
              "es": "—Mira, Nox. Aquí y aquí… La Plateada había señalado los dos lugares y los había unido con un camino.",
              "en": "“Look, Nox. Here and here… The Silver Woman marked both places and drew a path linking them.”",
              "who": "ren"
            },
            {
              "es": "Nox observó las marcas durante unos segundos.",
              "en": "Nox studied the markings for a few seconds."
            },
            {
              "es": "—Entonces no buscaba solamente a los desaparecidos. También intentaba descubrir cómo habían llegado hasta aquí.",
              "en": "“So she wasn’t just looking for the missing. She was also trying to discover how they had ended up here.”",
              "who": "nox"
            }
          ]
        }
      ]
    },
    {
      "title": {
        "es": "Alguien los buscaba",
        "en": "Someone Was Looking for Them"
      },
      "panels": [
        {
          "y": 0,
          "end": 734,
          "alt": {
            "es": "Nox y la mujer discuten las anotaciones.",
            "en": "Nox and the woman discuss the notes."
          },
          "before": [],
          "after": [
            {
              "es": "La mujer contempló las anotaciones. Su expresión cambió.",
              "en": "The woman studied the entries. Her expression changed."
            },
            {
              "es": "—Hace unos días vino un desconocido. Preguntó por dos hermanos que viajaban acompañados de un huargo.",
              "en": "“A stranger came here a few days ago. He asked about two siblings travelling with a dire wolf.”",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            },
            {
              "es": "Nox dirigió la mirada hacia los niños y Akai.",
              "en": "Nox looked towards the children and Akai."
            },
            {
              "es": "—¿Conocía sus nombres?",
              "en": "“Did he know their names?”",
              "who": "nox"
            },
            {
              "es": "—No los pronunció. Solo quería saber dónde habían aparecido.",
              "en": "“He didn’t mention them. He only wanted to know where they had appeared.”",
              "who": "voice",
              "speaker": {
                "es": "Mujer",
                "en": "Woman"
              }
            }
          ]
        },
        {
          "y": 734,
          "end": 1536,
          "alt": {
            "es": "Akai se arrodilla ante Yui con Ren y Kuno a su lado.",
            "en": "Akai kneels before Yui with Ren and Kuno beside her."
          },
          "before": [],
          "after": [
            {
              "es": "Ren posó la mano sobre el hombro de Yui. Akai se arrodilló para mirarla a los ojos. Kuno también dirigió su atención a ella.",
              "en": "Ren rested his hand on Yui’s shoulder. Akai knelt to look her in the eyes. Kuno turned his attention to her as well."
            },
            {
              "es": "—No estás sola, Yui.",
              "en": "“You’re not alone, Yui.”",
              "who": "akai"
            },
            {
              "es": "Hasta entonces habían buscado respuestas. Ahora sabían que alguien los estaba buscando a ellos.",
              "en": "Until then, they had been searching for answers. Now they knew someone was searching for them.",
              "mark": "EMPHASIS"
            }
          ]
        }
      ]
    }
  ],
  "heading": {
    "es": "Capítulo 9 · La deuda de los vivos",
    "en": "Chapter 9 · The Debt of the Living"
  },
  "lead": {
    "es": "",
    "en": ""
  },
  "meta": {
    "es": "7 páginas · 12 viñetas · ES / EN",
    "en": "7 pages · 12 panels · ES / EN"
  },
  "cover": "./chapter9/cover.webp",
  "alt": {
    "es": "La Plateada sostiene una taza en la sala iluminada por faroles.",
    "en": "The Silver Woman holds a cup in the lantern-lit room."
  }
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
      art.style.aspectRatio='1024 / '+height;
      const image=document.createElement('img');image.width=1024;image.height=1536;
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
    document.body.dataset.readerEdition=(c===6||c===7||c===8||c===9)?'illustrated':'';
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

