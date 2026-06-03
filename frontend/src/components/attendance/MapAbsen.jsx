  import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Circle,
  } from "react-leaflet";
  import L from "leaflet";
  import { useMemo, useEffect } from "react";

  import markerIcon from "leaflet/dist/images/marker-icon.png";
  import markerShadow from "leaflet/dist/images/marker-shadow.png";

  const icon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
  });

  // =========================
  // HITUNG JARAK
  // =========================
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;

    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) *
        Math.cos(φ2) *
        Math.sin(Δλ / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  // =========================
  // COMPONENT
  // =========================
  export default function MapAbsen({
    userLocation,
    kantor,
    setDistance,
  }) {
    // 🔥 hitung jarak
    const distance = useMemo(() => {
      if (!userLocation) return null;

      return getDistance(
        userLocation[0],
        userLocation[1],
        kantor[0],
        kantor[1]
      );
    }, [userLocation, kantor]);

    // 🔥 kirim ke parent (Home.jsx)
    useEffect(() => {
      if (distance !== null && setDistance) {
        setDistance(distance);
      }
    }, [distance, setDistance]);

    // ❌ jangan render kalau belum ada lokasi
    if (!kantor) return null;

    return (
      <div>
        <MapContainer
          key={userLocation?.join(",") || "default"} // 🔥 anti bug
          center={kantor}
          zoom={15}
          style={{ height: "300px", width: "100%" }} // 🔥 WAJIB
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* 🔵 AREA KANTOR */}
          <Circle
            center={kantor}
            radius={100}
            pathOptions={{ color: "green" }}
          />

          {/* 📍 KANTOR */}
          <Marker position={kantor} icon={icon}>
            <Popup>Kantor</Popup>
          </Marker>

          {/* 📍 USER */}
          {userLocation && (
            <Marker position={userLocation} icon={icon}>
              <Popup>
                Lokasi Kamu <br />
                Jarak: {Math.round(distance)} meter
              </Popup>
            </Marker>
          )}
        </MapContainer>

        {/* INFO JARAK */}
        {distance !== null && (
          <p className="mt-2 text-sm text-gray-600">
            Jarak ke kantor:{" "}
            <b>{Math.round(distance)} meter</b>
          </p>
        )}
      </div>
    );
  }