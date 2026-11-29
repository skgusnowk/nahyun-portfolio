window.PROJECTS={
  "memoria": {
    "name": "MEMORIA",
    "type": "INTERACTION DESIGN / EXPERIENCE SYSTEMS / CREATIVE TECHNOLOGY",
    "kicker": "01 / INDEPENDENT INTERACTION STUDY",
    "role": "Solo Designer & Developer",
    "headline": "Make visual memory interactive.",
    "intro": "An independent Unity prototype exploring **visual memory, adaptive interaction and accessibility**.",
    "hero": "MEMORIA_THUMBNAIL",
    "link": [
      "PLAY / DOWNLOAD THE PROTOTYPE",
      "https://skgusnowk.itch.io/memoria"
    ],
    "introMedia": {
      "src": "assets/memoria/MEMORIA_FULLGAMEPLAY.mp4",
      "poster": "assets/memoria/MEMORIA_FULLGAMEPLAY-poster.jpg",
      "caption": "Full gameplay walkthrough"
    },
    "lead": "I built MEMORIA to explore how time, color, shape and feedback can turn remembering into an interactive experience. I independently developed the **reconstruction interface, adaptive progression and session-level performance summaries**. **The prototype connects cognitive psychology with interaction design and creative coding**, rather than functioning as a diagnostic or validated assessment.",
    "sections": [
      {
        "tag": "01 / THE INTERACTIVE EXPERIMENT",
        "title": "Observe. Reconstruct. Compare.",
        "body": "A randomized 3 × 3 board presents colored shapes. Users reconstruct the pattern and receive feedback on **position, shape, color and exact accuracy**. The comparison screen makes errors visible without reducing the experience to a single correct-or-incorrect answer.",
        "group": "flow",
        "layout": "split"
      },
      {
        "tag": "02 / REAL PLAYTEST FEEDBACK → REDESIGN",
        "title": "One question changed the interface.",
        "body": "A friend with red-green color vision deficiency asked how other colorblind users would distinguish the controls. His informal feedback prompted **shape icons and optional color labels**, rather than reliance on similar controls. He did not experience difficulty himself. His question exposed assumptions in my original interface, leading me to separate shape and color controls and provide optional text cues.",
        "group": "iteration",
        "layout": "feature"
      },
      {
        "tag": "03 / FLEXIBLE WAYS TO PARTICIPATE",
        "title": "Give users control over the experience.",
        "body": "**High contrast, color labels and 3–10 second observation time** are adjustable. Observation time is independent of difficulty, and settings persist across sessions. These options offer different ways to read and pace the same task; their accessibility benefits have not been formally evaluated.",
        "group": "access",
        "layout": "split-reverse"
      },
      {
        "tag": "04 / ADAPTIVE DIFFICULTY",
        "title": "Respond to individual performance.",
        "body": "Every two rounds by default, mean exact accuracy of **85% or higher increases the level; below 60% decreases it**. Otherwise the level stays the same. Five levels use 3, 3, 4, 4 and 5 objects. The number of objects increases across levels, while observation time remains user-controlled. Levels with identical object counts do not necessarily increase task complexity.",
        "group": "adaptive",
        "layout": "feature"
      },
      {
        "tag": "05 / RESPONSIVE SYSTEMS & LEGIBLE FEEDBACK",
        "title": "Make performance visible.",
        "body": "The ten-round session shows **accuracy, reconstruction time and difficulty progression** through visual summaries. Position, shape, color and exact scores distinguish aspects of a reconstruction, while session graphs make progress and timing visible.",
        "group": "results",
        "layout": "split"
      },
      {
        "tag": "06 / DATA LOGGING",
        "title": "Record the interaction.",
        "body": "**20 CSV fields per round** capture accuracy, timing, difficulty, session IDs and accessibility settings. The logging infrastructure supports potential future research; it is not evidence of a completed study. The logger records the actual observation duration and whether contrast and color labels were enabled, alongside the scoring version.",
        "group": "data",
        "layout": "feature"
      }
    ],
    "meta": {
      "date": "Aug – Nov 2026",
      "type": "Independent Project",
      "tools": "Unity, C#",
      "skills": "Interaction Design, UI/UX, Creative Coding, Adaptive Systems, Accessibility, Data Visualization",
      "teamSize": 1,
      "collaborators": []
    },
    "reflection": {
      "learned": "A peer’s question showed me how easily **my own perceptual assumptions** can become part of an interface. Translating that feedback into working options connected design, cognition and implementation.",
      "limits": "MEMORIA has not undergone **formal human-participant research or validation**. Informal feedback does not establish accessibility or cognitive measurement validity. The current task uses a small set of visual features and a simple accuracy-based adaptation rule.",
      "next": "With appropriate research ethics approval, I hope to investigate how **visual perception, information presentation and observation time** influence memory and interaction, and refine the prototype in collaboration with people with diverse perceptual needs."
    }
  },
  "panopticon": {
    "name": "PANOPTICON",
    "type": "COLLABORATIVE DESIGN / PRODUCTION / INTERFACES",
    "kicker": "05 / CAPSTONE · IN DEVELOPMENT",
    "role": "Lead Producer, UI/UX Designer & 2D Artist",
    "headline": "Design the feeling of being observed.",
    "intro": "An **in-development psychological survival-horror capstone** by a 13-person team. I lead production and contribute UI and 2D art.",
    "hero": "PANOPTICON_LOGO",
    "lead": "Panopticon is a psychological survival-horror game developed by a 13-person capstone team, with completion planned for Spring 2027. I lead **sprint planning, documentation and cross-disciplinary coordination**, while also designing **selected investigative interfaces and creating texture/2D assets**.\n\nThe playtest footage is a collaborative team build. Within it, the **forensic photography interface** is part of my UI design work; I am not claiming to have programmed the photography mechanic or created the rest of the gameplay.",
    "sections": [
      {
        "tag": "01 / PRODUCTION · SYSTEMS FOR COLLABORATION",
        "title": "Give the team a shared direction.",
        "body": "I built and maintained **Google Sheets production trackers** covering ownership, deadlines, dependencies and priorities; facilitated cross-department communication; and organized vertical-slice milestones and documentation. This work focuses on the experience of building together—not just managing a checklist.",
        "group": "production",
        "layout": "split"
      },
      {
        "tag": "02 / UI/UX · THE LANGUAGE OF INVESTIGATION",
        "title": "Design the investigative interface.",
        "body": "I designed the case-file introduction, CCTV-related screens, the start-screen presentation, a Conspiracy Board UI prototype, and the **forensic photography interface** visible in the team gameplay capture. These selected interface contributions help shape how evidence, viewpoints and camera feedback are presented. The photography mechanic’s code and the game’s underlying puzzle systems are team work, not my individual programming contribution.",
        "group": "ui",
        "layout": "feature"
      },
      {
        "tag": "03 / 2D ART · SURFACE & ATMOSPHERE",
        "title": "Create surface and atmosphere.",
        "body": "My selected artwork includes **character exploration and material studies** for keys and props. The drawings are presented as cropped artwork rather than screenshots of the drawing application. I also contributed textures to support the game's early-2000s survival-horror atmosphere.",
        "group": "art",
        "layout": "split-reverse"
      },
      {
        "tag": "04 / PLAYTEST · ITERATION",
        "title": "Turn playtest feedback into priorities.",
        "body": "I designed the **multi-section playtest survey** and organized the responses to identify iteration priorities. Feedback highlighted photography activation/confirmation, fixed-camera transitions and the evidence-to-puzzle relationship. The gameplay walkthrough above provides team-build context; this section focuses on my playtest-research contributions.",
        "group": "testing",
        "layout": "text"
      }
    ],
    "introMedia": {
      "src": "assets/panopticon/PANOPTICON_PlaytestBuild_web.mp4",
      "poster": "assets/panopticon/PANOPTICON_PlaytestBuild_poster.jpg",
      "caption": "CURRENT TEAM BUILD / GAMEPLAY WALKTHROUGH · Collaborative playtest footage"
    },
    "meta": {
      "date": "Aug 2026 – Present",
      "type": "Senior Capstone Project",
      "tools": "Unity, Adobe Substance 3D Painter, Google Sheets, GitHub",
      "skills": "Creative Production, UI/UX, Visual Storytelling, Playtesting, Texturing",
      "teamSize": 13,
      "collaborators": [],
      "status": "In development",
      "completion": "Spring 2027",
      "team": "Team Sugar Glider"
    },
    "reflection": {
      "ongoing": true,
      "learned": "Leading a 13-member multidisciplinary team has taught me how to **coordinate different creative perspectives and translate playtest feedback into actionable development priorities**, while balancing usability with the intended psychological atmosphere.",
      "limits": "The current vertical slice represents only part of the intended experience. **Photography feedback, camera transitions, and the connection between evidence and puzzles** require further refinement to create a more intuitive investigative experience.",
      "next": "Our next milestone is to **refine the investigative mechanics, develop the Conspiracy Board, and expand narrative progression**, using subsequent playtests to guide improvements toward our planned Spring 2027 completion."
    }
  },
  "standdown": {
    "name": "STAND DOWN",
    "type": "PSYCHOLOGICAL EXPERIENCE / NARRATIVE / VISUAL COMMUNICATION",
    "kicker": "04 / COLLABORATIVE INTERACTIVE EXPERIENCE",
    "role": "Game Designer & 2D Artist",
    "headline": "What if waiting became the experience?",
    "intro": "A vigilance simulation exploring **uncertainty, restricted agency and psychological tension**.",
    "hero": "Standdown_GameplayScene",
    "link": [
      "VIEW THE PROJECT ON ITCH.IO",
      "https://kylecampbell.itch.io/stand-down"
    ],
    "lead": "STAND DOWN uses the **uncomfortable space between action and inaction** as its primary design material. The decisions, visual atmosphere and character illustrations create tension without requiring traditional combat. My work included **game-design documentation, choice-system design**, **selected 2D character and environment illustrations**, and production support.",
    "sections": [
      {
        "tag": "EXPERIENCE CONCEPT",
        "title": "Tension without combat.",
        "body": "The central design choice was to **replace conventional action** with an atmosphere of waiting. Limited agency and uncertain outcomes invite players to focus on their own expectations and the pressure of routine.",
        "group": "gameplay",
        "layout": "feature"
      },
      {
        "tag": "CHARACTER DEVELOPMENT",
        "title": "Give stress a human face.",
        "body": "**Character illustrations and portraits** establish relationships, vulnerability and personality. Repeated visual states work with dialogue and decisions to communicate changes in tone.",
        "group": "characters",
        "layout": "split"
      },
      {
        "tag": "WORLD & INTERFACE",
        "title": "Build a sense of place.",
        "body": "**Environment studies, props and the phone interface** support the sense of constrained space and a life continuing outside the immediate scene. The visual language complements the experience rather than distracting from its pacing.",
        "group": "world",
        "layout": "split-reverse"
      },
      {
        "tag": "WHAT THE FORMAT ENABLED",
        "title": "Details that support the narrative.",
        "body": "The project strengthened my interest in interactive media as a way to communicate subjective states: **anticipation, restriction and uncertainty** can become mechanics and visual choices, not just story exposition.",
        "group": "props",
        "layout": "statement"
      }
    ],
    "meta": {
      "date": "Jan – Apr 2026",
      "type": "Collaborative Course Project",
      "tools": "GameMaker, Procreate",
      "skills": "Experience Design, Narrative Design, Game Design, Character Illustration",
      "teamSize": 6,
      "collaborators": [
        {
          "name": "Jong Kun Hwang",
          "role": "Game Designer"
        },
        {
          "name": "Kyle Campbell",
          "role": "Artist"
        },
        {
          "name": "Ty Corbin",
          "role": "Engineer"
        },
        {
          "name": "Tyler Koa",
          "role": "Game Designer"
        },
        {
          "name": "Chenxi Zhu",
          "role": "Engineer"
        }
      ]
    },
    "reflection": {
      "learned": "The project taught me how **pacing, restricted agency and visual atmosphere** can communicate an internal experience without relying on conventional combat.",
      "limits": "The project was scoped to **Chapter 1**, limiting the opportunity to explore how prolonged uncertainty and repeated decisions could gradually shape the player’s psychological experience.",
      "next": "I hope to develop subsequent chapters, introducing **evolving character relationships, more consequential choices, and changing psychological tension** throughout the narrative."
    }
  },
  "schrodinger": {
    "name": "SCHRÖDINGER’S CURIOSITY",
    "type": "ANIMATION / INTERACTIVE WORLDS / VISUAL SYSTEMS",
    "kicker": "02 / COLLABORATIVE PIXEL-ART PROJECT",
    "role": "Lead Producer, UI Designer & 2D Artist",
    "headline": "Build a world in pixels.",
    "intro": "A collaborative pixel-art puzzle platformer. I led production and created **UI, characters, animations and environment assets**.",
    "hero": "gametitile_background",
    "link": [
      "VIEW GAME ON ITCH.IO",
      "https://katerinawang.itch.io/schrodingers-curiosity"
    ],
    "lead": "As **Lead Producer, UI Designer and 2D Artist**, I connected **visual consistency** with the practical needs of a collaborative team. I created assets that communicate at game scale while **coordinating production across disciplines**.",
    "sections": [
      {
        "tag": "PRODUCTION & COORDINATION",
        "title": "Coordinate across disciplines.",
        "body": "As Lead Producer, I **tracked responsibilities** and kept development moving between visual and technical contributors. The production documentation reflects my coordination role, while the artwork below highlights my visual contributions.",
        "group": "production",
        "layout": "split"
      },
      {
        "tag": "CHARACTER DESIGN & ANIMATION",
        "title": "Characters in motion.",
        "body": "**Black- and white-cat sprites**, portrait sheets, idle and running sequences use simplified forms and expressive timing to make two characters readable at game scale.",
        "group": "characters",
        "layout": "feature"
      },
      {
        "tag": "ENVIRONMENTS & WORLD",
        "title": "Build a cohesive world.",
        "body": "**Factory environments**, animated title artwork and transitions establish a recognizable world without overwhelming its small characters. The environment section shows distinct compositions; duplicated factory background exports are omitted from the presentation.",
        "group": "environment",
        "layout": "split-reverse"
      },
      {
        "tag": "INTERFACE & FEEDBACK",
        "title": "Make interaction readable.",
        "body": "**Menu states, controls**, collectible objects and other UI assets help players understand what is interactive. Button graphics and sprite sheets are presented separately from character art to make the system-level work clear.",
        "group": "ui",
        "layout": "split"
      }
    ],
    "meta": {
      "date": "May – Jul 2026",
      "type": "Collaborative Course Project",
      "tools": "Unity, Aseprite",
      "skills": "Production, UI Design, Pixel Art, Sprite Animation, Environment Art",
      "teamSize": 6,
      "collaborators": [
        {
          "name": "Katerina Wang",
          "role": "Engineer"
        },
        {
          "name": "Haina Zhou",
          "role": "Engineer"
        },
        {
          "name": "Crystal Gierisch",
          "role": "Artist"
        },
        {
          "name": "Yujiong Cheng",
          "role": "Game Designer"
        },
        {
          "name": "Jong Kun Hwang",
          "role": "Game Designer"
        }
      ]
    },
    "introMedia": {
      "src": "assets/schrodinger/schrodingers-full-gameplay.mp4",
      "caption": "FULL GAMEPLAY / Collaborative team build",
      "planned": true
    },
    "reflection": {
      "learned": "Designing within a limited pixel resolution taught me how **silhouette, timing, and visual consistency** can communicate personality and functionality. Balancing production and artistic responsibilities also strengthened my cross-disciplinary collaboration skills.",
      "limits": "The condensed development schedule limited opportunities to explore **more expressive character animations and environmental storytelling**. Maintaining visual consistency across independently produced assets also required careful coordination.",
      "next": "I hope to expand the game’s visual language through **richer character animations, more interactive environments, and refined UI transitions**, while developing shared visual guidelines to streamline future collaborations."
    }
  },
  "stockwave": {
    "name": "STOCKWAVE",
    "type": "LEARNING SYSTEMS / INTERACTION DESIGN / VISUAL COMMUNICATION",
    "kicker": "03 / TABLETOP LEARNING DESIGN",
    "role": "Executive Producer & Designer",
    "headline": "Learn markets through play.",
    "intro": "An original tabletop learning game translating stock-market concepts into **physical rules and player decisions**.",
    "hero": "Stockwave_wholelayout",
    "lead": "I conceived STOCKWAVE as an **interactive learning system** rather than a static lesson. Instead of explaining market behavior through lecture alone, it invites players to understand uncertainty through **visible choices, shared negotiation** and the material logic of cards, money and shifting values. I developed the **original concept, event content, stock-value mechanics, rules and visual identity**, then led production of its physical form.",
    "sections": [
      {
        "tag": "SYSTEMS INTO PLAY",
        "title": "Turn markets into decisions.",
        "body": "I translated **stock prices, fluctuating values and investments** into a participatory system people could understand by making decisions inside it. Event cards interrupt expectations, create uncertainty and turn abstract financial behavior into something negotiated between players.",
        "group": "board",
        "layout": "feature"
      },
      {
        "tag": "PHYSICAL PROTOTYPING",
        "title": "Prototype a shared system.",
        "body": "The **board, printed cards, money and logo system** turn numerical relationships into a social and visual experience. Playtesting helps reveal whether the system remains legible when several people are making decisions at once.",
        "group": "play",
        "layout": "split"
      },
      {
        "tag": "RULES & COMMUNICATION",
        "title": "Make the rules readable.",
        "body": "I prepared the game’s **instructions, event content and supporting documentation** so the system could travel beyond me. The ruleset and booklet frame STOCKWAVE as a designed learning experience: something others can pick up, interpret and run for themselves.",
        "group": "docs",
        "layout": "split-reverse"
      }
    ],
    "meta": {
      "date": "Nov – Dec 2024",
      "type": "Collaborative Course Project",
      "tools": "Adobe Illustrator, Canva",
      "skills": "Learning Experience Design, Systems Design, Physical Prototyping, Graphic Design",
      "teamSize": 4,
      "collaborators": [
        {
          "name": "Hyodam Kim",
          "role": "Creative Director"
        },
        {
          "name": "Youjin Oh",
          "role": "2D Artist"
        },
        {
          "name": "Hojun Yeon",
          "role": "System Designer"
        }
      ]
    },
    "reflection": {
      "learned": "I learned that **rules and physical components are interfaces**: players encounter financial concepts through choices, consequences, and the shared interpretation of the game.",
      "limits": "Simplifying the stock market into a playable system required balancing **financial realism with approachable gameplay**. Players with different levels of financial knowledge may also experience the game’s complexity differently.",
      "next": "I hope to introduce **more diverse market scenarios, dynamic event cards, and adjustable complexity levels**, allowing players with different levels of financial knowledge to explore economic concepts through play."
    }
  },
  "vfx": {
    "name": "REAL-TIME VFX",
    "type": "TIME / MOTION / ATMOSPHERE",
    "kicker": "01 / CREATIVE ARCHIVE · MOTION",
    "role": "Realtime VFX Artist",
    "headline": "Design with movement.",
    "intro": "Nine real-time visual effects studies, **all created in Unity**.",
    "hero": "vfx_portal",
    "lead": "I explored **particle behavior, light, motion and atmosphere** through **nine individual Unity effects**, rather than a single game. The studies examine how timing and visual cues communicate energy and changes of state.",
    "sections": [
      {
        "tag": "MOVEMENT STUDIES",
        "title": "Nine motion studies.",
        "body": "Blizzard, destruction, energy, environment, flamethrower, lightning, portal, spaceship thruster and stylized explosion — all made in **Unity**. Scroll horizontally to explore each playable clip.",
        "group": "effects",
        "layout": "wide"
      }
    ]
  },
  "modeling": {
    "name": "3D MODELING & TEXTURING",
    "type": "DIGITAL FORM / MATERIAL / SPATIAL STUDIES",
    "kicker": "02 / CREATIVE ARCHIVE · 3D",
    "role": "3D Modeling · Texturing · Environment Art",
    "headline": "Explore form and surface.",
    "intro": "**Character, hard-surface and environment modeling** studies.",
    "hero": "3DModeling_Snorlax3",
    "lead": "A collection of tools and visual problems rather than a single product: **character sculpting, weapon surfacing and spatial layouts** require different decisions about how form is perceived.",
    "sections": [
      {
        "tag": "ZBRUSH × SUBSTANCE PAINTER",
        "title": "Snorlax / Sculpt & surface.",
        "body": "The character was modeled in **ZBrush** and textured in **Substance Painter**. These studies explore how sculpted volume and surface finish influence the impression of a recognizable form.",
        "group": "snorlax",
        "layout": "feature"
      },
      {
        "tag": "MAYA × SUBSTANCE PAINTER",
        "title": "Axe / Geometry & texture.",
        "body": "The axe was modeled in **Maya** and textured in **Substance Painter**, with UV and material studies showing how a hard-surface prop is built and finished.",
        "group": "weapon",
        "layout": "split"
      },
      {
        "tag": "MAYA",
        "title": "Interior / Spatial composition.",
        "body": "The environment room studies were created in **Maya**, exploring placement, geometry, lighting and the readability of a digital space.",
        "group": "room",
        "layout": "split-reverse"
      }
    ]
  },
  "illustration": {
    "name": "2D ART & ILLUSTRATION",
    "type": "ILLUSTRATION / VISUAL STORYTELLING / GRAPHIC IDENTITY",
    "kicker": "03 / CREATIVE ARCHIVE · VISUAL",
    "role": "Illustrator · Graphic Designer",
    "headline": "Tell stories through images.",
    "intro": "**Illustration, graphic identity, character and texture studies**.",
    "hero": "2D_Drawing",
    "lead": "This archive moves between **narrative illustration, graphic identity, character work and surface design**. I approach them as different communication problems: how an image holds tension, how a logo creates recognition, and how a texture or character gives form to a world.",
    "sections": [
      {
        "tag": "NARRATIVE ILLUSTRATION / VISUAL CONTRAST",
        "title": "Two images. One uneasy reflection.",
        "body": "A woman stands facing a mirror. Her visible figure and the figure reflected back tell different stories. I used an expressive, oil-pastel-like finish, muted surroundings and a sharply contrasting orange garment to create tension between what is experienced and what is perceived. The image relies on composition, symbolism and **visual storytelling** rather than explanatory text.",
        "group": "drawing",
        "layout": "split"
      },
      {
        "tag": "GRAPHIC IDENTITY / TWO DIFFERENT TOOLS",
        "title": "Two graphic identities.",
        "body": "I created the Skyland Sprint logo in **Adobe Illustrator**, exploring expressive lettering and dimensional shape. The UGKN logo was made in **Aseprite**, using a different approach to form and digital graphics. These pieces show how tool choice and visual language shift with the communication goal.",
        "group": "logos",
        "layout": "split"
      },
      {
        "tag": "PHOTOSHOP / CHARACTERS & TEXTURES",
        "title": "Characters & surfaces.",
        "body": "My **Adobe Photoshop** studies include character drawings and textured tiles. One asks how personality can live in line and silhouette; the other explores how repeated graphic material establishes an environment. They demonstrate different kinds of image-making under one visual practice.",
        "group": "photoshop",
        "layout": "split-reverse"
      }
    ]
  },
  "vaast": {
    "name": "VAAST LAB",
    "type": "RESEARCH ASSISTANCE / HUMAN PERCEPTION / IMMERSIVE ENVIRONMENTS",
    "kicker": "RESEARCH PRACTICE / 01",
    "role": "Undergraduate Research Assistant",
    "headline": "How does an environment change our sense of time?",
    "intro": "At VAAST Lab, I support **participant-facing behavioral research** on how visual environments influence time perception, alongside **Unity-based VR environment preparation**.",
    "lead": "Aug 2026 – Present · University of Utah\n\nMy work connects two sides of an experiment: **consistent participant sessions and careful virtual-environment preparation**. In an in-person time-perception study, participants view images, respond to simple addition questions, reproduce the time an image was displayed and rate its apparent vastness. The study involves **80 trials** and an approximately **45-minute session**.",
    "sections": [
      {
        "tag": "PARTICIPANT TESTING / 80 TRIALS",
        "title": "Guide the participant through a consistent experience.",
        "body": "I help administer **in-person research sessions** and guide participants through study instructions and the experimental sequence. They solve simple addition problems, view images for short intervals, reproduce display durations and rate image vastness. Running a **standardized protocol** highlights how timing, clarity and the participant experience shape research.",
        "group": "none",
        "layout": "text"
      },
      {
        "tag": "VIRTUAL REALITY / UNITY ENVIRONMENTS",
        "title": "Change the scene without changing the task.",
        "body": "I also help prepare **VR experimental environments in Unity** by replacing 3D objects, changing colors and visual properties and troubleshooting build or instruction-flow issues under lab guidance. It is a practical intersection of immersive media, spatial experience and research methods.",
        "group": "none",
        "layout": "text"
      }
    ]
  },
  "inman": {
    "name": "INMAN NEUROSCIENCE LAB",
    "type": "NEUROSCIENCE RESEARCH / REAL-WORLD MEMORY",
    "kicker": "RESEARCH PRACTICE / 02",
    "role": "Undergraduate Research Assistant",
    "headline": "What can real-world experience reveal about memory?",
    "intro": "Inman Lab studies **memory and cognition** in contexts that extend beyond controlled, simplified tasks. I participate in research discussions and contribute to **annotation work** involving recorded navigation routes.",
    "lead": "May 2026 – Present · University of Utah\n\nThe lab investigates how memories form during complex everyday experiences, including spatial navigation and changing environmental contexts. Its research connects **episodic memory with real-world event boundaries** and multiple streams of recorded activity. In my RA role, I support the team through **meetings, outreach and annotation work** on previously recorded route footage.",
    "sections": [
      {
        "tag": "REAL-WORLD MEMORY / RESEARCH CONTEXT",
        "title": "Events unfold beyond the laboratory.",
        "body": "A continuous journey contains turns, doorways, choices and other transitions that may change how experiences are **segmented into memories**. Inman Lab examines these rich environments and their relationship to cognition and neural activity. This broader research context informs how I think about documenting real experiences.",
        "group": "none",
        "layout": "text"
      },
      {
        "tag": "ROUTE ANNOTATION / RESEARCH ASSISTANCE",
        "title": "Careful observation becomes structured information.",
        "body": "I assist with **annotation work** using recorded route videos from earlier campus-navigation data collection, following guidance from the lab team. This means carefully reviewing existing material and organizing observations for the research workflow; it complements **weekly neuroscience meetings and participant-related outreach**.",
        "group": "none",
        "layout": "text"
      }
    ]
  }
};
window.MEDIA={
  "memoria": [
    {
      "src": "assets/memoria/MEMORIA_OBSERVATIONSCREEN.png",
      "caption": "Observe: pattern presentation",
      "type": "image",
      "group": "flow"
    },
    {
      "src": "assets/memoria/MEMORIA_RECONSTRUCT.jpg",
      "caption": "Reconstruct: interactive grid",
      "type": "image",
      "group": "flow"
    },
    {
      "src": "assets/memoria/MEMORIA_ROUNDFEEDBACK.png",
      "caption": "Round-level feedback",
      "type": "image",
      "group": "flow"
    },
    {
      "src": "assets/memoria/MEMORIA_ORIGINAL_INTERFACE.png",
      "caption": "BEFORE / Actual early reconstruction screen — similarly styled controls for shape and color",
      "type": "image",
      "group": "iteration"
    },
    {
      "src": "assets/memoria/MEMORIA_ACCESSIBLE_INTERFACE.png",
      "caption": "AFTER / Actual revised reconstruction screen — shape icons, separate color controls and Y/B/P labels; accessibility options enabled",
      "type": "image",
      "group": "iteration"
    },
    {
      "src": "assets/memoria/MEMORIA_SESSIONOVERVIEW.png",
      "caption": "Session performance overview",
      "type": "image",
      "group": "results"
    },
    {
      "src": "assets/memoria/MEMORIA_THUMBNAIL.png",
      "caption": "Interface overview",
      "type": "image",
      "group": "flow"
    },
    {
      "src": "assets/memoria/MEMORIA_HIGHCONTRAST.jpg",
      "caption": "High-contrast presentation",
      "type": "image",
      "group": "access"
    },
    {
      "src": "assets/memoria/memoria_accessibilitysetting_1.png",
      "group": "access",
      "type": "image",
      "caption": "C# / Accessibility settings implementation",
      "planned": true,
      "code": true
    },
    {
      "src": "assets/memoria/MEMORIA_COLORLABEL.jpg",
      "caption": "Optional color labels",
      "type": "image",
      "group": "access"
    },
    {
      "src": "assets/memoria/memoria_accessibilitysetting_2.png",
      "group": "access",
      "type": "image",
      "caption": "C# / Accessibility settings implementation (continued)",
      "planned": true,
      "code": true
    },
    {
      "src": "assets/memoria/MEMORIA_SETTINGS.jpg",
      "caption": "Accessibility controls",
      "type": "image",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_OBSERVATIONTIME.mp4",
      "caption": "Adjustable observation time",
      "type": "video",
      "poster": "assets/memoria/MEMORIA_OBSERVATIONTIME-poster.jpg",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_HIGHCONTRAST.mp4",
      "caption": "High-contrast presentation",
      "type": "video",
      "poster": "assets/memoria/MEMORIA_HIGHCONTRAST-poster.jpg",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_COLORLABEL.mp4",
      "caption": "Optional color labels",
      "type": "video",
      "poster": "assets/memoria/MEMORIA_COLORLABEL-poster.jpg",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_BEFOREACCESSIBILITY.mp4",
      "caption": "Initial interface state",
      "type": "video",
      "poster": "assets/memoria/MEMORIA_BEFOREACCESSIBILITY-poster.jpg",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_ALLACCESSIBILITYSETTINGSON.mp4",
      "caption": "Combined accessibility settings",
      "type": "video",
      "poster": "assets/memoria/MEMORIA_ALLACCESSIBILITYSETTINGSON-poster.jpg",
      "group": "access"
    },
    {
      "src": "assets/memoria/MEMORIA_LEVEL1_EXAMPLE.png",
      "caption": "Early difficulty example",
      "type": "image",
      "group": "adaptive"
    },
    {
      "src": "assets/memoria/Memoria_adaptivedifficulty_code.png",
      "group": "adaptive",
      "type": "image",
      "caption": "C# / Performance-driven difficulty adjustment",
      "planned": true,
      "code": true
    },
    {
      "src": "assets/memoria/MEMORIA_LEVEL4_EXAMPLE.png",
      "caption": "Advanced difficulty example",
      "type": "image",
      "group": "adaptive"
    },
    {
      "src": "assets/memoria/MEMORIA_CSV_EXAMPLE.png",
      "caption": "Round-level data logging",
      "type": "image",
      "group": "data"
    },
    {
      "src": "assets/memoria/memoria_csv_data.png",
      "group": "data",
      "type": "image",
      "caption": "C# / Round-level CSV logging implementation",
      "planned": true,
      "code": true
    }
  ],
  "panopticon": [
    {
      "src": "assets/panopticon/PANOPTICON_Casefile_UI.mp4",
      "caption": "Case-file introduction · my UI design",
      "type": "video",
      "poster": "assets/panopticon/PANOPTICON_Casefile_UI-poster.jpg",
      "group": "ui"
    },
    {
      "src": "assets/panopticon/PANOPTICON_CONSPIRACYBOARD_UIPROTOTYPE.mp4",
      "caption": "Conspiracy Board · my UI prototype (not puzzle-system code)",
      "type": "video",
      "poster": "assets/panopticon/PANOPTICON_CONSPIRACYBOARD_UIPROTOTYPE-poster.jpg",
      "group": "ui"
    },
    {
      "src": "assets/panopticon/PANOPTICON_STARTSCREEN_web.mp4",
      "caption": "Start screen · current team-build presentation",
      "type": "video",
      "poster": "assets/panopticon/PANOPTICON_STARTSCREEN_poster.jpg",
      "group": "ui"
    },
    {
      "src": "assets/panopticon/PANOPTICON_PHOTOGRAPHY_UI_FRAME.jpg",
      "caption": "Forensic photography interface · my UI design, shown in the team gameplay build",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/panopticon/PANOPTICON_CHARACTERDESIGN_FULL.png",
      "caption": "Character design exploration",
      "type": "image",
      "group": "art"
    },
    {
      "src": "assets/panopticon/PANOPTICON_DiamondKey_Textures.png",
      "caption": "Diamond key material study",
      "type": "image",
      "group": "art"
    },
    {
      "src": "assets/panopticon/PANOPTICON_GoogleDrive.png",
      "caption": "Shared production organization",
      "type": "image",
      "group": "production"
    },
    {
      "src": "assets/panopticon/PANOPTICON_GoogleDrive_ExampleFolder.png",
      "caption": "Cross-team asset organization",
      "type": "image",
      "group": "production"
    },
    {
      "src": "assets/panopticon/PANOPTICON_Lamp_Texture.png",
      "caption": "Lamp material study",
      "type": "image",
      "group": "art"
    },
    {
      "src": "assets/panopticon/PANOPTICON_LOGO.png",
      "caption": "Panopticon — team project logo (not my design)",
      "type": "image",
      "group": "team"
    },
    {
      "src": "assets/panopticon/PANOPTICON_PlaytestSurvey.png",
      "caption": "Player feedback questionnaire",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_ProjectTracker.png",
      "caption": "Sprint production tracker",
      "type": "image",
      "group": "production",
      "wide": true
    },
    {
      "src": "assets/panopticon/PANOPTICON_SquareKey_Textures.png",
      "caption": "Square key material study",
      "type": "image",
      "group": "art"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult1.png",
      "caption": "Playtest survey results / 1",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult2.png",
      "caption": "Playtest survey results / 2",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult3.png",
      "caption": "Playtest survey results / 3",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult4.png",
      "caption": "Playtest survey results / 4",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult5.png",
      "caption": "Playtest survey results / 5",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult6.png",
      "caption": "Playtest survey results / 6",
      "type": "image",
      "group": "testing"
    },
    {
      "src": "assets/panopticon/PANOPTICON_surveyresult7.png",
      "caption": "Playtest survey results / 7",
      "type": "image",
      "group": "testing"
    }
  ],
  "standdown": [
    {
      "src": "assets/stand-down/Maincharacter_colored.png",
      "caption": "Maincharacter colored",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character1.png",
      "caption": "Character1",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character2.png",
      "caption": "Character2",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character3.png",
      "caption": "Character3",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character4.png",
      "caption": "Character4",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character5.png",
      "caption": "Character5",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character6.png",
      "caption": "Character6",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Character7.png",
      "caption": "Character7",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_CharacterPortrait1.png",
      "caption": "CharacterPortrait1",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_CharacterPortrait2.png",
      "caption": "CharacterPortrait2",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_CharacterPortrait3.png",
      "caption": "CharacterPortrait3",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_CharacterPortrait4.png",
      "caption": "CharacterPortrait4",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/stand-down/Standdown_Environment1.png",
      "caption": "Environment1",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_Environment2.png",
      "caption": "Environment2",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_Environment3.png",
      "caption": "Environment3",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_Environment4.png",
      "caption": "Environment4",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_Environment5.png",
      "caption": "Environment5",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_Environment6.png",
      "caption": "Environment6",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/Standdown_GameplayScene.png",
      "caption": "Gameplay: vigilance and dialogue",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/StandDown_Logo.png",
      "caption": "Project identity",
      "type": "image",
      "group": "gameplay"
    },
    {
      "src": "assets/stand-down/Standdown_Phone.png",
      "caption": "In-game phone interface",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Prop1.png",
      "caption": "Prop1",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Prop2.png",
      "caption": "Prop2",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Prop3.png",
      "caption": "Prop3",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Prop4.png",
      "caption": "Prop4",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Prop5.png",
      "caption": "Prop5",
      "type": "image",
      "group": "props"
    },
    {
      "src": "assets/stand-down/Standdown_Scene.png",
      "caption": "Narrative scene composition",
      "type": "image",
      "group": "world"
    },
    {
      "src": "assets/stand-down/STANDDOWN_FullGameplay.mp4",
      "caption": "Gameplay demonstration",
      "type": "video",
      "poster": "assets/stand-down/STANDDOWN_FullGameplay-poster.jpg",
      "group": "gameplay"
    },
    {
      "src": "assets/stand-down/StandDown_GDD.pdf",
      "caption": "StandDown GDD",
      "type": "pdf",
      "group": "gameplay"
    }
  ],
  "stockwave": [
    {
      "src": "assets/stockwave/Stockwave_gameplayphoto.jpg",
      "caption": "Physical prototype during play",
      "type": "image",
      "group": "play"
    },
    {
      "src": "assets/stockwave/Stockwave_layout2.jpg",
      "caption": "Board and component arrangement",
      "type": "image",
      "group": "board"
    },
    {
      "src": "assets/stockwave/Stockwave_wholelayout.jpg",
      "caption": "Complete tabletop prototype",
      "type": "image",
      "group": "board"
    },
    {
      "src": "assets/stockwave/Stockwave_Booklet.pdf",
      "caption": "Stockwave Booklet",
      "type": "pdf",
      "group": "docs"
    },
    {
      "src": "assets/stockwave/Stockwave_Ruleset.pdf",
      "caption": "Stockwave Ruleset",
      "type": "pdf",
      "group": "docs"
    }
  ],
  "schrodinger": [
    {
      "src": "assets/schrodinger/BlackCat.png",
      "caption": "Black cat character",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/blackcat_idle.gif",
      "caption": "blackcat idle",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/blackcat_idle-Sheet.png",
      "caption": "blackcat idle / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/blackcat_portrait-Sheet.png",
      "caption": "blackcat portrait / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/blackcat_run.png",
      "caption": "blackcat run",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/blackcat_run.gif",
      "caption": "blackcat run",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/box.png",
      "caption": "box",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/collectable_box_big.png",
      "caption": "collectable box big",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/collectable_box_medium.png",
      "caption": "collectable box medium",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/collectable_box_small.png",
      "caption": "collectable box small",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/cratebox_breaking_animation.gif",
      "caption": "cratebox breaking animation",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/cratebox_breaking_animation-Sheet.png",
      "caption": "cratebox breaking animation / sprite sheet",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/cursor.png",
      "caption": "cursor",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/endingcredit_background.gif",
      "caption": "endingcredit background",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/endingcredit_background-Sheet.png",
      "caption": "endingcredit background / sprite sheet",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/exit.png",
      "caption": "exit",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/exit-Sheet.png",
      "caption": "exit / sprite sheet",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/factory_background.png",
      "caption": "Factory environment",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/gametitile_background.gif",
      "caption": "Animated title environment",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/gametitile_background-Sheet.png",
      "caption": "gametitile background / sprite sheet",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/key_a.png",
      "caption": "key a",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_c.png",
      "caption": "key c",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_d.png",
      "caption": "key d",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_E.png",
      "caption": "key E",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_r.png",
      "caption": "key r",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_s.png",
      "caption": "key s",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_space.png",
      "caption": "key space",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/key_w.png",
      "caption": "key w",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/logo.png",
      "caption": "Game title logo (team asset)",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/pause.png",
      "caption": "pause",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/restart.png",
      "caption": "restart",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/resume.png",
      "caption": "resume",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/SCHRODINGER_TRELLO.png",
      "caption": "Trello / Production tracking and team coordination",
      "type": "image",
      "group": "production",
      "wide": true,
      "fallbacks": [
        "assets/trello-production-board.png"
      ],
      "planned": true
    },
    {
      "src": "assets/schrodinger/settings.png",
      "caption": "settings",
      "type": "image",
      "group": "ui",
      "compact": true
    },
    {
      "src": "assets/schrodinger/spiketrap.gif",
      "caption": "spiketrap",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/spiketrap-Sheet.png",
      "caption": "spiketrap / sprite sheet",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/start.gif",
      "caption": "start",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/start-Sheet.png",
      "caption": "start / sprite sheet",
      "type": "image",
      "group": "ui"
    },
    {
      "src": "assets/schrodinger/transition-Sheet.png",
      "caption": "transition / sprite sheet",
      "type": "image",
      "group": "environment"
    },
    {
      "src": "assets/schrodinger/white_cat_boxmoving.gif",
      "caption": "white cat boxmoving",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/white_cat_boxmoving-Sheet-Sheet.png",
      "caption": "white cat boxmoving / sprite sheet / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/WhiteCat.png",
      "caption": "White cat character",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/whitecat_crawling.gif",
      "caption": "whitecat crawling",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/whitecat_crawling-Sheet.png",
      "caption": "whitecat crawling / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/whitecat_idle.gif",
      "caption": "whitecat idle",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/whitecat_idle-Sheet.png",
      "caption": "whitecat idle / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/whitecat_portrait-Sheet.png",
      "caption": "whitecat portrait / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/whitecat_run.gif",
      "caption": "whitecat run",
      "type": "image",
      "group": "characters",
      "pixelMotion": true
    },
    {
      "src": "assets/schrodinger/whitecat_run-Sheet.png",
      "caption": "whitecat run / sprite sheet",
      "type": "image",
      "group": "characters"
    },
    {
      "src": "assets/schrodinger/whitecatpushanim-Sheet.png",
      "caption": "whitecatpushanim / sprite sheet",
      "type": "image",
      "group": "characters"
    }
  ],
  "illustration": [
    {
      "src": "assets/illustration/2D_Characters.jpg",
      "caption": "Character studies — Adobe Photoshop",
      "type": "image",
      "group": "photoshop"
    },
    {
      "src": "assets/illustration/2D_Drawing.png",
      "caption": "Mirror illustration — contrast and visual storytelling",
      "type": "image",
      "group": "drawing"
    },
    {
      "src": "assets/illustration/2D_Logo1.png",
      "caption": "Skyland Sprint — Adobe Illustrator logo",
      "type": "image",
      "group": "logos"
    },
    {
      "src": "assets/illustration/2D_TexturedTiles.jpg",
      "caption": "Textured tiles — Adobe Photoshop",
      "type": "image",
      "group": "photoshop"
    },
    {
      "src": "assets/illustration/2D_UGKNLogo.png",
      "caption": "UGKN — Aseprite logo",
      "type": "image",
      "group": "logos"
    }
  ],
  "modeling": [
    {
      "src": "assets/modeling/3DModeling_Room1.png",
      "caption": "Room1",
      "type": "image",
      "group": "room"
    },
    {
      "src": "assets/modeling/3DModeling_Room2.png",
      "caption": "Room2",
      "type": "image",
      "group": "room"
    },
    {
      "src": "assets/modeling/3DModeling_Room3.png",
      "caption": "Room3",
      "type": "image",
      "group": "room"
    },
    {
      "src": "assets/modeling/3DModeling_Snorlax1.png",
      "caption": "Snorlax — ZBrush model / Substance Painter texture",
      "type": "image",
      "group": "snorlax"
    },
    {
      "src": "assets/modeling/3DModeling_Snorlax2.png",
      "caption": "Snorlax material exploration",
      "type": "image",
      "group": "snorlax"
    },
    {
      "src": "assets/modeling/3DModeling_Snorlax3.png",
      "caption": "Snorlax final render",
      "type": "image",
      "group": "snorlax"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon1.jpg",
      "caption": "Weapon1",
      "type": "image",
      "group": "weapon"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon2.jpg",
      "caption": "Weapon2",
      "type": "image",
      "group": "weapon"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon3.jpg",
      "caption": "Weapon3",
      "type": "image",
      "group": "weapon"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon4.jpg",
      "caption": "Weapon4",
      "type": "image",
      "group": "weapon"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon5.jpg",
      "caption": "Weapon5",
      "type": "image",
      "group": "weapon"
    },
    {
      "src": "assets/modeling/3DModeling_Weapon_UV.png",
      "caption": "Axe UV and texture preparation",
      "type": "image",
      "group": "weapon"
    }
  ],
  "vfx": [
    {
      "src": "assets/vfx/vfx_blizzard.mp4",
      "caption": "Blizzard",
      "type": "video",
      "poster": "assets/vfx/vfx_blizzard-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_destruction.mp4",
      "caption": "Destruction",
      "type": "video",
      "poster": "assets/vfx/vfx_destruction-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_energy.mp4",
      "caption": "Energy",
      "type": "video",
      "poster": "assets/vfx/vfx_energy-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_environment.mp4",
      "caption": "Environment",
      "type": "video",
      "poster": "assets/vfx/vfx_environment-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_flamethrower.mp4",
      "caption": "Flamethrower",
      "type": "video",
      "poster": "assets/vfx/vfx_flamethrower-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_lightning.mp4",
      "caption": "Lightning",
      "type": "video",
      "poster": "assets/vfx/vfx_lightning-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_portal.mp4",
      "caption": "Portal — Realtime Effect",
      "type": "video",
      "poster": "assets/vfx/vfx_portal-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_spaceship_thruster.mp4",
      "caption": "Spaceship Thruster",
      "type": "video",
      "poster": "assets/vfx/vfx_spaceship_thruster-poster.jpg",
      "group": "effects"
    },
    {
      "src": "assets/vfx/vfx_stylized_explosion.mp4",
      "caption": "Stylized Explosion",
      "type": "video",
      "poster": "assets/vfx/vfx_stylized_explosion-poster.jpg",
      "group": "effects"
    }
  ]
};
