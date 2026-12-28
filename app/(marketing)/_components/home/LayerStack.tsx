import { SYMBOL } from "../Logo";

/** A plate is a 16:9 slide, in its own flat coordinates. */
const WIDTH = 520;
const HEIGHT = 292;
const RADIUS = 22;
const THICKNESS = 21;
/** Inset of the bevel's inner line. */
const BEVEL = 5;
/** Distance between one plate's surface and the next. */
const GAP = 48;
/** Flat coordinates to the isometric view: x runs down-right, y runs down-left. */
const ISO = { x: 0.866, y: 0.44 };
const MATRIX = `matrix(${ISO.x} ${ISO.y} ${-ISO.x} ${ISO.y} 0 0)`;
/** Where the bottom plate's far corner sits, which centres the stack in the view. */
const ORIGIN = { x: 281, y: 312 };
/** How far along the visible side, left to right, the front corner is. */
const FRONT = WIDTH / (WIDTH + HEIGHT);

type Tone = "ice" | "deep" | "blue";

const project = (u: number, v: number) => ({
  x: (u - v) * ISO.x,
  y: (u + v) * ISO.y,
});

/**
 * A strip of the slab's visible side, between two fractions of its thickness. It
 * follows the rounded corners: a circle on the plate is an upright ellipse on screen.
 */
function sideStrip(from: number, to: number) {
  const top = from * THICKNESS;
  const bottom = to * THICKNESS;
  const rx = RADIUS * ISO.x * Math.SQRT2;
  const ry = RADIUS * ISO.y * Math.SQRT2;
  const left = project(RADIUS, HEIGHT - RADIUS);
  const right = project(WIDTH - RADIUS, RADIUS);
  const outline = [
    { x: left.x - rx, y: left.y },
    project(RADIUS, HEIGHT),
    project(WIDTH - RADIUS, HEIGHT),
    project(WIDTH, HEIGHT - RADIUS),
    project(WIDTH, RADIUS),
    { x: right.x + rx, y: right.y },
  ];
  // Corner, edge, corner, edge, corner: every other segment is an arc.
  const trace = (points: typeof outline, shift: number, sweep: 0 | 1) =>
    points
      .slice(1)
      .map(({ x, y }, i) =>
        i % 2 === 0
          ? `A${rx} ${ry} 0 0 ${sweep} ${x} ${y + shift}`
          : `L${x} ${y + shift}`,
      )
      .join("");
  const [start] = outline;
  const end = outline[outline.length - 1];

  return `M${start.x} ${start.y + top}${trace(outline, top, 0)}L${end.x} ${end.y + bottom}${trace([...outline].reverse(), bottom, 1)}Z`;
}

const STRIPS = {
  body: sideStrip(0, 1),
  refraction: sideStrip(0.2, 0.52),
  glint: sideStrip(0.66, 0.84),
  foot: sideStrip(0.93, 1),
};

interface SlabProps {
  tone: Tone;
  children: React.ReactNode;
}

/** A polished glass slab whose far corner sits at the origin. */
function Slab({ tone, children }: SlabProps) {
  const isIce = tone === "ice";

  return (
    <>
      {/* Side: glass body, the dark refraction inside it, then the light it gathers. */}
      <path d={STRIPS.body} fill={`url(#layer-${tone}-side)`} />
      <path d={STRIPS.refraction} fill={`url(#layer-${tone}-refraction)`} />
      <path d={STRIPS.glint} fill="url(#layer-glint)" opacity={isIce ? 0.95 : 0.4} />
      <path d={STRIPS.foot} fill="#0b1d3f" opacity={isIce ? 0.28 : 0.6} />

      <g transform={MATRIX}>
        <rect width={WIDTH} height={HEIGHT} rx={RADIUS} fill={`url(#layer-${tone})`} />
        <rect width={WIDTH} height={HEIGHT} rx={RADIUS} fill="url(#layer-sheen)" opacity={isIce ? 1 : 0.16} />
        <g clipPath="url(#layer-face)">{children}</g>
        {/* Bevel: a lit outer rim and a softer inner one. */}
        <rect
          x="0.75"
          y="0.75"
          width={WIDTH - 1.5}
          height={HEIGHT - 1.5}
          rx={RADIUS - 0.75}
          fill="none"
          stroke="url(#layer-rim)"
          strokeWidth="1.5"
          opacity={isIce ? 1 : 0.7}
        />
        <rect
          x={BEVEL}
          y={BEVEL}
          width={WIDTH - BEVEL * 2}
          height={HEIGHT - BEVEL * 2}
          rx={RADIUS - BEVEL}
          fill="none"
          stroke={isIce ? "#6c8fd6" : "#ffffff"}
          strokeOpacity={isIce ? 0.22 : 0.14}
        />
      </g>
    </>
  );
}

const DISPLAY = {
  fontFamily: "var(--font-display-sans)",
  letterSpacing: "-0.035em",
};
const MONO = { fontFamily: "var(--font-geist-mono)" };

/*
 * The slide being built. Each plate carries one part of it, in the exact place
 * that part takes on the finished slide at the top.
 */
const COPY_X = 36;
const HEADLINE = ["Built from", "your files."];
const PHOTO = { x: 320, y: 0, width: WIDTH - 320, height: HEIGHT };
const BARS = [22, 31, 40, 56, 74].map((height, i) => ({
  x: COPY_X + i * 34,
  y: 254 - height,
  width: 24,
  height,
}));

function Photo(frame: typeof PHOTO) {
  return (
    <image
      href="/features/spectrum-launch.webp"
      preserveAspectRatio="xMidYMid slice"
      {...frame}
    />
  );
}

/** The files as the user sends them: plain text and a plain table. */
function FilesPart() {
  return (
    <>
      {[14, 270].map((x) => (
        <g key={x}>
          <rect x={x + 5} y="21" width="236" height="256" rx="6" fill="#2a54b0" opacity="0.16" />
          <rect x={x} y="14" width="236" height="256" rx="6" fill="#ffffff" />
        </g>
      ))}
      <g fill="#0b1d3f" fontSize="15" style={MONO}>
        <text x={COPY_X} y="50" opacity="0.5">
          Vehicle.pdf
        </text>
        <text x={COPY_X} y="86">
          # Built from
        </text>
        <text x={COPY_X} y="107">
          your files.
        </text>
        <text x="292" y="50" opacity="0.5">
          Flights.docx
        </text>
      </g>
      <g fill="#0b1d3f" opacity="0.2">
        {[180, 192, 168, 0, 188, 176, 192, 120, 0, 184, 96].map(
          (width, i) =>
            width > 0 && (
              <rect key={i} x="292" y={76 + i * 17} width={width} height="5" rx="2.5" />
            ),
        )}
      </g>
      <g stroke="#0b1d3f" strokeWidth="1.5" opacity="0.2">
        {[136, 162, 188, 214, 240].map((y) => (
          <path key={y} d={`M${COPY_X} ${y}H228`} />
        ))}
        <path d={`M${COPY_X} 136V240M100 136V240M164 136V240M228 136V240`} />
      </g>
      <g fill="#0b1d3f" opacity="0.35">
        {[149, 175, 201, 227].map((y, row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${y}-${col}`}
              x={COPY_X + 9 + col * 64}
              y={y - 2.5}
              width={[38, 26, 32][(row + col) % 3]}
              height="5"
              rx="2.5"
            />
          )),
        )}
      </g>
    </>
  );
}

function ImagesPart() {
  return (
    <>
      <rect x="112" y="60" width="176" height="172" rx="4" fill="#ffffff" />
      <Photo x={119} y={67} width={162} height={158} />
      <Photo {...PHOTO} />
    </>
  );
}

function BrandPart() {
  const swatches = ["#0b1d3f", "#2a6af2", "#8fb5ff", "#fafbff"];
  const width = PHOTO.width / swatches.length;
  return (
    <>
      <text x={COPY_X - 8} y="204" fontSize="176" fill="#0b1d3f" style={DISPLAY}>
        Aa
      </text>
      {swatches.map((fill, i) => (
        <rect key={fill} x={PHOTO.x + i * width} width={width} height={HEIGHT} fill={fill} />
      ))}
    </>
  );
}

/** The boxes the engine lays the slide out in. */
const BOXES = [
  { x: COPY_X, y: 36, width: 216, height: 98 },
  { x: COPY_X, y: 176, width: 160, height: 78 },
];

function EnginePart() {
  return (
    <>
      <g stroke="#8fb5ff" opacity="0.2">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${(i + 1) * 40} 0V${HEIGHT}`} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M0 ${(i + 1) * 36.5}H${WIDTH}`} />
        ))}
      </g>
      <g fill="#7aa6ff" fillOpacity="0.14" stroke="#8fb5ff" strokeWidth="1.5">
        {BOXES.map((box) => (
          <rect key={box.y} {...box} />
        ))}
        <rect {...PHOTO} />
      </g>
      <g fill="#ffffff">
        {BOXES.flatMap(({ x, y, width, height }) => [
          [x, y],
          [x + width, y],
          [x, y + height],
          [x + width, y + height],
        ]).map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 3.5} y={y - 3.5} width="7" height="7" />
        ))}
      </g>
      <path d={SYMBOL} fill="#ffffff" transform="translate(376 110) scale(0.46)" />
    </>
  );
}

const CHECKS = [
  { label: "Text fits", x: COPY_X + 10, y: 43, width: 122 },
  { label: "Readable", x: COPY_X + 10, y: 89, width: 128 },
  { label: "Numbers match", x: COPY_X + 10, y: 196, width: 176 },
];

function ChecksPart() {
  return (
    <>
      <g fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeDasharray="5 5">
        {BOXES.map((box) => (
          <rect key={box.y} {...box} />
        ))}
        <path d={`M${PHOTO.x} 0V${HEIGHT}`} />
      </g>
      {CHECKS.map(({ label, x, y, width }) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <rect width={width} height="38" rx="19" fill="#ffffff" />
          <circle cx="19" cy="19" r="11" fill="#2a6af2" />
          <path
            d="M14 19.5l3.5 3.5 6.5-7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="38" y="25" fontSize="17" fontWeight="500" fill="#0b1d3f">
            {label}
          </text>
        </g>
      ))}
    </>
  );
}

function SlidePart() {
  return (
    <>
      <rect width={WIDTH} height={HEIGHT} fill="#fafbff" />
      <text y="74" fontSize="46" fill="#0b1d3f" style={DISPLAY}>
        {HEADLINE.map((line, i) => (
          <tspan key={line} x={COPY_X - 2} dy={i * 46}>
            {line}
          </tspan>
        ))}
      </text>
      {BARS.map((bar, i) => (
        <rect
          key={bar.x}
          {...bar}
          rx="3"
          fill={i === BARS.length - 1 ? "#2a6af2" : "#cfddf8"}
        />
      ))}
      <Photo {...PHOTO} />
      <rect width={WIDTH} height={HEIGHT} fill="url(#layer-sheen)" opacity="0.35" />
    </>
  );
}

/** Bottom to top, matching the list in LayersSection. */
const PLATES: { id: string; tone: Tone; Part: () => React.ReactNode }[] = [
  { id: "files", tone: "ice", Part: FilesPart },
  { id: "images", tone: "ice", Part: ImagesPart },
  { id: "brand", tone: "ice", Part: BrandPart },
  { id: "engine", tone: "deep", Part: EnginePart },
  { id: "checks", tone: "blue", Part: ChecksPart },
  { id: "slide", tone: "ice", Part: SlidePart },
];

interface Stop {
  at: number;
  color: string;
  opacity?: number;
}

const stops = (list: Stop[]) =>
  list.map(({ at, color, opacity }) => (
    <stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />
  ));

/** Moves a stop written for a square plate, whose front corner is halfway, to ours. */
const alongSide = (list: Stop[]) =>
  list.map((stop) => ({
    ...stop,
    at:
      stop.at < 0.5
        ? stop.at * 2 * FRONT
        : FRONT + (stop.at - 0.5) * 2 * (1 - FRONT),
  }));

/** Along the side, left to right. 0.5 is the front corner, which catches the light. */
const SIDES: Record<Tone, { body: Stop[]; refraction: Stop[] }> = {
  ice: {
    body: [
      { at: 0, color: "#ffffff" },
      { at: 0.05, color: "#b9cbee" },
      { at: 0.3, color: "#8ba8df" },
      { at: 0.47, color: "#c9d8f5" },
      { at: 0.5, color: "#ffffff" },
      { at: 0.54, color: "#cddaf4" },
      { at: 0.94, color: "#e3ebfa" },
      { at: 1, color: "#ffffff" },
    ],
    refraction: [
      { at: 0.02, color: "#17305f", opacity: 0 },
      { at: 0.08, color: "#17305f", opacity: 0.75 },
      { at: 0.3, color: "#0b1d3f", opacity: 0.88 },
      { at: 0.46, color: "#2a4a8f", opacity: 0.4 },
      { at: 0.5, color: "#ffffff", opacity: 0 },
      { at: 0.56, color: "#46659f", opacity: 0.45 },
      { at: 0.9, color: "#5f7fbd", opacity: 0.3 },
      { at: 0.98, color: "#5f7fbd", opacity: 0 },
    ],
  },
  deep: {
    body: [
      { at: 0, color: "#6f8fcb" },
      { at: 0.05, color: "#17305f" },
      { at: 0.4, color: "#0b1d3f" },
      { at: 0.5, color: "#8fade6" },
      { at: 0.55, color: "#1d3a72" },
      { at: 0.94, color: "#2a4a8f" },
      { at: 1, color: "#8fade6" },
    ],
    refraction: [
      { at: 0, color: "#030a18", opacity: 0 },
      { at: 0.1, color: "#030a18", opacity: 0.85 },
      { at: 0.46, color: "#030a18", opacity: 0.7 },
      { at: 0.5, color: "#030a18", opacity: 0 },
      { at: 0.56, color: "#0b1d3f", opacity: 0.7 },
      { at: 1, color: "#0b1d3f", opacity: 0 },
    ],
  },
  blue: {
    body: [
      { at: 0, color: "#b4cbfa" },
      { at: 0.05, color: "#3a62b8" },
      { at: 0.4, color: "#23468f" },
      { at: 0.5, color: "#d3e1fd" },
      { at: 0.55, color: "#4a73c9" },
      { at: 0.94, color: "#5f88dc" },
      { at: 1, color: "#c5d7fb" },
    ],
    refraction: [
      { at: 0, color: "#0b1d3f", opacity: 0 },
      { at: 0.1, color: "#0b1d3f", opacity: 0.8 },
      { at: 0.46, color: "#0b1d3f", opacity: 0.6 },
      { at: 0.5, color: "#0b1d3f", opacity: 0 },
      { at: 0.56, color: "#17305f", opacity: 0.55 },
      { at: 1, color: "#17305f", opacity: 0 },
    ],
  },
};

/** Across the face, from the far corner to the near one. */
const FACES: Record<Tone, Stop[]> = {
  ice: [
    { at: 0, color: "#c3d2ee", opacity: 0.95 },
    { at: 0.35, color: "#e3ebf9", opacity: 0.94 },
    { at: 0.7, color: "#d3dff4", opacity: 0.94 },
    { at: 1, color: "#b3c6ea", opacity: 0.95 },
  ],
  deep: [
    { at: 0, color: "#3a5a9c", opacity: 0.97 },
    { at: 0.45, color: "#17305f", opacity: 0.97 },
    { at: 1, color: "#0b1d3f", opacity: 0.98 },
  ],
  blue: [
    { at: 0, color: "#86a9ee", opacity: 0.96 },
    { at: 0.45, color: "#4a73c9", opacity: 0.96 },
    { at: 1, color: "#2c53a8", opacity: 0.97 },
  ],
};

const TONES: Tone[] = ["ice", "deep", "blue"];

/**
 * Glass plates stacked in layer order, drawn with gradients only: SVG filters would
 * be repainted on every scroll frame. LayersSection drops the plates in.
 */
export function LayerStack({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 760 710"
      aria-hidden="true"
      className={`overflow-visible select-none ${className}`}
    >
      <defs>
        <clipPath id="layer-face">
          <rect width={WIDTH} height={HEIGHT} rx={RADIUS} />
        </clipPath>
        {TONES.map((tone) => (
          <linearGradient key={tone} id={`layer-${tone}`} x2="1" y2="1">
            {stops(FACES[tone])}
          </linearGradient>
        ))}
        {TONES.map((tone) => (
          <linearGradient key={tone} id={`layer-${tone}-side`}>
            {stops(alongSide(SIDES[tone].body))}
          </linearGradient>
        ))}
        {TONES.map((tone) => (
          <linearGradient key={tone} id={`layer-${tone}-refraction`}>
            {stops(alongSide(SIDES[tone].refraction))}
          </linearGradient>
        ))}
        <linearGradient id="layer-glint">
          {stops([
            { at: 0, color: "#ffffff", opacity: 0.9 },
            { at: 0.25, color: "#ffffff", opacity: 0.35 },
            { at: 0.5, color: "#ffffff", opacity: 1 },
            { at: 0.75, color: "#ffffff", opacity: 0.8 },
            { at: 1, color: "#ffffff", opacity: 1 },
          ])}
        </linearGradient>
        <linearGradient id="layer-rim" x2="1" y2="1">
          {stops([
            { at: 0, color: "#ffffff", opacity: 0.5 },
            { at: 0.5, color: "#ffffff", opacity: 1 },
            { at: 1, color: "#ffffff", opacity: 0.8 },
          ])}
        </linearGradient>
        {/* A window's soft reflection, off-centre so the face reads as polished. */}
        <radialGradient id="layer-sheen" cx="0.3" cy="0.62" r="0.62">
          {stops([
            { at: 0, color: "#ffffff", opacity: 0.85 },
            { at: 0.5, color: "#ffffff", opacity: 0.35 },
            { at: 1, color: "#ffffff", opacity: 0 },
          ])}
        </radialGradient>
        <radialGradient id="layer-shadow">
          {stops([
            { at: 0, color: "#17305f", opacity: 0.55 },
            { at: 0.6, color: "#17305f", opacity: 0.32 },
            { at: 0.82, color: "#2a54b0", opacity: 0.09 },
            { at: 1, color: "#2a54b0", opacity: 0 },
          ])}
        </radialGradient>
      </defs>

      {/* Lies on the floor in the plates' own perspective, so it follows their shape. */}
      <rect
        x="-90"
        y="-80"
        width={WIDTH + 180}
        height={HEIGHT + 160}
        transform={`translate(${ORIGIN.x} ${ORIGIN.y + 46}) ${MATRIX}`}
        fill="url(#layer-shadow)"
      />

      {PLATES.map(({ id, tone, Part }, i) => (
        <g key={id} transform={`translate(${ORIGIN.x} ${ORIGIN.y - i * GAP})`}>
          {/* The shade this plate casts on the one below. */}
          {i > 0 && (
            <g data-shade>
              <rect
                width={WIDTH}
                height={HEIGHT}
                rx={RADIUS}
                transform={`translate(0 ${GAP}) ${MATRIX}`}
                fill="#2a54b0"
                opacity="0.26"
              />
            </g>
          )}
          <g data-layer>
            <Slab tone={tone}>
              <Part />
            </Slab>
          </g>
        </g>
      ))}
    </svg>
  );
}
