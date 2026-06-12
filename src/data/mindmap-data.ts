import { Node, Edge, MarkerType } from 'reactflow';
import { MindMapNodeData, NodeDetail } from '../types';

/* =============================================
   Color Palette
   ============================================= */
const COLORS = {
  root: { bg: '#00f0ff', text: '#0a0a0f', glow: '#00f0ff' },
  branch1: { bg: '#a855f7', text: '#ffffff', glow: '#a855f7' }, // Software — Purple
  branch2: { bg: '#06b6d4', text: '#ffffff', glow: '#06b6d4' }, // Hardware — Cyan
  branch3: { bg: '#10b981', text: '#ffffff', glow: '#10b981' }, // DevOps — Green
  branch4: { bg: '#f59e0b', text: '#0a0a0f', glow: '#f59e0b' }, // Projects — Amber
  child: { bg: '#1a1a2e', text: '#e2e8f0', glow: '#00f0ff' },
};

/* =============================================
   Node Details (for the info panel)
   ============================================= */
const rootDetail: NodeDetail = {
  title: 'Phạm Đình Bình',
  subtitle: 'Product Development & Production Engineer',
  description:
    'A versatile engineer bridging software engineering, industrial automation, and infrastructure. Passionate about building end-to-end solutions — from PCB-level electronics to distributed microservices — and applying engineering rigour to every layer of the stack.',
  technologies: ['Clean Architecture', '.NET', 'React', 'IoT', 'DevOps'],
  highlights: [
    '7+ years bridging software & industrial automation',
    'End-to-end product development ownership',
    'Self-taught polyglot engineer',
  ],
};

const softwareDetail: NodeDetail = {
  title: 'Software Engineering',
  subtitle: 'Full-stack & Enterprise Systems',
  description:
    'Designing and building scalable, maintainable software systems using modern architecture patterns. Strong focus on clean architecture, microservices decomposition, and type-safe full-stack development.',
  technologies: ['.NET 8/9/10', 'C#', 'NestJS', 'Node.js', 'JWT', 'React', 'Nx', 'Blazor'],
  highlights: [
    'Microservices with JWT-authenticated API gateways',
    'Clean Architecture + CQRS pattern adoption',
    'Monorepo orchestration with Nx workspace',
  ],
};

const backendDetail: NodeDetail = {
  title: 'Backend Engineering',
  subtitle: 'APIs, Services & Data',
  description:
    'Experienced in building production-grade backends with .NET (Core 8/9/10) and Node.js (NestJS). Focus on Domain-Driven Design, RESTful APIs, message queues, and relational database optimization.',
  technologies: ['.NET 8/9/10', 'NestJS', 'Node.js', 'Entity Framework', 'SignalR', 'SQL Server', 'PostgreSQL'],
  highlights: [
    'JWT & OAuth2 authentication pipelines',
    'Real-time communication via SignalR',
    'Message-driven architecture with RabbitMQ',
  ],
};

const frontendDetail: NodeDetail = {
  title: 'Frontend & Monorepo',
  subtitle: 'Modern Web UIs & Workspace Management',
  description:
    'Building responsive, type-safe frontends with React and managing large-scale codebases with Nx monorepo tooling. Also experienced with Blazor Server for .NET-integrated web applications.',
  technologies: ['React', 'Next.js', 'TypeScript', 'Nx Workspace', 'Blazor Server', 'Tailwind CSS', 'Zustand'],
  highlights: [
    'Type-safe full-stack with React + TypeScript',
    'Monorepo architecture with Nx for code sharing',
    'Blazor Server for .NET-centric teams',
  ],
};

const enterpriseDetail: NodeDetail = {
  title: 'Enterprise Architecture',
  subtitle: 'Scalable Systems Design',
  description:
    'Structuring complex systems using proven architectural patterns. Expertise in microservices decomposition, JWT-based authentication flows, Clean Architecture layering, and domain-driven design principles.',
  technologies: ['Microservices', 'Clean Architecture', 'DDD', 'CQRS', 'JWT', 'OAuth2', 'API Gateway'],
  highlights: [
    'Microservices decomposition strategies',
    'Clean Architecture implementation in .NET',
    'Stateless JWT authentication for distributed systems',
  ],
};

const hardwareDetail: NodeDetail = {
  title: 'Hardware & Automation',
  subtitle: 'Industrial Control & Electronics',
  description:
    'Deep experience in industrial automation systems — from Fanuc CNC programming and PMC ladder logic to embedded electronics and PCB design. Bridging the gap between software and physical machinery.',
  technologies: ['Fanuc CNC', 'PMC Ladder', 'PLC', 'PCB Design', 'Embedded C', 'IoT'],
  highlights: [
    'Fanuc system programming & maintenance',
    'PCB design for industrial control modules',
    'PLC programming for automated production lines',
  ],
};

const industrialControlDetail: NodeDetail = {
  title: 'Industrial Control',
  subtitle: 'Fanuc, CNC & PMC Systems',
  description:
    'Specialized in Fanuc CNC controller programming, PMC (Programmable Machine Control) ladder logic design, and troubleshooting complex industrial automation workflows in manufacturing environments.',
  technologies: ['Fanuc CNC', 'PMC Ladder Logic', 'Servo Drives', 'Spindle Control', 'Macro B'],
  highlights: [
    'Fanuc 0i/30i series controller programming',
    'PMC ladder logic for machine automation',
    'CNC macro B programming for custom cycles',
  ],
};

const electronicsDetail: NodeDetail = {
  title: 'Electronics',
  subtitle: 'PCB, Embedded & PLC',
  description:
    'Designing and prototyping electronic circuits for industrial and consumer applications. Proficient in PCB layout, embedded programming (C/C++), and PLC-based control systems.',
  technologies: ['Altium Designer', 'KiCad', 'Embedded C/C++', 'STM32', 'Arduino', 'PLC', 'Modbus'],
  highlights: [
    'Multi-layer PCB design for industrial sensors',
    'STM32 firmware development',
    'PLC-based control system integration',
  ],
};

const systemsIntegrationDetail: NodeDetail = {
  title: 'Systems Integration',
  subtitle: 'RFID & Automated Tracking',
  description:
    'Integrating hardware components into cohesive automated systems. Special focus on RFID-based tracking solutions for production line monitoring, inventory management, and quality assurance workflows.',
  technologies: ['RFID', 'UHF Readers', 'Middleware', 'SCADA', 'OPC UA', 'MQTT'],
  highlights: [
    'RFID automated production tracking systems',
    'Real-time inventory monitoring dashboards',
    'SCADA integration for manufacturing KPIs',
  ],
};

const devopsDetail: NodeDetail = {
  title: 'Infrastructure & DevOps',
  subtitle: 'Servers, Containers & Security',
  description:
    'Managing and automating server infrastructure with a focus on reliability, security, and observability. Expertise in containerization, reverse proxying, and cloud security for self-hosted environments.',
  technologies: ['Ubuntu Server', 'Docker Compose', 'Nginx', 'Cloudflare', 'IIS', 'SQLite'],
  highlights: [
    'Self-hosted infrastructure with Docker Compose',
    'Industrial DHCPv4 with SQLite backend',
    'Cloudflare Zero Trust & Access policies',
  ],
};

const serverManagementDetail: NodeDetail = {
  title: 'Server Management',
  subtitle: 'Ubuntu, IIS & Windows Services',
  description:
    'Administering Linux and Windows server environments, managing web servers (IIS, Nginx), Windows Services, scheduled tasks, and performance monitoring for production-grade deployments.',
  technologies: ['Ubuntu Server', 'IIS', 'Nginx', 'Windows Services', 'PowerShell', 'Bash'],
  highlights: [
    'Hybrid Linux/Windows server administration',
    'IIS web farm configuration & optimization',
    'Automated backup & monitoring pipelines',
  ],
};

const containerizationDetail: NodeDetail = {
  title: 'Containerization & Networking',
  subtitle: 'Docker, Proxy & Industrial DHCP',
  description:
    'Orchestrating containerized applications with Docker Compose, managing reverse proxy configurations (Nginx, Traefik), and implementing specialized network solutions including an industrial DHCPv4 server with SQLite for asset tracking.',
  technologies: ['Docker Compose', 'Nginx', 'Traefik', 'Reverse Proxy', 'DHCPv4', 'SQLite', 'Networking'],
  highlights: [
    'Multi-service Docker Compose deployments',
    'Reverse proxy with automatic SSL (LetsEncrypt)',
    'Custom industrial DHCPv4 with SQLite persistence',
  ],
};

const cloudSecurityDetail: NodeDetail = {
  title: 'Cloud & Security',
  subtitle: 'Cloudflare, Domain & Access Control',
  description:
    'Securing public-facing services with Cloudflare Access (Zero Trust), managing domain routing, DNS, and implementing security best practices for both cloud and self-hosted infrastructure.',
  technologies: ['Cloudflare Access', 'Cloudflare Tunnel', 'DNS', 'Zero Trust', 'LetsEncrypt', 'WAF'],
  highlights: [
    'Zero Trust application access via Cloudflare',
    'Domain routing & DNS management',
    'Automated SSL certificate renewal',
  ],
};

const projectsDetail: NodeDetail = {
  title: 'Projects & Life',
  subtitle: 'Homelab, Learning & Smart Home',
  description:
    'Beyond professional work, building a comprehensive homelab ecosystem for media automation, continuous self-education in multiple languages, and a solar-powered smart home setup — engineering life itself.',
  technologies: ['Jellyfin', 'Radarr', 'Sonarr', 'Home Assistant', 'ESP32', 'Solar'],
  highlights: [
    'Fully automated media pipeline (arr stack)',
    'Self-study: English, Japanese, technical writing',
    'Solar-powered smart home with ESP32 sensors',
  ],
};

const homelabDetail: NodeDetail = {
  title: 'Homelab & Media Management',
  subtitle: 'Automated Media Pipeline',
  description:
    'A fully automated media management pipeline using the *arr stack (Radarr, Sonarr) with Jellyfin for streaming. Integrated with download clients, indexers, and notification systems for a hands-off media experience.',
  technologies: ['Jellyfin', 'Radarr', 'Sonarr', 'Prowlarr', 'qBittorrent', 'Plex', 'Docker'],
  highlights: [
    'Fully automated media request-to-stream pipeline',
    'Hardlink-based file management for seeding',
    'Multi-user Jellyfin with hardware transcoding',
  ],
};

const languageDetail: NodeDetail = {
  title: 'Language Self-Study',
  subtitle: 'Continuous Learning Journey',
  description:
    'A disciplined self-learner committed to continuous improvement. Currently studying English and Japanese through structured daily practice, Anki SRS, immersion, and active output.',
  technologies: ['Anki', 'SRS', 'Immersion', 'Shadowing', 'Mining', 'Grammar Study'],
  highlights: [
    'Daily Anki reviews (500+ cards studied/month)',
    'Active journaling & output practice',
    'JLPT-targeted Japanese study roadmap',
  ],
};

const smartHomeDetail: NodeDetail = {
  title: 'Smart Home Setup',
  subtitle: 'Solar Lighting & Smart Utilities',
  description:
    'Designing and implementing a smart home ecosystem focused on energy efficiency. Solar-powered outdoor lighting, ESP32-based sensor networks, and automated utility management for a modern, sustainable home.',
  technologies: ['ESP32', 'Home Assistant', 'MQTT', 'Solar Panel', 'LiFePO4', 'LED', 'Automation'],
  highlights: [
    'Solar-powered garden lighting automation',
    'ESP32 sensor network with MQTT telemetry',
    'Home Assistant dashboards for energy monitoring',
  ],
};

/* =============================================
   Node Definitions with Positions
   ============================================= */

// Layout constants
const CENTER = { x: 0, y: 0 };
const BRANCH_RADIUS = 240;
const CHILD_RADIUS = 400;
const CHILD_OFFSET = 28; // degrees offset from branch angle

const branchAngles = [
  0, // not used
  -135, // Branch 1: top-left
  -45,  // Branch 2: top-right
  45,   // Branch 3: bottom-right
  135,  // Branch 4: bottom-left
];

function polar(angleDeg: number, radius: number): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.round(radius * Math.cos(rad)),
    y: Math.round(radius * Math.sin(rad)),
  };
}

// ─── Root ────────────────────────────────────
const rootNode: Node<MindMapNodeData> = {
  id: 'root',
  type: 'customNode',
  position: CENTER,
  data: {
    id: 'root',
    type: 'root',
    label: 'Phạm Đình Bình',
    subtitle: 'Product Development & Production Engineer',
    detail: rootDetail,
    color: COLORS.root.bg,
    glowColor: COLORS.root.glow,
    branchId: 0,
    depth: 0,
    staggerIndex: 0,
  },
};

// ─── Branch 1: Software Engineering ──────────
const b1Pos = polar(branchAngles[1], BRANCH_RADIUS);
const b1: Node<MindMapNodeData> = {
  id: 'b1',
  type: 'customNode',
  position: b1Pos,
  data: {
    id: 'b1',
    type: 'branch',
    label: 'Software Engineering',
    detail: softwareDetail,
    color: COLORS.branch1.bg,
    glowColor: COLORS.branch1.glow,
    branchId: 1,
    depth: 1,
    staggerIndex: 1,
  },
};

const b1c1Pos = polar(branchAngles[1] - CHILD_OFFSET, CHILD_RADIUS);
const b1c1: Node<MindMapNodeData> = {
  id: 'b1c1',
  type: 'customNode',
  position: b1c1Pos,
  data: {
    id: 'b1c1',
    type: 'child',
    label: 'Enterprise Architecture',
    detail: enterpriseDetail,
    color: COLORS.branch1.bg,
    glowColor: COLORS.branch1.glow,
    branchId: 1,
    depth: 2,
    staggerIndex: 2,
  },
};

const b1c2Pos = polar(branchAngles[1], CHILD_RADIUS);
const b1c2: Node<MindMapNodeData> = {
  id: 'b1c2',
  type: 'customNode',
  position: b1c2Pos,
  data: {
    id: 'b1c2',
    type: 'child',
    label: 'Backend',
    subtitle: '.NET, NestJS, C#, Node.js',
    detail: backendDetail,
    color: COLORS.branch1.bg,
    glowColor: COLORS.branch1.glow,
    branchId: 1,
    depth: 2,
    staggerIndex: 3,
  },
};

const b1c3Pos = polar(branchAngles[1] + CHILD_OFFSET, CHILD_RADIUS);
const b1c3: Node<MindMapNodeData> = {
  id: 'b1c3',
  type: 'customNode',
  position: b1c3Pos,
  data: {
    id: 'b1c3',
    type: 'child',
    label: 'Frontend & Monorepo',
    subtitle: 'React, Nx, Blazor',
    detail: frontendDetail,
    color: COLORS.branch1.bg,
    glowColor: COLORS.branch1.glow,
    branchId: 1,
    depth: 2,
    staggerIndex: 4,
  },
};

// ─── Branch 2: Hardware & Automation ──────────
const b2Pos = polar(branchAngles[2], BRANCH_RADIUS);
const b2: Node<MindMapNodeData> = {
  id: 'b2',
  type: 'customNode',
  position: b2Pos,
  data: {
    id: 'b2',
    type: 'branch',
    label: 'Hardware & Automation',
    detail: hardwareDetail,
    color: COLORS.branch2.bg,
    glowColor: COLORS.branch2.glow,
    branchId: 2,
    depth: 1,
    staggerIndex: 5,
  },
};

const b2c1Pos = polar(branchAngles[2] - CHILD_OFFSET, CHILD_RADIUS);
const b2c1: Node<MindMapNodeData> = {
  id: 'b2c1',
  type: 'customNode',
  position: b2c1Pos,
  data: {
    id: 'b2c1',
    type: 'child',
    label: 'Industrial Control',
    subtitle: 'Fanuc, PMC, CNC',
    detail: industrialControlDetail,
    color: COLORS.branch2.bg,
    glowColor: COLORS.branch2.glow,
    branchId: 2,
    depth: 2,
    staggerIndex: 6,
  },
};

const b2c2Pos = polar(branchAngles[2], CHILD_RADIUS);
const b2c2: Node<MindMapNodeData> = {
  id: 'b2c2',
  type: 'customNode',
  position: b2c2Pos,
  data: {
    id: 'b2c2',
    type: 'child',
    label: 'Electronics',
    subtitle: 'PCB Design, Embedded, PLC',
    detail: electronicsDetail,
    color: COLORS.branch2.bg,
    glowColor: COLORS.branch2.glow,
    branchId: 2,
    depth: 2,
    staggerIndex: 7,
  },
};

const b2c3Pos = polar(branchAngles[2] + CHILD_OFFSET, CHILD_RADIUS);
const b2c3: Node<MindMapNodeData> = {
  id: 'b2c3',
  type: 'customNode',
  position: b2c3Pos,
  data: {
    id: 'b2c3',
    type: 'child',
    label: 'Systems Integration',
    subtitle: 'RFID Tracking Systems',
    detail: systemsIntegrationDetail,
    color: COLORS.branch2.bg,
    glowColor: COLORS.branch2.glow,
    branchId: 2,
    depth: 2,
    staggerIndex: 8,
  },
};

// ─── Branch 3: Infrastructure & DevOps ────────
const b3Pos = polar(branchAngles[3], BRANCH_RADIUS);
const b3: Node<MindMapNodeData> = {
  id: 'b3',
  type: 'customNode',
  position: b3Pos,
  data: {
    id: 'b3',
    type: 'branch',
    label: 'Infrastructure & DevOps',
    detail: devopsDetail,
    color: COLORS.branch3.bg,
    glowColor: COLORS.branch3.glow,
    branchId: 3,
    depth: 1,
    staggerIndex: 9,
  },
};

const b3c1Pos = polar(branchAngles[3] - CHILD_OFFSET, CHILD_RADIUS);
const b3c1: Node<MindMapNodeData> = {
  id: 'b3c1',
  type: 'customNode',
  position: b3c1Pos,
  data: {
    id: 'b3c1',
    type: 'child',
    label: 'Server Management',
    subtitle: 'Ubuntu, IIS, Windows Services',
    detail: serverManagementDetail,
    color: COLORS.branch3.bg,
    glowColor: COLORS.branch3.glow,
    branchId: 3,
    depth: 2,
    staggerIndex: 10,
  },
};

const b3c2Pos = polar(branchAngles[3], CHILD_RADIUS);
const b3c2: Node<MindMapNodeData> = {
  id: 'b3c2',
  type: 'customNode',
  position: b3c2Pos,
  data: {
    id: 'b3c2',
    type: 'child',
    label: 'Containerization & Networking',
    subtitle: 'Docker, Proxy, DHCPv4',
    detail: containerizationDetail,
    color: COLORS.branch3.bg,
    glowColor: COLORS.branch3.glow,
    branchId: 3,
    depth: 2,
    staggerIndex: 11,
  },
};

const b3c3Pos = polar(branchAngles[3] + CHILD_OFFSET, CHILD_RADIUS);
const b3c3: Node<MindMapNodeData> = {
  id: 'b3c3',
  type: 'customNode',
  position: b3c3Pos,
  data: {
    id: 'b3c3',
    type: 'child',
    label: 'Cloud & Security',
    subtitle: 'Cloudflare Access, Routing',
    detail: cloudSecurityDetail,
    color: COLORS.branch3.bg,
    glowColor: COLORS.branch3.glow,
    branchId: 3,
    depth: 2,
    staggerIndex: 12,
  },
};

// ─── Branch 4: Projects & Life ────────────────
const b4Pos = polar(branchAngles[4], BRANCH_RADIUS);
const b4: Node<MindMapNodeData> = {
  id: 'b4',
  type: 'customNode',
  position: b4Pos,
  data: {
    id: 'b4',
    type: 'branch',
    label: 'Projects & Life',
    detail: projectsDetail,
    color: COLORS.branch4.bg,
    glowColor: COLORS.branch4.glow,
    branchId: 4,
    depth: 1,
    staggerIndex: 13,
  },
};

const b4c1Pos = polar(branchAngles[4] - CHILD_OFFSET, CHILD_RADIUS);
const b4c1: Node<MindMapNodeData> = {
  id: 'b4c1',
  type: 'customNode',
  position: b4c1Pos,
  data: {
    id: 'b4c1',
    type: 'child',
    label: 'Homelab & Media',
    subtitle: 'Jellyfin, *arr Stack',
    detail: homelabDetail,
    color: COLORS.branch4.bg,
    glowColor: COLORS.branch4.glow,
    branchId: 4,
    depth: 2,
    staggerIndex: 14,
  },
};

const b4c2Pos = polar(branchAngles[4], CHILD_RADIUS);
const b4c2: Node<MindMapNodeData> = {
  id: 'b4c2',
  type: 'customNode',
  position: b4c2Pos,
  data: {
    id: 'b4c2',
    type: 'child',
    label: 'Language Self-Study',
    subtitle: 'English, Japanese & Beyond',
    detail: languageDetail,
    color: COLORS.branch4.bg,
    glowColor: COLORS.branch4.glow,
    branchId: 4,
    depth: 2,
    staggerIndex: 15,
  },
};

const b4c3Pos = polar(branchAngles[4] + CHILD_OFFSET, CHILD_RADIUS);
const b4c3: Node<MindMapNodeData> = {
  id: 'b4c3',
  type: 'customNode',
  position: b4c3Pos,
  data: {
    id: 'b4c3',
    type: 'child',
    label: 'Smart Home Setup',
    subtitle: 'Solar, Lighting, Utilities',
    detail: smartHomeDetail,
    color: COLORS.branch4.bg,
    glowColor: COLORS.branch4.glow,
    branchId: 4,
    depth: 2,
    staggerIndex: 16,
  },
};

/* =============================================
   All Nodes
   ============================================= */
export const allNodes: Node<MindMapNodeData>[] = [
  rootNode,
  b1, b1c1, b1c2, b1c3,
  b2, b2c1, b2c2, b2c3,
  b3, b3c1, b3c2, b3c3,
  b4, b4c1, b4c2, b4c3,
];

/* =============================================
   Edge Definitions
   ============================================= */
function makeEdge(
  id: string,
  source: string,
  target: string,
  color: string,
  animated = false,
): Edge {
  return {
    id,
    source,
    target,
    type: 'smoothstep',
    animated,
    style: {
      stroke: color,
      strokeWidth: 2.5,
      opacity: 0.55,
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color,
      width: 18,
      height: 18,
    },
  };
}

export const allEdges: Edge[] = [
  // Root → Branches
  makeEdge('e-root-b1', 'root', 'b1', COLORS.branch1.bg),
  makeEdge('e-root-b2', 'root', 'b2', COLORS.branch2.bg),
  makeEdge('e-root-b3', 'root', 'b3', COLORS.branch3.bg),
  makeEdge('e-root-b4', 'root', 'b4', COLORS.branch4.bg),

  // Branch 1 → Children
  makeEdge('e-b1-c1', 'b1', 'b1c1', COLORS.branch1.bg),
  makeEdge('e-b1-c2', 'b1', 'b1c2', COLORS.branch1.bg),
  makeEdge('e-b1-c3', 'b1', 'b1c3', COLORS.branch1.bg),

  // Branch 2 → Children
  makeEdge('e-b2-c1', 'b2', 'b2c1', COLORS.branch2.bg),
  makeEdge('e-b2-c2', 'b2', 'b2c2', COLORS.branch2.bg),
  makeEdge('e-b2-c3', 'b2', 'b2c3', COLORS.branch2.bg),

  // Branch 3 → Children
  makeEdge('e-b3-c1', 'b3', 'b3c1', COLORS.branch3.bg),
  makeEdge('e-b3-c2', 'b3', 'b3c2', COLORS.branch3.bg),
  makeEdge('e-b3-c3', 'b3', 'b3c3', COLORS.branch3.bg),

  // Branch 4 → Children
  makeEdge('e-b4-c1', 'b4', 'b4c1', COLORS.branch4.bg),
  makeEdge('e-b4-c2', 'b4', 'b4c2', COLORS.branch4.bg),
  makeEdge('e-b4-c3', 'b4', 'b4c3', COLORS.branch4.bg),
];

/* =============================================
   Helper: get node ancestors for hover dimming
   ============================================= */
export function getNodeBranchId(nodeId: string): number {
  const node = allNodes.find((n) => n.id === nodeId);
  return node?.data.branchId ?? 0;
}
