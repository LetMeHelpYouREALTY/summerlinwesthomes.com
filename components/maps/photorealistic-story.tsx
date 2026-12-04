'use client';

import { useEffect, useRef, useState } from 'react';
import type { StoryStop } from '@/lib/summerlin-story';

const CESIUM_BASE = 'https://cdn.jsdelivr.net/npm/cesium@1.124.0/Build/Cesium';

type CesiumCartesian = object;

type CesiumViewer = {
  camera: {
    flyTo: (options: Record<string, unknown>) => void;
    setView: (options: Record<string, unknown>) => void;
  };
  scene: {
    primitives: { add: (tileset: unknown) => void };
    globe: { baseColor: unknown };
    sampleHeightMostDetailed: (positions: CesiumCartographic[]) => Promise<{ height?: number }[]>;
  };
  resolutionScale: number;
  destroy: () => void;
  isDestroyed: () => boolean;
};

type CesiumCartographic = object;

type CesiumApi = {
  Ion: { defaultAccessToken: string | null };
  Color: { TRANSPARENT: unknown };
  Viewer: new (container: HTMLElement, options: Record<string, unknown>) => CesiumViewer;
  Cartesian3: {
    fromDegrees: (longitude: number, latitude: number, height?: number) => CesiumCartesian;
  };
  Cartographic: {
    fromDegrees: (longitude: number, latitude: number) => CesiumCartographic;
  };
  Math: { toRadians: (degrees: number) => number };
  Cesium3DTileset: {
    fromUrl: (url: string) => Promise<unknown>;
  };
};

declare global {
  interface Window {
    CESIUM_BASE_URL?: string;
    Cesium?: CesiumApi;
  }
}

type PhotorealisticStoryProps = {
  stops: readonly StoryStop[];
  initialStopId: string;
};

type ViewMode = 'loading' | 'tiles' | 'map';

let cesiumLoad: Promise<CesiumApi> | null = null;

function loadCesium(): Promise<CesiumApi> {
  if (window.Cesium) return Promise.resolve(window.Cesium);
  if (cesiumLoad) return cesiumLoad;

  cesiumLoad = new Promise((resolve, reject) => {
    window.CESIUM_BASE_URL = `${CESIUM_BASE}/`;
    if (!document.querySelector('link[data-cesium-widgets]')) {
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = `${CESIUM_BASE}/Widgets/widgets.css`;
      stylesheet.dataset.cesiumWidgets = 'true';
      document.head.appendChild(stylesheet);
    }
    const script = document.createElement('script');
    script.src = `${CESIUM_BASE}/Cesium.js`;
    script.async = true;
    script.onload = () => {
      if (window.Cesium) {
        resolve(window.Cesium);
        return;
      }
      reject(new Error('Cesium loaded without a global'));
    };
    script.onerror = () => reject(new Error('Cesium script failed'));
    document.head.appendChild(script);
  });

  return cesiumLoad;
}

async function cameraOptions(viewer: CesiumViewer, cesium: CesiumApi, stop: StoryStop) {
  let groundMeters = 0;
  try {
    const [sampled] = await viewer.scene.sampleHeightMostDetailed([
      cesium.Cartographic.fromDegrees(stop.lng, stop.lat),
    ]);
    groundMeters = sampled?.height ?? 0;
  } catch {
    groundMeters = 0;
  }
  return {
    destination: cesium.Cartesian3.fromDegrees(
      stop.lng,
      stop.lat,
      groundMeters + stop.heightMeters,
    ),
    orientation: {
      heading: cesium.Math.toRadians(stop.headingDegrees),
      pitch: cesium.Math.toRadians(-35),
      roll: 0,
    },
  };
}

function moveCamera(
  viewer: CesiumViewer,
  options: Record<string, unknown>,
) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    viewer.camera.setView(options);
    return;
  }
  viewer.camera.flyTo({ ...options, duration: 2.4 });
}

function mapsEmbedSrc(stop: StoryStop): string {
  const query = encodeURIComponent(`${stop.lat},${stop.lng}`);
  return `https://maps.google.com/maps?q=${query}&z=16&output=embed`;
}

export default function PhotorealisticStory({
  stops,
  initialStopId,
}: PhotorealisticStoryProps) {
  const stopIds = new Set(stops.map((stop) => stop.id));
  const startStopId = stopIds.has(initialStopId) ? initialStopId : stops[0]?.id ?? initialStopId;
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<CesiumViewer | null>(null);
  const cesiumRef = useRef<CesiumApi | null>(null);
  const hasTilesKey = Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  const [activeId, setActiveId] = useState(startStopId);
  const [mode, setMode] = useState<ViewMode>(hasTilesKey ? 'loading' : 'map');
  const [playing, setPlaying] = useState(false);
  const activeStop = stops.find((stop) => stop.id === activeId) ?? stops[0];

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !containerRef.current) {
      setMode('map');
      return;
    }

    const container = containerRef.current;
    let cancelled = false;

    async function start(key: string) {
      let viewer: CesiumViewer | null = null;
      try {
        const cesium = await loadCesium();
        if (cancelled) return;
        cesium.Ion.defaultAccessToken = null;
        viewer = new cesium.Viewer(container, {
          baseLayer: false,
          baseLayerPicker: false,
          animation: false,
          timeline: false,
          geocoder: false,
          homeButton: false,
          sceneModePicker: false,
          navigationHelpButton: false,
          fullscreenButton: false,
          infoBox: false,
          selectionIndicator: false,
        });
        viewer.scene.globe.baseColor = cesium.Color.TRANSPARENT;
        viewer.resolutionScale = Math.min(window.devicePixelRatio || 1, 2);
        const tileset = await cesium.Cesium3DTileset.fromUrl(
          `https://tile.googleapis.com/v1/3dtiles/root.json?key=${encodeURIComponent(key)}`,
        );
        if (cancelled) {
          viewer.destroy();
          return;
        }
        viewer.scene.primitives.add(tileset);
        viewerRef.current = viewer;
        cesiumRef.current = cesium;
        setMode('tiles');
      } catch {
        if (viewer && !viewer.isDestroyed()) viewer.destroy();
        if (!cancelled) setMode('map');
      }
    }

    void start(apiKey);

    return () => {
      cancelled = true;
      const viewer = viewerRef.current;
      viewerRef.current = null;
      cesiumRef.current = null;
      if (viewer && !viewer.isDestroyed()) viewer.destroy();
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    const cesium = cesiumRef.current;
    if (mode !== 'tiles' || !viewer || !cesium || !activeStop) return;
    let cancelled = false;
    void cameraOptions(viewer, cesium, activeStop).then((options) => {
      if (cancelled || viewer.isDestroyed()) return;
      moveCamera(viewer, options);
    });
    return () => {
      cancelled = true;
    };
  }, [activeStop, mode]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveId((current) => {
        const index = stops.findIndex((stop) => stop.id === current);
        const next = stops[(index + 1) % stops.length];
        return next?.id ?? current;
      });
    }, 7000);
    return () => window.clearInterval(timer);
  }, [playing, stops]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get('chapter') === activeId) return;
    url.searchParams.set('chapter', activeId);
    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, [activeId]);

  function chooseStop(id: string) {
    setPlaying(false);
    setActiveId(id);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#c6a769]/40 bg-[#0b1226] shadow-xl">
      <div className="relative h-[28rem] bg-[#0b1226] md:h-[70vh] md:min-h-[36rem]">
        <div ref={containerRef} className="h-full w-full" aria-hidden={mode !== 'tiles'} />
        {mode !== 'tiles' && activeStop ? (
          <iframe
            title={`Map of ${activeStop.title}`}
            src={mapsEmbedSrc(activeStop)}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : null}
        {mode === 'loading' ? (
          <p className="absolute left-4 top-4 rounded-full bg-[#0b1226]/80 px-3 py-1 text-xs font-semibold tracking-wide text-white">
            Loading photorealistic tiles
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 border-t border-white/10 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Story stops">
          {stops.map((stop, index) => {
            const selected = stop.id === activeId;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => chooseStop(stop.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selected
                    ? 'bg-[#d8c58e] text-[#0b1226]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {index + 1}. {stop.title}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          className="rounded-full border border-[#d8c58e] px-4 py-2 text-sm font-semibold text-[#d8c58e] hover:bg-[#d8c58e] hover:text-[#0b1226]"
          aria-pressed={playing}
        >
          {playing ? 'Pause tour' : 'Play tour'}
        </button>
      </div>

      {activeStop ? (
        <div className="border-t border-white/10 px-5 py-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c58e]">
            {activeStop.address}
          </p>
          <h3 className="mt-1 font-serif text-2xl">{activeStop.title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/85">{activeStop.body}</p>
        </div>
      ) : null}

      <p className="border-t border-white/10 px-5 py-3 text-[11px] leading-relaxed text-white/60">
        Photorealistic 3D tiles and map data © Google. Landsat / Copernicus · IBCAO · Data SIO,
        NOAA, U.S. Navy, NGA, GEBCO · U.S. Geological Survey. Tour pattern adapted from Google’s
        open-source 3D Storytelling sample.
      </p>
    </div>
  );
}
