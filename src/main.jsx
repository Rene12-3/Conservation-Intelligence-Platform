import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const species = ["Elephant", "Lion", "Grevy Zebra", "Reticulated Giraffe", "Rhino", "Buffalo"];
const zones = ["Mukutan North", "Mukutan Valley", "Laikipia Ridge", "Ewaso Corridor", "Tourism Core"];

const monthlyData = [
  { month: "Jan", sightings: 920, patrol: 64, incidents: 19, tourism: 1850, rainfall: 42 },
  { month: "Feb", sightings: 1040, patrol: 69, incidents: 16, tourism: 2120, rainfall: 35 },
  { month: "Mar", sightings: 1180, patrol: 72, incidents: 14, tourism: 2320, rainfall: 78 },
  { month: "Apr", sightings: 1320, patrol: 77, incidents: 11, tourism: 1980, rainfall: 124 },
  { month: "May", sightings: 1260, patrol: 81, incidents: 9, tourism: 1760, rainfall: 112 },
  { month: "Jun", sightings: 1410, patrol: 84, incidents: 8, tourism: 2440, rainfall: 54 },
  { month: "Jul", sightings: 1580, patrol: 88, incidents: 7, tourism: 3180, rainfall: 31 },
  { month: "Aug", sightings: 1690, patrol: 91, incidents: 6, tourism: 3560, rainfall: 27 },
  { month: "Sep", sightings: 1510, patrol: 86, incidents: 9, tourism: 3040, rainfall: 38 },
  { month: "Oct", sightings: 1390, patrol: 82, incidents: 12, tourism: 2660, rainfall: 63 },
  { month: "Nov", sightings: 1210, patrol: 75, incidents: 15, tourism: 2230, rainfall: 96 },
  { month: "Dec", sightings: 1450, patrol: 79, incidents: 13, tourism: 2890, rainfall: 72 }
];

const sightings = [
  { id: 1, x: 43, y: 34, species: "Elephant", zone: "Ewaso Corridor", count: 38, risk: "medium" },
  { id: 2, x: 51, y: 45, species: "Lion", zone: "Mukutan Valley", count: 11, risk: "high" },
  { id: 3, x: 57, y: 27, species: "Grevy Zebra", zone: "Laikipia Ridge", count: 54, risk: "low" },
  { id: 4, x: 36, y: 57, species: "Reticulated Giraffe", zone: "Tourism Core", count: 22, risk: "low" },
  { id: 5, x: 66, y: 56, species: "Rhino", zone: "Mukutan North", count: 7, risk: "high" },
  { id: 6, x: 28, y: 42, species: "Buffalo", zone: "Mukutan Valley", count: 61, risk: "medium" },
  { id: 7, x: 72, y: 38, species: "Elephant", zone: "Laikipia Ridge", count: 29, risk: "medium" },
  { id: 8, x: 48, y: 68, species: "Lion", zone: "Tourism Core", count: 8, risk: "high" }
];

const layers = {
  wildlife: { label: "Wildlife sightings", color: "#d8a44b" },
  patrols: { label: "Patrol routes", color: "#6dd5b7" },
  water: { label: "Water sources", color: "#5fb4ff" },
  incidents: { label: "Incident hotspots", color: "#ff6f61" },
  vegetation: { label: "Vegetation health", color: "#86c66b" },
  tourism: { label: "Tourist routes", color: "#c6a6ff" }
};

const etlSteps = [
  ["GPS Logs", "Patrol tracks, ranger check-ins, incident coordinates and route timestamps from field devices"],
  ["Cleaning", "Repair GPS formats, remove duplicates, normalize species names and validate missing timestamps"],
  ["Database", "PostgreSQL/PostGIS warehouse with curated wildlife, operations, tourism and climate marts"],
  ["Analytics", "SQL, Pandas, GeoPandas, Plotly and Leaflet layers for operational intelligence"],
  ["Predictions", "Random Forest, XGBoost, clustering and time-series forecasts scored by conservancy zone"],
  ["Dashboard", "Executive KPI cards, risk alerts, geospatial layers and decision-ready conservation views"]
];

const predictions = [
  { title: "Poaching Risk Prediction", model: "Random Forest", score: "84%", confidence: 84, signal: "Rising near Ewaso Corridor after dusk", action: "Add night patrol sweep and camera trap check." },
  { title: "Wildlife Migration Forecast", model: "Clustering + Time Series", score: "91%", confidence: 91, signal: "Elephant herds shifting toward permanent water", action: "Protect northern water route and tourist buffer." },
  { title: "Drought Risk Level", model: "XGBoost", score: "High", confidence: 78, signal: "Rainfall anomaly and NDVI decline in north-east blocks", action: "Prioritize borehole uptime and grazing alerts." },
  { title: "Tourism Demand Forecast", model: "Prophet / ARIMA", score: "+18%", confidence: 88, signal: "Peak bookings expected in July-August migration window", action: "Move guide capacity into wildlife-rich routes." },
  { title: "Human-Wildlife Conflict Prediction", model: "Gradient Boosting", score: "72%", confidence: 72, signal: "Fence-line crop areas need early response patrols", action: "Send community liaison alert before dusk." }
];

const rangerPatrols = [
  { unit: "Alpha", zone: "Ewaso Corridor", coverage: 93, km: 148, incidents: 3, response: "11 min", status: "On track" },
  { unit: "Bravo", zone: "Mukutan Valley", coverage: 76, km: 112, incidents: 7, response: "19 min", status: "Watch" },
  { unit: "Charlie", zone: "Laikipia Ridge", coverage: 68, km: 96, incidents: 5, response: "24 min", status: "Gap" },
  { unit: "Delta", zone: "Tourism Core", coverage: 89, km: 131, incidents: 2, response: "9 min", status: "On track" }
];

const tourismZones = [
  { zone: "Tourism Core", visits: 12400, rating: 4.8, sightings: 2140, revenue: "$1.42M" },
  { zone: "Ewaso Corridor", visits: 7820, rating: 4.6, sightings: 1820, revenue: "$840K" },
  { zone: "Laikipia Ridge", visits: 5940, rating: 4.5, sightings: 1510, revenue: "$610K" },
  { zone: "Mukutan Valley", visits: 3860, rating: 4.2, sightings: 980, revenue: "$390K" }
];

const climateSignals = [
  { label: "Rainfall anomaly", value: "-22%", score: 62, status: "Below normal" },
  { label: "Vegetation health", value: "0.48 NDVI", score: 48, status: "Declining" },
  { label: "Water availability", value: "71%", score: 71, status: "Stable" },
  { label: "Environmental stress", value: "0.63", score: 63, status: "Watch" }
];

const dataSources = [
  { source: "Excel sheets", quality: 71, issue: "duplicate sightings and inconsistent species names" },
  { source: "GPS ranger logs", quality: 84, issue: "missing points when devices lose signal" },
  { source: "Camera trap records", quality: 77, issue: "unlabeled files and timestamp drift" },
  { source: "Tourism records", quality: 88, issue: "booking exports need zone matching" },
  { source: "Weather APIs", quality: 92, issue: "station gaps filled from satellite estimates" },
  { source: "Satellite data", quality: 80, issue: "cloud cover masking vegetation readings" }
];

const mukutanInsights = [
  { label: "Elephant sightings this month", value: "247", note: "largest clusters near Ewaso water access" },
  { label: "Western corridor patrol gap", value: "31%", note: "coverage below protection threshold" },
  { label: "Rainfall anomaly", value: "-22%", note: "low rainfall detected across northern grazing blocks" },
  { label: "Tourist density", value: "High", note: "highest near river routes and predator viewing zones" },
  { label: "Night predator movement", value: "+18%", note: "increased activity around Mukutan Valley" }
];

const predictiveAlerts = [
  "High poaching risk detected in northern corridor",
  "Elephant migration expected toward permanent water zones",
  "Tourism demand expected to rise by 18%",
  "Vegetation stress increasing in eastern sector"
];

function App() {
  const [theme, setTheme] = useState("dark");
  const [activeModule, setActiveModule] = useState("Executive");
  const [selectedSpecies, setSelectedSpecies] = useState("All species");
  const [selectedZone, setSelectedZone] = useState("All zones");
  const [selectedLayer, setSelectedLayer] = useState("wildlife");

  const filteredSightings = useMemo(() => {
    return sightings.filter((sighting) => {
      const speciesMatch = selectedSpecies === "All species" || sighting.species === selectedSpecies;
      const zoneMatch = selectedZone === "All zones" || sighting.zone === selectedZone;
      return speciesMatch && zoneMatch;
    });
  }, [selectedSpecies, selectedZone]);

  const kpis = [
    { label: "Wildlife Sightings", value: "15,960", delta: "+12.4%", detail: "verified records this year" },
    { label: "Patrol Coverage", value: "82%", delta: "+7.8%", detail: "active conservancy grid" },
    { label: "Conservation Risk Monitoring", value: "139", delta: "-18.2%", detail: "poaching and conflict reports" },
    { label: "Tourist Activity", value: "30.0K", delta: "+21.6%", detail: "visitors and guided drives" },
    { label: "Rainfall Levels", value: "72mm", delta: "-22%", detail: "latest monthly rainfall signal" },
    { label: "Vegetation Health", value: "0.48", delta: "watch", detail: "NDVI and pasture condition index" }
  ];

  return (
    <main className={`app ${theme}`}>
      <header className="hero">
        <nav className="topbar">
          <div>
            <p className="eyebrow">Kenya Conservation Intelligence OS</p>
            <h1>AI-Powered Conservation Intelligence Platform</h1>
          </div>
          <div className="top-actions">
            <button className="ghost-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
            <button className="primary-button">Live command view</button>
          </div>
        </nav>

        <section className="hero-stage">
          <div className="mission">
            <div>
              <span className="status-dot" />
              <strong>Transforming fragmented wildlife, climate, and tourism data into actionable intelligence for conservation leaders.</strong>
            </div>
            <p>
              Built for CEOs, donors, conservancy managers and tourism stakeholders who need one operating view across
              wildlife protection, ranger operations, climate resilience and visitor value.
            </p>
          </div>
          <div className="hero-map-card" aria-label="Kenya map intelligence preview">
            <MiniKenyaMap />
            <div className="animated-metrics">
              <span>Live sightings +12%</span>
              <span>Patrol grid 82%</span>
              <span>Risk alerts 17</span>
            </div>
          </div>
        </section>
      </header>

      <section className="kpi-grid">
        {kpis.map((kpi) => (
          <article className="kpi-card" key={kpi.label}>
            <p>{kpi.label}</p>
            <div>
              <strong>{kpi.value}</strong>
              <span>{kpi.delta}</span>
            </div>
            <small>{kpi.detail}</small>
          </article>
        ))}
      </section>

      <section className="shell">
        <aside className="sidebar">
          {["Executive", "Wildlife", "Ranger Ops", "Tourism", "Climate", "ML Models", "Data Pipeline"].map((module) => (
            <button
              key={module}
              className={activeModule === module ? "active" : ""}
              onClick={() => setActiveModule(module)}
            >
              {module}
            </button>
          ))}
        </aside>

        <div className="workspace">
          <section className="panel map-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Map Section</p>
                <h2>Geospatial Conservation Monitoring</h2>
              </div>
              <div className="filters">
                <select value={selectedSpecies} onChange={(event) => setSelectedSpecies(event.target.value)}>
                  <option>All species</option>
                  {species.map((item) => <option key={item}>{item}</option>)}
                </select>
                <select value={selectedZone} onChange={(event) => setSelectedZone(event.target.value)}>
                  <option>All zones</option>
                  {zones.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
            </div>

            <div className="feature-pills">
              {["Heatmaps", "Patrol tracking", "Wildlife zones", "Risk areas", "Migration paths"].map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>

            <div className="layer-tabs">
              {Object.entries(layers).map(([key, layer]) => (
                <button
                  key={key}
                  className={selectedLayer === key ? "active" : ""}
                  onClick={() => setSelectedLayer(key)}
                  style={{ "--accent": layer.color }}
                >
                  {layer.label}
                </button>
              ))}
            </div>

            <KenyaMap sightings={filteredSightings} selectedLayer={selectedLayer} />
          </section>

          <MukutanScenario />

          <ModuleView activeModule={activeModule} />
        </div>
      </section>
    </main>
  );
}

function KenyaMap({ sightings, selectedLayer }) {
  const layer = layers[selectedLayer];
  return (
    <div className="map-wrap">
      <svg className="kenya-map" viewBox="0 0 900 560" role="img" aria-label="Kenya conservancy map">
        <defs>
          <radialGradient id="heat" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={layer.color} stopOpacity="0.55" />
            <stop offset="55%" stopColor={layer.color} stopOpacity="0.16" />
            <stop offset="100%" stopColor={layer.color} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="zone" x1="0" x2="1">
            <stop stopColor="#11382f" />
            <stop offset="1" stopColor="#243d2b" />
          </linearGradient>
        </defs>
        <path
          className="kenya-outline"
          d="M421 38 513 82 600 79 646 139 725 184 696 261 724 333 651 405 616 509 495 491 401 524 303 472 243 381 185 324 214 247 199 152 287 92Z"
        />
        <path className="zone-shape z1" d="M310 118 445 82 557 112 520 222 383 232 284 183Z" />
        <path className="zone-shape z2" d="M383 232 520 222 623 293 548 389 409 373 333 297Z" />
        <path className="zone-shape z3" d="M284 183 383 232 333 297 236 325 226 244Z" />
        <path className="zone-shape z4" d="M409 373 548 389 604 475 493 476 371 449Z" />
        <path className="zone-shape z5" d="M520 222 647 178 688 257 623 293Z" />
        <path className="boundary-label-line" d="M244 123 648 123 681 433 330 486 201 314Z" />
        <text x="292" y="112">Mukutan Conservancy Boundary</text>

        {selectedLayer === "vegetation" && (
          <>
            <path className="veg good" d="M308 159C394 101 526 112 582 168 530 219 429 240 342 213Z" />
            <path className="veg stress" d="M433 316C508 283 621 305 650 366 586 420 470 409 404 363Z" />
            <path className="veg dry" d="M258 269C319 249 382 280 400 341 342 369 266 350 230 309Z" />
          </>
        )}

        {(selectedLayer === "patrols" || selectedLayer === "tourism") && (
          <>
            <path className="route patrol" d="M261 319 C332 268 405 291 461 247 S593 184 668 222" />
            <path className="route patrol route-two" d="M345 438 C390 372 487 385 548 330 S609 255 676 277" />
            {selectedLayer === "tourism" && <path className="route tourism" d="M296 362 C371 334 389 264 489 259 S581 298 631 361" />}
          </>
        )}

        {selectedLayer === "wildlife" && (
          <>
            <path className="migration-path" d="M253 412 C331 349 374 318 441 287 S553 215 659 180" />
            <path className="migration-path secondary" d="M604 430 C548 378 517 341 491 287 S444 206 375 154" />
          </>
        )}

        {selectedLayer === "incidents" && (
          <>
            <circle className="hotspot-core" cx="540" cy="244" r="42" />
            <circle className="hotspot-core danger" cx="415" cy="360" r="34" />
            <circle className="hotspot-core amber" cx="620" cy="330" r="29" />
          </>
        )}

        {(selectedLayer === "water" || selectedLayer === "incidents" || selectedLayer === "wildlife") && (
          sightings.map((sighting) => (
            <g key={sighting.id}>
              <circle className="heat" cx={sighting.x * 8.2} cy={sighting.y * 5.4} r={sighting.count * 1.2} />
              <circle
                className={`map-point ${sighting.risk}`}
                cx={sighting.x * 8.2}
                cy={sighting.y * 5.4}
                r={selectedLayer === "incidents" ? (sighting.risk === "high" ? 10 : 5) : 7}
              />
              <text x={sighting.x * 8.2 + 14} y={sighting.y * 5.4 + 4}>{sighting.species}</text>
            </g>
          ))
        )}

        {selectedLayer === "water" && (
          [ [360, 188], [510, 292], [588, 388], [274, 302] ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle className="water-ring" cx={x} cy={y} r="17" />
              <circle className="water" cx={x} cy={y} r="7" />
            </g>
          ))
        )}
      </svg>
      <div className="map-legend">
        <strong>{layer.label}</strong>
        <span>Filtered records: {sightings.length}</span>
        <span>Boundaries, heatmaps, movement points, patrol routes, rainfall overlays and risk areas are simulated for the Mukutan demo.</span>
      </div>
    </div>
  );
}

function MukutanScenario() {
  return (
    <section className="panel scenario-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Mukutan Demo Scenario</p>
          <h2>Mukutan Conservancy Operational Dashboard</h2>
        </div>
      </div>
      <div className="scenario-grid">
        {mukutanInsights.map((insight) => (
          <article key={insight.label}>
            <span>{insight.label}</span>
            <strong>{insight.value}</strong>
            <p>{insight.note}</p>
          </article>
        ))}
      </div>
      <div className="predictive-strip">
        <h3>Predictive Intelligence</h3>
        <div>
          {predictiveAlerts.map((alert) => (
            <span key={alert}>{alert}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function MiniKenyaMap() {
  return (
    <svg className="mini-kenya-map" viewBox="0 0 420 360" role="img" aria-label="Kenya conservation map background">
      <defs>
        <radialGradient id="miniPulse" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6dd5b7" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#6dd5b7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        className="mini-outline"
        d="M188 22 236 54 282 52 309 88 354 119 337 166 356 211 315 259 295 326 235 313 190 336 142 300 113 243 80 208 96 160 87 98 132 60Z"
      />
      <path className="mini-zone" d="M137 76 202 48 268 73 250 139 183 147 125 112Z" />
      <path className="mini-zone alt" d="M184 147 250 139 315 181 270 248 194 234 153 185Z" />
      <path className="mini-zone" d="M124 113 184 147 153 185 103 205 99 154Z" />
      <path className="mini-route" d="M114 205 C155 168 195 179 226 148 S287 112 331 136" />
      <path className="mini-route alt" d="M143 269 C177 231 226 231 262 199 S297 154 335 166" />
      {[ [202, 136], [245, 188], [307, 164], [164, 213], [272, 250] ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle className="mini-pulse" cx={x} cy={y} r="30" />
          <circle className="mini-point" cx={x} cy={y} r="6" />
        </g>
      ))}
    </svg>
  );
}

function ModuleView({ activeModule }) {
  if (activeModule === "Data Pipeline") {
    return <PipelineModule />;
  }

  if (activeModule === "ML Models") {
    return <MLModule />;
  }

  if (activeModule === "Ranger Ops") {
    return <RangerOpsModule />;
  }

  if (activeModule === "Tourism") {
    return <TourismModule />;
  }

  if (activeModule === "Climate") {
    return <ClimateModule />;
  }

  const moduleContent = {
    Executive: {
      title: "Monthly command analytics",
      cards: ["Real-time KPI cards", "Monthly trend intelligence", "Risk-adjusted executive summary"],
      charts: ["sightings", "patrol", "incidents", "tourism"]
    },
    Wildlife: {
      title: "Wildlife Population Intelligence",
      cards: ["Wildlife population intelligence", "Species movement intelligence", "Migration corridor intelligence"],
      charts: ["sightings", "rainfall", "incidents", "patrol"]
    },
  }[activeModule];

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{activeModule}</p>
          <h2>{moduleContent.title}</h2>
        </div>
      </div>
      <div className="insight-row">
        {moduleContent.cards.map((card, index) => (
          <article key={card}>
            <span>{index + 1}</span>
            <strong>{card}</strong>
            <p>{insightCopy(card)}</p>
          </article>
        ))}
      </div>
      <div className="chart-grid">
        {moduleContent.charts.map((metric) => (
          <ChartCard key={metric} metric={metric} />
        ))}
      </div>
    </section>
  );
}

function RangerOpsModule() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Ranger Operations Module</p>
          <h2>Patrol command, incident response and unsafe-zone detection</h2>
        </div>
      </div>
      <MetricStrip
        items={[
          ["Patrol distance", "487 km", "+14%"],
          ["Grid coverage", "82%", "+8%"],
          ["Open incidents", "17", "-11%"],
          ["Avg response", "16 min", "-6 min"]
        ]}
      />
      <div className="module-grid">
        <article className="wide-card">
          <div className="chart-title">
            <h3>Patrol Tracking Dashboard</h3>
            <span>coverage by ranger unit</span>
          </div>
          <div className="operations-table">
            {rangerPatrols.map((patrol) => (
              <div className="table-row" key={patrol.unit}>
                <strong>{patrol.unit}</strong>
                <span>{patrol.zone}</span>
                <ProgressBar value={patrol.coverage} />
                <span>{patrol.km} km</span>
                <span>{patrol.incidents} incidents</span>
                <em className={`status ${patrol.status.toLowerCase().replace(" ", "-")}`}>{patrol.status}</em>
              </div>
            ))}
          </div>
        </article>
        <article className="risk-card">
          <h3>Unsafe Zones Detection</h3>
          <RiskRow label="Laikipia Ridge north block" value={86} detail="low coverage, high night movement" />
          <RiskRow label="Mukutan Valley fence line" value={74} detail="conflict reports increasing" />
          <RiskRow label="Ewaso river crossing" value={69} detail="poaching probability spike" />
        </article>
        <ChartCard metric="patrol" />
        <ChartCard metric="incidents" />
      </div>
    </section>
  );
}

function TourismModule() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Tourism Intelligence Module</p>
          <h2>Visitor demand, wildlife correlation and premium route optimization</h2>
        </div>
      </div>
      <MetricStrip
        items={[
          ["Visitors YTD", "30.0K", "+22%"],
          ["Avg rating", "4.6", "+0.3"],
          ["Revenue signal", "$3.26M", "+17%"],
          ["Wildlife match", "78%", "+9%"]
        ]}
      />
      <div className="module-grid">
        <ChartCard metric="tourism" />
        <article className="wide-card">
          <div className="chart-title">
            <h3>Most Visited Wildlife Zones</h3>
            <span>visitor experience and sightings correlation</span>
          </div>
          <div className="zone-list">
            {tourismZones.map((zone) => (
              <div className="zone-row" key={zone.zone}>
                <strong>{zone.zone}</strong>
                <ProgressBar value={(zone.visits / 12400) * 100} />
                <span>{zone.visits.toLocaleString()} visits</span>
                <span>{zone.sightings.toLocaleString()} sightings</span>
                <span>{zone.rating} rating</span>
                <em>{zone.revenue}</em>
              </div>
            ))}
          </div>
        </article>
        <article className="risk-card">
          <h3>Seasonal Tourism Patterns</h3>
          <RiskRow label="July-August migration window" value={92} detail="highest demand and guide utilization" />
          <RiskRow label="April rainfall dip" value={41} detail="lower demand, strong vegetation recovery" />
          <RiskRow label="December family travel" value={76} detail="premium routes need advance allocation" />
        </article>
        <ChartCard metric="sightings" />
      </div>
    </section>
  );
}

function ClimateModule() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Climate & Environmental Monitoring</p>
          <h2>Rainfall, drought risk, vegetation health and water security</h2>
        </div>
      </div>
      <MetricStrip
        items={[
          ["Rainfall anomaly", "-22%", "watch"],
          ["NDVI health", "0.48", "-0.11"],
          ["Water points", "71%", "stable"],
          ["Drought risk", "High", "+18%"]
        ]}
      />
      <div className="module-grid">
        <ChartCard metric="rainfall" />
        <article className="wide-card">
          <div className="chart-title">
            <h3>Environmental Stress Indicators</h3>
            <span>satellite, weather and field sensor fusion</span>
          </div>
          <div className="signal-grid">
            {climateSignals.map((signal) => (
              <article key={signal.label}>
                <strong>{signal.label}</strong>
                <span>{signal.value}</span>
                <ProgressBar value={signal.score} />
                <small>{signal.status}</small>
              </article>
            ))}
          </div>
        </article>
        <article className="risk-card">
          <h3>Drought Risk Visualization</h3>
          <RiskRow label="Mukutan North grazing blocks" value={82} detail="low NDVI and water pressure" />
          <RiskRow label="Laikipia Ridge east" value={67} detail="rainfall deficit building" />
          <RiskRow label="Tourism Core wetlands" value={38} detail="currently resilient" />
        </article>
        <ChartCard metric="sightings" />
      </div>
    </section>
  );
}

function MLModule() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">AI Predictions</p>
          <h2>Predictive Intelligence</h2>
        </div>
      </div>
      <div className="prediction-grid active-predictions">
        {predictions.map((item) => (
          <article className="prediction-card" key={item.title}>
            <p>{item.model}</p>
            <h3>{item.title}</h3>
            <strong>{item.score}</strong>
            <ProgressBar value={item.confidence} />
            <span>{item.signal}</span>
            <small>{item.action}</small>
          </article>
        ))}
      </div>
      <div className="model-lab">
        <article>
          <h3>Feature Store</h3>
          <p>patrol density, distance to water, NDVI, rainfall anomaly, prior incidents, tourist pressure, moonlight, road proximity</p>
        </article>
        <article>
          <h3>Model Monitoring</h3>
          <p>drift checks, precision by zone, false-alarm review, ranger feedback loop and monthly retraining candidates</p>
        </article>
        <article>
          <h3>Decision Output</h3>
          <p>risk score, recommended patrol action, forecast window, confidence band and conservation manager approval queue</p>
        </article>
      </div>
    </section>
  );
}

function PipelineModule() {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Data Pipeline Visualization</p>
          <h2>Unified Conservation Data Pipeline</h2>
        </div>
      </div>
      <div className="source-grid">
        {dataSources.map((item) => (
          <article key={item.source}>
            <strong>{item.source}</strong>
            <ProgressBar value={item.quality} />
            <span>{item.quality}% clean</span>
            <p>{item.issue}</p>
          </article>
        ))}
      </div>
      <div className="pipeline active-pipeline">
        {etlSteps.map(([title, text], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="warehouse-card">
        <h3>PostgreSQL/PostGIS Intelligence Warehouse</h3>
        <p>
          Field GPS, ranger reports, wildlife sightings, tourism records, rainfall data and satellite layers are unified
          into a geospatial analytics engine that powers ML predictions and the executive dashboard.
        </p>
      </div>
    </section>
  );
}

function MetricStrip({ items }) {
  return (
    <div className="module-metrics">
      {items.map(([label, value, delta]) => (
        <article key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
          <em>{delta}</em>
        </article>
      ))}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="progress-track">
      <span style={{ width: `${Math.max(6, Math.min(100, value))}%` }} />
    </div>
  );
}

function RiskRow({ label, value, detail }) {
  return (
    <div className="risk-row">
      <div>
        <strong>{label}</strong>
        <span>{detail}</span>
      </div>
      <b>{value}</b>
      <ProgressBar value={value} />
    </div>
  );
}

function ChartCard({ metric }) {
  const max = Math.max(...monthlyData.map((item) => item[metric]));
  const labels = {
    sightings: "Wildlife Population Intelligence",
    patrol: "Patrol coverage",
    incidents: "Conservation Risk Monitoring",
    tourism: "Tourist activity",
    rainfall: "Rainfall"
  };
  return (
    <article className="chart-card">
      <div className="chart-title">
        <h3>{labels[metric]}</h3>
        <span>{metric === "incidents" ? "lower is better" : "12 month trend"}</span>
      </div>
      <div className="bars">
        {monthlyData.map((item) => (
          <div className="bar-column" key={`${metric}-${item.month}`}>
            <div className="bar" style={{ height: `${Math.max(10, (item[metric] / max) * 100)}%` }} />
            <small>{item.month}</small>
          </div>
        ))}
      </div>
    </article>
  );
}

function insightCopy(card) {
  const copy = {
    "Real-time KPI cards": "CEO-ready pulse view of protection, tourism, climate and conservation outcomes.",
    "Monthly trend intelligence": "Compares sightings, patrol effort, incidents and tourism demand across seasons.",
    "Risk-adjusted executive summary": "Ranks zones by ecological value, operational pressure and visitor opportunity.",
    "Population trends": "Tracks species-specific counts from ranger logs, camera traps and verified guide reports.",
    "Species movement patterns": "Connects sightings with water, vegetation and patrol context for route planning.",
    "Migration trend visualizations": "Highlights corridor movement and seasonal pressure around conservancy borders.",
    "Patrol tracking": "Shows GPS coverage, ranger effort, route completion and response intensity by block.",
    "Patrol gap analysis": "Detects underserved grids where risk is high but ranger presence is low.",
    "Unsafe zones detection": "Combines incident history, terrain, proximity and time-of-day risk indicators.",
    "Tourist traffic trends": "Monitors bed nights, gate entries, route utilization and guide activity.",
    "Wildlife-tourism correlation": "Finds where sightings, experience quality and visitor concentration overlap.",
    "Visitor experience analytics": "Turns feedback and route data into premium tourism optimization insight.",
    "Rainfall trends": "Tracks rainfall anomalies against pasture recovery and wildlife concentration.",
    "Drought risk visualization": "Scores drought exposure using rainfall, NDVI, water availability and heat stress.",
    "Water availability monitoring": "Prioritizes boreholes, springs and river points before ecological stress escalates."
  };
  return copy[card] || "Operational intelligence built from conservation data products.";
}

createRoot(document.getElementById("root")).render(<App />);
