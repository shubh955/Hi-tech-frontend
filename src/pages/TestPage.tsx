import React, { useEffect, useRef, useState } from 'react';
import '@google/model-viewer';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Hand } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EnquiryModal } from '../components/EnquiryModal';
import flatWallTankModel from '../assets/3d-images/01 Flat Wall Tank.glb?url';
import frRadiatorModel from '../assets/3d-images/04 FR Type Radiator.glb?url';
import flatWallTank from '../assets/images/1. Flat Wall Tank.webp';
import padMountedTank from '../assets/images/2. Pad Mounted Tank.webp';
import corrugatedTank from '../assets/images/3. Corrugated Tank.webp';
import typeRadiat1 from '../assets/images/05_FR_Type_Radiator.webp';
import typeRadiat2 from '../assets/images/04_FG_Type_Radiator.webp';
import typeRadiat3 from '../assets/images/06_Fin Cut_Type_Radiator.webp';

const FLATWALL_OPTIONS = [
  { src: flatWallTank, label: 'Flat Wall Tank', file: '1. Flat Wall Tank' },
  { src: padMountedTank, label: 'Pad Mounted Tank', file: '2. Pad Mounted Tank' },
  { src: corrugatedTank, label: 'Corrugated Tank', file: '3. Corrugated Tank' },
  { src: typeRadiat1, label: 'Radiators first View', file: '05_FR_Type_Radiator' },
  { src: typeRadiat2, label: 'Radiators second View', file: '04_FG_Type_Radiator' },
  { src: typeRadiat3, label: 'Radiators third View', file: '06_Fin Cut_Type_Radiator' },
];

// Let TypeScript/JSX accept the <model-viewer> web component
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        poster?: string;
        ar?: boolean;
        'camera-controls'?: boolean;
        'auto-rotate'?: boolean;
        'auto-rotate-delay'?: number;
        'rotation-per-second'?: string;
        'shadow-intensity'?: string;
        'environment-image'?: string;
        exposure?: string;
        'tone-mapping'?: string;
        'touch-action'?: string;
        'interaction-prompt'?: string;
        'camera-orbit'?: string;
        'camera-target'?: string;
        'field-of-view'?: string;
        'min-camera-orbit'?: string;
        'max-camera-orbit'?: string;
      };
    }
  }
}

type ModelViewerElement = HTMLElement & {
  cameraOrbit: string;
  fieldOfView: string;
  autoRotate: boolean;
  resetTurntableRotation: (theta?: number) => void;
  jumpCameraToGoal: () => void;
};

// Always render at full resolution. By default model-viewer drops to as low as
// half resolution when it thinks the device is slow, which blurs fine CAD detail.
const ModelViewerClass = customElements.get('model-viewer') as unknown as { minimumRenderScale: number } | undefined;
if (ModelViewerClass) ModelViewerClass.minimumRenderScale = 1;

// Camera framing per model. These files sit far from their origin, and their instanced
// bolts make model-viewer measure them much larger than they are, so automatic framing
// shows them tiny and off-centre. Each config aims the camera at the model itself
// (target = centre of its real bounding box). Not needed for files exported centred.
type CameraConfig = { target: string; orbit: string; fov: string; minRadius: string; maxRadius: string };

const MODELS = {
  flatWallTank: {
    src: flatWallTankModel,
    alt: '3D model of the Hi-Tech flat wall transformer tank',
    camera: { target: '27.4m 2.4m 0m', orbit: '45deg 70deg 16m', fov: '30deg', minRadius: '5m', maxRadius: '25m' },
  },
  frRadiator: {
    src: frRadiatorModel,
    alt: '3D model of the Hi-Tech FR type radiator',
    camera: { target: '16.32m 1.36m 0m', orbit: '45deg 75deg 6.5m', fov: '30deg', minRadius: '1.5m', maxRadius: '12m' },
  },
} satisfies Record<string, { src: string; alt: string; camera: CameraConfig }>;

type ModelShowcaseProps = { src: string; alt: string; camera: CameraConfig };

const ModelShowcase: React.FC<ModelShowcaseProps> = ({ src, alt, camera }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const onProgress = (e: Event) => {
      setProgress((e as CustomEvent<{ totalProgress: number }>).detail.totalProgress);
    };
    const onError = () => setHasError(true);
    viewer.addEventListener('progress', onProgress);
    viewer.addEventListener('error', onError);
    return () => {
      viewer.removeEventListener('progress', onProgress);
      viewer.removeEventListener('error', onError);
    };
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleRotation = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.autoRotate = !isRotating;
    setIsRotating(!isRotating);
  };

  const resetView = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.cameraOrbit = camera.orbit;
    viewer.fieldOfView = camera.fov;
    viewer.resetTurntableRotation(0);
    viewer.jumpCameraToGoal();
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      frameRef.current?.requestFullscreen();
    }
  };

  const controlBtn =
    'inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#083260] shadow-md border border-[#083260]/10 hover:bg-[#159640] hover:text-white transition-colors';

  return (
    <div
      ref={frameRef}
      className={`relative w-full overflow-hidden bg-gradient-to-b from-[#f4f7fb] to-[#e3eaf3] ${
        isFullscreen ? 'h-screen' : 'h-[420px] sm:h-[520px] lg:h-[600px] rounded-2xl border border-[#083260]/10 shadow-xl'
      }`}
    >
      <model-viewer
        ref={viewerRef}
        src={src}
        alt={alt}
        camera-controls
        auto-rotate
        auto-rotate-delay={0}
        rotation-per-second="20deg"
        camera-target={camera.target}
        camera-orbit={camera.orbit}
        field-of-view={camera.fov}
        min-camera-orbit={`auto auto ${camera.minRadius}`}
        max-camera-orbit={`auto auto ${camera.maxRadius}`}
        shadow-intensity="1"
        environment-image="legacy"
        tone-mapping="neutral"
        exposure="0.7"
        touch-action="pan-y"
        interaction-prompt="none"
        ar
        style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
      />

      {/* Loading bar */}
      {progress < 1 && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none">
          <div className="w-48 h-1.5 bg-[#083260]/10 rounded-full overflow-hidden">
            <div className="h-full bg-[#159640] transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <span className="text-sm text-[#083260]/70">Loading 3D model… {Math.round(progress * 100)}%</span>
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-red-600">
          The 3D model could not be loaded.
        </div>
      )}

      {/* Hint */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#083260] shadow-sm">
        <Hand className="w-3.5 h-3.5" />
        Drag to rotate · Scroll / pinch to zoom
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button type="button" onClick={toggleRotation} className={controlBtn} aria-label={isRotating ? 'Pause rotation' : 'Play rotation'} title={isRotating ? 'Pause rotation' : 'Play rotation'}>
          {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button type="button" onClick={resetView} className={controlBtn} aria-label="Reset view" title="Reset view">
          <RotateCcw className="w-4 h-4" />
        </button>
        <button type="button" onClick={toggleFullscreen} className={controlBtn} aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'} title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

type ModelSectionProps = {
  title: string;
  description: string;
  model: ModelShowcaseProps;
  headingLevel: 'h1' | 'h2';
  className?: string;
};

const ModelSection: React.FC<ModelSectionProps> = ({ title, description, model, headingLevel: Heading, className }) => (
  <section className={className}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div className="lg:col-span-4">
        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#159640] mb-4">
          3D Product View
        </span>
        <Heading className="text-3xl sm:text-4xl font-bold text-[#083260] leading-tight mb-5">{title}</Heading>
        <p className="text-base text-black/70 leading-relaxed mb-6">
          {description} The model rotates automatically. Drag to turn it, scroll or pinch to zoom, and use the
          buttons to pause, reset or view it fullscreen.
        </p>
        <ul className="space-y-2 text-sm text-black/70">
          <li className="flex gap-2"><span className="text-[#159640]">●</span> Interactive 360° rotation</li>
          <li className="flex gap-2"><span className="text-[#159640]">●</span> Zoom in on details</li>
          <li className="flex gap-2"><span className="text-[#159640]">●</span> View in your space with AR on supported phones</li>
        </ul>
      </div>

      <div className="lg:col-span-8">
        <ModelShowcase {...model} />
      </div>
    </div>
  </section>
);

export default function TestPage() {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#000000] font-['Raleway',sans-serif] flex flex-col">
      <Header onOpenEnquiry={() => setIsEnquiryModalOpen(true)} />

      <main className="flex-1 w-full">
        <ModelSection
          title="Flat Wall Tank"
          description="Explore the flat wall tank in full 3D."
          model={MODELS.flatWallTank}
          headingLevel="h1"
          className="pt-16 lg:pt-24 pb-12 lg:pb-16"
        />

        <ModelSection
          title="FR Type Radiator"
          description="Explore the FR type radiator in full 3D."
          model={MODELS.frRadiator}
          headingLevel="h2"
          className="pb-16 lg:pb-24"
        />

        {/* Rendered image options for client review */}
        <section className="pb-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#159640] mb-4">
                Rendered Images
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#083260] leading-tight mb-3">
                Tank & Radiator Renders
              </h2>
              <p className="text-base text-black/70 leading-relaxed">
                Compare the rendered views below with the 3D model above.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FLATWALL_OPTIONS.map((item) => (
                <figure
                  key={item.file}
                  className="group overflow-hidden rounded-2xl border border-[#083260]/10 bg-gradient-to-b from-[#f4f7fb] to-[#e3eaf3] shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={`Flatwall tank render, ${item.label}`}
                      loading="lazy"
                      className="w-full h-full object-cover p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-5 py-4 bg-white border-t border-[#083260]/10">
                    <span className="font-semibold text-[#083260]">{item.label}</span>
                    <span className="text-xs text-black/50">{item.file}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        prefillTopic="Transformer Tanks"
      />
    </div>
  );
}
