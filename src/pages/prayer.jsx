import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import "./prayer.css";

const formatDate = (timestamp) => {
  if (!timestamp) return "";
  return new Date(timestamp * 1000).toLocaleDateString();
};

export default function Prayer() {
  const [city, setCity] = useState("Karachi");
  const [country, setCountry] = useState("Pakistan");
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "BlueWave | Prayer";
  }, []);

  const fetchPrayerTimes = async () => {
    setStatus("loading");
    setError("");
    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
          city
        )}&country=${encodeURIComponent(country)}&method=2`
      );
      const payload = await response.json();
      if (payload.code !== 200) {
        throw new Error(payload?.data || "Unable to fetch prayer times.");
      }
      setData(payload.data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong.");
    }
  };

  useEffect(() => {
    fetchPrayerTimes();
  }, []);

  const timingEntries = useMemo(() => {
    if (!data?.timings) return [];
    const { Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha } = data.timings;
    return [
      { label: "Fajr", time: Fajr },
      { label: "Sunrise", time: Sunrise },
      { label: "Dhuhr", time: Dhuhr },
      { label: "Asr", time: Asr },
      { label: "Maghrib", time: Maghrib },
      { label: "Isha", time: Isha },
    ];
  }, [data]);

  return (
    <section className="prayer-page">
      <div className="prayer-hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="prayer-hero-content"
        >
          <h1>
            Prayer <span>Times</span>
          </h1>
          <p>Stay aligned with daily prayer times using real-time data.</p>
        </motion.div>
      </div>

      <div className="prayer-container">
        <motion.form
          className="prayer-form"
          onSubmit={(event) => {
            event.preventDefault();
            fetchPrayerTimes();
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05, ease: "easeOut" }}
        >
          <div>
            <label htmlFor="prayer-city">City</label>
            <input
              id="prayer-city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Enter city"
              required
            />
          </div>
          <div>
            <label htmlFor="prayer-country">Country</label>
            <input
              id="prayer-country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              placeholder="Enter country"
              required
            />
          </div>
          <button type="submit" className="prayer-button">
            Get Times
          </button>
        </motion.form>

        <motion.div
          className="prayer-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        >
          <div className="prayer-card-header">
            <div>
              <h2>
                {city}, {country}
              </h2>
              <p>{formatDate(data?.date?.timestamp)}</p>
            </div>
          </div>

          {status === "loading" && <p className="prayer-status">Loading prayer times...</p>}
          {status === "error" && <p className="prayer-status error">{error}</p>}

          {status === "success" && (
            <div className="prayer-grid">
              {timingEntries.map((entry) => (
                <div className="prayer-time" key={entry.label}>
                  <span>{entry.label}</span>
                  <strong>{entry.time}</strong>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
