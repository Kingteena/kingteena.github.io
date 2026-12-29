window.PORTFOLIO_ITEMS = {
  "honours-dr": {
    section: "Research",
    meta: "Honours Research · Adelaide University · Starting 2027",
    title: "Predicting Diabetic Retinopathy with Machine Learning",
    overview:
      "Starting my Computer Science Honours year at Adelaide University, collaborating with a team of researchers to explore machine learning approaches for predicting diabetic retinopathy.",
    highlights: [
      "Focuses on applied machine learning for early clinical risk prediction in diabetic retinopathy.",
      "Conducted as a multidisciplinary collaboration across computer science and health researchers.",
      "Builds on my Artificial Intelligence major and prior experience in biomedical data pipelines and deep learning."
    ],
    stack: ["Machine Learning", "Python", "PyTorch", "Health AI"],
    links: [],
    note: "Research in progress — updates and code will be shared here as work progresses."
  },
  "scrna-data-sim": {
    section: "Research",
    meta: "Bioinformatics & HPC Pipeline · 2026",
    title: "Cancer Cell Lineage Simulation & Phylogenetic Inference",
    overview:
      "An end-to-end simulation and evaluation pipeline investigating how sequencing noise impacts the accuracy of reconstructing single-cell RNA-seq cancer cell phylogenies using Maximum Likelihood (CellPhy) and Bayesian (BEAST2) models.",
    highlights: [
      "Generates ground-truth cancer cell lineages with CellCoal and converts outputs for downstream phylogenetic inference tools.",
      "Runs comparative tree reconstruction using Maximum Likelihood (CellPhy) alongside Bayesian inference (BEAST2 with the phylonco package and BEAGLE acceleration).",
      "Quantifies phylogenetic reconstruction accuracy across noise profiles with the R TreeDist package, packaged for reproducible Conda/Mamba HPC execution."
    ],
    stack: [
      "Python",
      "R",
      "CellCoal",
      "CellPhy",
      "BEAST2 / phylonco",
      "TreeDist",
      "Conda / Mamba"
    ],
    links: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/scRNA-data-sim"
      },
      {
        label: "Read Pipeline Wiki",
        url: "https://github.com/Kingteena/scRNA-data-sim/wiki"
      }
    ]
  },
  "ai-literacy": {
    section: "Research",
    meta: "COMP 2008 Research Project & Paper · 2025",
    title: "Primary-School AI Literacy Framework",
    overview:
      "A pedagogically grounded AI education framework extending AI4K12 down to primary school learners (Kindergarten to Year 5), helping younger students understand both the technical limits and ethical implications of modern AI tools.",
    highlights: [
      "Addresses a gap in existing AI education frameworks such as AI4K12, which are often too complex for early primary grade bands.",
      "Includes a full research paper alongside structured Year 1 and Year 4 syllabi and practical lesson plans.",
      "Published openly under a Creative Commons CC BY-NC-SA 4.0 license as part of COMP 2008 Topics in Computer Science."
    ],
    stack: ["AI Education", "Curriculum Design", "Research Writing", "AI4K12"],
    links: [
      {
        label: "Read Final Paper (PDF)",
        url: "https://github.com/Kingteena/AI-Literacy/blob/main/Final%20Paper.pdf"
      },
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/AI-Literacy"
      }
    ]
  },
  "comp3011-video-player": {
    section: "Project",
    meta: "Systems & Concurrency · 2026",
    title: "High-Performance Multithreaded Video Player",
    overview:
      "A thread-safe, pipelined multithreaded video playback engine built in Java with JavaFX and FFmpeg (JavaCV) for COMP 3011 Cloud and Concurrent Programming, engineered to sustain real-time 24fps playback even with stacked pixel filters on HD media.",
    highlights: [
      "Replaced single-threaded UI-blocking decoding with a Demuxer + Worker ThreadPoolExecutor + Bounded Ordered Future Queue (BlockingQueue, capacity 16) pipeline.",
      "Maintains 100% deterministic, bit-exact frame ordering via seeded FrameProcessors and ThreadLocal scratch buffers, with epoch-checked filter abortion for instant seeking.",
      "Decoupled SOLID CLI design (CommandLineController + Supplier-based FrameProcessorFactory) supporting short flags, long options, stacked flag clusters, and repeatable independent filter instances."
    ],
    stack: ["Java", "JavaFX", "FFmpeg / JavaCV", "Concurrency", "Maven"],
    links: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/COMP3011_Assignment2"
      }
    ]
  },
  "race-ai": {
    section: "Project",
    meta: "Machine Learning & RL · 2025",
    title: "Dueling DQN Autonomous Racing Agent",
    overview:
      "A PyTorch Dueling Deep Q-Network reinforcement learning agent trained to drive autonomously around custom 2D tracks inside a Python car-physics racing simulator.",
    highlights: [
      "Implements a Dueling DQN architecture with shared fully connected layers splitting into separate state-value (V) and action-advantage (A) streams.",
      "Trained with an experience replay buffer (capacity 10,000), epsilon-greedy exploration decay, and saved model checkpoints.",
      "Paired with a custom 2D vehicle dynamics and binary track-mask simulator built from scratch in Python."
    ],
    stack: ["Python", "PyTorch", "Dueling DQN", "Reinforcement Learning"],
    links: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/race-ai"
      }
    ]
  },
  "pixelements": {
    section: "Project",
    meta: "Game Dev · UNIHACK 2026",
    title: "Pixelements — Couch PvP Game",
    overview:
      "A fast-paced stickman couch PvP fighting game built in Godot 4.6 and GDScript for UNIHACK 2026.",
    highlights: [
      "Built under hackathon time constraints with character selection, local multiplayer controls, attack management, projectiles, and live HUD.",
      "Modular GDScript architecture separating player movement, attack dispatch, projectile physics, and global match state."
    ],
    stack: ["Godot 4.6", "GDScript", "Game Design", "UNIHACK 2026"],
    links: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/Pixelements"
      }
    ]
  },
  "tetris-matlab": {
    section: "Project",
    meta: "University Project · 2024",
    title: "Tetris in MATLAB",
    overview:
      "A full playable implementation of classic Tetris built in MATLAB using vector-stored sprites, matrix operations, and coordinate geometry.",
    highlights: [
      "Implemented piece rotations, translations, collision detection, line clearing, hold/next piece queues, and progressive level scoring using matrix transforms.",
      "Built an interactive multi-subplot MATLAB GUI with keyboard controls and background audio."
    ],
    stack: ["MATLAB", "Linear Algebra", "GUI Programming"],
    image: {
      webp: "assets/tetris.webp",
      fallback: "assets/Tetris.png",
      alt: "Screenshot of the MATLAB Tetris game showing the game board, Hold and Next piece windows, score, and level",
      width: 1200,
      height: 746,
      caption:
        "In-game MATLAB GUI with live board, Hold/Next previews, and keyboard controls."
    },
    links: [
      {
        label: "View GitHub Repository",
        url: "https://github.com/Kingteena/Tetris"
      }
    ]
  }
};
