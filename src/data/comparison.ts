export type Locale = "es" | "en";

export type LocalizedText = Record<Locale, string>;

export type Tool = {
  id: string;
  name: string;
  color: string;
  legendLanguage: LocalizedText;
  headerLanguage: LocalizedText;
  stars: string;
};

export type CellKind = "text" | "yes" | "partial" | "no" | "tag";
export type CellTone = "default" | "highlight" | "warning" | "danger" | "success";

export type ComparisonCell = {
  kind: CellKind;
  tone?: CellTone;
  value: LocalizedText;
};

export type FeatureRow = {
  feature: LocalizedText;
  description?: LocalizedText;
  cells: ComparisonCell[];
};

export type Category = {
  id: string;
  label: LocalizedText;
  rows: FeatureRow[];
};

export type SummaryCard = {
  toolId: string;
  badge: LocalizedText;
  description: LocalizedText;
};

export const pageCopy = {
  eyebrow: {
    es: "Comparacion Tecnica · Marzo 2026",
    en: "Technical Comparison · March 2026",
  },
  title: {
    es: "El Ecosistema *Claw",
    en: "The *Claw Ecosystem",
  },
  subtitle: {
    es: "Comparacion exhaustiva de 9 frameworks de agentes de IA personal: mensajeria, memoria, herramientas del sistema, seguridad y recursos de hardware.",
    en: "Comprehensive comparison of 9 personal AI agent frameworks: messaging, memory, system tools, security, and hardware requirements.",
  },
  tableCaption: {
    es: "Tabla comparativa del ecosistema Claw.",
    en: "Comparison table for the Claw ecosystem.",
  },
  featureColumn: {
    es: "Caracteristica / Categoria",
    en: "Feature / Category",
  },
  footerLine: {
    es: "Datos compilados de fuentes publicas · Marzo 2026 · Verificar repositorios oficiales para cambios recientes",
    en: "Data compiled from public sources · March 2026 · Verify official repositories for recent changes",
  },
  footerLegend: {
    es: "Si = Soportado | Parcial = Experimental o limitado | No = No soportado",
    en: "Yes = Supported | Partial = Experimental or limited | No = Not supported",
  },
  filterTitle: {
    es: "Filtrar frameworks",
    en: "Filter frameworks",
  },
  filterDescription: {
    es: "Todos estan seleccionados por defecto. Quita los que no quieras ver.",
    en: "All frameworks are selected by default. Remove any you do not want to see.",
  },
  filterSelectAll: {
    es: "Seleccionar todos",
    en: "Select all",
  },
  filterClearAll: {
    es: "Limpiar",
    en: "Clear",
  },
  filterReset: {
    es: "Restaurar",
    en: "Reset",
  },
  madeBy: {
    es: "Hecho por",
    en: "Made by",
  },
} satisfies Record<string, LocalizedText>;

export const tools: Tool[] = [
  {
    id: "openclaw",
    name: "OpenClaw",
    color: "#d95a20",
    legendLanguage: { es: "TypeScript", en: "TypeScript" },
    headerLanguage: { es: "TypeScript / Node.js", en: "TypeScript / Node.js" },
    stars: "186K+",
  },
  {
    id: "zeroclaw",
    name: "ZeroClaw",
    color: "#1a8a4a",
    legendLanguage: { es: "Rust", en: "Rust" },
    headerLanguage: { es: "Rust", en: "Rust" },
    stars: "16K",
  },
  {
    id: "picoclaw",
    name: "PicoClaw",
    color: "#0077a8",
    legendLanguage: { es: "Go", en: "Go" },
    headerLanguage: { es: "Go", en: "Go" },
    stars: "17K",
  },
  {
    id: "nanoclaw",
    name: "NanoClaw",
    color: "#7c3aed",
    legendLanguage: { es: "TypeScript", en: "TypeScript" },
    headerLanguage: { es: "TypeScript ~700 lineas", en: "TypeScript ~700 lines" },
    stars: "10K",
  },
  {
    id: "nanobot",
    name: "Nanobot",
    color: "#b07d00",
    legendLanguage: { es: "Python", en: "Python" },
    headerLanguage: { es: "Python ~4K lineas", en: "Python ~4K lines" },
    stars: "26.8K",
  },
  {
    id: "ironclaw",
    name: "IronClaw",
    color: "#c0392b",
    legendLanguage: { es: "Rust", en: "Rust" },
    headerLanguage: { es: "Rust", en: "Rust" },
    stars: "2.7K",
  },
  {
    id: "tinyclaw",
    name: "TinyClaw",
    color: "#c2185b",
    legendLanguage: { es: "Multi", en: "Multi" },
    headerLanguage: { es: "Multi-lang", en: "Multi-lang" },
    stars: "Hosted",
  },
  {
    id: "nullclaw",
    name: "NullClaw",
    color: "#00838f",
    legendLanguage: { es: "Zig", en: "Zig" },
    headerLanguage: { es: "Zig", en: "Zig" },
    stars: "2.6K",
  },
  {
    id: "mimiclaw",
    name: "MimiClaw",
    color: "#5a7a00",
    legendLanguage: { es: "C", en: "C" },
    headerLanguage: { es: "C (bare metal)", en: "C (bare metal)" },
    stars: "2.8K",
  },
];

const text = (es: string, en = es): ComparisonCell => ({
  kind: "text",
  value: { es, en },
});

const toneText = (
  tone: CellTone,
  es: string,
  en = es,
): ComparisonCell => ({
  kind: "text",
  tone,
  value: { es, en },
});

const yes = (es?: string, en?: string): ComparisonCell => ({
  kind: "yes",
  tone: "success",
  value: {
    es: es ?? "Si",
    en: en ?? (es ?? "Yes"),
  },
});

const partial = (es: string, en = es): ComparisonCell => ({
  kind: "partial",
  tone: "warning",
  value: { es, en },
});

const no = (es = "No", en = es): ComparisonCell => ({
  kind: "no",
  value: { es, en },
});

const tag = (tone: CellTone, es: string, en = es): ComparisonCell => ({
  kind: "tag",
  tone,
  value: { es, en },
});

export const categories: Category[] = [
  {
    id: "general",
    label: {
      es: "Informacion General",
      en: "General Information",
    },
    rows: [
      {
        feature: {
          es: "Proposito principal",
          en: "Primary purpose",
        },
        cells: [
          text("Asistente personal completo 24/7", "Complete 24/7 personal assistant"),
          text("Reimplementacion eficiente y segura", "Efficient and safe reimplementation"),
          text("Agente en hardware embebido ($10 boards)", "Agent on embedded hardware ($10 boards)"),
          text("Seguridad via contenedores", "Container-based security"),
          text("Legibilidad / aprendizaje", "Readability / learning"),
          text("Seguridad maxima (TEE + WASM)", "Maximum security (TEE + WASM)"),
          text("Orquestacion multi-agente", "Multi-agent orchestration"),
          text("Binario minimo absoluto", "Absolute minimum binary"),
          text("Agente en microcontrolador $5", "Agent on $5 microcontroller"),
        ],
      },
      {
        feature: {
          es: "Lineas de codigo",
          en: "Lines of code",
        },
        description: {
          es: "tamano del codebase",
          en: "codebase size",
        },
        cells: [
          toneText("danger", "~430,000"),
          text("~20,000 (Rust)"),
          toneText("highlight", "~8,000"),
          toneText("highlight", "~700"),
          text("~4,000"),
          text("~25,000"),
          text("N/D", "N/A"),
          toneText("highlight", "~5,000"),
          toneText("highlight", "~25,000 (~25KB app)"),
        ],
      },
      {
        feature: {
          es: "Licencia",
          en: "License",
        },
        cells: [
          tag("success", "MIT"),
          tag("success", "MIT"),
          tag("success", "Open Source"),
          tag("success", "MIT"),
          tag("success", "MIT"),
          tag("success", "Open Source"),
          tag("warning", "Hosted $29.99/mo"),
          tag("success", "Open Source"),
          tag("success", "Open Source"),
        ],
      },
      {
        feature: {
          es: "Autodescripcion",
          en: "Self description",
        },
        cells: [
          text('"Agent runtime + message router"'),
          text('"OpenClaw, reescrito en Rust"', '"OpenClaw, rewritten in Rust"'),
          text('"AI en hardware de $10"', '"AI on $10 hardware"'),
          text('"OpenClaw con seguridad real"', '"OpenClaw with real security"'),
          text('"OpenClaw en 4K lineas de Python"', '"OpenClaw in 4K lines of Python"'),
          text('"Agente memory-safe + WASM sandbox"', '"Memory-safe agent + WASM sandbox"'),
          text('"Multi-agente como equipo"', '"Multi-agent as a team"'),
          text('"El binario mas pequeno"', '"The smallest binary"'),
          text('"AI en ESP32 de $5"', '"AI on a $5 ESP32"'),
        ],
      },
    ],
  },
  {
    id: "hardware",
    label: {
      es: "Recursos de Hardware",
      en: "Hardware Resources",
    },
    rows: [
      {
        feature: {
          es: "RAM en uso",
          en: "RAM usage",
        },
        description: {
          es: "operacion normal",
          en: "normal operation",
        },
        cells: [
          toneText("danger", "~1.5 GB"),
          toneText("highlight", "~7.8 MB"),
          toneText("highlight", "< 10 MB"),
          text("~50-100 MB"),
          toneText("warning", "~100 MB+"),
          text("estandar (~100MB)", "standard (~100MB)"),
          text("estandar (cloud)", "standard (cloud)"),
          toneText("highlight", "~1 MB"),
          toneText("highlight", "< 512 KB"),
        ],
      },
      {
        feature: {
          es: "Tamano del binario",
          en: "Binary size",
        },
        cells: [
          toneText("danger", "28 MB+ (+ Node.js 390MB)"),
          toneText("highlight", "3.4 MB"),
          toneText("highlight", "~5 MB estatico", "~5 MB static"),
          text("requires Node/Docker", "requires Node/Docker"),
          text("requires Python", "requires Python"),
          text("~15 MB"),
          text("cloud"),
          toneText("highlight", "678 KB"),
          toneText("highlight", "888 KiB firmware total"),
        ],
      },
      {
        feature: {
          es: "Tiempo de inicio",
          en: "Startup time",
        },
        description: {
          es: "startup",
          en: "startup",
        },
        cells: [
          toneText("danger", "~6 segundos", "~6 seconds"),
          toneText("highlight", "< 10 ms"),
          toneText("highlight", "< 1 segundo", "< 1 second"),
          text("varios segundos", "several seconds"),
          text("varios segundos", "several seconds"),
          text("~2-3 seg", "~2-3 sec"),
          text("cloud instantaneo", "cloud instant"),
          toneText("highlight", "< 2 ms"),
          toneText("highlight", "< 1 segundo", "< 1 second"),
        ],
      },
      {
        feature: {
          es: "Hardware minimo recomendado",
          en: "Minimum recommended hardware",
        },
        cells: [
          toneText("danger", "2 GB RAM, CPU moderno", "2 GB RAM, modern CPU"),
          toneText("highlight", "8 MB RAM, cualquier CPU", "8 MB RAM, any CPU"),
          toneText("highlight", "Board RISC-V $10", "$10 RISC-V board"),
          text("Docker, 1-2 GB RAM"),
          text("Raspberry Pi, 512 MB"),
          text("1 GB RAM, Linux/Mac"),
          text("Cualquier (cloud)", "Anything (cloud)"),
          toneText("highlight", "VPS $3/mo, 512 MB"),
          toneText("highlight", "ESP32-S3 ($5)"),
        ],
      },
      {
        feature: {
          es: "Corre en IoT / embebido",
          en: "Runs on IoT / embedded",
        },
        cells: [
          no(),
          partial("Parcial (edge Linux)", "Partial (edge Linux)"),
          yes("Si (RISC-V, $10)", "Yes (RISC-V, $10)"),
          no(),
          partial("Parcial (RPi)", "Partial (RPi)"),
          no(),
          no(),
          yes("Si ($5 hardware)", "Yes ($5 hardware)"),
          yes("Si (ESP32 $5)", "Yes (ESP32 $5)"),
        ],
      },
      {
        feature: {
          es: "Costo VPS minimo",
          en: "Minimum VPS cost",
        },
        cells: [
          toneText("danger", "$12-24/mes (2 GB RAM)", "$12-24/mo (2 GB RAM)"),
          toneText("highlight", "$3/mes (512 MB)", "$3/mo (512 MB)"),
          toneText("highlight", "$0 (hardware propio)", "$0 (own hardware)"),
          text("$6/mes (Docker)", "$6/mo (Docker)"),
          text("$4/mes (512 MB)", "$4/mo (512 MB)"),
          text("$6/mes", "$6/mo"),
          text("$29.99/mes (hosted)", "$29.99/mo (hosted)"),
          toneText("highlight", "$3/mes", "$3/mo"),
          toneText("highlight", "$5 hardware (1x)"),
        ],
      },
    ],
  },
  {
    id: "messaging",
    label: {
      es: "Plataformas de Mensajeria",
      en: "Messaging Platforms",
    },
    rows: [
      {
        feature: { es: "Telegram", en: "Telegram" },
        cells: [yes(), yes(), yes(), yes(), yes(), yes(), yes(), yes(), yes()],
      },
      {
        feature: { es: "WhatsApp", en: "WhatsApp" },
        cells: [
          yes("via Baileys", "via Baileys"),
          yes(),
          partial("Limitado", "Limited"),
          yes(),
          partial("Limitado", "Limited"),
          partial("Limitado", "Limited"),
          yes(),
          yes(),
          no(),
        ],
      },
      {
        feature: { es: "Discord", en: "Discord" },
        cells: [yes(), yes(), no(), yes(), no(), no(), yes(), yes(), no()],
      },
      {
        feature: { es: "Slack", en: "Slack" },
        cells: [yes(), yes(), no(), yes(), no(), no(), no(), yes(), no()],
      },
      {
        feature: { es: "Signal", en: "Signal" },
        cells: [yes(), yes(), no(), no(), no(), no(), no(), yes(), no()],
      },
      {
        feature: { es: "iMessage", en: "iMessage" },
        cells: [yes(), partial("Experimental"), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Microsoft Teams", en: "Microsoft Teams" },
        cells: [yes(), partial("Experimental"), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Google Chat", en: "Google Chat" },
        cells: [yes(), yes(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Matrix / Element", en: "Matrix / Element" },
        cells: [yes(), yes(), no(), no(), no(), no(), no(), partial("Parcial", "Partial"), no()],
      },
      {
        feature: { es: "Zalo / LINE / WeChat", en: "Zalo / LINE / WeChat" },
        cells: [
          partial("via skills", "via skills"),
          no(),
          no(),
          no(),
          partial("DingTalk, QQ"),
          no(),
          no(),
          no(),
          no(),
        ],
      },
      {
        feature: { es: "Email (SMTP / Gmail API)", en: "Email (SMTP / Gmail API)" },
        cells: [
          yes("via skills", "via skills"),
          yes(),
          no(),
          partial("Parcial", "Partial"),
          yes(),
          no(),
          no(),
          partial("Basico", "Basic"),
          no(),
        ],
      },
      {
        feature: { es: "Total canales aprox.", en: "Approx. total channels" },
        cells: [
          toneText("highlight", "50+"),
          text("20+"),
          toneText("warning", "3-4"),
          text("5+"),
          toneText("warning", "2-3"),
          toneText("warning", "3-4"),
          text("3"),
          text("22+"),
          toneText("warning", "1 (Telegram)"),
        ],
      },
    ],
  },
  {
    id: "models",
    label: { es: "Modelos de IA Soportados", en: "Supported AI Models" },
    rows: [
      {
        feature: { es: "Claude (Anthropic)", en: "Claude (Anthropic)" },
        cells: [yes(), yes(), yes(), yes("SDK nativo", "Native SDK"), yes(), yes(), yes(), yes(), yes()],
      },
      {
        feature: { es: "GPT-4 / OpenAI", en: "GPT-4 / OpenAI" },
        cells: [yes(), yes(), yes(), yes(), yes(), yes(), yes(), yes(), yes()],
      },
      {
        feature: { es: "Gemini (Google)", en: "Gemini (Google)" },
        cells: [yes(), yes(), yes(), partial("Parcial", "Partial"), yes(), yes(), yes(), yes(), no()],
      },
      {
        feature: { es: "Modelos locales via Ollama", en: "Local models via Ollama" },
        cells: [
          yes("via skill", "via skill"),
          yes(),
          yes(),
          yes(),
          yes(),
          yes(),
          partial("Parcial", "Partial"),
          yes(),
          no("No (solo cloud)", "No (cloud only)"),
        ],
      },
      {
        feature: { es: "OpenRouter / LiteLLM", en: "OpenRouter / LiteLLM" },
        cells: [yes(), yes(), partial("Parcial", "Partial"), partial("Parcial", "Partial"), yes(), partial("Parcial", "Partial"), no(), yes(), no()],
      },
      {
        feature: { es: "Agnostic (BYOK)", en: "Agnostic (BYOK)" },
        cells: [yes(), yes(), yes(), yes(), yes(), yes(), no("No (modelo fijo)", "No (fixed model)"), yes(), yes()],
      },
    ],
  },
  {
    id: "memory",
    label: { es: "Sistema de Memoria", en: "Memory System" },
    rows: [
      {
        feature: { es: "Memoria a corto plazo", en: "Short-term memory" },
        description: { es: "sesion activa", en: "active session" },
        cells: [
          yes("Logs Markdown diarios", "Daily Markdown logs"),
          yes("SQLite + embeddings"),
          yes("En memoria Go", "In Go memory"),
          yes("Por contenedor aislado", "Per isolated container"),
          yes("JSON files"),
          yes("Encrypted store"),
          yes("Por sesion de agente", "Per agent session"),
          yes("En memoria Zig", "In Zig memory"),
          partial("Flash del ESP32", "ESP32 flash"),
        ],
      },
      {
        feature: { es: "Memoria a largo plazo", en: "Long-term memory" },
        description: { es: "persiste entre sesiones", en: "persists across sessions" },
        cells: [
          yes("MEMORY.md + SOUL.md"),
          yes("PostgreSQL opcional", "Optional PostgreSQL"),
          partial("Limitada (archivos)", "Limited (files)"),
          yes("CLAUDE.md por grupo", "CLAUDE.md per group"),
          yes("Archivos Markdown", "Markdown files"),
          yes("Vault encriptado", "Encrypted vault"),
          yes("Persistente (cloud)", "Persistent (cloud)"),
          partial("Archivos planos", "Flat files"),
          partial("Flash limitada", "Limited flash"),
        ],
      },
      {
        feature: { es: "Busqueda vectorial / semantica", en: "Vector / semantic search" },
        cells: [
          partial("via skill memU", "via memU skill"),
          yes("Hibrido vector + full-text", "Hybrid vector + full-text"),
          no(),
          no(),
          no(),
          no(),
          partial("Cloud-managed"),
          no(),
          no(),
        ],
      },
      {
        feature: { es: "MEMORY.md / archivos humanos", en: "MEMORY.md / human-readable files" },
        description: { es: "editables a mano", en: "manually editable" },
        cells: [yes(), yes(), partial("Basico", "Basic"), yes("CLAUDE.md"), yes(), no(), no(), partial("Basico", "Basic"), no()],
      },
      {
        feature: { es: "Memoria aislada por usuario/grupo", en: "Isolated memory per user/group" },
        cells: [
          partial("Compartida por defecto", "Shared by default"),
          yes("Workspace-scoped"),
          partial("Parcial", "Partial"),
          yes("Aislada por contenedor", "Container-isolated"),
          partial("Parcial", "Partial"),
          yes("Vault por agente", "Vault per agent"),
          yes("Cada agente separado", "Each agent separated"),
          partial("Basico", "Basic"),
          no(),
        ],
      },
    ],
  },
  {
    id: "tools",
    label: { es: "Herramientas de Sistema (Tools)", en: "System Tools" },
    rows: [
      {
        feature: { es: "Ejecucion de shell / bash", en: "Shell / bash execution" },
        cells: [
          yes(),
          yes("Con allowlist", "With allowlist"),
          partial("Comandos especificos", "Specific commands"),
          yes("En sandbox Docker", "In Docker sandbox"),
          yes(),
          yes("Sandbox WASM", "WASM sandbox"),
          no("No (cloud)", "No (cloud)"),
          yes(),
          no("GPIO solo", "GPIO only"),
        ],
      },
      {
        feature: { es: "Lectura / escritura de archivos", en: "File read / write" },
        cells: [
          yes(),
          yes("Workspace-scoped"),
          partial("Limitada", "Limited"),
          yes("Por contenedor", "Per container"),
          yes(),
          yes("Encriptado", "Encrypted"),
          no(),
          yes(),
          no("Solo flash interna", "Internal flash only"),
        ],
      },
      {
        feature: { es: "Browser automation (CDP/Chrome)", en: "Browser automation (CDP/Chrome)" },
        cells: [
          yes("Chrome via CDP", "Chrome via CDP"),
          partial("En desarrollo", "In development"),
          no(),
          partial("via Claude Code", "via Claude Code"),
          no(),
          no(),
          yes("Web scraping"),
          no(),
          no(),
        ],
      },
      {
        feature: { es: "Control de pantalla / screenshot", en: "Screen control / screenshot" },
        cells: [yes(), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Cron jobs / heartbeats", en: "Cron jobs / heartbeats" },
        description: { es: "tareas programadas", en: "scheduled tasks" },
        cells: [yes("Heartbeat.md"), yes(), yes("Basico", "Basic"), yes(), yes(), yes(), yes("Cloud scheduler"), yes(), yes("Timer hardware")],
      },
      {
        feature: { es: "Webhooks entrantes", en: "Incoming webhooks" },
        cells: [yes(), yes(), partial("Limitado", "Limited"), yes(), partial("Parcial", "Partial"), partial("Parcial", "Partial"), yes(), partial("Basico", "Basic"), no()],
      },
      {
        feature: { es: "Control GPIO / hardware fisico", en: "GPIO / physical hardware control" },
        cells: [
          partial("via skills", "via skills"),
          no(),
          yes("Nativo (Sipeed boards)", "Native (Sipeed boards)"),
          no(),
          partial("via Python libs", "via Python libs"),
          no(),
          no(),
          yes("Arduino soporte", "Arduino support"),
          yes("GPIO nativo ESP32", "Native ESP32 GPIO"),
        ],
      },
      {
        feature: { es: "Entrada de voz (STT)", en: "Voice input (STT)" },
        cells: [yes("via plugin", "via plugin"), partial("En desarrollo", "In development"), yes("Nativo", "Native"), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Generacion de imagen / video", en: "Image / video generation" },
        cells: [yes("via skills", "via skills"), partial("via plugins", "via plugins"), no(), partial("via Claude", "via Claude"), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Vision / analisis de imagenes", en: "Vision / image analysis" },
        cells: [yes("Screenshots CDP"), yes(), partial("Parcial", "Partial"), yes("via Claude", "via Claude"), partial("Parcial", "Partial"), yes(), yes(), partial("Basico", "Basic"), no()],
      },
    ],
  },
  {
    id: "multi-agent",
    label: { es: "Capacidades Multi-Agente", en: "Multi-Agent Capabilities" },
    rows: [
      {
        feature: { es: "Spawn de sub-agentes", en: "Sub-agent spawning" },
        description: { es: "crear agentes hijos", en: "create child agents" },
        cells: [
          yes("sessions_spawn tool"),
          partial("Experimental"),
          no(),
          yes("Agent Swarms"),
          no(),
          partial("Parcial", "Partial"),
          yes("Nativo (core feature)", "Native (core feature)"),
          no(),
          no(),
        ],
      },
      {
        feature: { es: "Orquestacion de equipos", en: "Team orchestration" },
        description: { es: "roles y handoffs", en: "roles and handoffs" },
        cells: [partial("via skill", "via skill"), no(), no(), yes("Roles definidos", "Defined roles"), no(), no(), yes("Dashboard en vivo", "Live dashboard"), no(), no()],
      },
      {
        feature: { es: "Agentes en paralelo", en: "Parallel agents" },
        cells: [partial("Limitado", "Limited"), no(), no(), yes(), no(), no(), yes("Core feature"), no(), no()],
      },
    ],
  },
  {
    id: "skills",
    label: { es: "Ecosistema de Skills / Plugins", en: "Skills / Plugins Ecosystem" },
    rows: [
      {
        feature: { es: "Marketplace oficial", en: "Official marketplace" },
        cells: [
          yes("ClawHub (13,729 skills)"),
          partial("En desarrollo", "In development"),
          no(),
          no(),
          no(),
          no(),
          partial("Cloud integrations"),
          no(),
          no(),
        ],
      },
      {
        feature: { es: "Skills en community (aprox.)", en: "Community skills (approx.)" },
        cells: [
          toneText("highlight", "13,729 (ClawHub)"),
          toneText("warning", "~50"),
          toneText("warning", "~10"),
          toneText("warning", "~20"),
          toneText("warning", "~15"),
          toneText("warning", "~10"),
          text("Cloud-managed"),
          toneText("warning", "~20"),
          toneText("warning", "~5"),
        ],
      },
      {
        feature: { es: "Auto-creacion de skills", en: "Automatic skill creation" },
        description: { es: "el agente escribe sus propias skills", en: "the agent writes its own skills" },
        cells: [yes(), partial("Limitado", "Limited"), no(), yes("via Claude Code", "via Claude Code"), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Skills en WASM sandbox", en: "Skills in WASM sandbox" },
        description: { es: "aisladas del sistema", en: "isolated from the system" },
        cells: [no(), yes(), no(), yes("Docker per skill"), no(), yes("WASM nativo", "Native WASM"), no(), no(), no()],
      },
    ],
  },
  {
    id: "integrations",
    label: { es: "Integraciones Externas", en: "External Integrations" },
    rows: [
      {
        feature: { es: "GitHub / GitLab", en: "GitHub / GitLab" },
        cells: [yes("via skills", "via skills"), yes(), no(), yes(), yes(), no(), yes(), partial("Basico", "Basic"), no()],
      },
      {
        feature: { es: "Notion / Trello / Jira", en: "Notion / Trello / Jira" },
        cells: [yes("via skills", "via skills"), partial("Parcial", "Partial"), no(), partial("Parcial", "Partial"), no(), no(), yes(), no(), no()],
      },
      {
        feature: { es: "Smart Home (Hue, etc.)", en: "Smart Home (Hue, etc.)" },
        cells: [yes("via skills", "via skills"), partial("Parcial", "Partial"), yes("Nativo", "Native"), no(), partial("via Python", "via Python"), no(), no(), partial("Parcial", "Partial"), yes("GPIO directo", "Direct GPIO")],
      },
      {
        feature: { es: "Google Calendar / Gmail", en: "Google Calendar / Gmail" },
        cells: [yes("via skills", "via skills"), yes(), no(), partial("Parcial", "Partial"), yes(), no(), yes(), partial("Basico", "Basic"), no()],
      },
      {
        feature: { es: "Llamadas de voz (hacer llamadas)", en: "Voice calls (placing calls)" },
        cells: [yes("ClawFinger plugin"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Compras online (agentpay)", en: "Online purchases (agentpay)" },
        cells: [yes("via skill", "via skill"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Google Ads / campanas", en: "Google Ads / campaigns" },
        cells: [yes("via skill", "via skill"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Registro de dominios (agentns)", en: "Domain registration (agentns)" },
        cells: [yes("via skill", "via skill"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
    ],
  },
  {
    id: "security",
    label: { es: "Seguridad", en: "Security" },
    rows: [
      {
        feature: { es: "Sandboxing de skills/plugins", en: "Skill/plugin sandboxing" },
        cells: [no("No (acceso total)", "No (full access)"), yes("WASM sandbox"), partial("Parcial", "Partial"), yes("Docker por grupo", "Docker per group"), no(), yes("WASM + TEE"), partial("Cloud-managed"), partial("Basico", "Basic"), partial("Bare metal aislado", "Isolated bare metal")],
      },
      {
        feature: { es: "Credenciales encriptadas en reposo", en: "Credentials encrypted at rest" },
        cells: [no("Plaintext en ~/.openclaw", "Plaintext in ~/.openclaw"), yes(), partial("Parcial", "Partial"), yes("Por contenedor", "Per container"), no(), yes("Vault encriptado", "Encrypted vault"), yes("Cloud-managed"), partial("Basico", "Basic"), no()],
      },
      {
        feature: { es: "Binding a loopback", en: "Loopback binding" },
        description: { es: "no internet expuesto", en: "not exposed to the internet" },
        cells: [partial("Opt-in (riesgo default)", "Opt-in (risky default)"), yes("Default seguro", "Secure default"), yes("Default seguro", "Secure default"), yes("Docker network"), yes(), yes(), yes("Cloud"), yes(), yes()],
      },
      {
        feature: { es: "CVEs publicos conocidos", en: "Known public CVEs" },
        cells: [toneText("danger", "CVE-2026-25253 (CVSS 8.8)"), toneText("highlight", "Ninguno", "None"), toneText("highlight", "Ninguno", "None"), toneText("highlight", "Ninguno", "None"), toneText("highlight", "Ninguno", "None"), toneText("highlight", "Ninguno", "None"), text("N/A (cloud)"), toneText("highlight", "Ninguno", "None"), toneText("highlight", "Ninguno", "None")],
      },
      {
        feature: { es: "Suite de tests", en: "Test suite" },
        cells: [partial("Moderada", "Moderate"), yes("1,017 tests"), partial("Basica", "Basic"), partial("Moderada", "Moderate"), partial("Basica", "Basic"), yes("Extensa", "Extensive"), no("No publico", "Not public"), partial("Basica", "Basic"), partial("Basica", "Basic")],
      },
      {
        feature: { es: "Defensa anti prompt-injection", en: "Anti prompt-injection defense" },
        cells: [no(), yes(), no(), partial("Parcial", "Partial"), no(), yes("Activa", "Active"), no(), partial("Basica", "Basic"), no()],
      },
      {
        feature: { es: "Audit logging", en: "Audit logging" },
        cells: [yes("Logs Markdown"), yes("Hash-chained"), partial("Basico", "Basic"), yes("Por contenedor", "Per container"), partial("Basico", "Basic"), yes("Completo", "Complete"), yes("Cloud logs"), partial("Basico", "Basic"), no()],
      },
    ],
  },
  {
    id: "dx",
    label: { es: "Developer Experience (DX)", en: "Developer Experience (DX)" },
    rows: [
      {
        feature: { es: "Web UI / dashboard", en: "Web UI / dashboard" },
        cells: [yes("http://127.0.0.1:59062"), partial("En desarrollo", "In development"), no(), no("Solo CLI", "CLI only"), no("Solo CLI", "CLI only"), no("Solo CLI", "CLI only"), yes("Dashboard en vivo", "Live dashboard"), no(), no()],
      },
      {
        feature: { es: "CLI completo", en: "Complete CLI" },
        cells: [yes("openclaw CLI"), yes(), yes(), yes(), yes("pip-based"), yes(), partial("Basico", "Basic"), yes(), no()],
      },
      {
        feature: { es: "Companion app (menubar)", en: "Companion app (menubar)" },
        cells: [yes("macOS 15+"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Onboarding wizard", en: "Onboarding wizard" },
        cells: [yes("Automatizado", "Automated"), partial("Manual"), partial("Manual"), partial("Manual"), partial("pip install"), partial("Manual"), yes("2 minutos (hosted)", "2 minutes (hosted)"), partial("Manual"), no("Firmware flash", "Firmware flash")],
      },
      {
        feature: { es: "Migracion desde OpenClaw", en: "Migration from OpenClaw" },
        cells: [text("N/A"), yes("Tool integrado", "Built-in tool"), no(), partial("Manual"), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "1-click deploy (cloud)", en: "1-click deploy (cloud)" },
        cells: [yes("DigitalOcean $24/mo"), no(), no(), no(), no(), no(), yes("Hosted $29.99/mo"), no(), no()],
      },
      {
        feature: { es: "Documentacion oficial", en: "Official documentation" },
        cells: [yes("docs.openclaw.ai"), yes("Buena", "Good"), partial("Basica", "Basic"), yes("Buena", "Good"), yes("Buena", "Good"), partial("Basica", "Basic"), partial("Basica", "Basic"), partial("Basica", "Basic"), partial("Basica", "Basic")],
      },
      {
        feature: { es: "Scan de seguridad en skills (VirusTotal)", en: "Skill security scanning (VirusTotal)" },
        cells: [yes("Partnership oficial", "Official partnership"), no(), no(), partial("Docker scan"), no(), no("No (WASM lo sustituye)", "No (replaced by WASM)"), no(), no(), no()],
      },
    ],
  },
  {
    id: "automation",
    label: { es: "Workflows y Automatizacion", en: "Workflows and Automation" },
    rows: [
      {
        feature: { es: "Motor de workflows (Lobster)", en: "Workflow engine (Lobster)" },
        cells: [yes("Plugin Lobster"), partial("En desarrollo", "In development"), no(), partial("via Claude Code", "via Claude Code"), no(), no(), yes("Core feature"), no(), no()],
      },
      {
        feature: { es: "Acciones proactivas (sin solicitud)", en: "Proactive actions (without request)" },
        cells: [yes("Heartbeats"), yes("Cron"), partial("Basico", "Basic"), partial("Basico", "Basic"), partial("Basico", "Basic"), partial("Basico", "Basic"), yes("24/7"), partial("Basico", "Basic"), yes("Timer hardware")],
      },
      {
        feature: { es: "Red social para agentes (Moltbook)", en: "Social network for agents (Moltbook)" },
        cells: [yes("via skill", "via skill"), no(), no(), no(), no(), no(), no(), no(), no()],
      },
      {
        feature: { es: "Serverless / Cloudflare Workers", en: "Serverless / Cloudflare Workers" },
        cells: [yes("Moltworker ($35/mo)"), no(), no(), no(), no(), no(), yes("Cloud nativo", "Cloud native"), no(), no()],
      },
    ],
  },
];

export const summaryCards: SummaryCard[] = [
  {
    toolId: "openclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Experiencia completa con hardware capaz. El ecosistema de skills es el mas amplio, a cambio de complejidad.",
      en: "Full experience on capable hardware. The skill ecosystem is the broadest, at the cost of complexity.",
    },
  },
  {
    toolId: "zeroclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Produccion seria con recursos limitados. Balance fuerte entre eficiencia, seguridad y pruebas.",
      en: "Serious production on limited resources. Strong balance of efficiency, security, and testing.",
    },
  },
  {
    toolId: "picoclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Hardware barato e IoT. Si el limite principal es el dispositivo, destaca claramente.",
      en: "Low-cost hardware and IoT. If device constraints are the main limit, it stands out clearly.",
    },
  },
  {
    toolId: "nanoclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Datos sensibles y aislamiento por contenedor para cada entorno.",
      en: "Sensitive data and per-environment container isolation.",
    },
  },
  {
    toolId: "nanobot",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Aprender como funcionan los agentes con una base pequena y legible.",
      en: "Learning how agents work with a small, readable codebase.",
    },
  },
  {
    toolId: "ironclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Entornos regulados que priorizan aislamiento fuerte y proteccion de credenciales.",
      en: "Regulated environments that prioritize strong isolation and credential protection.",
    },
  },
  {
    toolId: "tinyclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Flujos multi-agente coordinados como equipo de trabajo.",
      en: "Coordinated multi-agent workflows as a working team.",
    },
  },
  {
    toolId: "nullclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Minimalismo extremo con muy pocos recursos de infraestructura.",
      en: "Extreme minimalism with very low infrastructure requirements.",
    },
  },
  {
    toolId: "mimiclaw",
    badge: { es: "Mejor para", en: "Best for" },
    description: {
      es: "Hackers de hardware que quieren correr un agente en un microcontrolador real.",
      en: "Hardware hackers who want to run an agent on a real microcontroller.",
    },
  },
];
