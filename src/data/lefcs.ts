export interface KnobParam {
  name: string;
  value: number; // 0..100
}

export interface EffectBlock {
  id: string;
  code: string;
  color: string;
  kind: 'pedal' | 'amp' | 'cab' | 'vol';
  model: string;
  models: string[];
  enabled: boolean;
  knobs: KnobParam[];
}

export interface PresetSample {
  slot: string;
  name: string;
  vol: number;
  bpm: number;
  pan: number;
  activeBlocks: string[];
}

export const PRESET_SAMPLES: PresetSample[] = [
  {
    slot: '015',
    name: 'Worship Acordes',
    vol: 60,
    bpm: 79,
    pan: 0,
    activeBlocks: ['FX', 'AMP', 'DLY', 'REV', 'VOL'],
  },
  {
    slot: '013',
    name: 'Eres Fiel',
    vol: 72,
    bpm: 124,
    pan: 0,
    activeBlocks: ['GATE', 'DS', 'AMP', 'CAB', 'DLY', 'REV', 'VOL'],
  },
  {
    slot: '014',
    name: 'Worship Path',
    vol: 65,
    bpm: 74,
    pan: 0,
    activeBlocks: ['FX', 'DS', 'AMP', 'CAB', 'MOD', 'DLY', 'REV', 'VOL'],
  },
];

export const INITIAL_CHAIN: EffectBlock[] = [
  {
    id: 'wah',
    code: 'WAH',
    color: '#f59e0b',
    kind: 'pedal',
    model: 'X-Wah',
    models: ['X-Wah', 'Cry 847', 'Auto Wah'],
    enabled: false,
    knobs: [
      { name: 'Pos', value: 48 },
      { name: 'Range', value: 62 },
      { name: 'Q', value: 55 },
    ],
  },
  {
    id: 'fx',
    code: 'FX',
    color: '#8b5cf6',
    kind: 'pedal',
    model: 'Compress',
    models: ['Compress', 'Opto Comp', 'Octave'],
    enabled: true,
    knobs: [
      { name: 'Sustain', value: 58 },
      { name: 'Attack', value: 40 },
      { name: 'Level', value: 72 },
    ],
  },
  {
    id: 'gate',
    code: 'GATE',
    color: '#14b8a6',
    kind: 'pedal',
    model: 'Compress',
    models: ['Compress', 'Noise Gate', 'Hard Gate'],
    enabled: false,
    knobs: [
      { name: 'Thresh', value: 35 },
      { name: 'Release', value: 50 },
      { name: 'Decay', value: 45 },
    ],
  },
  {
    id: 'ds',
    code: 'DS',
    color: '#ef4444',
    kind: 'pedal',
    model: '31BOG_DS',
    models: ['31BOG_DS', 'TS-808', 'Klon Gold', 'RAT Dist'],
    enabled: false,
    knobs: [
      { name: 'Gain', value: 64 },
      { name: 'Tone', value: 52 },
      { name: 'Level', value: 70 },
    ],
  },
  {
    id: 'amp',
    code: 'AMP',
    color: '#f97316',
    kind: 'amp',
    model: '4J900_HV',
    models: ['4J900_HV', 'AC30 Top', 'Twin 65', 'NAM: Custom A2'],
    enabled: true,
    knobs: [
      { name: 'Gain', value: 60 },
      { name: 'Level', value: 80 },
      { name: 'Bass', value: 39 },
      { name: 'Middle', value: 52 },
      { name: 'Treble', value: 75 },
      { name: 'Reso', value: 0 },
    ],
  },
  {
    id: 'cab',
    code: 'CAB',
    color: '#3b82f6',
    kind: 'cab',
    model: '29G12-EVH',
    models: ['29G12-EVH', '1960 4x12', 'Green 2x12', 'IR: Studio 44.1k'],
    enabled: false,
    knobs: [
      { name: 'Level', value: 50 },
      { name: 'LowCut', value: 22 },
      { name: 'HiCut', value: 78 },
    ],
  },
  {
    id: 'eq',
    code: 'EQ',
    color: '#22c55e',
    kind: 'pedal',
    model: 'Guitar EQ',
    models: ['Guitar EQ', 'Para EQ', 'Bass EQ'],
    enabled: false,
    knobs: [
      { name: '100Hz', value: 50 },
      { name: '800Hz', value: 54 },
      { name: '3.2kHz', value: 60 },
    ],
  },
  {
    id: 'mod',
    code: 'MOD',
    color: '#ec4899',
    kind: 'pedal',
    model: 'Chorus',
    models: ['Chorus', 'Tremolo', 'Phaser', 'Vibrato'],
    enabled: false,
    knobs: [
      { name: 'Rate', value: 36 },
      { name: 'Depth', value: 48 },
      { name: 'Mix', value: 44 },
    ],
  },
  {
    id: 'dly',
    code: 'DLY',
    color: '#06b6d4',
    kind: 'pedal',
    model: 'Clean',
    models: ['Clean', 'Tape Echo', 'Analog Dly', 'Ping Pong'],
    enabled: true,
    knobs: [
      { name: 'Time', value: 52 },
      { name: 'F.Back', value: 42 },
      { name: 'Mix', value: 38 },
    ],
  },
  {
    id: 'rev',
    code: 'REV',
    color: '#6366f1',
    kind: 'pedal',
    model: 'Cloud',
    models: ['Cloud', 'Hall', 'Plate', 'Shimmer'],
    enabled: true,
    knobs: [
      { name: 'Decay', value: 68 },
      { name: 'Tone', value: 58 },
      { name: 'Mix', value: 46 },
    ],
  },
  {
    id: 'vol',
    code: 'VOL',
    color: '#a1a1aa',
    kind: 'vol',
    model: 'VOL',
    models: ['VOL'],
    enabled: true,
    knobs: [{ name: 'Master', value: 82 }],
  },
];

export const IMPORT_TABLE = [
  {
    tab: 'DS',
    file: '.am4data / .am3data / .nam',
    target: 'No disponible en el MK-300',
    note: 'M-EFCS solo habilita subida DS en AM4/AM5. La pestaña valida el archivo y explica el bloqueo sin escribir al pedal.',
    available: false,
  },
  {
    tab: 'AMP',
    file: '.nam (TONE3000 A2-Lite)',
    target: 'Slots AMP 1–120',
    note: 'Submodelo SlimmableContainer de 1871 pesos, transpuesto a [k][in][out] con 69 floats de steady state y audición previa.',
    available: true,
  },
  {
    tab: 'IR',
    file: '.wav (PCM 16/24/32 o float)',
    target: 'Slots CAB 1–100 + CAB Level',
    note: 'Mono o estéreo, remuestreado a 44.1 kHz con ventana Kaiser (β 8.6, ±24 taps) y cuantización int24 LE.',
    available: true,
  },
];

export const RUST_MODULES = [
  { name: 'src/protocol.rs', desc: 'Framing SysEx, packing 7-bit (pack7/unpack7) y checksum.' },
  { name: 'src/preset.rs', desc: 'Struct de 448 bytes del edit buffer y banco de 160 slots.' },
  { name: 'src/catalog.rs', desc: 'Catálogo embebido de 359 modelos con perillas y defaults.' },
  { name: 'src/midi.rs', desc: 'Transporte USB-MIDI ALSA vía midir y operaciones de alto nivel.' },
  { name: 'src/nam.rs', desc: 'Parser NAM A2-Lite (1871 pesos) y generador de blob de 7836 B.' },
  { name: 'src/ir.rs', desc: 'Decodificador WAV y remuestreo sinc con ventana Kaiser a 44.1 kHz.' },
  { name: 'src/upload.rs', desc: 'Subida por trozos de 1015 B con FLAG_UPLOAD, audición y commit.' },
  { name: 'src/widgets.rs', desc: 'Pedales, amplificador, caja, cables y perillas dibujados en egui.' },
  { name: 'src/theme.rs', desc: 'Paleta tone3000 (#09090b, zinc y 10 acentos por bloque).' },
  { name: 'src/app.rs', desc: 'Interfaz gráfica principal, polling de 900 ms y página Importar.' },
];

export const FIRMWARE_NOTES = [
  {
    title: 'Reordenamiento de cadena en Firmware 76',
    detail:
      'Escribir los 11 bytes de 0x20 por separado es ignorado silenciosamente en v76. L-EFCS escribe la imagen completa de 448 bytes del edit buffer (espacio 1), igual que M-EFCS.',
  },
  {
    title: 'Seguimiento de footswitches (0x2B..0x35)',
    detail:
      'El estado on/off no viaja en el bloque de estado (read 0,86,espacio 2). L-EFCS relee solo los 11 bytes desde 0x2B en cada ciclo de ~900 ms sin tocar flash.',
  },
  {
    title: 'Acarreo aritmético en FLAG_UPLOAD',
    detail:
      'El CMD de subida se suma (0x41 + 8*len), no se aplica OR. Un trozo parcial de 731 B produce 0x41 + 0x16D8 = 0x1719; con OR el pedal descarta el frame.',
  },
  {
    title: 'Renombrado en vivo y guardado verificado',
    detail:
      'El nombre se envía con 20 write_u8 en 0x00 mientras escribes (con fallback a 448 B). Guardar ejecuta write bank + COMMIT + relectura de verificación.',
  },
];

export const CLI_TABS = [
  {
    id: 'run',
    label: 'Inicio y Diagnóstico',
    commands: [
      { cmd: 'cargo run --release', comment: 'Abre la interfaz gráfica nativa (egui)' },
      { cmd: 'cargo run --release -- --check', comment: 'Diagnóstico de catálogo, banco y puertos MIDI' },
      { cmd: 'l-efcs --probe', comment: 'Escribe y restaura una perilla para verificar comunicación' },
    ],
  },
  {
    id: 'buffer',
    label: 'Buffer y Cadena',
    commands: [
      { cmd: 'l-efcs --states', comment: 'Muestra on/off de los 11 bloques del edit buffer' },
      { cmd: 'l-efcs --rename "MI CRUNCH"', comment: 'Renombra el preset actual en el buffer (sin guardar)' },
      { cmd: 'l-efcs --chain', comment: 'Imprime el orden actual de la cadena de señal' },
      { cmd: 'l-efcs --chain --test', comment: 'Prueba ida y vuelta reversible del reordenamiento' },
    ],
  },
  {
    id: 'import',
    label: 'Importar NAM / IR',
    commands: [
      { cmd: 'l-efcs --import-nam "captura.nam" --slot 120 --name "MI AMP"', comment: 'Sube captura NAM A2-Lite al slot AMP 120' },
      { cmd: 'l-efcs --import-cab "cab.wav" --slot 100 --name "MI CAB" --level 50', comment: 'Remuestrea WAV a 44.1 kHz y guarda en CAB 100' },
      { cmd: 'l-efcs --import-nam "captura.nam" --audition-only', comment: 'Audiciona el modelo en el pedal sin escribir en flash' },
      { cmd: 'l-efcs --import-nam "captura.nam" --slot 120 --dry-run', comment: 'Imprime el blob SysEx en hex sin abrir el puerto MIDI' },
    ],
  },
  {
    id: 'backup',
    label: 'Respaldo',
    commands: [
      { cmd: 'l-efcs --backup', comment: 'Respaldo de solo lectura de los 160 slots a ~/.local/share/l-efcs/backups' },
    ],
  },
];

export const ROADMAP_ITEMS = [
  {
    title: 'Afinador y Looper',
    detail: 'Control completo vía mensajes CC 21–36 directamente desde la barra superior.',
    status: 'Planeado',
  },
  {
    title: 'Drum Machine',
    detail: 'Selector de patrones rítmicos, tempo sincronizado y nivel de mezcla.',
    status: 'Planeado',
  },
  {
    title: 'Actualización de Firmware',
    detail: 'Flasheo seguro de firmware del MK-300 desde Linux sin depender de Windows.',
    status: 'Investigación',
  },
  {
    title: 'Sync masiva de 160 slots',
    detail: 'Lectura en segundo plano de todos los nombres del banco al conectar.',
    status: 'En progreso',
  },
  {
    title: 'Formatos .am3data / .am4data y A2-Full',
    detail: 'Soporte para presets nativos AM3/AM4 (el MK-300 ejecuta A2-Lite por protocolo).',
    status: 'Investigación',
  },
];
