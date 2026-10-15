import { useEffect, useRef, useState } from 'react';
import { weddingData } from './data';
import { loadNaverMaps, NAVER_MAP_AUTH_ERROR } from './naverMaps';
import type { MapInstance } from './naverMaps';

export default function NaverMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let disposed = false;
    let map: MapInstance | undefined;
    let cleanupMap: (() => void) | undefined;
    const handleAuthError = () => {
      setStatus('error');
    };
    window.addEventListener(NAVER_MAP_AUTH_ERROR, handleAuthError);

    loadNaverMaps().then((maps) => {
      if (disposed || !mapRef.current) return;

      const position = new maps.LatLng(weddingData.location.lat, weddingData.location.lng);
      map = new maps.Map(mapRef.current, {
        center: position,
        zoom: 16,
        scrollWheel: true,
        pinchZoom: true,
        zoomControl: false,
      });

      const markerContent = document.createElement('div');
      markerContent.className = 'wedding-map-marker';
      const label = document.createElement('span');
      label.className = 'wedding-map-marker-label';
      label.textContent = weddingData.location.name;
      const pin = document.createElement('span');
      pin.className = 'wedding-map-marker-pin';
      pin.setAttribute('aria-hidden', 'true');
      markerContent.append(label, pin);

      const marker = new maps.Marker({
        map,
        position,
        title: weddingData.location.name,
        clickable: false,
        icon: {
          content: markerContent,
          anchor: new maps.Point(18, 40),
        },
      });
      // 지도 생성 후 SDK가 타일을 표시하도록 합니다. 인증 실패는 별도 콜백으로 처리합니다.
      setStatus('ready');
      cleanupMap = () => {
        marker.setMap(null);
        map?.destroy();
      };
    }).catch(() => {
      if (!disposed) {
        setStatus('error');
      }
    });

    return () => {
      disposed = true;
      window.removeEventListener(NAVER_MAP_AUTH_ERROR, handleAuthError);
      cleanupMap?.();
    };
  }, []);

  return (
    <div className="navi-map-wrapper">
      <div className="naver-map-frame">
        <div
          ref={mapRef}
          className="naver-map"
          role="region"
          aria-label={`${weddingData.location.name} 위치 지도`}
          aria-busy={status === 'loading'}
        />
        {status !== 'ready' && (
          <div className="naver-map-status" role="status">
            <i className={`fa-solid ${status === 'loading' ? 'fa-map-location-dot' : 'fa-location-dot'}`} aria-hidden="true" />
            <p>{status === 'loading' ? '지도를 불러오는 중입니다.' : '지도를 불러오지 못했습니다.'}</p>
            {status === 'error' && <span>아래 길찾기 버튼으로 위치를 확인해 주세요.</span>}
          </div>
        )}
      </div>
      <a
        href={weddingData.location.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="map-directions naver-map-directions"
      >
        <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
        <span>네이버 지도로 길찾기</span>
        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
      </a>
      <a
        href={`https://map.kakao.com/link/to/${encodeURIComponent(weddingData.location.name)},${weddingData.location.lat},${weddingData.location.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="map-directions kakao-map-directions"
      >
        <i className="fa-solid fa-location-dot" aria-hidden="true" />
        <span>카카오맵으로 길찾기</span>
        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
      </a>
    </div>
  );
}
