import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useSettings } from "@/context/SettingsContext";
import { Loader2, MapPin, CloudSun } from "lucide-react";
import { Link } from "react-router-dom";

interface CurrentWeather {
  name?: string;
  main?: { temp: number };
  weather?: { description: string }[];
}

const WeatherSummary: React.FC = () => {
  const { weatherApiKey, setWeatherApiKey } = useSettings();
  const [city, setCity] = useState("Mumbai");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [data, setData] = useState<CurrentWeather | null>(null);

  // Prefill user's provided API key if none is set
  useEffect(() => {
    if (!weatherApiKey) {
      setWeatherApiKey("b4741dad1b08f89763be749314b18b57");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCity = async () => {
    if (!weatherApiKey) return setErr("API key missing. Try again in a moment.");
    if (!city.trim()) return setErr("Enter a city name.");
    setErr(null); setLoading(true);
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${weatherApiKey}&units=metric`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API ${res.status}`);
      const json = (await res.json()) as CurrentWeather;
      setData(json);
    } catch (e: any) {
      setErr(e?.message || "Failed to fetch");
    } finally { setLoading(false); }
  };

  const fetchGeo = () => {
    if (!weatherApiKey) return setErr("API key missing. Try again in a moment.");
    if (!navigator.geolocation) return setErr("Geolocation not supported.");
    setErr(null); setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${weatherApiKey}&units=metric`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`API ${res.status}`);
        const json = (await res.json()) as CurrentWeather;
        setData(json);
        setCity(json.name || city);
      } catch (e: any) {
        setErr(e?.message || "Failed to fetch");
      } finally { setLoading(false); }
    }, (e) => { setLoading(false); setErr(e.message); });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><CloudSun className="h-5 w-5 text-primary" /> Real-time Weather</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <div className="flex items-end gap-2">
            <Button className="w-full md:w-auto" onClick={fetchCity} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Get Weather"}
            </Button>
            <Button variant="outline" onClick={fetchGeo} disabled={loading} title="Use current location">
              <MapPin className="h-4 w-4" />
            </Button>
          </div>
          <div>
            <Label htmlFor="city">City</Label>
            <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g., Mumbai" />
          </div>
        </div>
        {err && <div className="text-sm text-red-600">{err}</div>}

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">{data?.weather?.[0]?.description || "—"}</div>
            <div className="text-xl font-semibold">{data?.name || city}</div>
          </div>
          <div className="text-3xl font-bold">{data?.main ? Math.round(data.main.temp) + "°C" : "--"}</div>
        </div>

        <div className="flex gap-2">
          <Button asChild variant="secondary"><Link to="/weather">Open Weather</Link></Button>
          <Button asChild variant="outline"><Link to="/weather-analysis">Weekly Analysis</Link></Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherSummary;
