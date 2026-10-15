export interface MapInstance {
  destroy(): void;
}

interface LatLng {
  lat(): number;
  lng(): number;
}

interface Point {
  x: number;
  y: number;
}

export interface NaverMaps {
  LatLng: new (lat: number, lng: number) => LatLng;
  Point: new (x: number, y: number) => Point;
  Map: new (element: HTMLElement, options: {
    center: LatLng;
    zoom: number;
    scrollWheel: boolean;
    pinchZoom: boolean;
    zoomControl: boolean;
  }) => MapInstance;
  Marker: new (options: {
    map: MapInstance;
    position: LatLng;
    title: string;
    clickable: boolean;
    icon: { content: HTMLElement; anchor: Point };
  }) => { setMap(map: MapInstance | null): void };
}

declare global {
  interface Window {
    naver?: { maps: NaverMaps };
    navermap_authFailure?: () => void;
  }
}

export const NAVER_MAP_AUTH_ERROR = 'wedding-map-auth-error';
const NAVER_MAP_CLIENT_ID = 'vqc86zx415';
let sdkPromise: Promise<NaverMaps> | undefined;

export function loadNaverMaps(): Promise<NaverMaps> {
  if (window.naver?.maps) return Promise.resolve(window.naver.maps);
  if (sdkPromise) return sdkPromise;

  // React StrictMode에서도 SDK를 한 번만 요청합니다.
  sdkPromise = new Promise<NaverMaps>((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => {
      clearTimeout(timeout);
      script.remove();
      reject(new Error('네이버 지도 SDK를 불러오지 못했습니다.'));
    };
    const timeout = window.setTimeout(fail, 15000);

    window.navermap_authFailure = () => {
      window.dispatchEvent(new Event(NAVER_MAP_AUTH_ERROR));
    };
    script.onload = () => {
      clearTimeout(timeout);
      if (window.naver?.maps) resolve(window.naver.maps);
      else fail();
    };
    script.async = true;
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${NAVER_MAP_CLIENT_ID}`;
    script.onerror = fail;
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    sdkPromise = undefined;
    throw error;
  });

  return sdkPromise;
}
