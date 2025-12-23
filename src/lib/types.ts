export interface PipelineInput {
  story: string;
  niche: string;
  audience: string;
  selectedTools?: Partial<AgentToolSelection>;
}

export interface AgentToolSelection {
  animation: "runway-gen-3" | "pika-labs" | "luma-dream-machine";
  voice: "elevenlabs" | "playht";
  sound: "stable-audio" | "soundraw" | "pixabay-audio";
  assembler: "ffmpeg" | "runway" | "descript";
}

export interface AgentStep<T = unknown> {
  id: string;
  label: string;
  summary: string;
  durationMs: number;
  details: T;
}

export interface PipelineResult {
  steps: AgentStep[];
  timeline: TimelineMilestone[];
  deliverables: Deliverable[];
  finalNotes: string[];
}

export interface TimelineMilestone {
  label: string;
  offset: string;
  description: string;
}

export interface Deliverable {
  label: string;
  filename: string;
  notes: string;
}
