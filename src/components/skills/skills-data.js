// Skills shown in the 3D chart. One row per group, one bar per skill.
// level: 1 to 5, sets the bar height and its shade.
export const SKILL_GROUPS = [
  {
    key: 'visual',
    skills: [
      { name: 'React', level: 5 },
      { name: 'Three.js', level: 4 },
      { name: 'WebGL', level: 4 },
      { name: 'GLSL', level: 4 },
      { name: 'P5.js', level: 3 },
      { name: 'Framer Motion', level: 4 },
    ],
  },
  {
    key: 'dev',
    skills: [
      { name: 'JavaScript', level: 5 },
      { name: 'TypeScript', level: 4 },
      { name: 'Next.js', level: 4 },
      { name: 'Tailwind CSS', level: 5 },
      { name: 'Node.js', level: 4 },
      { name: 'REST APIs', level: 4 },
      { name: 'Web Components (Lit)', level: 3 },
    ],
  },
  {
    key: 'ai',
    skills: [
      { name: 'LLMs', level: 4 },
      { name: 'Claude Code / Anthropic SDK', level: 3 },
      { name: 'Vercel AI SDK', level: 3 },
      { name: 'Agents (tool calling)', level: 4 },
      { name: 'RAG', level: 4 },
      { name: 'CLI automation', level: 3 },
      { name: 'MCP', level: 3 },
      { name: 'Ollama (local AI)', level: 3 },
    ],
  },
  {
    key: 'science',
    skills: [
      { name: 'Bioinformatics', level: 3 },
      { name: 'Audio processing', level: 3 },
      { name: 'Python', level: 4 },
    ],
  },
  {
    key: 'other',
    skills: [
      { name: 'Cybersecurity', level: 4 },
      { name: 'Networking', level: 3 },
    ],
  },
];
