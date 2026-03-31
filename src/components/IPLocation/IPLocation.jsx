import { useState, useEffect } from "react";

const DOT_PULSE = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.85); }
}

@keyframes scanline {
  0% { top: 0%; }
  100% { top: 100%; }
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.ip-root {
  font-family: 'DM Mono', monospace;
  min-height: 100vh;
  background: #0a0a0f;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.ip-root--embedded {
  min-height: unset;
  background: transparent;
  padding: 0;
  justify-content: flex-start;
  align-items: flex-start;
}

.ip-card {
  width: 100%;
  max-width: 520px;
  background: #0e0e17;
  border: 1px solid #1e1e30;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  animation: fadeSlideUp 0.5s ease forwards;
}

.ip-card::before {
  content: '';
  position: absolute;
  left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, #4fffb0 40%, #00d4ff 60%, transparent);
  top: 0;
}

.scanline-wrap {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.scanline-wrap::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(79,255,176,0.07), transparent);
  animation: scanline 4s linear infinite;
}

.ip-header {
  position: relative;
  z-index: 1;
  padding: 1.4rem 1.6rem 1rem;
  border-bottom: 1px solid #1a1a28;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.ip-header-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #4fffb0;
  animation: pulse 2s ease-in-out infinite;
  flex-shrink: 0;
}

.ip-header-dot.loading { background: #f5c542; }
.ip-header-dot.error   { background: #ff4f6a; animation: none; }

.ip-title {
  font-family: 'Syne', sans-serif;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #555577;
}

.ip-title span { color: #4fffb0; }

.ip-body {
  position: relative;
  z-index: 1;
  padding: 1.6rem;
}

.ip-address-block {
  margin-bottom: 1.6rem;
}

.ip-label {
  font-size: 0.6rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #3a3a55;
  margin-bottom: 0.3rem;
}

.ip-address {
  font-size: 1.65rem;
  font-weight: 500;
  color: #e8e8ff;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ip-address .cursor {
  display: inline-block;
  width: 2px;
  height: 1.4rem;
  background: #4fffb0;
  animation: blink 1s step-end infinite;
}

.ip-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: #1a1a28;
  border: 1px solid #1a1a28;
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 1.4rem;
}

.ip-field {
  background: #0e0e17;
  padding: 0.9rem 1rem;
  animation: fadeSlideUp 0.4s ease forwards;
  animation-fill-mode: both;
}

.ip-field:nth-child(1) { animation-delay: 0.05s; }
.ip-field:nth-child(2) { animation-delay: 0.10s; }
.ip-field:nth-child(3) { animation-delay: 0.15s; }
.ip-field:nth-child(4) { animation-delay: 0.20s; }
.ip-field:nth-child(5) { animation-delay: 0.25s; }
.ip-field:nth-child(6) { animation-delay: 0.30s; }

.ip-field-label {
  font-size: 0.58rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #3a3a55;
  margin-bottom: 0.25rem;
}

.ip-field-value {
  font-size: 0.82rem;
  color: #c0c0e0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ip-field-value.accent { color: #4fffb0; }

.ip-coords {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.7rem;
  color: #3a3a55;
  padding-top: 0.6rem;
  border-top: 1px solid #1a1a28;
}

.ip-coords a {
  color: #00d4ff;
  text-decoration: none;
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  transition: color 0.2s;
}
.ip-coords a:hover { color: #4fffb0; }

.ip-refresh-btn {
  width: 100%;
  margin-top: 1rem;
  padding: 0.7rem;
  background: transparent;
  border: 1px solid #1e1e30;
  border-radius: 2px;
  color: #3a3a55;
  font-family: 'DM Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s;
}

.ip-refresh-btn:hover {
  border-color: #4fffb0;
  color: #4fffb0;
  background: rgba(79,255,176,0.03);
}

.ip-spinner {
  width: 32px; height: 32px;
  border: 2px solid #1e1e30;
  border-top-color: #4fffb0;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 2rem auto;
}

.ip-error {
  text-align: center;
  padding: 2rem 1rem;
  color: #ff4f6a;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  line-height: 1.7;
}

.ip-error small {
  display: block;
  color: #3a3a55;
  margin-top: 0.5rem;
  font-size: 0.62rem;
}

.flag {
  font-size: 1.1rem;
  line-height: 1;
}
`;

function countryFlag(code) {
  if (!code || code.length !== 2) return "";
  return String.fromCodePoint(
    ...[...code.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)
  );
}

export default function IPLocation({ onLocationChange }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLocation = async () => {
    setLoading(true);
    setError(null);
    setData(null);
    console.log("%c[IPLocation] Fetching location data…", "color:#f5c542;font-weight:bold");
    try {
      const res = await fetch(
        "http://ip-api.com/json/?fields=status,message,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query"
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.status !== "success") throw new Error(json.message || "API error");
      setData(json);

      // Feed `${city},${countryCode}` into getWeatherBundle(locationQuery).
      if (json.city && json.countryCode && onLocationChange) {
        onLocationChange(`${json.city},${json.countryCode}`);
      }

      console.log("%c[IPLocation] ✅ Location fetched successfully", "color:#4fffb0;font-weight:bold");
      console.group("%cDevice Location Details", "color:#00d4ff;font-size:13px;font-weight:bold");
      console.log("%cIP Address   %c" + json.query, "color:#555577", "color:#e8e8ff");
      console.log(
        "%cCountry      %c" + json.country + " (" + json.countryCode + ")",
        "color:#555577",
        "color:#e8e8ff"
      );
      console.log("%cRegion       %c" + (json.regionName || "—"), "color:#555577", "color:#e8e8ff");
      console.log("%cCity         %c" + (json.city || "—"), "color:#555577", "color:#4fffb0;font-weight:bold");
      console.log("%cPostcode     %c" + (json.zip || "—"), "color:#555577", "color:#e8e8ff");
      console.log("%cTimezone     %c" + (json.timezone || "—"), "color:#555577", "color:#e8e8ff");
      console.log("%cCoordinates  %c" + json.lat + ", " + json.lon, "color:#555577", "color:#e8e8ff");
      console.log("%cISP          %c" + (json.isp || "—"), "color:#555577", "color:#e8e8ff");
      console.log("%cOrg          %c" + (json.org || "—"), "color:#555577", "color:#e8e8ff");
      console.log("%cAS           %c" + (json.as || "—"), "color:#555577", "color:#e8e8ff");
      console.groupEnd();
      console.log("%c[IPLocation] Raw response:", "color:#555577", json);
    } catch (e) {
      setError(e.message);
      console.error(
        "%c[IPLocation] ❌ Failed to fetch location:",
        "color:#ff4f6a;font-weight:bold",
        e.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dotClass = loading ? "loading" : error ? "error" : "";

  return (
    <>
      <style>{DOT_PULSE}</style>
      <div className="ip-root ip-root--embedded">
        <div className="ip-card">
          <div className="scanline-wrap" />

          <div className="ip-header">
            <div className={`ip-header-dot ${dotClass}`} />
            <div className="ip-title">
              Net<span>locate</span> &mdash; Device IP Intelligence
            </div>
          </div>

          <div className="ip-body">
            {loading && <div className="ip-spinner" />}

            {error && (
              <div className="ip-error">
                Failed to fetch location data.
                <small>{error}</small>
              </div>
            )}

            {data && (
              <>
                <div className="ip-address-block">
                  <div className="ip-label">IP Address</div>
                  <div className="ip-address">
                    {data.query}
                    <span className="cursor" />
                  </div>
                </div>

                <div className="ip-grid">
                  <div className="ip-field">
                    <div className="ip-field-label">Country</div>
                    <div className="ip-field-value">
                      <span className="flag">{countryFlag(data.countryCode)}</span> {data.country}
                    </div>
                  </div>
                  <div className="ip-field">
                    <div className="ip-field-label">Region</div>
                    <div className="ip-field-value">{data.regionName || "—"}</div>
                  </div>
                  <div className="ip-field">
                    <div className="ip-field-label">City</div>
                    <div className="ip-field-value accent">{data.city || "—"}</div>
                  </div>
                  <div className="ip-field">
                    <div className="ip-field-label">Postcode</div>
                    <div className="ip-field-value">{data.zip || "—"}</div>
                  </div>
                  <div className="ip-field">
                    <div className="ip-field-label">Timezone</div>
                    <div className="ip-field-value">{data.timezone || "—"}</div>
                  </div>
                  <div className="ip-field">
                    <div className="ip-field-label">ISP</div>
                    <div className="ip-field-value">{data.isp || "—"}</div>
                  </div>
                </div>

                {data.lat != null && data.lon != null && (
                  <div className="ip-coords">
                    <span>
                      {data.lat.toFixed(4)}, {data.lon.toFixed(4)}
                    </span>
                    <span style={{ flex: 1 }} />
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${data.lat}&mlon=${data.lon}#map=12/${data.lat}/${data.lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Map ↗
                    </a>
                  </div>
                )}
              </>
            )}

            <button className="ip-refresh-btn" onClick={fetchLocation} disabled={loading}>
              {loading ? "Fetching…" : "↺  Refresh"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

