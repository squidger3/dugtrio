function smoothRoutePoints(coords, maxStepMeters = 15) 
{
  const smooth = [];
  for (let i = 0; i < coords.length - 1; i++) {
    const start = L.latLng(coords[i]);
    const end = L.latLng(coords[i + 1]);
    const dist = start.distanceTo(end);
    const steps = Math.max(1, Math.ceil(dist / maxStepMeters));

    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      smooth.push([
        start.lat + (end.lat - start.lat) * t,
        start.lng + (end.lng - start.lng) * t
      ]);
    }
  }
  smooth.push(coords[coords.length - 1]);
  return smooth;
}