import {
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GitBranchIcon,
  LayersIcon,
  LayoutIcon,
  PaletteIcon,
  PenToolIcon,
  ServerIcon,
  SparkIcon,
  TerminalIcon,
} from './ui/Icons';

const ICON_MAP = {
  react: SparkIcon,
  code: CodeIcon,
  layers: LayersIcon,
  layout: LayoutIcon,
  palette: PaletteIcon,
  server: ServerIcon,
  terminal: TerminalIcon,
  cpu: CpuIcon,
  database: DatabaseIcon,
  pentool: PenToolIcon,
  spark: SparkIcon,
  git: GitBranchIcon,
};


export function SkillCard({ skill }) {
  const Icon = ICON_MAP[skill.icon] || CodeIcon;

  return (
    <div className="group flex items-center gap-3.5 rounded-xl border border-border bg-surface/80 px-4 py-3.5 transition-all duration-200 hover:border-border-hover hover:bg-surface-hover">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
        <Icon className="h-4.5 w-4.5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-text">{skill.name}</p>
        <p className="truncate text-xs text-text-muted">{skill.tag}</p>
      </div>
    </div>
  );
}

export default SkillCard;
