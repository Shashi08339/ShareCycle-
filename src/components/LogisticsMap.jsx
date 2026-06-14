import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const GUNTUR_LOCATIONS = {
  depot: { id: 'depot', name: 'Main Depot (Arundelpet)', coords: [16.3008, 80.4428] },
  donor: { id: 'donor', name: 'Donor House (Brodipet)', coords: [16.3155, 80.4532] },
  ngo1: { id: 'ngo1', name: 'Bal Vikas Kendra', coords: [16.3188, 80.4285] },
  ngo2: { id: 'ngo2', name: 'Mahila Seva Sadan', coords: [16.2842, 80.4592] },
  ngo3: { id: 'ngo3', name: 'Asha Foundation', coords: [16.3245, 80.4489] },
  intersection1: { id: 'int1', name: 'Brodipet Junction', coords: [16.3105, 80.4480] },
  intersection2: { id: 'int2', name: 'Nagarampalem Crossing', coords: [16.2950, 80.4390] }
};

// Heatmap density points based on category
const HEATMAP_POINTS = {
  Clothing: [
    { coords: [16.315, 80.452], count: 18, radius: 120 },
    { coords: [16.302, 80.440], count: 24, radius: 150 },
    { coords: [16.324, 80.430], count: 8, radius: 90 }
  ],
  Books: [
    { coords: [16.319, 80.428], count: 32, radius: 160 },
    { coords: [16.284, 80.459], count: 12, radius: 100 }
  ],
  Electronics: [
    { coords: [16.300, 80.442], count: 14, radius: 110 },
    { coords: [16.315, 80.453], count: 5, radius: 80 }
  ],
  Household: [
    { coords: [16.295, 80.439], count: 19, radius: 140 },
    { coords: [16.324, 80.448], count: 11, radius: 95 }
  ]
};

export default function LogisticsMap({
  routeAlgorithm = 'astar',
  setRoutingStats,
  activePickup,
  heatmapCategory = null,
  showHeatmap = false
}) {
  const mapContainerRef = useRef(null);
  const leafletMapRef = useRef(null);
  const routeLineRef = useRef(null);
  const truckMarkerRef = useRef(null);
  const heatmapLayerGroupRef = useRef(null);

  useEffect(() => {
    if (mapContainerRef.current && !leafletMapRef.current) {
      // Initialize map
      leafletMapRef.current = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([16.305, 80.445], 13);

      // Warm map tile theme
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        className: 'map-tiles-warm'
      }).addTo(leafletMapRef.current);

      // Create LayerGroup for Heatmap circles
      heatmapLayerGroupRef.current = L.layerGroup().addTo(leafletMapRef.current);

      // Add markers
      Object.keys(GUNTUR_LOCATIONS).forEach(key => {
        if (key.startsWith('intersection')) return;
        const item = GUNTUR_LOCATIONS[key];
        const isDepot = key === 'depot';
        const isDonor = key === 'donor';
        const isNgo = key.startsWith('ngo');

        let pinBg = 'bg-brand-muted';
        let iconHtml = '📍';
        if (isDepot) {
          pinBg = 'bg-brand-accent';
          iconHtml = '🏬';
        } else if (isDonor) {
          pinBg = 'bg-brand-secondary';
          iconHtml = '👤';
        } else if (isNgo) {
          pinBg = 'bg-brand-primary';
          iconHtml = '❤️';
        }

        const customHtml = `
          <div class="w-6 h-6 rounded-full ${pinBg} text-white flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-premium transition duration-150 hover:scale-110">
            <span>${iconHtml}</span>
          </div>
        `;

        const icon = L.divIcon({
          html: customHtml,
          className: 'custom-map-marker',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        const marker = L.marker(item.coords, { icon }).addTo(leafletMapRef.current);
        marker.bindTooltip(item.name, {
          permanent: false,
          direction: 'top',
          className: 'custom-map-tooltip'
        });
      });
    }

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  // Update Route / Driver Simulation
  useEffect(() => {
    if (!leafletMapRef.current) return;

    // Remove old route
    if (routeLineRef.current) {
      leafletMapRef.current.removeLayer(routeLineRef.current);
      routeLineRef.current = null;
    }
    // Remove old driver truck marker
    if (truckMarkerRef.current) {
      leafletMapRef.current.removeLayer(truckMarkerRef.current);
      truckMarkerRef.current = null;
    }

    const depotCoords = GUNTUR_LOCATIONS.depot.coords;
    const int1Coords = GUNTUR_LOCATIONS.intersection1.coords;
    const donorCoords = GUNTUR_LOCATIONS.donor.coords;
    const ngo1Coords = GUNTUR_LOCATIONS.ngo1.coords;
    const ngo2Coords = GUNTUR_LOCATIONS.ngo2.coords;
    const int2Coords = GUNTUR_LOCATIONS.intersection2.coords;

    let pathPoints = [];
    let distanceText = '—';
    let timeText = '—';
    let pathLabel = 'Idle';
    let savingsText = 'Calculating';

    if (routeAlgorithm === 'dijkstra') {
      pathPoints = [depotCoords, int1Coords, donorCoords, int1Coords, ngo1Coords];
      distanceText = '6.2 km';
      timeText = '14 mins';
      pathLabel = 'Depot → Brodipet → Bal Vikas';
      savingsText = 'Standard Loop';
    } else if (routeAlgorithm === 'astar') {
      pathPoints = [depotCoords, int1Coords, donorCoords, GUNTUR_LOCATIONS.ngo3.coords];
      distanceText = '4.6 km';
      timeText = '10 mins';
      pathLabel = 'Depot → Brodipet → Asha Fdn';
      savingsText = '25% Time Saved (Optimal)';
    } else {
      // Genetic VRP Optimization
      pathPoints = [depotCoords, int2Coords, ngo2Coords, int2Coords, depotCoords];
      distanceText = '8.2 km';
      timeText = '18 mins';
      pathLabel = 'Depot → Nagarampalem → Mahila Seva → Depot';
      savingsText = '31% Fuel Saved (Multi-stop)';
    }

    if (setRoutingStats) {
      setRoutingStats({
        distance: distanceText,
        time: timeText,
        path: pathLabel,
        savings: savingsText,
        status: 'Active'
      });
    }

    // Draw routing polyline
    routeLineRef.current = L.polyline(pathPoints, {
      color: routeAlgorithm === 'astar' ? '#16A34A' : routeAlgorithm === 'genetic' ? '#F59E0B' : '#2563EB',
      weight: 3,
      opacity: 0.8,
      dashArray: '6, 6'
    }).addTo(leafletMapRef.current);

    // Create moving volunteer icon
    const truckHtml = `
      <div class="w-7 h-7 rounded-lg bg-brand-dark border border-brand-primary text-white flex items-center justify-center shadow-premium">
        <span class="text-xs text-brand-primary">🚚</span>
      </div>
    `;
    const truckIcon = L.divIcon({
      html: truckHtml,
      className: 'custom-truck-marker',
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    truckMarkerRef.current = L.marker(pathPoints[0], { icon: truckIcon }).addTo(leafletMapRef.current);

    // Simulate vehicle movement
    let pointIndex = 0;
    const interval = setInterval(() => {
      if (!truckMarkerRef.current || !leafletMapRef.current) {
        clearInterval(interval);
        return;
      }
      pointIndex = (pointIndex + 1) % pathPoints.length;
      truckMarkerRef.current.setLatLng(pathPoints[pointIndex]);
    }, 4000);

    return () => clearInterval(interval);
  }, [routeAlgorithm]);

  // Update Heatmap overlays
  useEffect(() => {
    if (!leafletMapRef.current || !heatmapLayerGroupRef.current) return;

    // Clear old overlays
    heatmapLayerGroupRef.current.clearLayers();

    if (showHeatmap && heatmapCategory) {
      const points = HEATMAP_POINTS[heatmapCategory] || [];
      points.forEach(pt => {
        L.circle(pt.coords, {
          radius: pt.radius,
          color: '#16A34A',
          weight: 1.5,
          fillColor: '#22C55E',
          fillOpacity: 0.18 + (pt.count / 100),
          className: 'timeline-pulse'
        }).addTo(heatmapLayerGroupRef.current);
      });
    }
  }, [showHeatmap, heatmapCategory]);

  return (
    <div className="relative w-full rounded-[20px] overflow-hidden border border-brand-border shadow-premium">
      <div ref={mapContainerRef} className="w-full h-[320px] z-10" />
      
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur border border-brand-border px-3 py-2.5 rounded-xl text-[9px] font-bold text-brand-dark z-20 flex flex-col gap-1.5 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-accent flex items-center justify-center text-[6px]">🏬</div>
          <span>Operations Depot</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-secondary flex items-center justify-center text-[6px]">👤</div>
          <span>Donor Residence</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-primary flex items-center justify-center text-[6px]">❤️</div>
          <span>NGO Beneficiary</span>
        </div>
        {showHeatmap && (
          <div className="flex items-center gap-2 border-t border-brand-border pt-1.5 mt-0.5">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-success/20 border border-brand-success"></div>
            <span>Donation Density Zone</span>
          </div>
        )}
      </div>
    </div>
  );
}
