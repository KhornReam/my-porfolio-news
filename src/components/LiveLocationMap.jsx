import { useEffect, useMemo, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useLanguage } from "../contexts/LanguageContext";
import cambodiaFlag from "../assets/flag-cambodia.svg";

function MapFlyCenter({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], position.zoom || 13, {
        animate: true,
        duration: 1.4,
      });
    }
  }, [map, position]);
  return null;
}

export default function LiveLocationMap() {
  const { lang } = useLanguage();
  const [activeCityIndex, setActiveCityIndex] = useState(0);

  const cambodiaCities = useMemo(
    () => [
      {
        id: "phnom-penh",
        name: lang === "km" ? "ភ្នំពេញ" : "Phnom Penh",
        tag: lang === "km" ? "បច្ចេកវិទ្យា និងការអប់រំ" : "Tech & Education Base",
        landmark: "Passerelles numériques Cambodia (PNC)",
        coords: [11.5564, 104.9282],
        zoom: 13,
      },
      {
        id: "kampong-thom",
        name: lang === "km" ? "កំពង់ធំ" : "Kampong Thom",
        tag: lang === "km" ? "ស្រុកកំណើត" : "Hometown & Roots",
        landmark: "Born & Raised in Cambodia",
        coords: [12.7111, 104.8887],
        zoom: 12,
      },
    ],
    [lang]
  );

  const activeCity = cambodiaCities[activeCityIndex];
  const radarIcon = useMemo(
    () => L.divIcon({
      className: "modern-radar-marker",
      html: '<div class="radar-pulse-ring"></div><div class="radar-core-dot"></div>',
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    }),
    []
  );

  return (
    <div className="location-map-wrap">
      <div className="map-glass-topbar">
        <div className="map-hq-badge">
          <span className="live-radar-indicator" aria-hidden="true"></span>
          <span className="hq-text">
            CAMBODIA HQ &middot; {activeCity.name}
          </span>
        </div>
        <div className="map-city-tabs" role="tablist">
          {cambodiaCities.map((city, idx) => (
            <button
              key={city.id}
              type="button"
              className={`map-city-pill ${activeCityIndex === idx ? "active" : ""}`}
              onClick={() => setActiveCityIndex(idx)}
              role="tab"
              aria-selected={activeCityIndex === idx}
            >
              <span>{city.name}</span>
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        className="location-map-visual"
        center={activeCity.coords}
        zoom={activeCity.zoom}
        scrollWheelZoom={false}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <MapFlyCenter position={{ lat: activeCity.coords[0], lng: activeCity.coords[1], zoom: activeCity.zoom }} />
        {cambodiaCities.map((city) => (
          <Marker key={city.id} position={city.coords} icon={radarIcon}>
            <Popup className="custom-glass-popup">
              <div className="popup-body">
                <strong>{city.name}</strong>
                <span>{city.landmark}</span>
                <small>{city.tag}</small>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="map-bottom-bar">
        <div className="map-coords-pill">
          <FaMapMarkerAlt className="coords-icon" />
          <span>{activeCity.coords[0].toFixed(4)}&#176; N, {activeCity.coords[1].toFixed(4)}&#176; E &middot; ICT (UTC+7)</span>
        </div>
        <div className="map-flag-pill">
          <img src={cambodiaFlag} alt="Cambodia" className="flag-icon" loading="lazy" />
          <span>Cambodia</span>
        </div>
      </div>
    </div>
  );
}
