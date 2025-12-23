import { PipelineInput, PipelineResult, AgentStep, AgentToolSelection } from "./types";

interface AlgorithmPillar {
  title: string;
  focus: string;
  tactics: string[];
}

interface AlgorithmDetails {
  audienceProfile: {
    demographic: string;
    niche: string;
    bingeTriggers: string[];
  };
  channelDirectives: string[];
  pillars: AlgorithmPillar[];
}

interface ScriptScene {
  index: number;
  title: string;
  durationMinutes: number;
  description: string;
  cliffhanger: string;
  timestamp: string;
}

interface ScriptAct {
  title: string;
  summary: string;
  scenes: ScriptScene[];
}

interface ScriptBeat {
  label: string;
  timestamp: string;
  focus: string;
}

interface ScriptDetails {
  hook: string;
  logline: string;
  acts: ScriptAct[];
  structure: {
    durationMinutes: number;
    beats: ScriptBeat[];
  };
  screenplay: string;
}

interface CinematicMotif {
  name: string;
  palette: string[];
  vibe: string;
}

interface DirectedScene extends ScriptScene {
  camera: string;
  visualPrompt: string;
  lighting: string;
  mood: string;
  transitions: string;
}

interface SceneDirectorDetails {
  visualMotifs: CinematicMotif[];
  scenes: DirectedScene[];
  productionNotes: string[];
}

interface AnimationDetails {
  tool: AgentToolSelection["animation"];
  renderProfile: {
    resolution: string;
    aspectRatio: string;
    frameRate: string;
    stylePreset: string;
  };
  sceneBatches: {
    scene: string;
    prompt: string;
    duration: string;
    motionDirectives: string[];
  }[];
  automation: string[];
}

interface VoiceCharacter {
  name: string;
  archetype: string;
  range: string;
  toolVoiceId: string;
}

interface VoiceDetails {
  tool: AgentToolSelection["voice"];
  dialogueBatches: {
    act: string;
    emotionCurve: string;
    processing: string[];
    export: string;
  }[];
  characters: VoiceCharacter[];
  dubbingAutomation: string[];
}

interface SoundStem {
  name: string;
  mood: string;
  usage: string;
}

interface SoundMoment {
  moment: string;
  assets: string[];
}

interface SpottingCue {
  scene: string;
  mood: string;
  sfxBeats: string[];
}

interface SoundDetails {
  tool: AgentToolSelection["sound"];
  stems: SoundStem[];
  soundEffects: SoundMoment[];
  mixNotes: string[];
  spottingSheet: SpottingCue[];
}

interface AssemblerDetails {
  tool: AgentToolSelection["assembler"];
  pipeline: string[];
  ffmpegAutomation: string[];
  voiceMix: {
    character: string;
    chain: string[];
  }[];
  soundIntegration: {
    stem: string;
    placement: string;
    automation: string;
  }[];
  qualityChecks: string[];
}

interface MetadataDetails {
  title: string;
  description: string;
  tags: string[];
  thumbnailPrompt: string;
  shortsMoments: {
    timestamp: string;
    hook: string;
  }[];
  callToAction: string[];
}

const minute = 60 * 1000;

const defaultTools: AgentToolSelection = {
  animation: "runway-gen-3",
  voice: "elevenlabs",
  sound: "stable-audio",
  assembler: "ffmpeg",
};

function sanitizeText(value: string, fallback: string): string {
  return value?.trim().replace(/\s+/g, " ") || fallback;
}

function pickKeyword(text: string): string {
  const tokens = sanitizeText(text, "").split(" ");
  const candidate = tokens.find((word) => /^[A-Z][a-z]+/.test(word));
  return candidate ?? "Hero";
}

function chunkStory(story: string): string[] {
  const clean = sanitizeText(story, "An imaginative story about resilience and curiosity.");
  const sentences = clean.split(/(?<=[.!?])\s+/);
  const chunkCount = Math.max(9, Math.min(15, Math.ceil(clean.length / 180)));
  const chunks: string[] = [];
  for (let i = 0; i < chunkCount; i++) {
    const slice = sentences.slice(i * 2, i * 2 + 2).join(" ");
    chunks.push(slice || sentences[i % sentences.length] || clean);
  }
  return chunks;
}

function createHook(niche: string, audience: string, story: string) {
  const protagonist = pickKeyword(story);
  return `If you think you've seen every ${niche.toLowerCase()} twist, wait until ${protagonist} turns the entire ${audience.toLowerCase()} world upside down in the next five seconds.`;
}

function toTimestamp(minutes: number, seconds: number) {
  const total = minutes * 60 + seconds;
  const mm = String(Math.floor(total / 60)).padStart(2, "0");
  const ss = String(total % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function buildAlgorithmStrategy(input: PipelineInput): AgentStep<AlgorithmDetails> {
  const niche = sanitizeText(input.niche, "AI storytelling");
  const audience = sanitizeText(input.audience, "Gen Z dreamers");
  const story = sanitizeText(input.story, "A curious kid discovers a hidden laboratory that can bend reality.");

  const pillars = [
    {
      title: "Hook Structure",
      focus: createHook(niche, audience, story),
      tactics: [
        "Immediate disruption with a bold, curiosity-inducing question.",
        "Micro-visual of the wildest scene within first 3 seconds.",
        "Promise transformation that directly challenges audience beliefs.",
      ],
    },
    {
      title: "Retention Mapping",
      focus: "Chapter every 90 seconds with rhythmic cliffhangers.",
      tactics: [
        "Scene transitions mirror TikTok pacing while staying coherent.",
        "Interleave emotional highs with visually stunning reveals.",
        "Insert interactive questions every 2 minutes to reset attention.",
      ],
    },
    {
      title: "Emotion Pacing",
      focus: "Ride the wonder → tension → empowerment rollercoaster.",
      tactics: [
        "Use color temperature shifts to signal emotional beats.",
        "Score modulations crescendo before each twist.",
        "Anchor each act with a redemption or awe moment.",
      ],
    },
    {
      title: "Ad Placement Logic",
      focus: "Optimize for 3 mid-roll ads without harming flow.",
      tactics: [
        "Primary mid-roll at 5:40 right after a cliffhanger reveal.",
        "Secondary mid-roll at 9:10 during a reflective beat.",
        "Tertiary mid-roll at 12:55 with a setup for finale montage.",
      ],
    },
  ];

  return {
    id: "algorithm-analyzer",
    label: "YouTube Algorithm Analyzer",
    summary: `Mapped viral levers for ${niche} targeting ${audience}.`,
    durationMs: 0.4 * minute,
    details: {
      audienceProfile: {
        demographic: audience,
        niche,
        bingeTriggers: [
          "Spectacular visuals that feel like premium animation",
          "Relatable hero archetypes with aspirational arcs",
          "Repeatable lore that encourages community theories",
        ],
      },
      channelDirectives: [
        "Upload as episodic series with consistent release windows.",
        "Encourage comment debates about moral choices in each act.",
        "Tease upcoming shorts cutdowns in end screen.",
      ],
      pillars,
    },
  } satisfies AgentStep<AlgorithmDetails>;
}

function buildScriptWriter(input: PipelineInput): AgentStep<ScriptDetails> {
  const niche = sanitizeText(input.niche, "AI storytelling");
  const audience = sanitizeText(input.audience, "Gen Z dreamers");
  const story = sanitizeText(
    input.story,
    "A curious kid named Nova discovers a hidden AI lab that can rewrite memories."
  );

  const protagonist = pickKeyword(story);
  const scenes = chunkStory(story).map((description, index) => {
    const minuteOffset = index * (15 / 12);
    return {
      index: index + 1,
      title: `Scene ${index + 1}: ${description.split(" ").slice(0, 4).join(" ")}`,
      durationMinutes: 1.25,
      description,
      cliffhanger:
        index % 3 === 2
          ? `${protagonist} faces an impossible choice that flips expectations.`
          : `A new visual motif hints at a deeper conspiracy around ${protagonist}.`,
      timestamp: toTimestamp(Math.floor(minuteOffset), Math.round((minuteOffset % 1) * 60)),
    };
  });

  const acts = [
    {
      title: "Act I – Catalyst",
      summary: "Introduce the viral hook, emotional stakes, and immediate challenge.",
      scenes: scenes.slice(0, 4),
    },
    {
      title: "Act II – Escalation",
      summary: "Raise the stakes with moral dilemmas, world-building, and twists.",
      scenes: scenes.slice(4, 8),
    },
    {
      title: "Act III – Payoff",
      summary: "Deliver the cathartic resolution with a viral twist and sequel seeds.",
      scenes: scenes.slice(8, 12),
    },
  ];

  return {
    id: "script-writer",
    label: "Viral Script Writer",
    summary: `Delivered 15-minute screenplay for ${audience} within ${niche}.`,
    durationMs: 0.6 * minute,
    details: {
      hook: createHook(niche, audience, story),
      logline: `${protagonist} has fifteen minutes to harness impossible AI power before it rewrites reality forever.`,
      acts,
      structure: {
        durationMinutes: 15,
        beats: [
          { label: "Hook", timestamp: "00:00", focus: "Instant impossible scenario to earn watch time." },
          { label: "Inciting Incident", timestamp: "03:00", focus: "Reveal hidden opponent guiding the chaos." },
          { label: "Midpoint Twist", timestamp: "07:30", focus: "Ally betrayal collapses the plan." },
          { label: "Emotional Break", timestamp: "10:20", focus: "Protagonist loses core memory and must improvise." },
          { label: "Finale Crescendo", timestamp: "13:45", focus: "Visual spectacle that teases episodic sequel." },
        ],
      },
      screenplay: scenes
        .map(
          (scene) =>
            `${scene.timestamp} — ${scene.title}\n${scene.description}\nCliffhanger: ${scene.cliffhanger}`
        )
        .join("\n\n"),
    },
  } satisfies AgentStep<ScriptDetails>;
}

function buildSceneDirector(scriptStep: ScriptDetails): AgentStep<SceneDirectorDetails> {
  const scenes = scriptStep.acts.flatMap((act) => act.scenes);
  const cinematicMotifs = [
    { name: "Neon Bloom", palette: ["#FF6EC7", "#2E2BFF", "#FFE066"], vibe: "Futuristic wonder" },
    { name: "Solar Flare", palette: ["#FF8743", "#FFC145", "#F4F1BB"], vibe: "Heroic warmth" },
    { name: "Deep Void", palette: ["#0B0B1D", "#1F2041", "#4B3F72"], vibe: "Mystery and tension" },
  ];

  const directedScenes = scenes.map((scene, index) => {
    const motif = cinematicMotifs[index % cinematicMotifs.length];
    return {
      ...scene,
      camera: [
        "Start with dolly-in to capture reaction.",
        "Cut to drone sweep to reveal scale.",
        "Finish with handheld push for intimacy.",
      ][index % 3],
      visualPrompt: `${scene.description} | ${motif.vibe}, cinematic lighting, volumetric fog, 4K render, Unreal Engine aesthetic`,
      lighting: index % 3 === 0 ? "Bioluminescent cyan with rim key light." : index % 3 === 1 ? "Golden-hour bounce fill with specular flares." : "Contrasty magenta/blue cross lighting with particle haze.",
      mood: motif.vibe,
      transitions:
        index % 2 === 0
          ? "Match cut into a contrasting silhouette."
          : "Whip-pan into high-energy montage of supporting cast.",
    };
  });

  return {
    id: "scene-director",
    label: "Scene Director",
    summary: "Converted screenplay into shot-ready scene bible.",
    durationMs: 0.3 * minute,
    details: {
      visualMotifs: cinematicMotifs,
      scenes: directedScenes,
      productionNotes: [
        "Maintain continuity of color arcs across acts.",
        "Leverage depth of field to guide viewer emotion.",
        "Reserve two hero shots for thumbnail capture.",
      ],
    },
  } satisfies AgentStep<SceneDirectorDetails>;
}

function buildAnimationPlan(
  sceneDirectorStep: SceneDirectorDetails,
  tools: AgentToolSelection
): AgentStep<AnimationDetails> {
  const scenes = sceneDirectorStep.scenes;
  return {
    id: "animation-generator",
    label: "Animation Generator",
    summary: `Configured ${tools.animation.replace(/-/g, " ")} for high-fidelity renders across ${scenes.length} scenes.`,
    durationMs: 1.1 * minute,
    details: {
      tool: tools.animation,
      renderProfile: {
        resolution: "3840x2160",
        aspectRatio: "16:9",
        frameRate: "30fps cinematic interpolation",
        stylePreset: "Hyperreal animated realism with stylized lens flares",
      },
      sceneBatches: scenes.map((scene) => ({
        scene: scene.title,
        prompt: scene.visualPrompt,
        duration: `${Math.round(scene.durationMinutes * 60)}s`,
        motionDirectives: [
          "Stabilize hero subject with AI camera lock.",
          "Inject parallax layers for depth.",
          "Blend particle simulations with motion blur.",
        ],
      })),
      automation: [
        "Auto-generate variant renders for thumbnail selection.",
        "Cache hero character rig for cross-scene reuse.",
        "Leverage motion brush for facial performance refinement.",
      ],
    },
  } satisfies AgentStep<AnimationDetails>;
}

function buildVoicePlan(scriptStep: ScriptDetails, tools: AgentToolSelection): AgentStep<VoiceDetails> {
  const characters = [
    {
      name: "Narrator",
      archetype: "Future documentary guide",
      range: "Warm baritone with hint of awe",
      toolVoiceId: "elevenlabs/andromeda-narrator",
    },
    {
      name: pickKeyword(scriptStep.logline),
      archetype: "Fearless prodigy",
      range: "Energetic mezzo-soprano with glitch harmonics",
      toolVoiceId: "elevenlabs/aurora-prodigy",
    },
    {
      name: "AI Mentor",
      archetype: "Soft but omniscient ally",
      range: "Choral layered tenor with subtle whisper doubles",
      toolVoiceId: "elevenlabs/singularity-mentor",
    },
  ];

  return {
    id: "voice-actor",
    label: "Voice Actor AI",
    summary: `Shaped ${characters.length} character voices via ${tools.voice}.`,
    durationMs: 0.5 * minute,
    details: {
      tool: tools.voice,
      dialogueBatches: scriptStep.acts.map((act, index) => ({
        act: act.title,
        emotionCurve: ["Curious awe", "Rising urgency", "Triumphant resonance"][index],
        processing: ["De-ess + breath control", "Spectral denoise + presence boost", "Limiter to -1dB ceiling"],
        export: "24-bit WAV, 48kHz",
      })),
      characters,
      dubbingAutomation: [
        "Align phonemes to animation mouth cues via viseme mapping.",
        "Regenerate lines flagged with low energy metrics.",
        "Blend overlapping dialogue using side-chain compression.",
      ],
    },
  } satisfies AgentStep<VoiceDetails>;
}

function buildSoundPlan(
  sceneDirectorStep: SceneDirectorDetails,
  tools: AgentToolSelection
): AgentStep<SoundDetails> {
  const spottingSheet = sceneDirectorStep.scenes.slice(0, 8).map((scene) => ({
    scene: scene.title,
    mood: scene.mood,
    sfxBeats: [
      `Hit accent on ${scene.cliffhanger.slice(0, 40).toLowerCase()}...`,
      "Layer ambient texture that reinforces visual motif.",
    ],
  }));
  return {
    id: "sound-designer",
    label: "Sound & Music Designer",
    summary: `Layered adaptive score and SFX palette using ${tools.sound}.`,
    durationMs: 0.45 * minute,
    details: {
      tool: tools.sound,
      stems: [
        { name: "Hero Theme", mood: "Ascending synthwave orchestra", usage: "Act reveals & finales" },
        { name: "Tension Undercurrent", mood: "Low frequency pulses + reversed pads", usage: "Mystery sequences" },
        { name: "Emotional Relief", mood: "Acoustic plucks with ambient choir", usage: "Resolution beats" },
      ],
      soundEffects: [
        { moment: "Lab reveal", assets: ["Whoosh riser", "Hologram shimmer", "Heartbeat bass"] },
        { moment: "Twist reveal", assets: ["Glitch impact", "Reverse cymbal", "Low boom"] },
        { moment: "Finale", assets: ["Cinematic braam", "Particle sparkle", "Celestial choir flare"] },
      ],
      mixNotes: [
        "Maintain -14 LUFS integrated loudness for monetization compliance.",
        "Side-chain narration ducking threshold at -18dB to keep dialogue intelligible.",
        "Print stems for future remix into Shorts format.",
      ],
      spottingSheet,
    },
  } satisfies AgentStep<SoundDetails>;
}

function buildAssemblerPlan(
  sceneDirectorStep: SceneDirectorDetails,
  voiceStep: VoiceDetails,
  soundStep: SoundDetails,
  tools: AgentToolSelection
): AgentStep<AssemblerDetails> {
  const sceneCount = sceneDirectorStep.scenes.length;
  return {
    id: "video-assembler",
    label: "Video Assembler",
    summary: `Sequenced ${sceneCount} animated scenes with voice and SFX via ${tools.assembler}.`,
    durationMs: 0.75 * minute,
    details: {
      tool: tools.assembler,
      pipeline: [
        "Ingest AI renders and auto-sync with timecode markers.",
        "Blend voice WAV stems with adaptive music layers.",
        "Apply cinematic LUT + grain overlay + motion retiming.",
      ],
      ffmpegAutomation: [
        "ffmpeg -i scene_%02d.mp4 -i narration.wav -filter_complex \"[1:a]volume=0.95[a1]\" -map 0:v -map [a1] -shortest output_base.mp4",
        "ffmpeg -i output_base.mp4 -filter:v \"eq=contrast=1.08:saturation=1.12\" output_corrected.mp4",
        "ffmpeg -i output_corrected.mp4 -i master_mix.wav -c:v libx264 -preset slow -c:a aac -b:a 320k final_master.mp4",
      ],
      voiceMix: voiceStep.characters.map((character, index) => ({
        character: character.name,
        chain: [
          "RX mouth de-click",
          index === 0 ? "Subtle stereo widener" : "Transient shaper",
          "Bus compression (-2dB GR)",
        ],
      })),
      soundIntegration: soundStep.stems.map((stem) => ({
        stem: stem.name,
        placement: stem.usage,
        automation: "Dynamic EQ carve around dialogue fundamental.",
      })),
      qualityChecks: [
        "Run QC bot to flag frame pacing anomalies.",
        "Generate auto subtitles via whisper + human review pass.",
        "Version bump master files with semantic tagging.",
      ],
    },
  } satisfies AgentStep<AssemblerDetails>;
}

function buildMetadataPlan(input: PipelineInput, scriptStep: ScriptDetails): AgentStep<MetadataDetails> {
  const niche = sanitizeText(input.niche, "AI storytelling");
  const audience = sanitizeText(input.audience, "Gen Z dreamers");
  const protagonist = pickKeyword(scriptStep.logline);

  const tags = [
    "ai animation",
    "viral storytelling",
    "future tech adventures",
    `${niche.toLowerCase()} documentary`,
    `${protagonist.toLowerCase()} arc`,
    "kids safe ai content",
    "4k animated feature",
  ];

  return {
    id: "metadata-generator",
    label: "YouTube Growth Optimizer",
    summary: "Generated metadata suite for launch and repurposing.",
    durationMs: 0.25 * minute,
    details: {
      title: `${protagonist} vs. The Mind Labyrinth | 15-Min Cinematic ${niche}`,
      description: [
        `Witness ${protagonist} race through impossible AI realms in this 15-minute animated epic built for ${audience}.`,
        "✅ 4K Ultra HD | ✅ Fully AI generated visuals, voices & soundtrack | ✅ Family + advertiser friendly",
        "",
        "🚀 Chapters:",
        scriptStep.structure.beats
          .map((beat) => `• ${beat.timestamp} — ${beat.label}: ${beat.focus}`)
          .join("\n"),
        "",
        "🎧 Audio by Stable Audio • 🎙️ Voices via ElevenLabs • 🎨 Animation with Runway Gen-3",
        "",
        "👇 Watch the Shorts remix dropping tomorrow & tell us your favorite twist!",
      ].join("\n"),
      tags,
      thumbnailPrompt:
        "Ultra-realistic animated superhero holding children in firelight, emotional faces, cinematic lighting, bold colors, dramatic sky, high contrast, YouTube thumbnail, 16:9, ultra sharp",
      shortsMoments: [
        { timestamp: "00:45", hook: "When the AI lab wakes up for the first time." },
        { timestamp: "06:30", hook: "The betrayal that flips the entire mission." },
        { timestamp: "12:40", hook: "Finale shot that's built to go viral on Shorts." },
      ],
      callToAction: [
        "Pin comment with poll about the finale choice.",
        "Cross-post thumbnail variants to community tab for CTR testing.",
        "Schedule Shorts release cadence: T+1, T+3, T+5 days.",
      ],
    },
  } satisfies AgentStep<MetadataDetails>;
}

function calculateTimeline(steps: AgentStep[]): PipelineResult["timeline"] {
  let elapsed = 0;
  return steps.map((step) => {
    const label = step.label;
    const offset = `${Math.round(elapsed / 1000)}s`;
    const description = step.summary;
    elapsed += step.durationMs;
    return { label, offset, description };
  });
}

export function runPipeline(input: PipelineInput): PipelineResult {
  const tools = { ...defaultTools, ...input.selectedTools };
  const algorithmStep = buildAlgorithmStrategy(input);
  const scriptStep = buildScriptWriter(input);
  const sceneDirectorStep = buildSceneDirector(scriptStep.details);
  const animationStep = buildAnimationPlan(sceneDirectorStep.details, tools);
  const voiceStep = buildVoicePlan(scriptStep.details, tools);
  const soundStep = buildSoundPlan(sceneDirectorStep.details, tools);
  const assemblerStep = buildAssemblerPlan(sceneDirectorStep.details, voiceStep.details, soundStep.details, tools);
  const metadataStep = buildMetadataPlan(input, scriptStep.details);

  const steps: AgentStep[] = [
    algorithmStep,
    scriptStep,
    sceneDirectorStep,
    animationStep,
    voiceStep,
    soundStep,
    assemblerStep,
    metadataStep,
  ];

  return {
    steps,
    timeline: calculateTimeline(steps),
    deliverables: [
      { label: "Master Video", filename: "final_master.mp4", notes: "15-min 4K export, -14 LUFS, ready for YouTube." },
      {
        label: "Audio Stems",
        filename: "stems/{dialogue,music,sfx}.wav",
        notes: "Separate mixes for localized versions & Shorts remixes.",
      },
      { label: "Project Archive", filename: "project_archive.zip", notes: "Includes scene prompts, scripts, LUTs." },
      { label: "Metadata Pack", filename: "youtube_metadata.json", notes: "Title, description, tags, timestamps." },
      { label: "Thumbnail Prompt", filename: "thumbnail_prompt.txt", notes: "Ready for Runway or Midjourney generation." },
    ],
    finalNotes: [
      "Total pipeline runtime estimated at 6.0 minutes on GPU-backed workers.",
      "All assets generated with monetization-safe libraries and licenses documented.",
      "Ready to trigger auto-upload workflow via Vercel cron or LangGraph scheduler.",
    ],
  };
}
