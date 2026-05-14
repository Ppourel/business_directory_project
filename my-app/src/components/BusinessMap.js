import React, { useEffect, useRef } from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import { Feature } from "ol";
import Point from "ol/geom/Point";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Icon, Style } from "ol/style";

const businesses = [
  {
    id: 1,
    name: "Green Café",
    lon: 88.3639,
    lat: 22.5726,
    address: "123 Main Street, Kolkata",
  },
  {
    id: 2,
    name: "Tech Hub",
    lon: 72.8777,
    lat: 19.076,
    address: "456 Tech Avenue, Mumbai",
  },
  {
    id: 3,
    name: "Elite Spa",
    lon: 77.209,
    lat: 28.6139,
    address: "Relax Street, Delhi",
  },
];

const BusinessMap = ({ selectedCoordinates }) => {
  const mapRef = useRef();
  const mapInstanceRef = useRef(); // Keep the map instance

  useEffect(() => {
    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([83.0, 23.5]), // Central India
        zoom: 4.8,
      }),
    });

    mapInstanceRef.current = map;

    const features = businesses.map((b) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat([b.lon, b.lat])),
        name: b.name,
        address: b.address,
      });

      feature.setStyle(
        new Style({
          image: new Icon({
            anchor: [0.5, 1],
            src: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
            scale: 0.05,
          }),
        })
      );

      return feature;
    });

    const vectorLayer = new VectorLayer({
      source: new VectorSource({
        features: features,
      }),
    });

    map.addLayer(vectorLayer);

    return () => map.setTarget(null);
  }, []);

  // Animate to selected location when changed
  useEffect(() => {
    if (selectedCoordinates && mapInstanceRef.current) {
      const view = mapInstanceRef.current.getView();
      view.animate({
        center: fromLonLat(selectedCoordinates),
        zoom: 13,
        duration: 1000,
      });
    }
  }, [selectedCoordinates]);

  return (
    <div style={{ padding: "20px" }}>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>Business Locations Map</h3>
      <div
        ref={mapRef}
        style={{
          width: "100%",
          height: "400px",
          borderRadius: "10px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
};

export default BusinessMap;
