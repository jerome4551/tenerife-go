/* El tiempo y el mar de mentira para las pruebas de los tres modos (tools/probar_modos_hoy.js y tools/en_webkit.py; nota 157).
 *
 * Responde como Open-Meteo a lo que se le pide: un punto o varios, con «timeformat=unixtime» o sin el, y solo dos dias. No es
 * una prevision de ningun dia: calor y pocas nubes en el sur, nublado en el norte, frio y viento en el Teide, lluvia en Santa
 * Cruz por la mañana del segundo dia, y mar de fondo en el norte y en Anaga. La app nunca lo ve fuera de una prueba.
 *
 *     const { tiempo, mar } = require('./tiempo_prueba.js');   tiempo(url, segundos, sin)   mar(url, segundos)
 *
 * «sin(lat, lng)» dice que puntos no traen nada. Sin nada de Node dentro: en_webkit.py lo mete tal cual en la pagina. */
'use strict';
var H = 3600;
function dia0(t) { return Math.floor(t / 86400) * 86400; }
function tiempo(url, ahora, sin) {
  const q = new URL(url).searchParams, la = q.get('latitude').split(','), lo = q.get('longitude').split(','), t0 = dia0(ahora), iso = t => new Date(t * 1000).toISOString().slice(0, 16), uni = q.get('timeformat') === 'unixtime';
  const r = la.map((a, i) => {
    const lat = +a, lng = +lo[i], norte = lat > 28.36, alto = Math.abs(lat - 28.27) < .06 && Math.abs(lng + 16.64) < .06, base = alto ? 5 : norte ? 18 : 23 + (lat < 28.1 ? 1 : 0), nub = alto ? 5 : norte ? 88 : 30, h = [...Array(48).keys()];
    const c = k => 4 * Math.sin((k % 24 - 8) / 24 * 2 * Math.PI), cod = k => (norte && !alto ? (k >= 32 && k < 36 && lng > -16.34 ? 61 : 3) : nub < 20 ? 0 : 1), k0 = Math.floor((ahora - t0) / H), v = alto ? 38 : norte ? 17 : 24;
    if (sin && sin(lat, lng)) return { current: {}, hourly: {} };
    return { utc_offset_seconds: 0, current: { time: uni ? ahora - ahora % 900 : iso(ahora - ahora % 900), temperature_2m: +(base + c(k0)).toFixed(1), weather_code: cod(k0), wind_speed_10m: v, wind_direction_10m: 40, cloud_cover: nub },
      hourly: { time: h.map(k => uni ? t0 + k * H : iso(t0 + k * H)), temperature_2m: h.map(k => +(base + c(k)).toFixed(1)), weather_code: h.map(cod), cloud_cover: h.map(() => nub), wind_speed_10m: h.map(k => v + k % 4), precipitation_probability: h.map(k => cod(k) >= 51 ? 64 : 5), uv_index: h.map(k => Math.max(0, +(4.6 * Math.sin((k % 24 - 7) / 12 * Math.PI)).toFixed(1))) } };
  }); return r.length > 1 ? r : r[0];
}
function mar(url, ahora) {
  const q = new URL(url).searchParams, la = q.get('latitude').split(','), lo = q.get('longitude').split(','), d = new Date(ahora * 1000).toISOString().slice(0, 10), hor = q.get('hourly');
  const r = la.map((a, i) => { const lat = +a, lng = +lo[i], w = lat > 28.4 ? 2.4 : lat > 28.3 ? 1.6 : lng < -16.75 ? 1.1 : .5, p = lat > 28.4 ? 13 : 7, h = [...Array(24).keys()];
    const x = { utc_offset_seconds: 0, current: { time: new Date((ahora - ahora % 900) * 1000).toISOString().slice(0, 16), wave_height: w, wave_period: p, swell_wave_height: w * .8, swell_wave_period: p + 1 } };
    if (hor) x.hourly = { time: h.map(k => d + 'T' + String(k).padStart(2, '0') + ':00'), wave_height: h.map(k => +(w * (1 + .22 * Math.sin(k / 4))).toFixed(2)), wave_period: h.map(() => p), swell_wave_height: h.map(() => w * .8), swell_wave_period: h.map(() => p + 1) }; return x;
  }); return r.length > 1 ? r : r[0];
}
if (typeof module !== 'undefined') module.exports = { tiempo: tiempo, mar: mar };
