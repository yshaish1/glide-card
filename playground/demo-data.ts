// Sample home for the README screenshots and the public demo: generic English names, with Hebrew names for RTL.
import { entity as e } from "./mock-hass";

const now = new Date().toISOString();
const at = (h: number, m: number) => { const d = new Date(); d.setHours(h, m, 0, 0); return d.toISOString(); };

export const EN = [
  e("light.ceiling", "on", { friendly_name: "Ceiling Light", brightness: 178, supported_color_modes: ["brightness"] }),
  e("light.floor_lamp", "off", { friendly_name: "Floor Lamp", icon: "mdi:floor-lamp", supported_color_modes: ["brightness"] }),
  e("light.kitchen", "on", { friendly_name: "Kitchen", brightness: 230, supported_color_modes: ["brightness"] }),
  e("light.desk", "on", { friendly_name: "Desk Lamp", icon: "mdi:desk-lamp", brightness: 90, supported_color_modes: ["brightness"] }),
  e("cover.blinds", "open", { friendly_name: "Blinds", current_position: 40 }),
  e("cover.office", "open", { friendly_name: "Office Shutter", current_position: 70 }),
  e("cover.curtains", "open", { friendly_name: "Curtains", device_class: "curtain", current_position: 55 }),
  e("cover.bedroom", "open", { friendly_name: "Bedroom Drapes", device_class: "curtain", current_position: 30 }),
  e("cover.view", "open", { friendly_name: "View", current_position: 80 }),
  // One per cover style, for the styles GIF and stills
  ...([
    ["blind", "Blind"], ["bottom_up", "Bottom-up shade"], ["roman", "Roman shade"], ["venetian", "Venetian"],
    ["shutter", "Roller shutter"], ["curtain", "Curtains"], ["curtain_side", "One-side curtain"], ["vertical", "Vertical blinds"],
  ] as const).map(([style, name]) =>
    e(`cover.style_${style}`, "open", { friendly_name: name, current_position: 45, ...(style === "venetian" ? { current_tilt_position: 30 } : {}) })),
  e("fan.ceiling", "on", { friendly_name: "Ceiling Fan", percentage: 66 }),
  e("switch.coffee", "off", { friendly_name: "Coffee Machine", icon: "mdi:coffee-maker" }),
  e("lock.front", "locked", { friendly_name: "Front Door" }),
  e("script.good_night", "off", { friendly_name: "Good Night", icon: "mdi:weather-night" }),
  e("scene.movie", "scening", { friendly_name: "Movie Time", icon: "mdi:movie-open" }),
  e("climate.living", "heat", {
    friendly_name: "Living Room", temperature: 21.5, current_temperature: 20.4, min_temp: 7, max_temp: 30,
    target_temp_step: 0.5, hvac_modes: ["heat", "cool", "heat_cool", "off"], hvac_action: "heating",
  }),
  e("climate.bedroom", "cool", {
    friendly_name: "Bedroom AC", temperature: 24, current_temperature: 25.8, min_temp: 16, max_temp: 30,
    target_temp_step: 0.5, hvac_modes: ["off", "heat", "cool", "dry", "fan_only"], hvac_action: "cooling",
  }),
  e("media_player.living", "playing", {
    friendly_name: "Living Room Speaker", media_title: "Golden Hour", media_artist: "Lumen Drift", app_name: "Spotify",
    entity_picture: "https://picsum.photos/seed/goldenhour/300", volume_level: 0.45, media_duration: 248,
    media_position: 134, media_position_updated_at: now, supported_features: 0xffff,
  }),
  e("weather.home", "partlycloudy", { friendly_name: "Weather", temperature: 22, temperature_unit: "°C" }),
  e("sensor.sun_next_rising", at(6, 42), { friendly_name: "Sunrise", device_class: "timestamp" }),
  e("sensor.sun_next_setting", at(18, 9), { friendly_name: "Sunset", device_class: "timestamp" }),
  e("sensor.living_temp", "21.8", { friendly_name: "Temperature", unit_of_measurement: "°C" }),
  e("sensor.humidity", "48", { friendly_name: "Humidity", unit_of_measurement: "%" }),
  e("sensor.lights_on", "3", { friendly_name: "Lights on" }),
  e("sensor.power", "412", { friendly_name: "Power", unit_of_measurement: "W" }),
  e("sun.sun", "above_horizon", { friendly_name: "Sun" }),
];

export const HE_NAMES: Record<string, string> = {
  "light.ceiling": "תאורה ראשית", "light.floor_lamp": "מנורה עומדת", "cover.blinds": "תריס סלון", "cover.curtains": "וילון",
  "fan.ceiling": "מאוורר", "script.good_night": "לילה טוב", "climate.living": "סלון", "media_player.living": "רמקול סלון",
  "sensor.sun_next_rising": "זריחה", "sensor.sun_next_setting": "שקיעה", "sensor.lights_on": "אורות דולקים", "sensor.living_temp": "טמפרטורה",
};
