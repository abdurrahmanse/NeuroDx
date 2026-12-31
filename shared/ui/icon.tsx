import type { IconType } from "react-icons";
import * as fa from "react-icons/fa6";

/** Font Awesome icons by meaning. Content files refer to icons by these keys. */
const icons = {
  // research domains
  "medical-ai": fa.FaStethoscope,
  "medical-imaging": fa.FaXRay,
  bioinformatics: fa.FaDna,
  agriculture: fa.FaSeedling,
  climate: fa.FaCloudSunRain,
  disaster: fa.FaHouseFloodWater,
  language: fa.FaLanguage,
  education: fa.FaGraduationCap,
  vision: fa.FaEye,
  security: fa.FaShieldHalved,
  manufacturing: fa.FaIndustry,
  cities: fa.FaCity,
  energy: fa.FaBoltLightning,
  finance: fa.FaCoins,
  commerce: fa.FaCartShopping,
  policy: fa.FaScaleBalanced,
  // categories
  All: fa.FaTableCellsLarge,
  "Health & Life": fa.FaHeartPulse,
  "Earth & Society": fa.FaEarthAsia,
  "Language & Learning": fa.FaBookOpen,
  Technology: fa.FaMicrochip,
  Infrastructure: fa.FaRoad,
  "Business & Policy": fa.FaBriefcase,
  // services and stages
  design: fa.FaCompassDrafting,
  review: fa.FaBookOpenReader,
  data: fa.FaChartColumn,
  modelling: fa.FaRobot,
  evaluation: fa.FaClipboardCheck,
  writing: fa.FaPenNib,
  question: fa.FaCircleQuestion,
  literature: fa.FaBookOpen,
  publish: fa.FaPaperPlane,
  // general
  flask: fa.FaFlask,
  database: fa.FaDatabase,
  users: fa.FaUsers,
  lead: fa.FaStar,
  computer: fa.FaLaptopCode,
  code: fa.FaFileCode,
  file: fa.FaFileLines,
  lock: fa.FaLock,
  clock: fa.FaClock,
  shield: fa.FaShieldHalved,
  handshake: fa.FaHandshake,
  layers: fa.FaLayerGroup,
  list: fa.FaListCheck,
  scale: fa.FaScaleBalanced,
  repeat: fa.FaRepeat,
  filter: fa.FaFilter,
  map: fa.FaDiagramProject,
  search: fa.FaMagnifyingGlass,
  lightbulb: fa.FaLightbulb,
  check: fa.FaCheck,
  export: fa.FaFileExport,
  tag: fa.FaHashtag,
  user: fa.FaUser,
  building: fa.FaBuildingColumns,
  message: fa.FaCommentDots,
  at: fa.FaAt,
  star: fa.FaStar,
  compass: fa.FaCompass,
  gift: fa.FaBoxOpen,
  route: fa.FaRoute,
  grid: fa.FaTableCellsLarge,
  library: fa.FaBookBookmark,
  link: fa.FaLink,
  target: fa.FaBullseye,
  calendar: fa.FaCalendarDays,
  send: fa.FaPaperPlane,
  home: fa.FaHouse,
  info: fa.FaCircleInfo,
  mail: fa.FaEnvelope,
  note: fa.FaNoteSticky,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: string; className?: string }) {
  const Glyph = (icons as Record<string, IconType>)[name] ?? fa.FaCircle;
  return <Glyph aria-hidden className={className} />;
}
