// Icons und Logo für LexoTerm-Tools (Vorlage: pdl-lib-design/react/icons.tsx).
// Alle Icons kommen aus lucide (ISC), s. pdl-lib-design/KONVENTIONEN.md §3. Die Namen sind die
// des Design-Handoffs, damit Aufrufe wie <Icon name="search" /> gleich bleiben.
// Neues Icon: in ICONS eintragen (lucide-Name im Kommentar), dann auch in der Vorlage.
import type { CSSProperties } from 'react'
import {
  ArrowRight, ArrowRightLeft, BookOpen, Brain, ChartBarDecreasing, ChartColumn, Check,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Cloud, CodeXml, Command, Database,
  Diamond, Dot, Download, Eye, File, FlaskConical, Folder, Funnel, Grid3x3, House, ImageIcon,
  Info, Layers, LayoutGrid, List, LogOut, Menu, Moon, Orbit, PanelBottom, PanelLeft,
  PanelRight, PanelTop, Pause, Pin, Play, Plus, RefreshCw, RotateCcw, Search, Settings,
  ShieldCheck, Shuffle, Sparkle, Sun, Table, Target, Trash2, TrendingUp, TriangleAlert, Type,
  Upload, User, X, Zap,
  type LucideIcon,
} from 'lucide-react'

const ICONS = {
  search: Search,
  chevron: ChevronRight,         // chevron-right
  chevLeft: ChevronLeft,
  chevDown: ChevronDown,
  chevUp: ChevronUp,
  arrowRight: ArrowRight,
  plus: Plus,
  x: X,
  check: Check,
  download: Download,
  upload: Upload,
  play: Play,
  pause: Pause,
  filter: Funnel,                // funnel
  sun: Sun,
  moon: Moon,
  settings: Settings,
  grid: LayoutGrid,              // layout-grid
  table: Table,
  matrix: Grid3x3,               // grid-3x3
  list: List,
  ranking: ChartBarDecreasing,   // chart-bar-decreasing
  file: File,
  folder: Folder,
  image: ImageIcon,              // image
  book: BookOpen,                // book-open
  flask: FlaskConical,           // flask-conical
  command: Command,
  bolt: Zap,                     // zap
  refresh: RefreshCw,            // refresh-cw
  reset: RotateCcw,              // rotate-ccw
  dot: Dot,
  diamond: Diamond,
  sparkle: Sparkle,
  pin: Pin,
  target: Target,
  panelL: PanelLeft,             // panel-left
  panelR: PanelRight,            // panel-right
  panelB: PanelBottom,           // panel-bottom
  panelT: PanelTop,              // panel-top
  layers: Layers,
  menu: Menu,
  home: House,                   // house
  chart: ChartColumn,            // chart-column
  trend: TrendingUp,             // trending-up
  compare: ArrowRightLeft,       // arrow-right-left
  flow: Shuffle,                 // shuffle
  orbit: Orbit,
  database: Database,
  cloud: Cloud,
  brain: Brain,
  api: CodeXml,                  // code-xml
  type: Type,
  eye: Eye,
  trash: Trash2,                 // trash-2
  user: User,
  logout: LogOut,                // log-out
  shield: ShieldCheck,           // shield-check
  info: Info,
  warn: TriangleAlert,           // triangle-alert
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS

export function Icon({
  name, size = 14, stroke = 'currentColor', strokeWidth = 2, style, className, onClick,
}: {
  name: IconName; size?: number; stroke?: string; strokeWidth?: number
  style?: CSSProperties; className?: string; onClick?: () => void
}) {
  const C = ICONS[name]
  return (
    <C
      size={size} color={stroke} strokeWidth={strokeWidth} aria-hidden="true"
      className={className} onClick={onClick}
      style={{ display: 'inline-block', flexShrink: 0, ...style }}
    />
  )
}

// Logo als Datei aus public/ (pdl-lib-design/assets/lexoterm_logo.svg), nicht nachgezeichnet.
export function Logo({ size = 18, style }: { size?: number; style?: CSSProperties }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}lexoterm_logo.svg`} alt="LexoTerm" width={size} height={size}
      style={{ display: 'inline-block', flexShrink: 0, ...style }}
    />
  )
}
