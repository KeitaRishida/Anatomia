/* Mythic pilgrimage — original story and schematic learning visuals */
const questLore=[
  [
    "The Hollow Gate",
    "The river of breath has been dammed by the Warden of the Throat. Follow its passage, awaken the muscles, and learn the laws that keep food moving.",
    "Warden of the Throat",
    [
      [
        "The three chambers",
        "Trace the passage from the skull to its lower boundary.",
        "stack",
        [
          [
            "Base of skull",
            "Nasopharynx"
          ],
          [
            "Oropharynx",
            "Laryngopharynx"
          ],
          [
            "Lower cricoid at C6",
            "Oesophagus"
          ]
        ]
      ],
      [
        "The living walls",
        "The ancient walls contract and rise. Restore the movement of swallowing.",
        "pairs",
        [
          [
            "Circular constrictors",
            "Superior · Middle · Inferior"
          ],
          [
            "Longitudinal muscles",
            "Stylo- · Palato- · Salpingopharyngeus"
          ],
          [
            "Swallowing",
            "Propulsion + elevation"
          ]
        ]
      ],
      [
        "The hidden weakness",
        "Learn the guardian's command network and the vulnerable layer of the wall.",
        "pairs",
        [
          [
            "Vagus / pharyngeal plexus",
            "Most pharyngeal muscles"
          ],
          [
            "Glossopharyngeal (IX)",
            "Stylopharyngeus"
          ],
          [
            "Inside → outside",
            "Mucosa → pharyngobasilar fascia → muscle → buccopharyngeal fascia"
          ],
          [
            "Killian dehiscence",
            "Zenker diverticulum"
          ]
        ]
      ]
    ]
  ],
  [
    "The Voice Citadel",
    "A silent titan guards the tower of speech. Rebuild its framework, open its voice gates, and restore the pathways of sensation.",
    "The Voiceless Titan",
    [
      [
        "The cartilage forge",
        "Find the paired and unpaired stones that form the laryngeal framework.",
        "pairs",
        [
          [
            "Unpaired (3)",
            "Thyroid · Cricoid · Epiglottis"
          ],
          [
            "Paired (3 pairs)",
            "Arytenoid · Corniculate · Cuneiform"
          ]
        ]
      ],
      [
        "The gate of breath",
        "The vocal folds must open. Find the abductor and the nerve that controls it.",
        "pairs",
        [
          [
            "Posterior cricoarytenoid",
            "Abducts vocal folds"
          ],
          [
            "Recurrent laryngeal nerve",
            "Most intrinsic muscles"
          ],
          [
            "External laryngeal nerve",
            "Cricothyroid"
          ]
        ]
      ],
      [
        "The echo chambers",
        "Restore the vertical cavity and the two sensory territories.",
        "stack",
        [
          [
            "Vestibule",
            "Internal laryngeal nerve (above folds)"
          ],
          [
            "Vestibular folds",
            "Ventricle"
          ],
          [
            "Vocal folds",
            "Boundary"
          ],
          [
            "Infraglottic cavity",
            "Recurrent laryngeal nerve (below folds)"
          ]
        ]
      ]
    ]
  ],
  [
    "The Balance Sanctum",
    "The mountain has lost its balance. Recover the three lobes, the paths to the brainstem and the layers of coordination.",
    "The Unbalanced Colossus",
    [
      [
        "The three bridges",
        "Uncover the anatomical lobes and the peduncles linking the brainstem.",
        "pairs",
        [
          [
            "Anatomical lobes",
            "Anterior · Posterior · Flocculonodular"
          ],
          [
            "Superior peduncle",
            "Midbrain"
          ],
          [
            "Middle peduncle",
            "Pons"
          ],
          [
            "Inferior peduncle",
            "Medulla"
          ]
        ]
      ],
      [
        "The layered sanctuary",
        "Travel from the surface of the cortex to the deep nuclei.",
        "stack",
        [
          [
            "Molecular layer",
            "Superficial"
          ],
          [
            "Purkinje cell layer",
            "Middle"
          ],
          [
            "Granular layer",
            "Deep"
          ],
          [
            "Deep nuclei (lateral → medial)",
            "Dentate · Emboliform · Globose · Fastigial"
          ]
        ]
      ],
      [
        "The law of equilibrium",
        "Restore the balance functions and recognize what happens when they fail.",
        "pairs",
        [
          [
            "Vestibulocerebellum",
            "Equilibrium and eye movements"
          ],
          [
            "Spinocerebellum",
            "Posture and ongoing movement"
          ],
          [
            "Cerebrocerebellum",
            "Skilled movement planning"
          ],
          [
            "Dysfunction",
            "Ataxia · Dysmetria · Intention tremor · Hypotonia"
          ]
        ]
      ]
    ]
  ],
  [
    "The Lingual Grove",
    "A serpent has stolen the names of taste and speech. Read the surface of the tongue, follow its nerves, and map the hidden drainage.",
    "The Serpent of Silence",
    [
      [
        "The surface and the muscles",
        "Discover the four papillae and the four extrinsic muscles.",
        "pairs",
        [
          [
            "Papillae",
            "Filiform · Fungiform · Vallate · Foliate"
          ],
          [
            "Extrinsic muscles",
            "Genioglossus · Hyoglossus · Styloglossus · Palatoglossus"
          ]
        ]
      ],
      [
        "The divided senses",
        "Motor and sensory pathways follow different rules. Find the exceptions.",
        "pairs",
        [
          [
            "Motor",
            "XII except palatoglossus (X)"
          ],
          [
            "Anterior 2/3: general",
            "Lingual nerve (V3)"
          ],
          [
            "Anterior 2/3: taste",
            "Chorda tympani (VII)"
          ],
          [
            "Vallate papillae",
            "Glossopharyngeal (IX)"
          ]
        ]
      ],
      [
        "The rivers beneath",
        "Follow the posterior nerves and lymph to their destinations.",
        "pairs",
        [
          [
            "Posterior 1/3",
            "IX; epiglottic region: internal laryngeal (X)"
          ],
          [
            "Tip",
            "Submental nodes"
          ],
          [
            "Lateral anterior tongue",
            "Submandibular nodes"
          ],
          [
            "Central anterior / posterior",
            "Deep cervical nodes; bilateral drainage"
          ]
        ]
      ]
    ]
  ],
  [
    "The CSF Reservoir",
    "A flooded vault hides the passage of cerebrospinal fluid. Trace its chambers, walls and escape channels.",
    "The Drowned Keeper",
    [
      [
        "The central chamber",
        "Find the third ventricle between the thalami and its connections.",
        "stack",
        [
          [
            "Lateral ventricles",
            "Interventricular foramina (Monro)"
          ],
          [
            "Third ventricle",
            "Median cavity of diencephalon"
          ],
          [
            "Cerebral aqueduct",
            "Fourth ventricle"
          ]
        ]
      ],
      [
        "The vault walls",
        "The reservoir is bounded by delicate structures. Recover the lateral and anterior walls.",
        "pairs",
        [
          [
            "Lateral wall: above",
            "Thalamus"
          ],
          [
            "Hypothalamic sulcus",
            "Separates thalamus and hypothalamus"
          ],
          [
            "Lateral wall: below",
            "Hypothalamus"
          ],
          [
            "Anterior wall",
            "Lamina terminalis · Anterior commissure · Fornix"
          ]
        ]
      ],
      [
        "The outlet seals",
        "Open the CSF exits and learn the recesses.",
        "stack",
        [
          [
            "Third ventricle recesses",
            "Optic · Infundibular · Pineal · Suprapineal"
          ],
          [
            "Aqueduct → fourth ventricle",
            ""
          ],
          [
            "Median and lateral apertures",
            "Magendie · Luschka"
          ],
          [
            "Subarachnoid space",
            ""
          ]
        ]
      ]
    ]
  ],
  [
    "The Fiber Labyrinth",
    "The bridges of thought have shattered. Reconnect the hemispheres and their roads to the lower centres.",
    "The Labyrinth Weaver",
    [
      [
        "The three roadways",
        "Distinguish the three classes of white matter and name the callosal parts.",
        "pairs",
        [
          [
            "Association",
            "Within one hemisphere"
          ],
          [
            "Commissural",
            "Between hemispheres"
          ],
          [
            "Projection",
            "Cortex ↔ lower centres"
          ],
          [
            "Corpus callosum",
            "Rostrum · Genu · Body · Splenium"
          ]
        ]
      ],
      [
        "The arching paths",
        "Recover the forceps and long association bundles.",
        "pairs",
        [
          [
            "Genu / forceps minor",
            "Frontal lobes"
          ],
          [
            "Splenium / forceps major",
            "Occipital lobes"
          ],
          [
            "Long association bundles",
            "Longitudinal · Uncinate · Cingulum"
          ]
        ]
      ],
      [
        "The radiant descent",
        "Follow the spreading projection fibres into the capsule.",
        "stack",
        [
          [
            "Cerebral cortex",
            ""
          ],
          [
            "Corona radiata",
            "Fan of projection fibres"
          ],
          [
            "Internal capsule",
            ""
          ],
          [
            "Subcortical centres",
            ""
          ]
        ]
      ]
    ]
  ],
  [
    "The Motor Fortress",
    "The fortress of movement is under siege. Find its five corridors, the neighbouring nuclei and the blood that sustains it.",
    "The Iron Marshal",
    [
      [
        "The bent corridor",
        "Explore the capsule and its anterior relationships.",
        "pairs",
        [
          [
            "Anterior limb",
            "Caudate medially · Lentiform laterally"
          ],
          [
            "Genu",
            "Bend"
          ],
          [
            "Posterior limb",
            ""
          ],
          [
            "Retrolentiform / sublentiform",
            "Behind / below lentiform"
          ]
        ]
      ],
      [
        "The motor routes",
        "Find the neighbours of the posterior limb and the motor pathways.",
        "pairs",
        [
          [
            "Posterior limb relations",
            "Thalamus medially · Lentiform laterally"
          ],
          [
            "Genu",
            "Corticonuclear / corticobulbar"
          ],
          [
            "Posterior limb",
            "Corticospinal"
          ]
        ]
      ],
      [
        "The siege of blood",
        "Trace the radiations and recognize the danger of a lesion.",
        "pairs",
        [
          [
            "Optic radiation (mainly)",
            "Retrolentiform"
          ],
          [
            "Auditory radiation",
            "Sublentiform"
          ],
          [
            "Blood supply",
            "Lenticulostriate MCA · Anterior choroidal"
          ],
          [
            "Lesion",
            "Contralateral hemiplegia"
          ]
        ]
      ]
    ]
  ],
  [
    "The Ascending Tower",
    "Messages from the body are trapped in a fractured tower. Map its extent, identify its horns and restore its ascending roads.",
    "The Severed Sentinel",
    [
      [
        "The tower's extent",
        "Locate its beginning, termination and enlargements.",
        "stack",
        [
          [
            "Foramen magnum",
            "Medulla → spinal cord"
          ],
          [
            "Cervical enlargement",
            "Upper limbs"
          ],
          [
            "Lumbosacral enlargement",
            "Lower limbs"
          ],
          [
            "Conus medullaris",
            "L1–L2 in adults"
          ]
        ]
      ],
      [
        "The horns and crossing",
        "Recover the functions of grey matter and the pain pathway.",
        "pairs",
        [
          [
            "Anterior horn",
            "Motor"
          ],
          [
            "Posterior horn",
            "Sensory processing"
          ],
          [
            "Lateral horn",
            "Autonomic (especially T1–L2 sympathetic)"
          ],
          [
            "Lateral spinothalamic tract",
            "Pain + temperature; crosses near entry"
          ]
        ]
      ],
      [
        "The fractured road",
        "Learn dorsal-column modalities and the pattern of a hemisection.",
        "pairs",
        [
          [
            "Dorsal columns",
            "Discriminative touch · Vibration · Proprioception"
          ],
          [
            "Hemisection: ipsilateral",
            "Motor + dorsal-column deficits"
          ],
          [
            "Hemisection: contralateral",
            "Pain + temperature loss below lesion"
          ]
        ]
      ]
    ]
  ],
  [
    "The Six Arch Ruins",
    "The builders of the embryo left their emblems in the ruins. Match each arch to its nerve and recover its descendants.",
    "The Architect of Arches",
    [
      [
        "The nerve emblems",
        "Match the functional arches to their nerves and learn the first arch cartilage.",
        "pairs",
        [
          [
            "1 · Trigeminal (V3 motor)",
            "Meckel cartilage · Malleus · Incus"
          ],
          [
            "2 · Facial (VII)",
            ""
          ],
          [
            "3 · Glossopharyngeal (IX)",
            ""
          ],
          [
            "4 / 6 · Vagus (X)",
            "Superior / recurrent laryngeal"
          ]
        ]
      ],
      [
        "The second and third builders",
        "Recover the derivatives of arches two and three.",
        "pairs",
        [
          [
            "Second arch",
            "Facial expression · Stapes · Styloid · Lesser horn"
          ],
          [
            "Third arch",
            "Stylopharyngeus · Greater horn / lower body of hyoid"
          ]
        ]
      ],
      [
        "The pouches and the first forge",
        "Discover pouch derivatives and first-arch muscular descendants.",
        "pairs",
        [
          [
            "Third pouch",
            "Thymus · Inferior parathyroids"
          ],
          [
            "Fourth pouch",
            "Superior parathyroids · Ultimobranchial body"
          ],
          [
            "First arch muscles",
            "Mastication · Mylohyoid · Anterior digastric · Tensor tympani · Tensor veli palatini"
          ]
        ]
      ]
    ]
  ],
  [
    "The Endocrine Shrine",
    "Two ancient organs have lost their origins. Follow the descending thyroid flame and the two origins of the pituitary.",
    "The Twin Flame Guardian",
    [
      [
        "The wandering flame",
        "Trace the thyroid's beginning and its transient duct.",
        "stack",
        [
          [
            "Foramen caecum",
            "Median endodermal bud"
          ],
          [
            "Thyroglossal duct",
            "Normally disappears"
          ],
          [
            "Anterior trachea",
            "Destination"
          ],
          [
            "Persistence / failed descent",
            "Cyst · Fistula · Lingual thyroid"
          ]
        ]
      ],
      [
        "The converging paths",
        "Two embryonic origins meet to form the pituitary.",
        "pairs",
        [
          [
            "Oral ectoderm → Rathke pouch",
            "Anterior pituitary"
          ],
          [
            "Diencephalic neuroectoderm → infundibulum",
            "Posterior pituitary"
          ]
        ]
      ],
      [
        "The final form",
        "Recover the anterior pituitary parts and the full thyroid route.",
        "pairs",
        [
          [
            "Adenohypophysis",
            "Pars distalis · Pars tuberalis · Pars intermedia"
          ],
          [
            "Thyroid descent",
            "Foramen caecum → thyroglossal duct → near hyoid → anterior trachea"
          ],
          [
            "Clinical remnants",
            "Cyst · Ectopic thyroid"
          ]
        ]
      ]
    ]
  ],
  [
    "The Creation Vale",
    "The valley of faces is unfinished. Join its prominences, forge the palate and trace the origins of the tongue.",
    "The Shattered Sculptor",
    [
      [
        "The five faces",
        "Identify the facial prominences and the origin of the upper lip.",
        "pairs",
        [
          [
            "One frontonasal prominence",
            ""
          ],
          [
            "Paired maxillary + paired mandibular",
            "Five prominences in total"
          ],
          [
            "Medial nasal prominences",
            "Intermaxillary segment / philtrum"
          ],
          [
            "Maxillary prominences",
            "Lateral upper lip"
          ]
        ]
      ],
      [
        "The two palates",
        "Join the primary and secondary parts and learn how clefts arise.",
        "pairs",
        [
          [
            "Primary palate",
            "Intermaxillary segment"
          ],
          [
            "Secondary palate",
            "Maxillary palatal shelves"
          ],
          [
            "Meeting point",
            "Incisive foramen"
          ],
          [
            "Failed union / fusion",
            "Cleft lip / palate"
          ]
        ]
      ],
      [
        "The tongue's ancestry",
        "Recover the embryonic territories and muscle source.",
        "pairs",
        [
          [
            "Anterior 2/3",
            "First arch · Lateral lingual swellings"
          ],
          [
            "Posterior 1/3",
            "Chiefly third arch"
          ],
          [
            "Epiglottic region",
            "Fourth arch"
          ],
          [
            "Tongue muscles",
            "Occipital somites · Hypoglossal"
          ]
        ]
      ]
    ]
  ],
  [
    "The Genome Vault",
    "The last vault holds the code of inheritance. Read its symbols, predict the next generation and restore the laws of chromosome segregation.",
    "The Chromosome Keeper",
    [
      [
        "The code and the expression",
        "Distinguish gene, allele, genotype and phenotype.",
        "pairs",
        [
          [
            "Gene",
            "DNA sequence producing a functional product"
          ],
          [
            "Allele",
            "Alternative version of a gene"
          ],
          [
            "Genotype",
            "Genetic constitution"
          ],
          [
            "Phenotype",
            "Observable expression"
          ]
        ]
      ],
      [
        "The inheritance grid",
        "Visualize an Aa × Aa cross and recognize common chromosome disorders.",
        "punnett",
        [
          [
            "AA",
            "Aa"
          ],
          [
            "Aa",
            "aa"
          ]
        ]
      ],
      [
        "The broken division",
        "Understand nondisjunction and the major inheritance patterns.",
        "pairs",
        [
          [
            "Nondisjunction",
            "Chromosomes / chromatids fail to separate"
          ],
          [
            "Autosomal dominant",
            "Often one pathogenic allele"
          ],
          [
            "Autosomal recessive",
            "Generally two pathogenic alleles"
          ],
          [
            "X-linked recessive",
            "Commonly hemizygous males; no father-to-son transmission"
          ]
        ]
      ]
    ]
  ]
];
let questState=null;
function questArt(q,z){
 const positions=[95,240,385,535],x=positions[q.pos],done=save.story[q.i]||0;
 const pillars=positions.map((px,k)=>'<g transform="translate('+px+' 0)"><path d="M-25 177 0 162 25 177 0 192Z" fill="'+(k<done?z.color:'#4a5666')+'" opacity=".75"/><path d="M-16 174V107L0 96 16 107V174L0 184Z" fill="#202d3d" stroke="'+(k<=done?z.color:'#536071')+'" stroke-width="2"/><path d="M0 97 9 113 0 129-9 113Z" fill="'+(k<done?'#f7d788':k===done?z.color:'#344352')+'"/><text y="210" text-anchor="middle" fill="#f1dfbb" font-size="13">'+(k===3?'BOSS':('SHRINE '+(k+1)))+'</text></g>').join('');
 return '<svg class="quest-art" viewBox="0 0 630 230" role="img" aria-label="A ruined temple with three learning shrines and a boss gate; your warrior stands at station '+(q.pos+1)+'"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#111724"/><stop offset="1" stop-color="#273e47"/></linearGradient><radialGradient id="halo"><stop stop-color="'+z.color+'" stop-opacity=".75"/><stop offset="1" stop-color="'+z.color+'" stop-opacity="0"/></radialGradient></defs><rect width="630" height="230" fill="url(#sky)"/><circle cx="316" cy="69" r="91" fill="url(#halo)"/><path d="M0 133 75 46 130 103 210 29 270 109 348 23 425 99 500 50 630 139V230H0Z" fill="#172431"/><path d="M0 161 130 134 260 157 400 132 630 157V230H0Z" fill="#101b28"/><path d="M0 192 315 133 630 192 315 230Z" fill="#303b47" stroke="#667585"/><path d="M0 192H630" stroke="#a49b7c" opacity=".45"/><g stroke="#76828b" fill="#212a36"><path d="M17 28H46V169H17Z"/><path d="M584 28H613V169H584Z"/><path d="M12 24H618L600 42H30Z"/></g><path d="M495 161V78Q535 29 575 78V161Z" fill="#0a101b" stroke="'+(done>=3?'#f2c87a':'#5b6572')+'" stroke-width="5"/><path d="M505 160V88Q535 48 565 88V160Z" fill="'+(done>=3?'#6e3329':'#25303e')+'"/>'+pillars+'<g class="warrior" transform="translate('+x+' 0)"><ellipse cx="0" cy="190" rx="18" ry="5" fill="#0008"/><path d="M-9 157-19 181-5 177 5 177 14 181 8 157Z" fill="#a65b40"/><path d="M-8 151H8L13 174H-13Z" fill="#d9b576" stroke="#382c25"/><circle cy="144" r="9" fill="#c9c7b5"/><path d="M-9 144Q0 128 9 144Z" fill="#637a8d"/><path d="M12 169 28 143" stroke="#e5e9ee" stroke-width="4"/><path d="M11 157 22 164" stroke="#e8c37a" stroke-width="3"/></g></svg>';
}
function questDiagram(stage,z){
 const rows=stage[3],typ=stage[2],accent=z.color;
 if(typ==='punnett')return '<div class="diagram"><div class="punnett"><span></span><b>A</b><b>a</b><b>A</b><span>AA</span><span>Aa</span><b>a</b><span>Aa</span><span class="affected">aa</span></div><p>Genotype ratio 1:2:1 · 25% aa (affected in this recessive cross)</p><div class="diagram-line"><b>Down: trisomy 21</b><b>Turner: 45,X</b><b>Klinefelter: 47,XXY</b></div></div>';
 return '<div class="diagram" style="--accent:'+accent+'">'+rows.map((r,k)=>'<div class="diagram-line '+(typ==='stack'?'stack':'')+'"><b>'+esc(r[0])+'</b>'+(r[1]?'<span class="diagram-arrow" aria-hidden="true">→</span><span>'+esc(r[1])+'</span>':'')+'</div>'+(typ==='stack'&&k<rows.length-1?'<div class="down-arrow" aria-hidden="true">↓</div>':'')).join('')+'</div>';
}
function bossArt(i,impact){
 const z=zones[i]||{color:'#f2c87a'},color=z.color;
 return '<svg class="boss-art '+(impact||'')+'" viewBox="0 0 620 140" role="img" aria-label="Mythic guardian in a ruined arena"><defs><radialGradient id="bossHalo"><stop stop-color="'+color+'" stop-opacity=".8"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs><rect width="620" height="140" fill="#101925"/><circle cx="310" cy="64" r="94" fill="url(#bossHalo)"/><path d="M0 114 130 80 220 116 410 116 490 80 620 114V140H0Z" fill="#263341"/><path d="M34 17H61V122H34ZM559 17H586V122H559Z" fill="#394553"/><g class="guardian-figure" fill="#293747" stroke="'+color+'" stroke-width="2"><path d="M265 42 281 13 294 34 326 34 339 13 355 42 346 67 274 67Z"/><path d="M278 58 250 79 224 119 264 109 280 94 276 126H344L340 94 356 109 396 119 370 79 342 58Z"/><path d="M298 70 310 57 322 70 310 90Z" fill="'+color+'"/><path d="M289 47 302 50M318 50 331 47" stroke="#f7d788" stroke-width="4"/></g><path d="M95 122 110 94 126 122" fill="#b48b58" stroke="#e6c17d"/><circle cx="110" cy="86" r="7" fill="#e3d4bb"/><path d="M125 111 143 87" stroke="#e7eff4" stroke-width="3"/></svg>';
}
function enterQuest(i){
 if(!Number.isInteger(i)||!zones[i])return;
 if(i===10){tdMenu();return}
 questState={i,pos:Math.min(3,save.story[i]||0)};questRoom();
}
function questRoom(){
 if(!questState)return;
 const q=questState,z=zones[q.i],l=questLore[q.i],done=save.story[q.i]||0,atBoss=q.pos===3;
 const title=atBoss?l[2]:l[3][q.pos][0],detail=atBoss?'All three shrines are awakened. The guardian will test the six recall challenges.':l[3][q.pos][1];
 show('quest', '<div class="row between"><span class="quest-kicker">ACT '+(Math.floor(q.i/4)+1)+' · CHAPTER '+(q.i+1)+' / 12 · '+esc(z.name)+'</span><button id="back">Leave · ~</button></div><h2>'+esc(l[0])+'</h2><p class="story-line">'+esc(l[1])+'</p>'+questArt(q,z)+'<div class="quest-progress"><span>SHRINES '+done+'/3</span><span>SEALS '+Object.keys(save.cleared).length+'/12</span></div><h3>'+esc(title)+'</h3><p>'+esc(detail)+'</p><div class="row quest-controls">'+(save.touch?'<button id="questLeft" '+(q.pos===0?'disabled':'')+'>◀ Move</button><button id="questRight" '+(q.pos>=Math.min(3,done)?'disabled':'')+'>Move ▶</button>':'')+'<button class="primary" id="inspect" data-focus>'+ (atBoss?'Challenge guardian':'Awaken shrine')+' · E / Enter</button></div><p class="small">A / D or ← / → to walk between unlocked shrines · E to inspect · ~ to leave. Lessons are safe; the boss is not.</p>');
 $('back').onclick=close;$('inspect').onclick=questInspect;if($('questLeft'))$('questLeft').onclick=()=>questMove(-1);if($('questRight'))$('questRight').onclick=()=>questMove(1);
}
function questMove(delta){
 if(mode!=='quest'||!questState)return;
 const q=questState,next=Math.max(0,Math.min(3,q.pos+delta)),done=save.story[q.i]||0;
 if(next>done){toast('Awaken this shrine before advancing');return}
 if(next!==q.pos){q.pos=next;questRoom()}
}
function questInspect(){
 if(mode!=='quest'||!questState)return;
 const q=questState,z=zones[q.i],l=questLore[q.i];
 if(q.pos===3){if((save.story[q.i]||0)<3){toast('Awaken all three shrines');return}start(l[2],all.filter(a=>a.i===q.i),q.i);return}
 const s=l[3][q.pos],facts=z.qs.slice(q.pos*2,q.pos*2+2);
 show('lesson','<div class="row between"><span class="quest-kicker">SHRINE '+(q.pos+1)+' / 3 · SAFE LEARNING</span><button id="back">Back · ~</button></div><h2>'+esc(s[0])+'</h2><p class="story-line">'+esc(s[1])+'</p>'+questDiagram(s,z)+'<div class="lesson-facts">'+facts.map((f,k)=>'<article><div class="quest-kicker">RUNE '+(q.pos*2+k+1)+' · '+f[3]+'-MARK PRACTICE</div><h3>'+esc(f[0])+'</h3><p>'+esc(f[2])+'</p><div class="small">Recall words: '+esc(f[1].split(';').map(g=>g.split('|')[0]).join(' · '))+'</div></article>').join('')+'</div><p class="small">Reference: '+esc(z.ref)+' · original practice summaries; diagrams are schematic, not textbook plates.</p><button class="primary" id="learn" data-focus>Absorb runes · Enter</button>');
 $('back').onclick=questRoom;$('learn').onclick=()=>{save.story[q.i]=Math.max(save.story[q.i]||0,q.pos+1);persist();questRoom();toast(q.pos===2?'Boss gate unlocked — move right':'Shrine awakened — move right')};
}
function learnedItems(){return all.filter(a=>(save.story[a.i]||0)>=3)}
