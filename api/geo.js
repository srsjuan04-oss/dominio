// Devuelve el país, la región y la ciudad aproximados de la visita (Vercel los calcula por la conexión).
// No guarda ni devuelve la IP.
module.exports = (req, res) => {
  const h = req.headers;
  const dec = (v) => { try { return v ? decodeURIComponent(v) : null; } catch (e) { return v || null; } };
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({
    pais: h['x-vercel-ip-country'] || null,
    region: dec(h['x-vercel-ip-country-region']),
    ciudad: dec(h['x-vercel-ip-city'])
  }));
};
