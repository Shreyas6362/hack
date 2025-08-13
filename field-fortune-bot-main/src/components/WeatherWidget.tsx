import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/context/SettingsContext";
import { Loader2, MapPin, Thermometer, Droplets, Wind, CloudSun, CalendarDays } from "lucide-react";

interface OneCallWeather {
  lat: number;
  lon: number;
  timezone: string;
  current: {
    temp: number;
    feels_like: number;
    humidity: number;
    wind_speed: number;
    weather: { main: string; description: string; icon: string }[];
  };
  daily: Array<{
    dt: number;
    temp: { min: number; max: number };
    pop?: number; // probability of precipitation
    rain?: number; // total precipitation for the day in mm (if available)
    weather: { main: string; description: string; icon: string }[];
  }>;
}

const WeatherWidget: React.FC = () => {
  const { weatherApiKey, setWeatherApiKey } = useSettings();
  const [city, setCity] = useState<string>("Mumbai");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<OneCallWeather | null>(null);
  const [insight, setInsight] = useState<string | null>(null);
  const [fallbackUsed, setFallbackUsed] = useState<boolean>(false);

  const canFetch = useMemo(() => Boolean(weatherApiKey && (city?.trim().length || data)), [weatherApiKey, city, data]);

  const geocodeCity = async (c: string) => {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(c)}&limit=1&appid=${weatherApiKey}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Geocode error ${res.status}`);
    const arr = await res.json();
    if (!Array.isArray(arr) || arr.length === 0) throw new Error("City not found");
    return { lat: arr[0].lat as number, lon: arr[0].lon as number, name: arr[0].name as string };
  };

  const fetchOneCall = async (lat: number, lon: number) => {
    const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely,alerts&appid=${weatherApiKey}&units=metric`;
    const res = await fetch(url);
    if (res.status === 401 || res.status === 403) {
      // Fallback for free keys: current + 5-day/3-hour forecast
      setFallbackUsed(true);
      await fetchFallback(lat, lon);
      return;
    }
    if (!res.ok) throw new Error(`One Call error ${res.status}`);
    const json = (await res.json()) as OneCallWeather;
    setData(json);
  };

  // Fallback types
  interface CurrentWeather {
    dt: number;
    name?: string;
    main: { temp: number; feels_like: number; humidity: number };
    wind: { speed: number };
    weather: { main: string; description: string; icon: string }[];
  }
  interface Forecast5Res {
    list: Array<{
      dt: number;
      main: { temp: number; humidity: number };
      weather: { main: string; description: string; icon: string }[];
      wind: { speed: number };
      dt_txt: string;
    }>;
    city: { timezone: number; name: string };
  }

  const fetchFallback = async (lat: number, lon: number) => {
    if (!weatherApiKey) return;
    const curUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${weatherApiKey}&units=metric`;
    const fcUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${weatherApiKey}&units=metric`;
    const [curRes, fcRes] = await Promise.all([fetch(curUrl), fetch(fcUrl)]);
    if (!curRes.ok) throw new Error(`Current weather error ${curRes.status}`);
    if (!fcRes.ok) throw new Error(`Forecast error ${fcRes.status}`);
    const cur = (await curRes.json()) as CurrentWeather;
    const fc = (await fcRes.json()) as Forecast5Res;

    // Group forecast entries by day and compute min/max, simple rain POP approximation from weather description frequency (not exact without precipitation fields)
    const byDay = new Map<string, { temps: number[]; descriptions: string[] }>();
    for (const entry of fc.list) {
      const date = new Date(entry.dt * 1000);
      const key = date.toISOString().slice(0, 10);
      const obj = byDay.get(key) || { temps: [], descriptions: [] };
      obj.temps.push(entry.main.temp);
      if (entry.weather?.[0]?.description) obj.descriptions.push(entry.weather[0].description);
      byDay.set(key, obj);
    }
    const daily = Array.from(byDay.entries())
      .slice(0, 5) // 5-day horizon
      .map(([key, agg]) => {
        const dt = Date.parse(key) / 1000;
        const min = Math.min(...agg.temps);
        const max = Math.max(...agg.temps);
        const desc = agg.descriptions.sort((a,b) =>
          agg.descriptions.filter(v=>v===a).length - agg.descriptions.filter(v=>v===b).length
        ).pop();
        return {
          dt,
          temp: { min, max },
          pop: undefined,
          rain: undefined,
          weather: [{ main: desc || "", description: desc || "", icon: "" }],
        };
      });

    const mapped: OneCallWeather = {
      lat,
      lon,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      current: {
        temp: cur.main.temp,
        feels_like: cur.main.feels_like,
        humidity: cur.main.humidity,
        wind_speed: cur.wind.speed,
        weather: cur.weather,
      },
      daily,
    };
    setData(mapped);
  };

  const fetchByCity = async () => {
    if (!weatherApiKey) return setError("Enter your OpenWeatherMap API key to continue.");
    if (!city.trim()) return setError("Please enter a city name.");
    setError(null); setLoading(true);
    try {
      const { lat, lon } = await geocodeCity(city);
      await fetchOneCall(lat, lon);
    } catch (e: any) {
      setError(e?.message || "Failed to fetch weather");
    } finally { setLoading(false); }
  };

  const fetchByGeo = () => {
    if (!weatherApiKey) return setError("Enter your OpenWeatherMap API key to continue.");
    if (!navigator.geolocation) return setError("Geolocation not supported by this browser.");
    setError(null); setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        await fetchOneCall(latitude, longitude);
      } catch (e: any) {
        setError(e?.message || "Failed to fetch weather");
      } finally { setLoading(false); }
    }, (err) => {
      setLoading(false);
      setError(err?.message || "Location permission denied");
    });
  };

  useEffect(() => {
    // Try initial load with default city when API key is present
    if (weatherApiKey && city && !data && !loading) {
      fetchByCity();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weatherApiKey]);

  const analyzeWeek = () => {
    if (!data?.daily?.length) { setInsight("No forecast data available."); return; }
    const days = data.daily.slice(0, 7);
    const avgMax = days.reduce((s, d) => s + d.temp.max, 0) / days.length;
    const avgMin = days.reduce((s, d) => s + d.temp.min, 0) / days.length;
    const hottest = days.reduce((a, b) => (a.temp.max > b.temp.max ? a : b));
    const coolest = days.reduce((a, b) => (a.temp.min < b.temp.min ? a : b));
    const rainDays = days.filter((d) => (d.rain || 0) > 0 || (d.pop || 0) >= 0.3).length;
    const totalRain = days.reduce((s, d) => s + (d.rain || 0), 0);
    const hotDate = new Date(hottest.dt * 1000).toLocaleDateString(undefined, { weekday: "short" });
    const coolDate = new Date(coolest.dt * 1000).toLocaleDateString(undefined, { weekday: "short" });
    const advisory = rainDays >= 3
      ? "Expect multiple rainy days—consider reducing irrigation schedules."
      : "Limited rain expected—ensure adequate irrigation for sensitive crops.";
    setInsight(
      `Avg Max: ${Math.round(avgMax)}°C, Avg Min: ${Math.round(avgMin)}°C. ` +
      `Hottest: ${Math.round(hottest.temp.max)}°C on ${hotDate}. ` +
      `Coolest: ${Math.round(coolest.temp.min)}°C on ${coolDate}. ` +
      `Rainy days: ${rainDays}, Total rain: ${totalRain.toFixed(1)} mm. ${advisory}`
    );
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Weather Settings</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div>
            <Label htmlFor="api">OpenWeather API Key</Label>
            <Input id="api" placeholder="Enter your API key"
              value={weatherApiKey || ""}
              onChange={(e) => setWeatherApiKey(e.target.value || undefined)} />
            <p className="mt-1 text-xs text-muted-foreground">
              Get a free key at https://openweathermap.org/api and paste it here. Stored locally in your browser.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g., Mumbai" />
            </div>
            <div className="flex items-end gap-2">
              <Button className="w-full" onClick={fetchByCity} disabled={!canFetch || loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Fetch"}
              </Button>
              <Button variant="outline" onClick={fetchByGeo} disabled={!weatherApiKey || loading} title="Use current location">
                <MapPin className="h-4 w-4" />
              </Button>
            </div>
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Weather {fallbackUsed && <span className="text-xs text-muted-foreground">(fallback)</span>}</CardTitle>
        </CardHeader>
        <CardContent>
          {!data ? (
            <div className="text-sm text-muted-foreground">Enter your API key and fetch a city to see data.</div>
          ) : (
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CloudSun className="h-6 w-6 text-primary" />
                  <div>
                    <div className="text-xl font-semibold">{city}</div>
                    <div className="text-sm text-muted-foreground">{data.current?.weather?.[0]?.description}</div>
                  </div>
                </div>
                <div className="text-4xl font-bold">{Math.round(data.current.temp)}°C</div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-md border p-3">
                  <div className="text-xs text-muted-foreground">Feels Like</div>
                  <div className="flex items-center gap-2 text-lg font-semibold"><Thermometer className="h-4 w-4" /> {Math.round(data.current.feels_like)}°C</div>
                </div>
                <div className="rounded-md border p-3">
                  <div className="text-xs text-muted-foreground">Humidity</div>
                  <div className="flex items-center gap-2 text-lg font-semibold"><Droplets className="h-4 w-4" /> {Math.round(data.current.humidity)}%</div>
                </div>
                <div className="rounded-md border p-3">
                  <div className="text-xs text-muted-foreground">Wind</div>
                  <div className="flex items-center gap-2 text-lg font-semibold"><Wind className="h-4 w-4" /> {Math.round(data.current.wind_speed)} m/s</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5" /> {fallbackUsed ? "5-Day Forecast" : "7-Day Forecast"}</CardTitle>
            <Button variant="secondary" onClick={analyzeWeek} disabled={!data?.daily?.length || loading}>Analyze Week</Button>
          </div>
        </CardHeader>
        <CardContent>
          {!data?.daily?.length ? (
            <div className="text-sm text-muted-foreground">Forecast will appear after fetching weather.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {data.daily.slice(0, 7).map((d) => {
                const date = new Date(d.dt * 1000);
                const label = date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
                return (
                  <div key={d.dt} className="rounded-md border p-3">
                    <div className="text-sm font-medium">{label}</div>
                    <div className="text-xs text-muted-foreground">{d.weather?.[0]?.description}</div>
                    <div className="mt-2 text-lg font-semibold">{Math.round(d.temp.max)}° / {Math.round(d.temp.min)}°C</div>
                    <div className="mt-1 text-xs text-muted-foreground">Rain: {(d.rain || 0).toFixed(1)} mm • POP: {Math.round((d.pop || 0) * 100)}%</div>
                  </div>
                );
              })}
            </div>
          )}
          {insight && (
            <div className="mt-4 rounded-md border p-3 text-sm">
              <div className="font-medium mb-1">Weekly Insight</div>
              <div className="text-muted-foreground">{insight}</div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default WeatherWidget;
