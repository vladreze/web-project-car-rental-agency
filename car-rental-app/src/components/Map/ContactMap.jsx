import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./ContactMap.module.css";

const SALON_LOCATION = [43.7384, 7.4246];

export default function ContactMap() {
  const mapElement = useRef(null);

  useEffect(() => {
    if (!mapElement.current) return undefined;

    const map = L.map(mapElement.current, { scrollWheelZoom: false }).setView(
      SALON_LOCATION,
      16,
    );
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);
    L.marker(SALON_LOCATION).addTo(map);

    return () => map.remove();
  }, []);

  return (
    <div
      className={styles.map}
      ref={mapElement}
      role="application"
      aria-label="Map showing Velore Monaco location"
    />
  );
}
