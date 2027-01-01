// =========================================================================
// VECTOR MAP ENGINE (D3 v7 + TOPOJSON, LOCAL-FIRST OFFLINE SUPPORT)
// =========================================================================
function normalizeName(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

// --- Generic Point / Directory Module Helpers ---
function getModuleConfig(moduleId) {
  if (!moduleId || typeof MODULES_CONFIG === "undefined") return null;
  return MODULES_CONFIG.find((m) => m.id === moduleId) || null;
}

function isGenericModule(modOrId) {
  const mod = typeof modOrId === "string" ? getModuleConfig(modOrId) : modOrId;
  return !!(mod && mod.dataVar && typeof mod.dataVar === "string");
}

function isGenericPointQuizMode(sub) {
  return sub === "point_to_map" || sub === "point_identify" || sub === "point_order";
}

function resolveGlobalArray(varName) {
  if (!varName || typeof varName !== "string") return [];
  const clean = varName.trim();
  if (typeof window !== "undefined" && Array.isArray(window[clean])) return window[clean];
  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(clean)) return [];
  try {
    const val = new Function(`return typeof ${clean} !== "undefined" ? ${clean} : null;`)();
    return Array.isArray(val) ? val : [];
  } catch (e) {
    return [];
  }
}

function getGenericModuleData(modOrId) {
  const mod = typeof modOrId === "string" ? getModuleConfig(modOrId) : modOrId;
  if (!mod || !mod.dataVar) return [];
  return resolveGlobalArray(mod.dataVar);
}

function getGenericModulePrelims(modOrId) {
  const mod = typeof modOrId === "string" ? getModuleConfig(modOrId) : modOrId;
  if (!mod || !mod.prelimsVar) return [];
  return resolveGlobalArray(mod.prelimsVar);
}

function getItemCoords(item) {
  if (!item) return null;
  if (Array.isArray(item.coords)) {
    if (item.coords.length >= 2 && typeof item.coords[0] === "number" && typeof item.coords[1] === "number") {
      return [item.coords[0], item.coords[1]];
    }
    if (Array.isArray(item.coords[0]) && item.coords[0].length >= 2 && typeof item.coords[0][0] === "number") {
      return [item.coords[0][0], item.coords[0][1]];
    }
  }
  if (typeof item.lon === "number" && typeof item.lat === "number") {
    return [item.lon, item.lat];
  }
  return null;
}

function getItemLatLon(item) {
  if (!item) return null;
  if (typeof item.lat === "number" && typeof item.lon === "number") {
    return { lon: item.lon, lat: item.lat };
  }
  const c = getItemCoords(item);
  return c ? { lon: c[0], lat: c[1] } : null;
}

function matchesGenericFilter(item, filterObj) {
  if (!item || !filterObj || !filterObj.field) return true;
  const val = item[filterObj.field];
  if (Array.isArray(val)) return val.includes(filterObj.value);
  if (filterObj.value === undefined) return Boolean(val);
  return val === filterObj.value;
}

function resolveItemStateMeta(item) {
  if (!item || typeof STATES_META === "undefined") return null;
  if (item.stateId) {
    const byId = STATES_META.find((s) => s.id === item.stateId);
    if (byId) return byId;
  }
  if (item.state) {
    const normFull = normalizeName(item.state);
    const exact = STATES_META.find((s) => normalizeName(s.name) === normFull);
    if (exact) return exact;
    const primary = String(item.state).split(/[\/,]/)[0].trim();
    const normPrimary = normalizeName(primary);
    return STATES_META.find((s) => normalizeName(s.name) === normPrimary) || null;
  }
  return null;
}

function ensureGenericLayerElement(modId) {
  const layerId = `${modId}Layer`;
  let layer = document.getElementById(layerId);
  if (!layer) {
    const zoomGroup = document.getElementById("mapZoomGroup");
    if (!zoomGroup) return null;
    layer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    layer.setAttribute("id", layerId);
    layer.classList.add("hidden");
    zoomGroup.appendChild(layer);
  }
  return layer;
}

let activePhysioSource = "wii"; // "wii" (26 provinces) | "nbss" (20 ICAR-NBSS&LUP regions)
let cachedPhysioWiiTopo = null;
let cachedPhysioNbssTopo = null;

async function ensurePhysiographicTopoLoaded(source) {
  const src = source === "nbss" ? "nbss" : "wii";
  if (src === "wii" && cachedPhysioWiiTopo) return cachedPhysioWiiTopo;
  if (src === "nbss" && cachedPhysioNbssTopo) return cachedPhysioNbssTopo;
  const url = src === "nbss"
    ? "assets/maps/physiographic_nbss.json"
    : "assets/maps/physiographic_wii.json";
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`HTTP ${resp.status} loading ${url}`);
  const data = await resp.json();
  if (src === "wii") cachedPhysioWiiTopo = data;
  else cachedPhysioNbssTopo = data;
  return data;
}

function drawTopoGenericLayer(mod, topoData, source) {
  const layer = ensureGenericLayerElement(mod.id);
  if (!layer || !geoPathGenerator || !geoProjection || !topoData) return;
  const isDark = document.documentElement.classList.contains("dark");
  const borderCol = isDark ? "#000000" : "#FFFFFF";
  layer.innerHTML = "";

  const isNbss = source === "nbss";
  const objKey = isNbss ? "agro_eco" : (mod.topoObject || "biogeo");
  const obj = topoData.objects && topoData.objects[objKey];
  if (!obj) return;
  const fc = topojson.feature(topoData, obj);
  const polyGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  polyGroup.setAttribute("class", "generic-poly-group");

  const items = getGenericModuleData(mod);
  const itemByKey = {};
  if (!isNbss) {
    items.forEach((it) => { if (it.topoKey) itemByKey[String(it.topoKey)] = it; });
  }

  fc.features.forEach((feat) => {
    const dStr = geoPathGenerator(feat);
    if (!dStr) return;

    if (isNbss) {
      const code = feat.properties && feat.properties.ae_regcode;
      const meta = (typeof PHYSIOGRAPHIC_NBSS_META !== "undefined" && PHYSIOGRAPHIC_NBSS_META[code]) || null;
      const fill = meta ? meta.color : "#0D9488";
      const areaKm2 = feat.properties && feat.properties.area_sqkm ? Math.round(feat.properties.area_sqkm) : null;
      const polyPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      polyPath.setAttribute("d", dStr);
      polyPath.setAttribute("fill", fill);
      polyPath.setAttribute("fill-opacity", "0.78");
      polyPath.setAttribute("stroke", borderCol);
      polyPath.setAttribute("stroke-width", "0.75");
      polyPath.setAttribute("stroke-linejoin", "round");
      polyPath.setAttribute("data-module-id", mod.id);
      polyPath.setAttribute("data-item-id", `NBSS_${code}`);
      polyPath.setAttribute("data-default-fill", fill);
      polyPath.classList.add("generic-region-poly", "nbss-region-poly");
      polyPath.style.cursor = "pointer";
      polyPath.style.transition = "fill-opacity 0.18s ease, opacity 0.18s ease";
      polyPath.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        const nbssItem = {
          id: `NBSS_${code}`,
          name: meta ? meta.name : (feat.properties.physio_reg || `AER ${code}`),
          officialCode: `ICAR-NBSS AER ${code}`,
          category: "ICAR-NBSS&LUP Agro-Ecological Region",
          macroDivision: "Official ICAR-NBSS&LUP Physiographic Map",
          extent: areaKm2 ? `${areaKm2.toLocaleString()} km² (official polygon area)` : "",
          region: "All India (CC-BY-4.0)",
          fact: meta ? meta.note : (feat.properties.physio_reg || ""),
          upscNote: "Source: ICAR-National Bureau of Soil Survey & Land Use Planning (20 Agro-Ecological Regions integrating physiography, soils, bioclimate & growing period)."
        };
        if (typeof openBottomSheet === "function") openBottomSheet("nbss_region", nbssItem);
      });
      polyGroup.appendChild(polyPath);
      return;
    }

    const keyVal = feat.properties ? String(feat.properties[mod.topoKeyField || "prov_code"] || "") : "";
    const item = itemByKey[keyVal];
    if (!item) return;

    const polyFill = item.fillColor || mod.pinColor || "#0D9488";
    const polyPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    polyPath.setAttribute("d", dStr);
    polyPath.setAttribute("fill", polyFill);
    polyPath.setAttribute("fill-opacity", "0.76");
    polyPath.setAttribute("stroke", borderCol);
    polyPath.setAttribute("stroke-width", "0.75");
    polyPath.setAttribute("stroke-linejoin", "round");
    polyPath.setAttribute("data-module-id", mod.id);
    polyPath.setAttribute("data-item-id", item.id);
    polyPath.setAttribute("data-default-fill", polyFill);
    polyPath.setAttribute("data-is-official-topo", "true");
    polyPath.classList.add("generic-region-poly");
    polyPath.style.cursor = "pointer";
    polyPath.style.transition = "fill-opacity 0.18s ease, opacity 0.18s ease";
    polyPath.addEventListener("click", (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap(mod.id, item);
    });
    polyGroup.appendChild(polyPath);
  });

  layer.appendChild(polyGroup);

  if (!isNbss) {
    const fillHex = mod.pinColor || "#0D9488";
    items.forEach((item) => {
      const coords = getItemCoords(item);
      if (!coords) return;
      const pt = geoProjection(coords);
      if (!pt) return;
      item.cx = pt[0];
      item.cy = pt[1];

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("id", `shape_${item.id}`);
      circle.setAttribute("data-module-id", mod.id);
      circle.setAttribute("cx", item.cx);
      circle.setAttribute("cy", item.cy);
      circle.setAttribute("fill", item.fillColor || fillHex);
      circle.setAttribute("stroke", "#FFFFFF");
      circle.style.cursor = "pointer";
      circle.classList.add("generic-pin");
      initZoomScalablePin(circle, item.isIsland ? 6.2 : 5.0, 1.4);
      circle.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap(mod.id, item);
      });
      layer.appendChild(circle);
    });
  }
}

async function switchPhysiographicSource(source) {
  const src = source === "nbss" ? "nbss" : "wii";
  activePhysioSource = src;
  const mod = getModuleConfig("physiographic");
  if (!mod) return;
  try {
    const topo = await ensurePhysiographicTopoLoaded(src);
    drawTopoGenericLayer(mod, topo, src);
    if (typeof updatePhysioSourceToggleUI === "function") updatePhysioSourceToggleUI(src);
    if (src === "wii" && typeof applyGenericStudyFilter === "function") {
      applyGenericStudyFilter("physiographic", "all");
    }
    const layer = document.getElementById("physiographicLayer");
    if (layer && currentSession.moduleId === "physiographic") layer.classList.remove("hidden");
  } catch (err) {
    showToast(`⚠️ Could not load official ${src.toUpperCase()} boundaries.`);
  }
}

function renderGenericModuleLayer(mod) {
  if (!mod || !isGenericModule(mod) || !geoProjection) return;
  if (["rivers", "mountains", "lakes", "reserves"].includes(mod.id)) return;
  const layer = ensureGenericLayerElement(mod.id);
  if (!layer) return;

  if (mod.topoUrl) {
    const src = mod.id === "physiographic" ? activePhysioSource : "wii";
    const cached = src === "nbss" ? cachedPhysioNbssTopo : cachedPhysioWiiTopo;
    if (cached) {
      drawTopoGenericLayer(mod, cached, src);
      return;
    }
    layer.innerHTML = "";
    ensurePhysiographicTopoLoaded(src)
      .then((topo) => {
        drawTopoGenericLayer(mod, topo, src);
        if (currentSession && currentSession.moduleId === mod.id) {
          layer.classList.remove("hidden");
          if (currentSession.mode === "quiz") {
            loadQuestion();
          } else if (typeof applyGenericStudyFilter === "function") {
            applyGenericStudyFilter(mod.id, "all");
          }
        }
      })
      .catch(() => {
        if (typeof showToast === "function") showToast("⚠️ Could not load official physiographic map.");
      });
    return;
  }

  layer.innerHTML = "";
  const fillHex = mod.pinColor || "#0D9488";
  const items = getGenericModuleData(mod);
  const lineGen = d3.line();

  if (Array.isArray(mod.backdropTopoKeys) && mod.backdropTopoKeys.length > 0 && geoPathGenerator) {
    const allowedKeys = new Set(mod.backdropTopoKeys);
    const paintBackdrop = (topoData) => {
      if (!topoData || !topoData.objects || !topoData.objects.biogeo) return;
      if (layer.querySelector(".generic-official-backdrop")) return;
      const isDark = document.documentElement.classList.contains("dark");
      const bgGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      bgGroup.setAttribute("class", "generic-official-backdrop");
      bgGroup.setAttribute("pointer-events", "none");
      const fc = topojson.feature(topoData, topoData.objects.biogeo);
      fc.features.forEach((feat) => {
        const code = feat.properties && String(feat.properties.prov_code || "");
        if (!allowedKeys.has(code)) return;
        const dStr = geoPathGenerator(feat);
        if (!dStr) return;
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", dStr);
        p.setAttribute("fill", isDark ? "#78350F" : "#D97706");
        p.setAttribute("fill-opacity", isDark ? "0.22" : "0.14");
        p.setAttribute("stroke", isDark ? "#D97706" : "#92400E");
        p.setAttribute("stroke-opacity", "0.35");
        p.setAttribute("stroke-width", "0.75");
        p.setAttribute("stroke-dasharray", "3 2");
        bgGroup.appendChild(p);
      });
      layer.insertBefore(bgGroup, layer.firstChild);
    };
    if (cachedPhysioWiiTopo) paintBackdrop(cachedPhysioWiiTopo);
    else ensurePhysiographicTopoLoaded("wii").then(paintBackdrop).catch(() => {});
  }
  const computePolyBBoxArea = (item) => {
    if (!Array.isArray(item.polyCoords) || !item.polyCoords[0] || item.polyCoords[0].length < 3) return 0;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    item.polyCoords[0].forEach(([lon, lat]) => {
      if (lon < minX) minX = lon;
      if (lon > maxX) maxX = lon;
      if (lat < minY) minY = lat;
      if (lat > maxY) maxY = lat;
    });
    return Math.max(0, (maxX - minX) * (maxY - minY));
  };

  const hasPolys = items.some((it) => Array.isArray(it.polyCoords) && it.polyCoords.length > 0);
  const isDarkTheme = document.documentElement.classList.contains("dark");
  if (hasPolys) {
    const clippedPolyGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    clippedPolyGroup.setAttribute("class", "generic-poly-group");
    clippedPolyGroup.setAttribute("clip-path", "url(#indiaOfficialClip)");
    const unclippedPolyGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    unclippedPolyGroup.setAttribute("class", "generic-poly-group-unclipped");

    // Draw larger divisions first so smaller plateaus & hill ranges sit on top and are easy to see & tap
    const sortedPolyItems = items
      .filter((it) => Array.isArray(it.polyCoords) && it.polyCoords.length > 0)
      .slice()
      .sort((a, b) => computePolyBBoxArea(b) - computePolyBBoxArea(a));

    sortedPolyItems.forEach((item, zIdx) => {
      const rings = item.polyCoords
        .map((ring) => {
          if (!Array.isArray(ring) || ring.length < 3) return "";
          const pts = ring.map((c) => geoProjection(c)).filter(Boolean);
          return pts.length >= 3 ? `${lineGen(pts)}Z` : "";
        })
        .filter(Boolean);
      if (!rings.length) return;

      const polyFill = item.fillColor || fillHex;
      const isPlateauPoly = item.isPlateau === true;
      const isThematicArea = ["soils", "monsoon_climate", "coastal_plains", "mahajanapadas", "schedules_371", "seismic_hazards", "forest_types", "agro_climatic", "water_disputes"].includes(mod.id);
      const polyPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      polyPath.setAttribute("d", rings.join(" "));
      polyPath.setAttribute("fill", polyFill);
      const baseOpacity = item.noClip
        ? (isThematicArea ? "0.30" : "0.22")
        : (isThematicArea
            ? (isDarkTheme ? "0.48" : "0.44")
            : (isPlateauPoly ? (isDarkTheme ? "0.21" : "0.14") : (isDarkTheme ? "0.30" : "0.23")));
      const baseStrokeW = item.noClip ? "1.6" : (isThematicArea ? "1.1" : (isPlateauPoly ? "1.28" : "0.95"));
      polyPath.setAttribute("fill-opacity", baseOpacity);
      polyPath.setAttribute("stroke", isThematicArea ? (isDarkTheme ? "#000000" : "#FFFFFF") : polyFill);
      polyPath.setAttribute("stroke-opacity", item.noClip ? "0.92" : (isThematicArea ? "0.85" : (isPlateauPoly ? "0.86" : "0.88")));
      polyPath.setAttribute("stroke-width", baseStrokeW);
      polyPath.setAttribute("vector-effect", "non-scaling-stroke");
      if (item.noClip) {
        polyPath.setAttribute("stroke", polyFill);
        polyPath.setAttribute("stroke-dasharray", "4 3");
      }
      polyPath.setAttribute("stroke-linejoin", "round");
      polyPath.setAttribute("data-module-id", mod.id);
      polyPath.setAttribute("data-item-id", item.id);
      polyPath.setAttribute("data-default-fill", polyFill);
      polyPath.setAttribute("data-z-order", String(zIdx));
      polyPath.classList.add("generic-region-poly");
      polyPath.style.cursor = "pointer";
      polyPath.style.transition = "fill-opacity 0.18s ease, opacity 0.18s ease";
      const tEl = document.createElementNS("http://www.w3.org/2000/svg", "title");
      tEl.textContent = item.name;
      polyPath.appendChild(tEl);
      polyPath.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap(mod.id, item);
      });
      if (item.noClip) unclippedPolyGroup.appendChild(polyPath);
      else clippedPolyGroup.appendChild(polyPath);
    });

    if (clippedPolyGroup.children.length > 0) layer.appendChild(clippedPolyGroup);
    if (unclippedPolyGroup.children.length > 0) layer.appendChild(unclippedPolyGroup);
  }

  // Background real-GIS river network for river_confluences (Natural Earth 10m + OSM Garhwal Panch Prayag)
  if (mod.id === "river_confluences" && !layer.querySelector(".confluence-bg-rivers")) {
    const bgGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
    bgGrp.setAttribute("class", "confluence-bg-rivers");
    bgGrp.style.pointerEvents = "none";
    layer.insertBefore(bgGrp, layer.firstChild);

    const drawBgRivers = (data) => {
      if (!data || !Array.isArray(data.rivers) || !geoProjection) return;
      bgGrp.innerHTML = "";
      const isDark = document.documentElement.classList.contains("dark");
      const neClipped = document.createElementNS("http://www.w3.org/2000/svg", "g");
      neClipped.setAttribute("clip-path", "url(#indiaOfficialClip)");
      const neOuter = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const detailGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
      detailGrp.setAttribute("clip-path", "url(#indiaOfficialClip)");

      data.rivers.forEach((rv) => {
        if (!Array.isArray(rv.segs)) return;
        const isDetail = rv.detail === true;
        rv.segs.forEach((seg) => {
          if (!Array.isArray(seg) || seg.length < 2) return;
          const pts = seg.map((c) => geoProjection(c)).filter(Boolean);
          if (pts.length < 2) return;
          const dStr = lineGen(pts);
          if (!dStr) return;

          if (isDetail) {
            const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
            p.setAttribute("d", dStr);
            p.setAttribute("fill", "none");
            p.setAttribute("stroke", isDark ? "#38BDF8" : "#0284C7");
            p.setAttribute("stroke-linecap", "round");
            p.setAttribute("stroke-linejoin", "round");
            p.setAttribute("data-base-sw", "1.1");
            p.classList.add("zoom-scale-line");
            p.style.opacity = isDark ? "0.52" : "0.42";
            applyZoomScaleToElement(p);
            detailGrp.appendChild(p);
          } else {
            const pIn = document.createElementNS("http://www.w3.org/2000/svg", "path");
            pIn.setAttribute("d", dStr);
            pIn.setAttribute("fill", "none");
            pIn.setAttribute("stroke", isDark ? "#38BDF8" : "#0EA5E9");
            pIn.setAttribute("stroke-linecap", "round");
            pIn.setAttribute("stroke-linejoin", "round");
            pIn.setAttribute("data-base-sw", rv.rank <= 2 ? "1.35" : "0.9");
            pIn.classList.add("zoom-scale-line");
            pIn.style.opacity = isDark ? "0.34" : "0.30";
            applyZoomScaleToElement(pIn);
            neClipped.appendChild(pIn);

            const pOut = document.createElementNS("http://www.w3.org/2000/svg", "path");
            pOut.setAttribute("d", dStr);
            pOut.setAttribute("fill", "none");
            pOut.setAttribute("stroke", isDark ? "#64748B" : "#94A3B8");
            pOut.setAttribute("stroke-linecap", "round");
            pOut.setAttribute("stroke-linejoin", "round");
            pOut.setAttribute("data-base-sw", "0.75");
            pOut.classList.add("zoom-scale-line");
            pOut.style.opacity = isDark ? "0.20" : "0.18";
            applyZoomScaleToElement(pOut);
            neOuter.appendChild(pOut);
          }
        });
      });

      bgGrp.appendChild(neOuter);
      bgGrp.appendChild(neClipped);
      bgGrp.appendChild(detailGrp);
    };

    if (window._confluenceBgRiversCache) {
      drawBgRivers(window._confluenceBgRiversCache);
    } else if (!window._confluenceBgRiversLoading) {
      window._confluenceBgRiversLoading = true;
      fetch("assets/maps/confluence_rivers.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          window._confluenceBgRiversLoading = false;
          if (json) {
            window._confluenceBgRiversCache = json;
            drawBgRivers(json);
          }
        })
        .catch(() => {
          window._confluenceBgRiversLoading = false;
        });
    }
  }

  const smoothLineGen = d3.line().curve(d3.curveCatmullRom.alpha(0.5));
  const clippedLineGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  clippedLineGroup.setAttribute("class", "generic-line-group");
  clippedLineGroup.setAttribute("clip-path", "url(#indiaOfficialClip)");
  const unclippedLineGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  unclippedLineGroup.setAttribute("class", "generic-line-group-unclipped");

  items.forEach((item) => {
    if (Array.isArray(item.lineCoords) && item.lineCoords.length >= 2) {
      const linePts = item.lineCoords.map((c) => geoProjection(c)).filter(Boolean);
      if (linePts.length >= 2) {
        const hasOwnPoly = Array.isArray(item.polyCoords) && item.polyCoords.length > 0;
        const spineD = item.noClip ? lineGen(linePts) : smoothLineGen(linePts);
        const targetGrp = item.noClip ? unclippedLineGroup : clippedLineGroup;

        const linePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        linePath.setAttribute("d", spineD);
        linePath.setAttribute("fill", "none");
        linePath.setAttribute("stroke", item.lineColor || item.fillColor || fillHex);
        linePath.setAttribute("stroke-linecap", "round");
        linePath.setAttribute("stroke-linejoin", "round");
        if (item.lineDash !== "none") {
          linePath.setAttribute("stroke-dasharray", item.lineDash || (hasOwnPoly ? "3 2.5" : "5 3"));
        }
        linePath.setAttribute("data-module-id", mod.id);
        linePath.setAttribute("data-item-id", item.id);
        linePath.setAttribute("data-base-sw", String(hasOwnPoly ? 1.1 : (item.lineWidth || 2.6)));
        linePath.classList.add("zoom-scale-line", "generic-boundary-line");
        linePath.style.opacity = hasOwnPoly ? "0.62" : "0.85";
        linePath.style.pointerEvents = "none";
        applyZoomScaleToElement(linePath);
        targetGrp.appendChild(linePath);

        // Generous invisible hit-stroke so slender curved ridges are effortless to tap on touch screens
        const hitLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
        hitLine.setAttribute("d", spineD);
        hitLine.setAttribute("fill", "none");
        hitLine.setAttribute("stroke", "transparent");
        hitLine.setAttribute("stroke-width", "14");
        hitLine.setAttribute("stroke-linecap", "round");
        hitLine.setAttribute("stroke-linejoin", "round");
        hitLine.setAttribute("vector-effect", "non-scaling-stroke");
        hitLine.setAttribute("data-module-id", mod.id);
        hitLine.setAttribute("data-item-id", item.id);
        hitLine.classList.add("generic-hit-line");
        hitLine.style.pointerEvents = "stroke";
        hitLine.style.cursor = "pointer";
        hitLine.addEventListener("click", (e) => {
          if (dragMoved) return;
          e.stopPropagation();
          handleFeatureTap(mod.id, item);
        });
        targetGrp.appendChild(hitLine);
      }
    }

    // Multi-branch converging river routes (used by river_confluences)
    if (Array.isArray(item.routePaths) && item.routePaths.length > 0) {
      item.routePaths.forEach((rp) => {
        if (!rp || !Array.isArray(rp.coords) || rp.coords.length < 2) return;
        const rPts = rp.coords.map((c) => geoProjection(c)).filter(Boolean);
        if (rPts.length < 2) return;
        const useSmooth = rp.smooth !== false;
        const rD = useSmooth ? smoothLineGen(rPts) : lineGen(rPts);
        if (!rD) return;
        const rpNoClip = rp.noClip === true || item.noClip === true;
        const targetGrp = rpNoClip ? unclippedLineGroup : clippedLineGroup;
        const strokeCol = rp.color || item.lineColor || item.fillColor || fillHex;
        const baseSw = rp.width || 2.6;
        const baseOp = rp.opacity != null ? String(rp.opacity) : "0.92";

        if (mod.id === "industrial_corridors" || mod.id === "national_highways" || mod.id === "pipelines_power") {
          const haloPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
          haloPath.setAttribute("d", rD);
          haloPath.setAttribute("fill", "none");
          haloPath.setAttribute("stroke", isDarkTheme ? "#000000" : "#FFFFFF");
          haloPath.setAttribute("stroke-linecap", "round");
          haloPath.setAttribute("stroke-linejoin", "round");
          haloPath.setAttribute("data-module-id", mod.id);
          haloPath.setAttribute("data-item-id", item.id);
          haloPath.setAttribute("data-base-sw", String(baseSw + (mod.id === "industrial_corridors" ? 2.0 : 1.5)));
          haloPath.classList.add("zoom-scale-line", "generic-route-halo");
          haloPath.style.opacity = isDarkTheme ? "0.62" : "0.75";
          haloPath.style.pointerEvents = "none";
          applyZoomScaleToElement(haloPath);
          targetGrp.appendChild(haloPath);
        }

        const rpPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        rpPath.setAttribute("d", rD);
        rpPath.setAttribute("fill", "none");
        rpPath.setAttribute("stroke", strokeCol);
        rpPath.setAttribute("stroke-linecap", "round");
        rpPath.setAttribute("stroke-linejoin", "round");
        if (rp.dash && rp.dash !== "none") {
          rpPath.setAttribute("stroke-dasharray", rp.dash);
        }
        rpPath.setAttribute("data-module-id", mod.id);
        rpPath.setAttribute("data-item-id", item.id);
        rpPath.setAttribute("data-default-stroke", strokeCol);
        rpPath.setAttribute("data-default-opacity", baseOp);
        rpPath.setAttribute("data-base-sw", String(baseSw));
        rpPath.classList.add("zoom-scale-line", "generic-boundary-line");
        rpPath.style.opacity = baseOp;
        rpPath.style.pointerEvents = "none";
        if (rp.name) {
          const titleEl = document.createElementNS("http://www.w3.org/2000/svg", "title");
          titleEl.textContent = `${rp.name} → ${item.name}`;
          rpPath.appendChild(titleEl);
        }
        applyZoomScaleToElement(rpPath);
        targetGrp.appendChild(rpPath);

        const hitLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
        hitLine.setAttribute("d", rD);
        hitLine.setAttribute("fill", "none");
        hitLine.setAttribute("stroke", "transparent");
        hitLine.setAttribute("stroke-width", "12");
        hitLine.setAttribute("stroke-linecap", "round");
        hitLine.setAttribute("stroke-linejoin", "round");
        hitLine.setAttribute("vector-effect", "non-scaling-stroke");
        hitLine.setAttribute("data-module-id", mod.id);
        hitLine.setAttribute("data-item-id", item.id);
        hitLine.classList.add("generic-hit-line");
        hitLine.style.pointerEvents = "stroke";
        hitLine.style.cursor = "pointer";
        hitLine.addEventListener("click", (e) => {
          if (dragMoved) return;
          e.stopPropagation();
          handleFeatureTap(mod.id, item);
        });
        targetGrp.appendChild(hitLine);
      });
    }

    // Connected corridor / highway district node markers
    if (Array.isArray(item.nodeCoords) && item.nodeCoords.length > 0) {
      const nodeR = mod.id === "national_highways" ? 2.1 : 3.0;
      const nodeSw = mod.id === "national_highways" ? 1.1 : 1.4;
      item.nodeCoords.forEach((nc) => {
        const pt = geoProjection([nc[0], nc[1]]);
        if (!pt) return;
        const nCol = item.fillColor || fillHex;
        const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        dot.setAttribute("cx", pt[0]);
        dot.setAttribute("cy", pt[1]);
        dot.setAttribute("fill", "#FFFFFF");
        dot.setAttribute("stroke", nCol);
        dot.setAttribute("data-module-id", mod.id);
        dot.setAttribute("data-item-id", item.id);
        dot.classList.add("generic-route-node");
        dot.style.pointerEvents = mod.id === "national_highways" ? "all" : "none";
        dot.style.cursor = mod.id === "national_highways" ? "pointer" : "default";
        initZoomScalablePin(dot, nodeR, nodeSw);
        if (nc[2]) {
          const nt = document.createElementNS("http://www.w3.org/2000/svg", "title");
          nt.textContent = `${nc[2]} (${item.code || item.name})`;
          dot.appendChild(nt);
        }
        if (mod.id === "national_highways") {
          dot.addEventListener("click", (e) => {
            if (dragMoved) return;
            e.stopPropagation();
            handleFeatureTap(mod.id, item);
          });
        }
        unclippedLineGroup.appendChild(dot);
      });
    }
  });
  if (clippedLineGroup.children.length > 0) layer.appendChild(clippedLineGroup);
  if (unclippedLineGroup.children.length > 0) layer.appendChild(unclippedLineGroup);

  const pinHitGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  pinHitGroup.setAttribute("class", "generic-pin-hit-group");
  const pinGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
  pinGroup.setAttribute("class", "generic-pin-group");
  const pinBaseR = hasPolys ? 4.6 : 7.2;
  const pinHitBaseR = Math.max(14, pinBaseR * 1.9);

  items.forEach((item) => {
    const coords = getItemCoords(item);
    if (!coords) return;
    const pt = geoProjection(coords);
    if (!pt) return;
    item.cx = pt[0];
    item.cy = pt[1];

    const onPinClick = (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap(mod.id, item);
    };

    const isLinearCorridor = (mod.id === "industrial_corridors" || mod.id === "national_highways") && !item.isFlagshipHub;
    const hitCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    hitCircle.setAttribute("data-module-id", mod.id);
    hitCircle.setAttribute("data-item-id", item.id);
    hitCircle.setAttribute("data-base-hit-r", String(item.isFlagshipHub ? 14 : pinHitBaseR));
    hitCircle.setAttribute("cx", item.cx);
    hitCircle.setAttribute("cy", item.cy);
    hitCircle.setAttribute("fill", "transparent");
    hitCircle.style.cursor = "pointer";
    hitCircle.style.pointerEvents = isLinearCorridor ? "none" : "all";
    hitCircle.style.display = isLinearCorridor ? "none" : "";
    hitCircle.classList.add("generic-pin-hit", "zoom-scale-pin-hit");
    applyZoomScaleToElement(hitCircle);
    hitCircle.addEventListener("click", onPinClick);
    pinHitGroup.appendChild(hitCircle);

    if (item.isFlagshipHub) {
      // Uniform crisp diamond hub marker (same size across Dholera, GIFT City & Dadri)
      const sz = 5.4;
      const diamond = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      diamond.setAttribute("id", `shape_${item.id}`);
      diamond.setAttribute("data-module-id", mod.id);
      diamond.setAttribute("x", String(item.cx - sz));
      diamond.setAttribute("y", String(item.cy - sz));
      diamond.setAttribute("width", String(sz * 2));
      diamond.setAttribute("height", String(sz * 2));
      diamond.setAttribute("rx", "1.4");
      diamond.setAttribute("transform", `rotate(45 ${item.cx} ${item.cy})`);
      diamond.setAttribute("fill", item.fillColor || fillHex);
      diamond.setAttribute("stroke", "#FFFFFF");
      diamond.setAttribute("stroke-width", "1.7");
      diamond.setAttribute("vector-effect", "non-scaling-stroke");
      diamond.style.cursor = "pointer";
      diamond.classList.add("generic-pin");
      const dt = document.createElementNS("http://www.w3.org/2000/svg", "title");
      dt.textContent = item.name;
      diamond.appendChild(dt);
      diamond.addEventListener("click", onPinClick);
      pinGroup.appendChild(diamond);
    } else {
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("id", `shape_${item.id}`);
      circle.setAttribute("data-module-id", mod.id);
      circle.setAttribute("cx", item.cx);
      circle.setAttribute("cy", item.cy);
      circle.setAttribute("fill", item.fillColor || item.lineColor || fillHex);
      circle.setAttribute("stroke", "#FFFFFF");
      circle.style.cursor = "pointer";
      circle.style.display = isLinearCorridor ? "none" : "";
      circle.style.pointerEvents = isLinearCorridor ? "none" : "auto";
      circle.classList.add("generic-pin");
      initZoomScalablePin(circle, pinBaseR, hasPolys ? 1.4 : 1.8);
      circle.addEventListener("click", onPinClick);
      pinGroup.appendChild(circle);
    }
  });
  if (pinHitGroup.children.length > 0) layer.appendChild(pinHitGroup);
  if (pinGroup.children.length > 0) layer.appendChild(pinGroup);
}

function matchStateMeta(props) {
  if (!props) return null;
  const candidateKeys = ["ST_NM", "st_nm", "NAME_1", "state", "STATE", "State_Name", "name", "Name"];
  let rawName = "";
  for (const k of candidateKeys) {
    if (props[k]) { rawName = String(props[k]); break; }
  }
  const norm = normalizeName(rawName);
  if (!norm) return null;

  const aliases = {
    jammuandkashmir: "JK", jammuandkashmirut: "JK",
    ladakh: "LA",
    himachalpradesh: "HP",
    punjab: "PB",
    chandigarh: "CH",
    uttarakhand: "UK", uttaranchal: "UK",
    haryana: "HR",
    delhi: "DL", nctofdelhi: "DL",
    rajasthan: "RJ",
    uttarpradesh: "UP",
    bihar: "BR",
    sikkim: "SK",
    arunachalpradesh: "AR",
    assam: "AS",
    nagaland: "NL",
    manipur: "MN",
    mizoram: "MZ",
    tripura: "TR",
    meghalaya: "ML",
    westbengal: "WB",
    jharkhand: "JH",
    gujarat: "GJ",
    dadraandnagarhavelianddamananddiu: "DD", dadraandnagarhaveli: "DD", damananddiu: "DD",
    madhyapradesh: "MP",
    chhattisgarh: "CG",
    odisha: "OD", orissa: "OD",
    maharashtra: "MH",
    telangana: "TS",
    andhrapradesh: "AP",
    goa: "GA",
    karnataka: "KA",
    kerala: "KL",
    tamilnadu: "TN",
    puducherry: "PY", pondicherry: "PY",
    lakshadweep: "LD",
    andamanandnicobarislands: "AN", andamanandnicobar: "AN"
  };

  if (aliases[norm]) return STATES_META.find((s) => s.id === aliases[norm]);
  return STATES_META.find((s) => normalizeName(s.name) === norm) || null;
}

async function initOfficialIndiaMap(forceRefresh = false) {
  const overlay = document.getElementById("mapLoadingOverlay");
  const msgEl = document.getElementById("mapLoadingMsg");
  const retryBtn = document.getElementById("retryMapBtn");
  const statusDot = document.getElementById("mapStatusDot");
  const statusText = document.getElementById("mapStatusText");

  overlay.classList.remove("hidden");
  retryBtn.classList.add("hidden");
  msgEl.textContent = "Loading Official Survey of India Boundaries...";

  let rawData = null;

  // 1. Try local offline file first (assets/maps/india.json)
  if (!forceRefresh) {
    try {
      const localRes = await fetch("assets/maps/india.json");
      if (localRes.ok) rawData = await localRes.json();
    } catch (e) { /* not downloaded locally yet */ }
  }

  // 2. Try localStorage cache
  if (!rawData && !forceRefresh) {
    try {
      const cached = localStorage.getItem("bharatgeo_india_topo_v1");
      if (cached) rawData = JSON.parse(cached);
    } catch (e) { /* ignore */ }
  }

  // 3. Fallback to verified public mirrors
  if (!rawData) {
    const mirrors = [
      "https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/topojson/india.json",
      "https://raw.githubusercontent.com/udit-001/india-maps-data/main/topojson/india.json",
      "https://cdn.jsdelivr.net/npm/india-topojson@1.0.0/india.json"
    ];
    for (const url of mirrors) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        rawData = await res.json();
        try { localStorage.setItem("bharatgeo_india_topo_v1", JSON.stringify(rawData)); } catch (e) {}
        break;
      } catch (e) { /* try next mirror */ }
    }
  }

  if (!rawData) {
    msgEl.textContent = "Offline & local map not found. Run tools/download_offline_assets.py or upload GeoJSON.";
    retryBtn.classList.remove("hidden");
    if (statusDot) statusDot.className = "w-2 h-2 rounded-full bg-rose-400";
    if (statusText) statusText.textContent = "Map Offline — Tap Retry or Upload";
    return;
  }

  cachedTopoJsonRaw = rawData;
  buildVectorMapFromTopology(rawData);

  overlay.classList.add("hidden");
  mapReady = true;
  if (statusDot) statusDot.className = "w-2 h-2 rounded-full bg-emerald-300";
  if (statusText) statusText.textContent = "Official Boundaries Ready (28 States & 8 UTs)";
}

function buildVectorMapFromTopology(rawData) {
  let features = [];

  if (rawData.type === "Topology" && rawData.objects) {
    const keys = Object.keys(rawData.objects);
    const stateKey = keys.find((k) => /state|st_nm|india/i.test(k)) || keys[0];
    const targetObj = rawData.objects[stateKey];

    if (targetObj && Array.isArray(targetObj.geometries)) {
      const groupedByState = {};
      targetObj.geometries.forEach((geom) => {
        const meta = matchStateMeta(geom.properties);
        if (meta) {
          if (!groupedByState[meta.id]) groupedByState[meta.id] = [];
          groupedByState[meta.id].push(geom);
        }
      });

      Object.entries(groupedByState).forEach(([stateId, geoms]) => {
        const merged = topojson.merge(rawData, geoms);
        features.push({
          type: "Feature",
          properties: { stateId },
          geometry: merged
        });
      });
    }
  } else if (rawData.type === "FeatureCollection" && Array.isArray(rawData.features)) {
    rawData.features.forEach((feat) => {
      const meta = matchStateMeta(feat.properties);
      if (meta) {
        features.push({
          type: "Feature",
          properties: { stateId: meta.id },
          geometry: feat.geometry
        });
      }
    });
  }

  const featureCollection = { type: "FeatureCollection", features };
  geoProjection = d3.geoMercator().fitExtent([[28, 24], [772, 896]], featureCollection);
  geoPathGenerator = d3.geoPath().projection(geoProjection);

  renderGraticuleAndContextLayer();
  renderStatesLayer(features);
  renderOverlayLayers();
  setupD3Zoom();
  const wsEl = document.getElementById("workspaceView");
  if (wsEl && !wsEl.classList.contains("hidden") && typeof currentSession !== "undefined" && currentSession.moduleId) {
    configureVisibleLayersForModule(currentSession.moduleId);
  }
}

async function renderGraticuleAndContextLayer() {
  const gratLayer = document.getElementById("graticuleLayer");
  const neighborsLayer = document.getElementById("neighborsLayer");
  const contextLabelsLayer = document.getElementById("geoContextLabelsLayer");
  if (!gratLayer || !neighborsLayer || !contextLabelsLayer || !geoPathGenerator || !geoProjection) return;

  const isDark = document.documentElement.classList.contains("dark");
  const oceanRect = document.getElementById("oceanBackdropRect");
  if (oceanRect) {
    oceanRect.setAttribute("fill", isDark ? "url(#oceanBathymetryDarkGrad)" : "url(#oceanBathymetryGrad)");
  }

  gratLayer.innerHTML = "";
  const graticule = d3.geoGraticule().step([4, 4]).extent([[55, 0], [115, 45]]);
  const gratPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  gratPath.setAttribute("d", geoPathGenerator(graticule()));
  gratPath.setAttribute("fill", "none");
  gratPath.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.09)" : "rgba(15, 23, 42, 0.14)");
  gratPath.setAttribute("stroke-width", "0.75");
  gratLayer.appendChild(gratPath);

  // Tropic of Cancer (23.436° N) & IST 82°30'E — placed on top of statesLayer so both lines cross India visibly
  const refOverlay = document.getElementById("refLinesOverlayLayer") || gratLayer;
  if (refOverlay !== gratLayer) refOverlay.innerHTML = "";

  const tropicLine = { type: "LineString", coordinates: [[60, 23.436], [105, 23.436]] };
  const tropicPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  tropicPath.setAttribute("id", "tropicCancerPath");
  tropicPath.setAttribute("d", geoPathGenerator(tropicLine));
  tropicPath.setAttribute("fill", "none");
  tropicPath.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.24)" : "rgba(30, 58, 138, 0.28)");
  tropicPath.setAttribute("stroke-width", "0.95");
  tropicPath.setAttribute("stroke-dasharray", "3 3");
  refOverlay.appendChild(tropicPath);

  // IST 82°30'E Meridian (82.5° E) — highlightable in Study Mode
  const istLine = { type: "LineString", coordinates: [[82.5, 4], [82.5, 38]] };
  const istPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  istPath.setAttribute("id", "istMeridianPath");
  istPath.setAttribute("d", geoPathGenerator(istLine));
  istPath.setAttribute("fill", "none");
  istPath.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.25)" : "rgba(15, 118, 110, 0.25)");
  istPath.setAttribute("stroke-width", "0.95");
  istPath.setAttribute("stroke-dasharray", "4 3");
  refOverlay.appendChild(istPath);

  // Neighbor & Marine Labels
  contextLabelsLayer.innerHTML = "";
  const neighborLabels = [
    { name: "PAKISTAN", lon: 69.2, lat: 29.8 },
    { name: "CHINA", lon: 85.8, lat: 32.0 },
    { name: "NEPAL", lon: 84.1, lat: 28.3 },
    { name: "BHUTAN", lon: 90.4, lat: 27.45 },
    { name: "BANGLADESH", lon: 90.3, lat: 24.1 },
    { name: "MYANMAR", lon: 96.2, lat: 21.4 },
    { name: "SRI LANKA", lon: 80.7, lat: 7.7 }
  ];

  neighborLabels.forEach((item) => {
    const pt = geoProjection([item.lon, item.lat]);
    if (!pt) return;
    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    txt.setAttribute("x", "0");
    txt.setAttribute("y", "0");
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("data-cx", pt[0]);
    txt.setAttribute("data-cy", pt[1]);
    txt.setAttribute("data-base-scale", "0.95");
    txt.setAttribute("transform", `translate(${pt[0]}, ${pt[1]}) scale(0.95)`);
    txt.style.fontSize = "8px";
    txt.style.letterSpacing = "0.6px";
    txt.setAttribute("class", isDark
      ? "state-name-label fill-slate-400/75 font-bold"
      : "state-name-label fill-slate-800/65 font-bold");
    txt.textContent = item.name;
    contextLabelsLayer.appendChild(txt);
  });

  const marineLabels = [
    { name: "Arabian Sea", lon: 65.8, lat: 16.5 },
    { name: "Bay of Bengal", lon: 87.8, lat: 15.2 },
    { name: "Laccadive Sea", lon: 75.5, lat: 6.2 }
  ];

  marineLabels.forEach((item) => {
    const pt = geoProjection([item.lon, item.lat]);
    if (!pt) return;
    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    txt.setAttribute("x", "0");
    txt.setAttribute("y", "0");
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("data-cx", pt[0]);
    txt.setAttribute("data-cy", pt[1]);
    txt.setAttribute("data-base-scale", "1.25");
    txt.setAttribute("transform", `translate(${pt[0]}, ${pt[1]}) scale(1.25)`);
    txt.style.fontSize = "9.5px";
    txt.setAttribute("class", isDark
      ? "state-name-label fill-sky-300/80 font-semibold"
      : "state-name-label fill-[#1e3a8a]/85 font-semibold");
    txt.textContent = item.name;
    contextLabelsLayer.appendChild(txt);
  });

  // Load Surrounding Landmasses (local assets/maps/countries-50m.json -> localStorage -> CDN)
  try {
    if (!cachedWorldNeighborsRaw) {
      try {
        const localWorld = await fetch("assets/maps/countries-50m.json");
        if (localWorld.ok) cachedWorldNeighborsRaw = await localWorld.json();
      } catch (e) {}
    }
    if (!cachedWorldNeighborsRaw) {
      const cached = localStorage.getItem("bharatgeo_world_50m_v1");
      if (cached) {
        cachedWorldNeighborsRaw = JSON.parse(cached);
      } else {
        const res = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json");
        if (res.ok) {
          cachedWorldNeighborsRaw = await res.json();
          try { localStorage.setItem("bharatgeo_world_50m_v1", JSON.stringify(cachedWorldNeighborsRaw)); } catch (e) {}
        }
      }
    }

    if (cachedWorldNeighborsRaw && cachedWorldNeighborsRaw.objects && cachedWorldNeighborsRaw.objects.countries) {
      const countriesGeo = topojson.feature(cachedWorldNeighborsRaw, cachedWorldNeighborsRaw.objects.countries);
      const neighborsOnly = countriesGeo.features.filter((f) => String(f.id) !== "356");
      neighborsLayer.innerHTML = "";
      neighborsOnly.forEach((feat) => {
        const d = geoPathGenerator(feat);
        if (!d) return;
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", d);
        p.setAttribute("fill", isDark ? "rgba(18, 22, 26, 0.92)" : "rgba(100, 116, 139, 0.34)");
        p.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.16)" : "rgba(51, 65, 85, 0.35)");
        p.setAttribute("stroke-width", "0.65");
        p.setAttribute("stroke-linejoin", "round");
        neighborsLayer.appendChild(p);
      });
    }
  } catch (e) { /* offline degrade */ }
}

function handleCustomMapUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      cachedTopoJsonRaw = parsed;
      buildVectorMapFromTopology(parsed);
      document.getElementById("mapLoadingOverlay").classList.add("hidden");
      mapReady = true;
      showToast("✅ Custom India GeoJSON/TopoJSON loaded!");
    } catch (err) {
      showToast("⚠️ Invalid JSON map file.");
    }
  };
  reader.readAsText(file);
}

function renderStatesLayer(features) {
  const layer = document.getElementById("statesLayer");
  const labelsLayer = document.getElementById("statesLabelsLayer");
  layer.innerHTML = "";
  if (labelsLayer) labelsLayer.innerHTML = "";
  const isDark = document.documentElement.classList.contains("dark");
  const svgEl = document.getElementById("indiaSvg");
  let defsEl = svgEl ? svgEl.querySelector("defs") : null;
  let indiaClipEl = null;
  if (svgEl) {
    if (!defsEl) {
      defsEl = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      svgEl.insertBefore(defsEl, svgEl.firstChild);
    }
    indiaClipEl = document.getElementById("indiaOfficialClip");
    if (!indiaClipEl) {
      indiaClipEl = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
      indiaClipEl.setAttribute("id", "indiaOfficialClip");
      defsEl.appendChild(indiaClipEl);
    }
    indiaClipEl.innerHTML = "";
  }

  features.forEach((feat) => {
    const st = STATES_META.find((s) => s.id === feat.properties.stateId);
    if (!st) return;

    const pathD = geoPathGenerator(feat);
    if (!pathD) return;
    if (indiaClipEl) {
      const clipPathNode = document.createElementNS("http://www.w3.org/2000/svg", "path");
      clipPathNode.setAttribute("d", pathD);
      indiaClipEl.appendChild(clipPathNode);
    }

    const [cx, cy] = geoPathGenerator.centroid(feat);
    const projected = geoProjection([st.lon, st.lat]);
    st.cx = !isNaN(cx) ? cx : projected[0];
    st.cy = !isNaN(cy) ? cy : projected[1];

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathD);
    path.setAttribute("data-state-id", st.id);
    path.classList.add("state-shape");
    resetShapeStyle(path, st);

    path.addEventListener("click", (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap("states", st);
    });
    layer.appendChild(path);

    if (!st.isSmall) {
      const lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      lbl.setAttribute("id", `label_${st.id}`);
      lbl.setAttribute("x", "0");
      lbl.setAttribute("y", "0");
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("dominant-baseline", "middle");
      lbl.setAttribute("pointer-events", "none");
      lbl.setAttribute("paint-order", "stroke");
      lbl.setAttribute("stroke", isDark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.88)");
      lbl.setAttribute("stroke-width", "1.8");
      lbl.setAttribute("stroke-linejoin", "round");
      lbl.setAttribute("data-cx", st.cx);
      lbl.setAttribute("data-cy", st.cy);
      lbl.setAttribute("data-base-scale", "1");
      lbl.setAttribute("transform", `translate(${st.cx}, ${st.cy}) scale(1)`);
      lbl.style.fontSize = "8px";
      lbl.setAttribute("class", "state-name-label fill-slate-900 dark:fill-slate-100 font-extrabold");
      lbl.textContent = st.name;
      (labelsLayer || layer).appendChild(lbl);
    }
  });

  // Small UT Pins + Leader Lines
  const utLeaderSpecs = {
    DD: { label: "Dadra & Nagar Haveli & Daman & Diu", textOffset: [-52, 22], anchors: [[72.83, 20.42], [70.98, 20.71]] },
    PY: { label: "Puducherry", textOffset: [38, -14], anchors: [[79.83, 11.93], [79.84, 10.92], [82.22, 16.73]] },
    LD: { label: "Lakshadweep", textOffset: [0, 14], anchors: [[72.64, 10.57]] }
  };

  STATES_META.filter((s) => s.isSmall).forEach((ut) => {
    const pt = geoProjection([ut.lon, ut.lat]);
    if (!pt) return;
    ut.cx = pt[0];
    ut.cy = pt[1];

    const pinG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    pinG.setAttribute("id", `ut_pin_${ut.id}`);
    pinG.setAttribute("transform", `translate(${ut.cx}, ${ut.cy})`);
    pinG.style.cursor = "pointer";

    const spec = utLeaderSpecs[ut.id];
    if (spec) {
      const [ox, oy] = spec.textOffset;
      spec.anchors.forEach((coord) => {
        const anchorPt = geoProjection(coord);
        if (!anchorPt) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", (anchorPt[0] - ut.cx).toFixed(1));
        line.setAttribute("y1", (anchorPt[1] - ut.cy).toFixed(1));
        line.setAttribute("x2", String(ox));
        line.setAttribute("y2", String(oy - 2));
        line.setAttribute("stroke", isDark ? "rgba(203, 213, 225, 0.65)" : "rgba(51, 65, 85, 0.58)");
        line.classList.add("ut-leader-line", "zoom-scale-line");
        line.setAttribute("data-base-sw", "0.75");
        applyZoomScaleToElement(line);
        pinG.appendChild(line);
      });
    }

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("fill", spec ? "rgba(13, 148, 136, 0.35)" : "#0D9488");
    circle.setAttribute("stroke", spec ? "#475569" : "#FFFFFF");
    initZoomScalablePin(circle, spec ? 4.5 : 6.5, 1.3);

    const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    const tx = spec ? spec.textOffset[0] : 0;
    const ty = spec ? spec.textOffset[1] : -9;
    txt.setAttribute("x", "0");
    txt.setAttribute("y", "0");
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("paint-order", "stroke");
    txt.setAttribute("stroke", isDark ? "rgba(15,23,42,0.88)" : "rgba(255,255,255,0.82)");
    txt.setAttribute("stroke-width", "1.6");
    txt.setAttribute("data-cx", String(tx));
    txt.setAttribute("data-cy", String(ty));
    txt.setAttribute("data-base-scale", "0.9");
    txt.setAttribute("transform", `translate(${tx}, ${ty}) scale(0.9)`);
    txt.style.fontSize = "7.5px";
    txt.setAttribute("class", "state-name-label fill-slate-900 dark:fill-slate-100 font-extrabold");
    txt.textContent = spec ? spec.label : ut.name;

    pinG.appendChild(circle);
    pinG.appendChild(txt);
    pinG.addEventListener("click", (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap("states", ut);
    });
    (labelsLayer || layer).appendChild(pinG);
  });

  // State & UT Capital Dots + Labels
  const renderedSharedCapitals = new Set();
  STATES_META.forEach((st) => {
    if (!st.capLon || !st.capLat || !st.capLabel) return;
    const coordKey = `${st.capLon.toFixed(2)},${st.capLat.toFixed(2)}`;
    if (renderedSharedCapitals.has(coordKey)) return;
    renderedSharedCapitals.add(coordKey);

    const capPt = geoProjection([st.capLon, st.capLat]);
    if (!capPt) return;
    const [capX, capY] = capPt;

    const customCapOffsets = {
      Chandigarh: [18, -3], "New Delhi": [16, 1], Shimla: [14, -2], Dehradun: [16, 2],
      Mumbai: [-15, 2], Panaji: [-13, 2], Thiruvananthapuram: [-26, 3], Chennai: [15, 1],
      Amaravati: [17, 1], Kolkata: [15, 2], Gangtok: [14, -2], Dispur: [13, 3],
      Shillong: [15, 4], Agartala: [-16, 2], Aizawl: [13, 2], Imphal: [14, 1],
      Kohima: [14, -1], Itanagar: [16, 2], Gandhinagar: [-19, -2], Daman: [-14, -2],
      Puducherry: [18, 2], Kavaratti: [16, -2], "Sri Vijaya Puram": [17, 1]
    };
    const [dx, dy] = customCapOffsets[st.capLabel] || [0, 6.5];
    const anchor = dx > 4 ? "start" : (dx < -4 ? "end" : "middle");

    const capG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    capG.setAttribute("id", `cap_${st.id}`);
    capG.setAttribute("pointer-events", "auto");
    capG.style.cursor = "pointer";
    capG.setAttribute("data-cx", capX);
    capG.setAttribute("data-cy", capY);
    capG.setAttribute("data-base-scale", "1");
    capG.setAttribute("transform", `translate(${capX}, ${capY}) scale(1)`);
    capG.classList.add("state-name-label", "capital-pin-group");

    capG.addEventListener("click", (e) => {
      if (dragMoved || currentSession.mode !== "study") return;
      e.stopPropagation();
      const cap = typeof getCapitalByStateId === "function" ? getCapitalByStateId(st.id) : null;
      if (cap) handleFeatureTap("capitals_quiz", cap);
    });

    const isNationalCap = st.id === "DL";
    const outerRing = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    outerRing.setAttribute("cx", "0");
    outerRing.setAttribute("cy", "0");
    outerRing.setAttribute("r", isNationalCap ? "3.1" : "2.1");
    outerRing.setAttribute("fill", isNationalCap ? "#DC2626" : "#FFFFFF");
    outerRing.setAttribute("stroke", isNationalCap ? "#FFFFFF" : "#1E293B");
    outerRing.setAttribute("stroke-width", "0.85");

    const innerDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    innerDot.setAttribute("cx", "0");
    innerDot.setAttribute("cy", "0");
    innerDot.setAttribute("r", isNationalCap ? "1.1" : "0.85");
    innerDot.setAttribute("fill", isNationalCap ? "#FFFFFF" : "#DC2626");

    const capTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    capTxt.setAttribute("x", String(dx));
    capTxt.setAttribute("y", String(dy));
    capTxt.setAttribute("text-anchor", anchor);
    capTxt.setAttribute("dominant-baseline", "middle");
    capTxt.setAttribute("paint-order", "stroke");
    capTxt.setAttribute("stroke", isDark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.88)");
    capTxt.setAttribute("stroke-width", "1.4");
    capTxt.setAttribute("stroke-linejoin", "round");
    capTxt.style.fontSize = "6.2px";
    capTxt.setAttribute("class", isDark ? "fill-amber-300 font-semibold" : "fill-slate-700 font-semibold");
    capTxt.textContent = st.capLabel;

    capG.appendChild(outerRing);
    capG.appendChild(innerDot);
    if (!(st.isSmall && st.name === st.capLabel)) {
      capG.appendChild(capTxt);
    }
    (labelsLayer || layer).appendChild(capG);
  });
  updateLabelsForZoom(currentMapZoomK);
}

function resetShapeStyle(pathEl, st) {
  const isDark = document.documentElement.classList.contains("dark");
  pathEl.classList.remove("animate-success-glow", "animate-target-pulse");
  const fill = st.type === "UT"
    ? (isDark ? "#12171B" : "#E2E4E8")
    : (isDark ? "#0E1316" : "#E6E7EA");
  pathEl.setAttribute("fill", fill);
  pathEl.setAttribute("stroke", isDark ? "#52606D" : "#4B5563");
  pathEl.setAttribute("stroke-width", "0.95");
  pathEl.setAttribute("stroke-linejoin", "round");
}

function renderOverlayLayers() {
  // Rivers (color-coded by basin with EXACT GIS polylines, transboundary outside-India trace & origin markers!)
  const riverColors = {
    "Indus System": "#0284C7",
    "Ganga System": "#2563EB",
    "Brahmaputra & NE": "#0D9488",
    "West-Flowing": "#7C3AED",
    "East-Flowing Peninsular": "#0EA5E9"
  };
  const riversLayer = document.getElementById("riversLayer");
  riversLayer.innerHTML = "";
  const exactLineGen = d3.line();
  const lineGen = d3.line().curve(d3.curveCatmullRom.alpha(0.5));
  const isDarkRiv = document.documentElement.classList.contains("dark");

  // Layered SVG groups: unclipped outside-India stretches -> clipped full-strength India stems -> hits -> origin/mouth pins
  const rivOuterGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
  rivOuterGrp.setAttribute("class", "river-outer-group");
  const rivInnerGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
  rivInnerGrp.setAttribute("class", "river-inner-group");
  rivInnerGrp.setAttribute("clip-path", "url(#indiaOfficialClip)");
  const rivHitGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
  rivHitGrp.setAttribute("class", "river-hit-group");
  const rivMarkersGrp = document.createElementNS("http://www.w3.org/2000/svg", "g");
  rivMarkersGrp.setAttribute("class", "river-markers-group");

  // Draw small rivers underneath tributaries underneath major rivers so trunk stems stand out clearly
  const sizeOrder = { small: 0, tributary: 1, major: 2 };
  const sortedRivers = [...RIVERS_DATA].sort((a, b) => (sizeOrder[a.sizeClass] ?? 1) - (sizeOrder[b.sizeClass] ?? 1));

  sortedRivers.forEach((riv) => {
    const pts = (Array.isArray(riv.coords) ? riv.coords : []).map((c) => geoProjection(c)).filter(Boolean);
    if (pts.length < 2) return;
    riv.cx = pts[Math.floor(pts.length / 2)][0];
    riv.cy = pts[Math.floor(pts.length / 2)][1];
    const baseColor = riverColors[riv.category] || "#0284C7";
    const baseSw = riv.sizeClass === "major" ? 2.6 : (riv.sizeClass === "small" ? 1.25 : 1.85);
    const outerOpacity = riv.sizeClass === "major" ? "0.62" : (riv.sizeClass === "small" ? "0.48" : "0.55");
    const dStr = exactLineGen(pts);

    const onTap = (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap("rivers", riv);
    };

    // Unclipped outer trace (clearly shows transboundary Tibet/Nepal/Bhutan/Pakistan/BD stretches!)
    const outerPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    outerPath.setAttribute("d", dStr);
    outerPath.setAttribute("fill", "none");
    outerPath.setAttribute("stroke", baseColor);
    outerPath.setAttribute("stroke-linecap", "round");
    outerPath.setAttribute("stroke-linejoin", "round");
    outerPath.setAttribute("stroke-dasharray", riv.sizeClass === "small" ? "3 2.5" : "4.5 2.5");
    outerPath.setAttribute("data-item-id", riv.id);
    outerPath.setAttribute("data-role", "outer");
    outerPath.setAttribute("data-default-stroke", baseColor);
    outerPath.setAttribute("data-default-opacity", outerOpacity);
    outerPath.setAttribute("data-base-sw", String(Math.max(1.0, baseSw * 0.85)));
    outerPath.classList.add("zoom-scale-line", "river-outer-line", "generic-boundary-line");
    outerPath.style.opacity = outerOpacity;
    outerPath.style.pointerEvents = "none";
    applyZoomScaleToElement(outerPath);
    rivOuterGrp.appendChild(outerPath);

    // Clipped full-opacity solid course inside India
    const visPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    visPath.setAttribute("id", `shape_${riv.id}`);
    visPath.setAttribute("d", dStr);
    visPath.setAttribute("fill", "none");
    visPath.setAttribute("stroke", baseColor);
    visPath.setAttribute("stroke-linecap", "round");
    visPath.setAttribute("stroke-linejoin", "round");
    visPath.setAttribute("data-item-id", riv.id);
    visPath.setAttribute("data-base-color", baseColor);
    visPath.setAttribute("data-default-stroke", baseColor);
    visPath.setAttribute("data-default-opacity", "0.95");
    visPath.classList.add("zoom-scale-line", "generic-boundary-line");
    visPath.setAttribute("data-base-sw", String(baseSw));
    visPath.style.opacity = "0.95";
    visPath.style.cursor = "pointer";
    applyZoomScaleToElement(visPath);
    visPath.addEventListener("click", onTap);
    rivInnerGrp.appendChild(visPath);

    // Wide transparent hit stroke (unclipped so outside-India headstreams are also tappable!)
    const hitPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    hitPath.setAttribute("d", dStr);
    hitPath.setAttribute("fill", "none");
    hitPath.setAttribute("stroke", "transparent");
    hitPath.setAttribute("data-item-id", riv.id);
    hitPath.classList.add("zoom-scale-line", "generic-hit-line");
    hitPath.setAttribute("data-base-sw", riv.sizeClass === "small" ? "11" : "14");
    hitPath.style.pointerEvents = "stroke";
    hitPath.style.cursor = "pointer";
    applyZoomScaleToElement(hitPath);
    hitPath.addEventListener("click", onTap);
    rivHitGrp.appendChild(hitPath);

    // Starting-point Origin Marker (ALWAYS shown: amber/rose ring = Outside India, crisp teal/white = Inside India)
    const origCoord = Array.isArray(riv.originCoords) && riv.originCoords.length >= 2 ? riv.originCoords : riv.coords[0];
    const origPt = geoProjection(origCoord);
    if (origPt) {
      const outside = Boolean(riv.originCountry && riv.originCountry !== "India");
      const oDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      oDot.setAttribute("cx", origPt[0]);
      oDot.setAttribute("cy", origPt[1]);
      oDot.setAttribute("fill", outside ? "#F59E0B" : (isDarkRiv ? "#E0F2FE" : "#FFFFFF"));
      oDot.setAttribute("stroke", outside ? "#9F1239" : baseColor);
      oDot.setAttribute("data-item-id", riv.id);
      oDot.setAttribute("data-role", "origin");
      oDot.setAttribute("data-outside", outside ? "true" : "false");
      oDot.setAttribute("data-default-opacity", outside ? "0.98" : (riv.sizeClass === "major" ? "0.92" : "0.72"));
      oDot.classList.add("generic-route-node", "river-origin-dot");
      initZoomScalablePin(oDot, outside ? 3.8 : (riv.sizeClass === "major" ? 2.9 : 2.1), outside ? 1.3 : 1.0);
      oDot.style.opacity = oDot.getAttribute("data-default-opacity");
      oDot.style.cursor = "pointer";
      oDot.addEventListener("click", onTap);
      const oTitle = document.createElementNS("http://www.w3.org/2000/svg", "title");
      oTitle.textContent = `${riv.name} — Origin: ${riv.origin}${outside ? ` (${riv.originCountry})` : ""}`;
      oDot.appendChild(oTitle);
      rivMarkersGrp.appendChild(oDot);
    }

    // Mouth / Confluence Marker (hidden at rest to prevent clutter; revealed when river is highlighted!)
    const mouthCoord = Array.isArray(riv.mouthCoords) && riv.mouthCoords.length >= 2 ? riv.mouthCoords : riv.coords[riv.coords.length - 1];
    const mouthPt = geoProjection(mouthCoord);
    if (mouthPt) {
      const mDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      mDot.setAttribute("cx", mouthPt[0]);
      mDot.setAttribute("cy", mouthPt[1]);
      mDot.setAttribute("fill", "#6366F1");
      mDot.setAttribute("stroke", "#FFFFFF");
      mDot.setAttribute("data-item-id", riv.id);
      mDot.setAttribute("data-role", "mouth");
      mDot.setAttribute("data-default-opacity", "0");
      mDot.classList.add("generic-route-node", "river-mouth-dot");
      initZoomScalablePin(mDot, 3.6, 1.2);
      mDot.style.opacity = "0";
      mDot.style.pointerEvents = "none";
      const mTitle = document.createElementNS("http://www.w3.org/2000/svg", "title");
      mTitle.textContent = `${riv.name} — Mouth: ${riv.mouth}`;
      mDot.appendChild(mTitle);
      rivMarkersGrp.appendChild(mDot);
    }
  });

  riversLayer.appendChild(rivOuterGrp);
  riversLayer.appendChild(rivInnerGrp);
  riversLayer.appendChild(rivHitGrp);
  riversLayer.appendChild(rivMarkersGrp);

  // Mountains (smooth curved ridgelines with generous hit strokes + summit triangles)
  const mtnLayer = document.getElementById("mountainsLayer");
  mtnLayer.innerHTML = "";
  MOUNTAINS_DATA.forEach((mtn) => {
    const pts = mtn.coords.map((c) => geoProjection(c)).filter(Boolean);
    if (!pts.length) return;
    mtn.cx = pts[Math.floor(pts.length / 2)][0];
    mtn.cy = pts[Math.floor(pts.length / 2)][1];

    if (mtn.type === "range" && pts.length > 1) {
      const dStr = lineGen(pts);
      const hitRidge = document.createElementNS("http://www.w3.org/2000/svg", "path");
      hitRidge.setAttribute("d", dStr);
      hitRidge.setAttribute("fill", "none");
      hitRidge.setAttribute("stroke", "transparent");
      hitRidge.setAttribute("data-item-id", mtn.id);
      hitRidge.classList.add("zoom-scale-line", "generic-hit-line");
      hitRidge.setAttribute("data-base-sw", "14");
      hitRidge.style.pointerEvents = "stroke";
      applyZoomScaleToElement(hitRidge);
      hitRidge.style.cursor = "pointer";

      const ridge = document.createElementNS("http://www.w3.org/2000/svg", "path");
      ridge.setAttribute("id", `shape_${mtn.id}`);
      ridge.setAttribute("d", dStr);
      ridge.setAttribute("fill", "none");
      ridge.setAttribute("stroke", "#B45309");
      ridge.setAttribute("stroke-dasharray", "6 4");
      ridge.setAttribute("stroke-linecap", "round");
      ridge.setAttribute("data-item-id", mtn.id);
      ridge.setAttribute("data-base-color", "#B45309");
      ridge.classList.add("zoom-scale-line", "generic-boundary-line");
      ridge.setAttribute("data-base-sw", "4.2");
      applyZoomScaleToElement(ridge);
      ridge.style.cursor = "pointer";

      const onTap = (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap("mountains", mtn);
      };
      hitRidge.addEventListener("click", onTap);
      ridge.addEventListener("click", onTap);
      mtnLayer.appendChild(ridge);
      mtnLayer.appendChild(hitRidge);
    } else {
      const tri = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      const [x, y] = pts[0];
      tri.setAttribute("id", `shape_${mtn.id}`);
      tri.setAttribute("fill", "#D97706");
      tri.setAttribute("stroke", "#FFFFFF");
      tri.setAttribute("data-item-id", mtn.id);
      tri.classList.add("zoom-scale-peak", "generic-pin");
      tri.setAttribute("data-px", String(x));
      tri.setAttribute("data-py", String(y));
      tri.setAttribute("data-base-sw", "1.5");
      applyZoomScaleToElement(tri);
      tri.style.cursor = "pointer";
      tri.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap("mountains", mtn);
      });
      mtnLayer.appendChild(tri);
    }
  });

  // Lakes
  const lakesLayer = document.getElementById("lakesLayer");
  lakesLayer.innerHTML = "";
  LAKES_DATA.forEach((lk) => {
    const rawLkCoord = Array.isArray(lk.coords && lk.coords[0]) ? lk.coords[0] : lk.coords;
    const pt = geoProjection(rawLkCoord);
    if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return;
    lk.cx = pt[0];
    lk.cy = pt[1];
    const fillCol = lk.isRamsar ? "#0D9488" : (lk.isSalt ? "#7C3AED" : "#06B6D4");

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("id", `shape_${lk.id}`);
    circle.setAttribute("cx", lk.cx);
    circle.setAttribute("cy", lk.cy);
    circle.setAttribute("fill", fillCol);
    circle.setAttribute("stroke", "#FFFFFF");
    circle.setAttribute("data-item-id", lk.id);
    circle.setAttribute("data-base-color", fillCol);
    circle.classList.add("generic-pin");
    initZoomScalablePin(circle, 5.8, 1.5);
    circle.style.cursor = "pointer";
    circle.addEventListener("click", (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap("lakes", lk);
    });
    lakesLayer.appendChild(circle);
  });

  // Tiger Reserves (All 58 NTCA — amber for 2021–25 additions, dark green for Original 9)
  const resLayer = document.getElementById("reservesLayer");
  resLayer.innerHTML = "";
  RESERVES_DATA.forEach((res) => {
    const rawResCoord = Array.isArray(res.coords && res.coords[0]) ? res.coords[0] : res.coords;
    const pt = geoProjection(rawResCoord);
    if (!pt || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) return;
    res.cx = pt[0];
    res.cy = pt[1];
    const fillCol = res.isNewRecent ? "#D97706" : (res.isFirst9 ? "#15803D" : "#16A34A");

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("id", `shape_${res.id}`);
    circle.setAttribute("cx", res.cx);
    circle.setAttribute("cy", res.cy);
    circle.setAttribute("fill", fillCol);
    circle.setAttribute("stroke", "#FFFFFF");
    circle.setAttribute("data-item-id", res.id);
    circle.setAttribute("data-base-color", fillCol);
    circle.classList.add("generic-pin");
    initZoomScalablePin(circle, 6.2, 1.5);
    circle.style.cursor = "pointer";
    circle.addEventListener("click", (e) => {
      if (dragMoved) return;
      e.stopPropagation();
      handleFeatureTap("reserves", res);
    });
    resLayer.appendChild(circle);
  });

  // Tribes & PVTGs Layer (Crimson for PVTGs, Amber for Non-PVTG STs)
  const tribesLayer = document.getElementById("tribesLayer");
  if (tribesLayer) {
    tribesLayer.innerHTML = "";
    TRIBES_DATA.forEach((tr) => {
      const pt = geoProjection(tr.coords);
      if (!pt) return;
      tr.cx = pt[0];
      tr.cy = pt[1];

      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("id", `shape_${tr.id}`);
      circle.setAttribute("data-tribe-id", tr.id);
      circle.setAttribute("cx", tr.cx);
      circle.setAttribute("cy", tr.cy);
      circle.setAttribute("fill", tr.isPVTG ? "#E11D48" : "#D97706");
      circle.setAttribute("stroke", "#FFFFFF");
      circle.classList.add("tribe-pin");
      initZoomScalablePin(circle, tr.isPVTG ? 7 : 6.5, 1.6);
      circle.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap("tribes_pvtg", tr);
      });
      tribesLayer.appendChild(circle);
    });
  }

  // Emblems Seal Marker Layer (for Explore Full Atlas toggle)
  if (typeof EMBLEMS_DATA !== "undefined") {
    const emblemsLayer = ensureGenericLayerElement("emblems");
    if (emblemsLayer) {
      emblemsLayer.innerHTML = "";
      EMBLEMS_DATA.forEach((emb) => {
        const st = STATES_META.find((s) => s.id === emb.stateId);
        if (!st) return;
        const lon = st.lon + (st.isSmall ? 0 : 0.45);
        const lat = st.lat - (st.isSmall ? 0 : 0.35);
        const pt = geoProjection([lon, lat]);
        if (!pt) return;
        emb.cx = pt[0];
        emb.cy = pt[1];

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("id", `shape_${emb.id}`);
        circle.setAttribute("data-emblem-id", emb.id);
        circle.setAttribute("cx", pt[0]);
        circle.setAttribute("cy", pt[1]);
        circle.setAttribute("fill", "#EA580C");
        circle.setAttribute("stroke", "#FEF08A");
        circle.style.cursor = "pointer";
        circle.classList.add("emblem-pin");
        initZoomScalablePin(circle, 6.2, 1.5);
        circle.addEventListener("click", (e) => {
          if (dragMoved) return;
          e.stopPropagation();
          handleFeatureTap("emblems", emb);
        });
        emblemsLayer.appendChild(circle);
      });
    }
  }

  // Generic Point / Directory Modules are now rendered LAZILY in configureVisibleLayersForModule()
  // when a module or Full Atlas is opened — keeps boot DOM tiny (~500 nodes vs ~15,000+) for 144Hz speed.
}

// --- State-by-State & Multi-State Districts Loader (Local-First) ---
function extractDistrictName(props, stateMeta, idx) {
  const nameKeys = ["district", "DISTRICT", "dt_nm", "DT_NM", "NAME_2", "Dist_Name", "name", "Name"];
  if (props) {
    for (const k of nameKeys) {
      if (props[k]) return String(props[k]).trim();
    }
  }
  return `${stateMeta.name} District ${idx + 1}`;
}

async function fetchStateDistrictsRaw(stateMeta) {
  const slug = STATE_DISTRICT_SLUGS[stateMeta.id];
  if (!slug) throw new Error(`No district slug for ${stateMeta.name}`);
  const storageKey = `bharatgeo_districts_${stateMeta.id}_v1`;
  let rawTopo = districtsTopoCache[stateMeta.id];

  if (!rawTopo) {
    try {
      const localRes = await fetch(`assets/maps/districts/${slug}.json`);
      if (localRes.ok) {
        rawTopo = await localRes.json();
        districtsTopoCache[stateMeta.id] = rawTopo;
      }
    } catch (e) {}
  }

  if (!rawTopo) {
    try {
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        rawTopo = JSON.parse(cached);
        districtsTopoCache[stateMeta.id] = rawTopo;
      }
    } catch (e) {}
  }

  if (!rawTopo) {
    const urls = [
      `https://cdn.jsdelivr.net/gh/udit-001/india-maps-data@ef25ebc/topojson/states/${slug}.json`,
      `https://raw.githubusercontent.com/udit-001/india-maps-data/main/topojson/states/${slug}.json`
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        rawTopo = await res.json();
        districtsTopoCache[stateMeta.id] = rawTopo;
        try { localStorage.setItem(storageKey, JSON.stringify(rawTopo)); } catch (e) {}
        break;
      } catch (e) {}
    }
  }

  let geojson = null;
  let mergedOutline = null;
  if (rawTopo && rawTopo.type === "Topology" && rawTopo.objects) {
    const objKeys = Object.keys(rawTopo.objects);
    const distKey = objKeys.find((k) => /district|dt_nm/i.test(k)) || objKeys[0];
    const targetObj = rawTopo.objects[distKey];
    if (targetObj && Array.isArray(targetObj.geometries)) {
      geojson = topojson.feature(rawTopo, targetObj);
      try {
        mergedOutline = topojson.merge(rawTopo, targetObj.geometries);
      } catch (e) { mergedOutline = null; }
    }
  } else if (rawTopo && rawTopo.type === "FeatureCollection") {
    geojson = rawTopo;
  }

  if (!geojson || !Array.isArray(geojson.features) || geojson.features.length === 0) {
    throw new Error(`District boundaries unavailable for ${stateMeta.name}`);
  }

  // Populate lightweight name index for instant directory chips & search
  districtNamesIndexCache[stateMeta.id] = geojson.features.map((feat, idx) =>
    extractDistrictName(feat.properties, stateMeta, idx)
  );

  return { stateMeta, geojson, mergedOutline };
}

async function ensureDistrictNamesIndex(stateMeta) {
  if (districtNamesIndexCache[stateMeta.id]) return districtNamesIndexCache[stateMeta.id];
  const res = await fetchStateDistrictsRaw(stateMeta);
  return districtNamesIndexCache[stateMeta.id] || res.geojson.features.map((f, i) => extractDistrictName(f.properties, stateMeta, i));
}

async function loadStateDistrictsMap(stateMeta) {
  activeDistrictState = stateMeta;
  return loadMultipleStateDistrictsMap([stateMeta]);
}

let lastDistrictRegionView = null;

async function loadMultipleStateDistrictsMap(stateMetas, opts = {}) {
  const validStates = (stateMetas || []).filter((s) => s && STATE_DISTRICT_SLUGS[s.id]);
  if (!validStates.length) {
    throw new Error("No valid states selected for districts map");
  }

  // Fetch in small batches to avoid overwhelming local HTTP servers
  const loaded = [];
  const batchSize = 4;
  for (let i = 0; i < validStates.length; i += batchSize) {
    const batch = validStates.slice(i, i + batchSize);
    const settled = await Promise.allSettled(batch.map((st) => fetchStateDistrictsRaw(st)));
    settled.forEach((r) => {
      if (r.status === "fulfilled") loaded.push(r.value);
    });
  }
  if (!loaded.length) {
    throw new Error("Could not load district boundaries for selected states");
  }

  activeDistrictStatesList = loaded.map((x) => x.stateMeta);
  activeDistrictState = activeDistrictStatesList[0];

  renderMultiStateDistrictsLayer(loaded, opts);
  return currentDistrictsData;
}

function renderMultiStateDistrictsLayer(loadedStates, opts = {}) {
  const layer = document.getElementById("districtsLayer");
  const bordersLayer = document.getElementById("districtsStateBordersLayer");
  const labelsLayer = document.getElementById("districtsLabelsLayer");
  if (!layer || !geoPathGenerator) return;
  layer.innerHTML = "";
  if (bordersLayer) bordersLayer.innerHTML = "";
  if (labelsLayer) labelsLayer.innerHTML = "";
  currentDistrictsData = [];

  const isDark = document.documentElement.classList.contains("dark");
  const isMultiState = loadedStates.length > 1;
  const pastelLight = ["#F6D1C1", "#F5D6E3", "#DCEEC9", "#F4EEB4", "#C6E3D7", "#D2D4EC", "#EFE8DC", "#E2F0CB", "#FDE2E4", "#CDEAC0"];
  const pastelDark = ["#3B2F37", "#352B3D", "#26382E", "#3A3724", "#223835", "#2A2D45", "#33312E", "#2A3A2B", "#3E2B31", "#27382B"];
  // Distinct tinted hues per state when rendering multiple states together
  const statePaletteLight = ["#DBEAFE", "#FCE7F3", "#DCFCE7", "#FEF3C7", "#E0E7FF", "#FFE4E6", "#CCFBF1", "#F3E8FF", "#FFEDD5", "#ECFCCB"];
  const statePaletteDark = ["#1E3A5F", "#4A233A", "#1C3D2E", "#4A3A1E", "#282D5C", "#4C2028", "#173D3C", "#382452", "#4B2E1E", "#2D3D1C"];

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

  loadedStates.forEach((entry, sIdx) => {
    const { stateMeta, geojson, mergedOutline } = entry;
    const stateNoteObj = typeof DISTRICT_STATE_NOTES !== "undefined" ? DISTRICT_STATE_NOTES[stateMeta.id] : null;
    const stateFillLight = statePaletteLight[sIdx % statePaletteLight.length];
    const stateFillDark = statePaletteDark[sIdx % statePaletteDark.length];

    geojson.features.forEach((feat, idx) => {
      const pathD = geoPathGenerator(feat);
      if (!pathD) return;

      const props = feat.properties || {};
      const distName = extractDistrictName(props, stateMeta, idx);
      const [cx, cy] = geoPathGenerator.centroid(feat);
      const b = geoPathGenerator.bounds(feat);
      if (b && isFinite(b[0][0]) && isFinite(b[1][0])) {
        if (b[0][0] < minX) minX = b[0][0];
        if (b[0][1] < minY) minY = b[0][1];
        if (b[1][0] > maxX) maxX = b[1][0];
        if (b[1][1] > maxY) maxY = b[1][1];
      }

      let lat = stateMeta.lat;
      let lon = stateMeta.lon;
      if (geoProjection && !isNaN(cx) && !isNaN(cy)) {
        const inv = geoProjection.invert([cx, cy]);
        if (inv && isFinite(inv[0]) && isFinite(inv[1])) {
          lon = inv[0];
          lat = inv[1];
        }
      }

      const defaultFill = isMultiState
        ? (isDark ? stateFillDark : stateFillLight)
        : (isDark ? pastelDark[idx % pastelDark.length] : pastelLight[idx % pastelLight.length]);
      const notableFact = typeof getDistrictStateNotableFact === "function" ? getDistrictStateNotableFact(distName, stateMeta.id) : "";

      const distObj = {
        id: `DIST_${stateMeta.id}_${idx}`,
        name: distName,
        stateId: stateMeta.id,
        state: stateMeta.name,
        stateRegion: stateMeta.region,
        region: `${stateMeta.name} (${stateMeta.region})`,
        dtCode: props.dt_code ? String(props.dt_code) : "",
        mapYear: props.year ? String(props.year).replace("_c", " Census") : "",
        defaultFill,
        lat,
        lon,
        cx: isNaN(cx) ? stateMeta.cx : cx,
        cy: isNaN(cy) ? stateMeta.cy : cy,
        fact: notableFact || `${distName} is an administrative district of ${stateMeta.name} (Capital: ${stateMeta.capital}).`,
        upscNote: notableFact || "",
        stateUpscNote: stateNoteObj ? stateNoteObj.upscNote : (stateMeta.upscNote || "")
      };
      currentDistrictsData.push(distObj);

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", pathD);
      path.setAttribute("id", `shape_${distObj.id}`);
      path.setAttribute("data-district-id", distObj.id);
      path.setAttribute("data-district-state", stateMeta.id);
      path.setAttribute("data-default-fill", defaultFill);
      path.classList.add("state-shape");
      path.setAttribute("fill", defaultFill);
      path.setAttribute("stroke", isDark ? "#64748B" : "#475569");
      path.setAttribute("stroke-width", isMultiState ? "0.42" : "0.65");
      path.setAttribute("stroke-linejoin", "round");

      path.addEventListener("click", (e) => {
        if (dragMoved) return;
        e.stopPropagation();
        handleFeatureTap("districts", distObj);
      });
      layer.appendChild(path);

      if (!isNaN(cx) && !isNaN(cy) && labelsLayer) {
        const uniformBaseScale = isMultiState ? (loadedStates.length > 5 ? 0.92 : 1.08) : 1.38;
        const upperName = distName.toUpperCase();
        const words = upperName.split(/\s+/);
        let lines = [upperName];
        if (words.length >= 2 && upperName.length > 10) {
          const mid = Math.ceil(words.length / 2);
          lines = [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
        }

        const groupG = document.createElementNS("http://www.w3.org/2000/svg", "g");
        groupG.setAttribute("id", `label_${distObj.id}`);
        groupG.setAttribute("pointer-events", "none");
        groupG.setAttribute("data-cx", cx);
        groupG.setAttribute("data-cy", cy);
        groupG.setAttribute("data-base-scale", uniformBaseScale.toFixed(3));
        groupG.setAttribute("transform", `translate(${cx}, ${cy}) scale(${uniformBaseScale.toFixed(3)})`);
        groupG.classList.add("district-name-label");

        const outerDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        outerDot.setAttribute("cx", "0"); outerDot.setAttribute("cy", "-4.5"); outerDot.setAttribute("r", "1.7");
        outerDot.setAttribute("fill", isDark ? "#000000" : "#FFFFFF");
        outerDot.setAttribute("stroke", isDark ? "#F8FAFC" : "#0F172A");
        outerDot.setAttribute("stroke-width", "0.65");

        const innerDot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        innerDot.setAttribute("cx", "0"); innerDot.setAttribute("cy", "-4.5"); innerDot.setAttribute("r", "0.7");
        innerDot.setAttribute("fill", isDark ? "#F8FAFC" : "#0F172A");

        const lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
        lbl.setAttribute("x", "0"); lbl.setAttribute("y", "2"); lbl.setAttribute("text-anchor", "middle");
        lbl.setAttribute("paint-order", "stroke");
        lbl.setAttribute("stroke", isDark ? "rgba(15,23,42,0.88)" : "rgba(255,255,255,0.88)");
        lbl.setAttribute("stroke-width", "1.6"); lbl.setAttribute("stroke-linejoin", "round");
        lbl.style.fontSize = isMultiState ? "6.2px" : "7.5px";
        lbl.style.letterSpacing = "0.2px";
        lbl.setAttribute("class", "fill-slate-900 dark:fill-slate-100 font-extrabold");

        lines.forEach((lineStr, lineIdx) => {
          const tspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
          tspan.setAttribute("x", "0");
          tspan.setAttribute("dy", lineIdx === 0 ? "0" : "7.5");
          tspan.textContent = lineStr;
          lbl.appendChild(tspan);
        });

        groupG.appendChild(outerDot);
        groupG.appendChild(innerDot);
        groupG.appendChild(lbl);
        labelsLayer.appendChild(groupG);
      }
    });

    // Crisp merged outer state boundary overlay
    if (bordersLayer && mergedOutline) {
      const outlineD = geoPathGenerator(mergedOutline);
      if (outlineD) {
        const bPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
        bPath.setAttribute("d", outlineD);
        bPath.setAttribute("fill", "none");
        bPath.setAttribute("stroke", isDark ? "#E2E8F0" : "#1E1B4B");
        bPath.setAttribute("stroke-width", isMultiState ? "1.25" : "1.1");
        bPath.setAttribute("stroke-linejoin", "round");
        bPath.setAttribute("stroke-opacity", isMultiState ? "0.9" : "0.75");
        bPath.classList.add("district-state-outline");
        bordersLayer.appendChild(bPath);
      }
    }
  });

  if (!opts.skipFocus) {
    if (isFinite(minX) && isFinite(maxX) && maxX > minX && maxY > minY) {
      const dx = maxX - minX;
      const dy = maxY - minY;
      const x = (minX + maxX) / 2;
      const y = (minY + maxY) / 2;
      const scale = Math.max(1.05, Math.min(8.5, 0.84 / Math.max(dx / 800, dy / 920)));
      lastDistrictRegionView = { x, y, scale };
      focusRegion(x, y, scale);
      updateLabelsForZoom(scale);
    } else if (loadedStates[0]) {
      const s0 = loadedStates[0].stateMeta;
      lastDistrictRegionView = { x: s0.cx, y: s0.cy, scale: 2.6 };
      focusRegion(s0.cx, s0.cy, 2.6);
      updateLabelsForZoom(2.6);
    }
  }
}

function renderStateDistrictsLayer(stateMeta, geojson) {
  renderMultiStateDistrictsLayer([{ stateMeta, geojson, mergedOutline: null }]);
}

// --- Pan & Zoom Controls ---
let currentMapZoomK = 1;

function getZoomPinScale(k = currentMapZoomK) {
  const zoomScale = Math.max(0.8, k || 1);
  // Gently grow dots on screen as the user zooms in (up to ~1.95x), matching labels so pins never turn tiny
  const screenGrowth = Math.min(1.95, Math.pow(zoomScale, 0.28));
  return Math.max(0.14, screenGrowth / zoomScale);
}

function getZoomLineScale(k = currentMapZoomK) {
  const zoomScale = Math.max(0.8, k || 1);
  const screenGrowth = Math.min(1.5, Math.pow(zoomScale, 0.16));
  return Math.max(0.18, screenGrowth / zoomScale);
}

function getZoomPinHitScale(k = currentMapZoomK) {
  const zoomScale = Math.max(0.8, k || 1);
  // Keep invisible finger-tap halos generous across every zoom level (grows up to ~1.85x on screen)
  const screenGrowth = Math.min(1.85, Math.pow(zoomScale, 0.25));
  return Math.max(0.16, screenGrowth / zoomScale);
}

function applyZoomScaleToElement(el, k = currentMapZoomK) {
  if (!el) return;
  if (el.classList.contains("zoom-scale-pin")) {
    const s = getZoomPinScale(k);
    const baseR = parseFloat(el.getAttribute("data-active-r") || el.getAttribute("data-base-r")) || 7;
    const baseSw = parseFloat(el.getAttribute("data-base-sw")) || 1.6;
    el.setAttribute("r", (baseR * s).toFixed(2));
    el.setAttribute("stroke-width", (baseSw * s).toFixed(2));
  } else if (el.classList.contains("zoom-scale-pin-hit")) {
    const s = getZoomPinHitScale(k);
    const baseHitR = parseFloat(el.getAttribute("data-base-hit-r")) || 14;
    el.setAttribute("r", (baseHitR * s).toFixed(2));
  } else if (el.classList.contains("zoom-scale-peak")) {
    const s = getZoomPinScale(k);
    const px = parseFloat(el.getAttribute("data-px"));
    const py = parseFloat(el.getAttribute("data-py"));
    const baseSw = parseFloat(el.getAttribute("data-base-sw")) || 1.5;
    if (!isNaN(px) && !isNaN(py)) {
      el.setAttribute("points", `${px},${(py - 9 * s).toFixed(2)} ${(px - 8 * s).toFixed(2)},${(py + 6 * s).toFixed(2)} ${(px + 8 * s).toFixed(2)},${(py + 6 * s).toFixed(2)}`);
    }
    el.setAttribute("stroke-width", (baseSw * s).toFixed(2));
  } else if (el.classList.contains("zoom-scale-line")) {
    const s = getZoomLineScale(k);
    const baseSw = parseFloat(el.getAttribute("data-active-sw") || el.getAttribute("data-base-sw")) || 2.8;
    el.setAttribute("stroke-width", (baseSw * s).toFixed(2));
  }
}

function initZoomScalablePin(el, baseR, baseSw) {
  el.classList.add("zoom-scale-pin");
  el.setAttribute("data-base-r", String(baseR));
  el.setAttribute("data-base-sw", String(baseSw));
  applyZoomScaleToElement(el);
}

function updateLabelsForZoom(k) {
  currentMapZoomK = k || 1;
  const zoomScale = Math.max(0.8, currentMapZoomK);
  const screenGrowth = Math.min(2.1, Math.pow(zoomScale, 0.32));
  const labelFactor = screenGrowth / zoomScale;
  const fontMult = (typeof appFontScale === "number" && appFontScale > 0) ? appFontScale : 1;
  document.querySelectorAll(".state-name-label, .district-name-label").forEach((lbl) => {
    const cx = parseFloat(lbl.getAttribute("data-cx")) || 0;
    const cy = parseFloat(lbl.getAttribute("data-cy")) || 0;
    const baseScale = parseFloat(lbl.getAttribute("data-base-scale")) || 1;
    const finalScale = Math.max(0.08, baseScale * labelFactor * fontMult);
    lbl.setAttribute("transform", `translate(${cx}, ${cy}) scale(${finalScale.toFixed(4)})`);
  });
  document.querySelectorAll(".zoom-scale-pin, .zoom-scale-pin-hit, .zoom-scale-peak, .zoom-scale-line").forEach((el) => {
    applyZoomScaleToElement(el, currentMapZoomK);
  });
}

function setupD3Zoom() {
  const svg = d3.select("#indiaSvg");
  const zoomGroup = d3.select("#mapZoomGroup");
  currentMapZoomK = 1;

  let downX = 0;
  let downY = 0;
  let startK = 1;
  let exceededDragThreshold = false;
  let dragResetTimer = null;

  const getPointerXY = (src) => {
    if (!src) return null;
    if (src.touches && src.touches.length > 0) {
      return { x: src.touches[0].clientX, y: src.touches[0].clientY };
    }
    if (src.changedTouches && src.changedTouches.length > 0) {
      return { x: src.changedTouches[0].clientX, y: src.changedTouches[0].clientY };
    }
    if (typeof src.clientX === "number" && typeof src.clientY === "number") {
      return { x: src.clientX, y: src.clientY };
    }
    return null;
  };

  d3ZoomBehavior = d3.zoom()
    .scaleExtent([0.35, 16])
    .clickDistance(8)
    .filter((event) => {
      if (event.type === "dblclick") return false;
      return (!event.ctrlKey || event.type === "wheel") && !event.button;
    })
    .on("start", (event) => {
      if (dragResetTimer) {
        clearTimeout(dragResetTimer);
        dragResetTimer = null;
      }
      dragMoved = false;
      exceededDragThreshold = false;
      startK = event.transform ? event.transform.k : 1;
      const pt = getPointerXY(event.sourceEvent);
      if (pt) {
        downX = pt.x;
        downY = pt.y;
      }
    })
    .on("zoom", (event) => {
      if (event.sourceEvent) {
        const src = event.sourceEvent;
        const isWheel = src.type === "wheel";
        const isPinch = !!(src.touches && src.touches.length >= 2);
        const scaleChanged = Math.abs((event.transform ? event.transform.k : 1) - startK) > 0.015;
        if (isWheel || isPinch || scaleChanged) {
          exceededDragThreshold = true;
          dragMoved = true;
        } else if (!exceededDragThreshold) {
          const pt = getPointerXY(src);
          if (pt && Math.hypot(pt.x - downX, pt.y - downY) > 8) {
            exceededDragThreshold = true;
            dragMoved = true;
          }
        }
        // Ignore sub-8px finger wobble during taps so clicks always open details smoothly
        if (!exceededDragThreshold) return;
      }
      zoomGroup.attr("transform", event.transform);
      updateLabelsForZoom(event.transform.k);
    })
    .on("end", () => {
      if (dragMoved) {
        dragResetTimer = setTimeout(() => {
          dragMoved = false;
          dragResetTimer = null;
        }, 80);
      } else {
        dragMoved = false;
      }
    });

  svg.call(d3ZoomBehavior);
  svg.on("dblclick.zoom", null);
}

function zoomMapBy(factor) {
  if (!d3ZoomBehavior) return;
  d3.select("#indiaSvg").transition().duration(240).call(d3ZoomBehavior.scaleBy, factor);
}

function resetMapTransform() {
  if (!d3ZoomBehavior) return;
  d3.select("#indiaSvg").transition().duration(300).call(d3ZoomBehavior.transform, d3.zoomIdentity);
}

function focusRegion(cx, cy, scale = 2.2) {
  if (!d3ZoomBehavior || isNaN(cx) || isNaN(cy)) return;
  currentMapZoomK = scale;
  const tx = 400 - cx * scale;
  const ty = 460 - cy * scale;
  const transform = d3.zoomIdentity.translate(tx, ty).scale(scale);
  d3.select("#indiaSvg").interrupt().transition().duration(320).call(d3ZoomBehavior.transform, transform);
}

function quickFocusUT(stateId) {
  const st = STATES_META.find((s) => s.id === stateId);
  if (st && st.cx && st.cy) focusRegion(st.cx, st.cy, 3.2);
}

function quickFocusGeoBox(lon0, lat0, lon1, lat1) {
  if (!geoProjection || !d3ZoomBehavior) return;
  const p0 = geoProjection([lon0, lat1]);
  const p1 = geoProjection([lon1, lat0]);
  if (!p0 || !p1) return;
  const cx = (p0[0] + p1[0]) / 2;
  const cy = (p0[1] + p1[1]) / 2;
  const bw = Math.max(40, Math.abs(p1[0] - p0[0]));
  const bh = Math.max(40, Math.abs(p1[1] - p0[1]));
  const k = Math.max(1.2, Math.min(4.8, Math.min(900 / bw, 680 / bh) * 0.85));
  focusRegion(cx, cy, k);
}

const _activeHighlightRecords = new Map();
const _dirtyPolyZGroups = new Set();
const _THEMATIC_AREA_MODS = new Set(["soils", "monsoon_climate", "coastal_plains", "mahajanapadas", "schedules_371", "seismic_hazards", "forest_types", "agro_climatic", "water_disputes"]);

function snapshotHighlightElement(el) {
  if (!el || _activeHighlightRecords.has(el)) return;
  _activeHighlightRecords.set(el, {
    fill: el.getAttribute("fill"),
    fillOpacity: el.getAttribute("fill-opacity"),
    stroke: el.getAttribute("stroke"),
    strokeOpacity: el.getAttribute("stroke-opacity"),
    strokeWidth: el.getAttribute("stroke-width"),
    strokeDasharray: el.getAttribute("stroke-dasharray"),
    activeR: el.getAttribute("data-active-r"),
    activeSw: el.getAttribute("data-active-sw"),
    opacityStyle: el.style.opacity,
    displayStyle: el.style.display,
    pointerEventsStyle: el.style.pointerEvents
  });
}

function clearActiveHighlightsOnly() {
  if (_activeHighlightRecords.size === 0 && _dirtyPolyZGroups.size === 0) return;
  _activeHighlightRecords.forEach((snap, el) => {
    if (!el || !el.isConnected) return;
    el.classList.remove("animate-success-glow", "animate-target-pulse");
    const restoreAttr = (name, val) => {
      if (val === null || val === undefined) el.removeAttribute(name);
      else el.setAttribute(name, val);
    };
    restoreAttr("fill", snap.fill);
    restoreAttr("fill-opacity", snap.fillOpacity);
    restoreAttr("stroke", snap.stroke);
    restoreAttr("stroke-opacity", snap.strokeOpacity);
    restoreAttr("stroke-width", snap.strokeWidth);
    restoreAttr("stroke-dasharray", snap.strokeDasharray);
    restoreAttr("data-active-r", snap.activeR);
    restoreAttr("data-active-sw", snap.activeSw);
    el.style.opacity = snap.opacityStyle;
    el.style.display = snap.displayStyle;
    el.style.pointerEvents = snap.pointerEventsStyle;
    if (el.classList.contains("zoom-scale-pin") || el.classList.contains("zoom-scale-pin-hit") || el.classList.contains("zoom-scale-peak") || el.classList.contains("zoom-scale-line")) {
      applyZoomScaleToElement(el);
    }
  });
  _activeHighlightRecords.clear();
  if (_dirtyPolyZGroups.size > 0) {
    _dirtyPolyZGroups.forEach((grp) => {
      if (!grp || !grp.isConnected) return;
      const kids = Array.from(grp.children);
      if (kids.length < 2 || !kids[0].hasAttribute("data-z-order")) return;
      kids.sort((a, b) => (parseInt(a.getAttribute("data-z-order"), 10) || 0) - (parseInt(b.getAttribute("data-z-order"), 10) || 0));
      const frag = document.createDocumentFragment();
      kids.forEach((k) => frag.appendChild(k));
      grp.appendChild(frag);
    });
    _dirtyPolyZGroups.clear();
  }
}

function highlightFeatureOnMap(category, item, hexColor, pulse) {
  if (!item) return;
  if (category === "states") {
    const statesLayer = document.getElementById("statesLayer");
    const stateScope = statesLayer || document;
    stateScope.querySelectorAll(`[data-state-id="${item.id}"]`).forEach((el) => {
      snapshotHighlightElement(el);
      el.setAttribute("fill", hexColor);
      el.setAttribute("stroke", "#FFFFFF");
      el.setAttribute("stroke-width", "2.8");
      if (pulse) el.classList.add("animate-success-glow");
    });
    const pinCircle = document.querySelector(`#ut_pin_${item.id} circle`);
    if (pinCircle) {
      snapshotHighlightElement(pinCircle);
      pinCircle.setAttribute("fill", hexColor);
      pinCircle.setAttribute("data-active-r", "8.5");
      applyZoomScaleToElement(pinCircle);
      if (pulse) pinCircle.classList.add("animate-target-pulse");
    }
  } else if (category === "districts") {
    const el = document.getElementById(`shape_${item.id}`);
    if (el) {
      snapshotHighlightElement(el);
      el.setAttribute("fill", hexColor);
      el.setAttribute("stroke", "#FFFFFF");
      el.setAttribute("stroke-width", "1.4");
      if (el.parentNode) el.parentNode.appendChild(el);
      if (pulse) el.classList.add("animate-success-glow");
    }
  } else {
    const el = document.getElementById(`shape_${item.id}`);
    if (el) {
      snapshotHighlightElement(el);
      if (category === "rivers" || item.type === "range") {
        el.setAttribute("stroke", hexColor);
        el.setAttribute("data-active-sw", category === "rivers" ? "5.2" : "6");
        el.style.opacity = "1";
        if (el.parentNode) el.parentNode.appendChild(el);
        applyZoomScaleToElement(el);
        if (category === "rivers") {
          const rivLayer = document.getElementById("riversLayer");
          if (rivLayer) {
            rivLayer.querySelectorAll(`.river-outer-line[data-item-id="${item.id}"]`).forEach((ln) => {
              snapshotHighlightElement(ln);
              ln.setAttribute("stroke", hexColor);
              ln.setAttribute("data-active-sw", "4.0");
              ln.style.opacity = "0.9";
              if (ln.parentNode) ln.parentNode.appendChild(ln);
              applyZoomScaleToElement(ln);
            });
            rivLayer.querySelectorAll(`.river-origin-dot[data-item-id="${item.id}"]`).forEach((od) => {
              snapshotHighlightElement(od);
              od.setAttribute("fill", "#10B981");
              od.setAttribute("stroke", "#FFFFFF");
              od.setAttribute("data-active-r", "6.8");
              od.style.opacity = "1";
              if (od.parentNode) od.parentNode.appendChild(od);
              applyZoomScaleToElement(od);
              if (pulse) od.classList.add("animate-target-pulse");
            });
            rivLayer.querySelectorAll(`.river-mouth-dot[data-item-id="${item.id}"]`).forEach((md) => {
              snapshotHighlightElement(md);
              md.setAttribute("fill", "#4F46E5");
              md.setAttribute("stroke", "#FFFFFF");
              md.setAttribute("data-active-r", "5.8");
              md.style.opacity = "1";
              if (md.parentNode) md.parentNode.appendChild(md);
              applyZoomScaleToElement(md);
            });
          }
        }
      } else {
        const modLayer = document.getElementById(`${category}Layer`) || el.closest("g[id$='Layer']") || document;
        el.setAttribute("fill", hexColor);
        el.setAttribute("data-active-r", "10.5");
        if (el.parentNode) el.parentNode.appendChild(el);
        applyZoomScaleToElement(el);
        modLayer.querySelectorAll(`.generic-boundary-line[data-item-id="${item.id}"]`).forEach((ln) => {
          snapshotHighlightElement(ln);
          ln.setAttribute("stroke", hexColor);
          ln.setAttribute("data-active-sw", "4.5");
          ln.style.opacity = "1";
          applyZoomScaleToElement(ln);
        });
        modLayer.querySelectorAll(`.generic-region-poly[data-item-id="${item.id}"]`).forEach((poly) => {
          snapshotHighlightElement(poly);
          poly.setAttribute("fill", hexColor);
          poly.setAttribute("fill-opacity", "0.92");
          poly.setAttribute("stroke", "#FFFFFF");
          poly.setAttribute("stroke-width", "2.0");
          poly.style.opacity = "1";
          if (poly.parentNode) {
            if (poly.hasAttribute("data-z-order")) _dirtyPolyZGroups.add(poly.parentNode);
            poly.parentNode.appendChild(poly);
          }
          if (pulse) poly.classList.add("animate-success-glow");
        });
      }
      if (pulse) el.classList.add("animate-target-pulse");
    }
  }
}

function resetAllMapHighlights(forceFull = false) {
  // First undo any tracked highlights immediately (even inside layers that were just hidden).
  clearActiveHighlightsOnly();

  const isDark = document.documentElement.classList.contains("dark");
  const isLayerVisible = (el) => forceFull || !!(el && !el.classList.contains("hidden") && el.children.length > 0);

  const oceanRect = document.getElementById("oceanBackdropRect");
  if (oceanRect) {
    oceanRect.setAttribute("fill", isDark ? "url(#oceanBathymetryDarkGrad)" : "url(#oceanBathymetryGrad)");
  }

  const tropicEl = document.getElementById("tropicCancerPath");
  if (tropicEl) {
    tropicEl.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.25)" : "rgba(30, 58, 138, 0.25)");
    tropicEl.setAttribute("stroke-width", "0.85");
  }
  const istEl = document.getElementById("istMeridianPath");
  if (istEl) {
    istEl.setAttribute("stroke", isDark ? "rgba(148, 163, 184, 0.22)" : "rgba(15, 118, 110, 0.22)");
    istEl.setAttribute("stroke-width", "0.85");
  }

  if (forceFull) {
    document.querySelectorAll("#statesLabelsLayer text.state-name-label, #districtsLabelsLayer text").forEach((lbl) => {
      lbl.setAttribute("stroke", isDark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.88)");
    });
    document.querySelectorAll(".capital-pin-group text").forEach((txt) => {
      txt.setAttribute("stroke", isDark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.88)");
    });
  }

  const statesLayer = document.getElementById("statesLayer");
  if (isLayerVisible(statesLayer) && typeof STATES_META !== "undefined") {
    const stateMap = new Map(STATES_META.map((s) => [s.id, s]));
    statesLayer.querySelectorAll("[data-state-id]").forEach((pathEl) => {
      const st = stateMap.get(pathEl.getAttribute("data-state-id"));
      if (st) resetShapeStyle(pathEl, st);
    });
    STATES_META.forEach((ut) => {
      if (!ut.isSmall) return;
      const pinCircle = document.querySelector(`#ut_pin_${ut.id} circle`);
      if (pinCircle) {
        pinCircle.classList.remove("animate-target-pulse");
        pinCircle.removeAttribute("data-active-r");
        pinCircle.setAttribute("fill", "#0D9488");
        applyZoomScaleToElement(pinCircle);
      }
    });
  }

  const districtsLayer = document.getElementById("districtsLayer");
  if (isLayerVisible(districtsLayer)) {
    const isMultiDist = typeof activeDistrictStatesList !== "undefined" && activeDistrictStatesList.length > 1;
    districtsLayer.querySelectorAll("[data-district-id]").forEach((pathEl) => {
      pathEl.classList.remove("animate-success-glow", "animate-target-pulse");
      const savedFill = pathEl.getAttribute("data-default-fill") || (isDark ? "#312E81" : "#E0E7FF");
      pathEl.setAttribute("fill", savedFill);
      pathEl.setAttribute("stroke", isDark ? "#64748B" : "#475569");
      pathEl.setAttribute("stroke-width", isMultiDist ? "0.42" : "0.65");
      pathEl.style.opacity = "1";
      pathEl.style.display = "";
    });
    const borderLayer = document.getElementById("districtsStateBordersLayer");
    if (borderLayer) {
      borderLayer.querySelectorAll(".district-state-outline").forEach((outlineEl) => {
        outlineEl.setAttribute("stroke", isDark ? "#E2E8F0" : "#1E1B4B");
        outlineEl.setAttribute("stroke-width", isMultiDist ? "1.25" : "1.1");
        outlineEl.style.opacity = isMultiDist ? "0.9" : "0.75";
      });
    }
  }

  const riversLayer = document.getElementById("riversLayer");
  if (isLayerVisible(riversLayer)) {
    const baseById = new Map();
    riversLayer.querySelectorAll("path[id^='shape_']").forEach((el) => {
      const baseC = el.getAttribute("data-base-color") || "#0284C7";
      const id = el.id.slice(6);
      baseById.set(id, baseC);
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-sw");
      el.setAttribute("fill", "none");
      el.setAttribute("stroke", baseC);
      el.style.display = "";
      el.style.opacity = el.getAttribute("data-default-opacity") || "0.95";
      el.style.pointerEvents = "auto";
      applyZoomScaleToElement(el);
    });
    riversLayer.querySelectorAll(".river-outer-line").forEach((ln) => {
      ln.removeAttribute("data-active-sw");
      ln.setAttribute("stroke", ln.getAttribute("data-default-stroke") || "#0284C7");
      ln.style.display = "";
      ln.style.opacity = ln.getAttribute("data-default-opacity") || "0.55";
      applyZoomScaleToElement(ln);
    });
    riversLayer.querySelectorAll(".river-origin-dot").forEach((od) => {
      const outside = od.getAttribute("data-outside") === "true";
      const baseC = baseById.get(od.getAttribute("data-item-id")) || "#0284C7";
      od.classList.remove("animate-target-pulse");
      od.removeAttribute("data-active-r");
      od.setAttribute("fill", outside ? "#F59E0B" : (isDark ? "#E0F2FE" : "#FFFFFF"));
      od.setAttribute("stroke", outside ? "#9F1239" : baseC);
      od.style.display = "";
      od.style.opacity = od.getAttribute("data-default-opacity") || "0.85";
      od.style.pointerEvents = "auto";
      applyZoomScaleToElement(od);
    });
    riversLayer.querySelectorAll(".river-mouth-dot").forEach((md) => {
      md.removeAttribute("data-active-r");
      md.style.display = "";
      md.style.opacity = "0";
      md.style.pointerEvents = "none";
      applyZoomScaleToElement(md);
    });
    riversLayer.querySelectorAll(".generic-hit-line").forEach((hl) => {
      hl.style.display = "";
      hl.style.pointerEvents = "stroke";
    });
  }

  const mountainsLayer = document.getElementById("mountainsLayer");
  if (isLayerVisible(mountainsLayer) && typeof MOUNTAINS_DATA !== "undefined") {
    const mtnMap = new Map(MOUNTAINS_DATA.map((m) => [m.id, m]));
    mountainsLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
      const mtn = mtnMap.get(el.id.slice(6));
      if (!mtn) return;
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-sw");
      el.removeAttribute("data-active-r");
      if (mtn.type === "range") {
        el.setAttribute("fill", "none");
        el.setAttribute("stroke", el.getAttribute("data-base-color") || "#B45309");
      } else {
        el.setAttribute("fill", "#D97706");
      }
      el.style.display = "";
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      applyZoomScaleToElement(el);
    });
    mountainsLayer.querySelectorAll(".generic-hit-line").forEach((hl) => {
      hl.style.display = "";
      hl.style.pointerEvents = "stroke";
    });
  }

  const lakesLayer = document.getElementById("lakesLayer");
  if (isLayerVisible(lakesLayer)) {
    lakesLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-r");
      el.setAttribute("fill", el.getAttribute("data-base-color") || "#06B6D4");
      el.style.display = "";
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      applyZoomScaleToElement(el);
    });
  }

  const reservesLayer = document.getElementById("reservesLayer");
  if (isLayerVisible(reservesLayer)) {
    reservesLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-r");
      el.setAttribute("fill", el.getAttribute("data-base-color") || "#16A34A");
      el.style.display = "";
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      applyZoomScaleToElement(el);
    });
  }

  const tribesLayer = document.getElementById("tribesLayer");
  if (isLayerVisible(tribesLayer) && typeof TRIBES_DATA !== "undefined") {
    const trMap = new Map(TRIBES_DATA.map((t) => [t.id, t]));
    tribesLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
      const tr = trMap.get(el.id.slice(6));
      if (!tr) return;
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-r");
      el.setAttribute("fill", tr.isPVTG ? "#E11D48" : "#D97706");
      el.style.display = "";
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      applyZoomScaleToElement(el);
    });
  }

  const emblemsLayer = document.getElementById("emblemsLayer");
  if (isLayerVisible(emblemsLayer)) {
    emblemsLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
      el.classList.remove("animate-target-pulse");
      el.removeAttribute("data-active-r");
      el.setAttribute("fill", "#EA580C");
      applyZoomScaleToElement(el);
    });
  }

  if (typeof MODULES_CONFIG !== "undefined") {
    MODULES_CONFIG.forEach((mod) => {
      if (!mod.active || !isGenericModule(mod)) return;
      if (["rivers", "mountains", "lakes", "reserves"].includes(mod.id)) return;
      const modLayer = document.getElementById(`${mod.id}Layer`);
      if (!modLayer || modLayer.children.length === 0) return;

      if (typeof currentSession !== "undefined" && currentSession.mode === "quiz") {
        const keepVisible = mod.id === currentSession.moduleId && isGenericPointQuizMode(currentSession.subMode);
        if (!keepVisible) modLayer.classList.add("hidden");
      }
      if (!forceFull && modLayer.classList.contains("hidden")) return;

      const baseColor = mod.pinColor || "#0D9488";
      const items = getGenericModuleData(mod);
      const itemMap = new Map(items.map((it) => [it.id, it]));
      const isThematicArea = _THEMATIC_AREA_MODS.has(mod.id);
      const isCorridorOrNH = mod.id === "industrial_corridors" || mod.id === "national_highways";

      modLayer.querySelectorAll("[id^='shape_']").forEach((el) => {
        const item = itemMap.get(el.id.slice(6));
        if (!item) return;
        const isLinearCorridor = isCorridorOrNH && !item.isFlagshipHub;
        el.classList.remove("animate-target-pulse");
        el.removeAttribute("data-active-r");
        el.setAttribute("fill", item.fillColor || item.lineColor || baseColor);
        el.style.display = isLinearCorridor ? "none" : "";
        el.style.opacity = isLinearCorridor ? "0" : "1";
        el.style.pointerEvents = isLinearCorridor ? "none" : "auto";
        if (!item.isFlagshipHub) applyZoomScaleToElement(el);
      });

      modLayer.querySelectorAll(".generic-boundary-line").forEach((ln) => {
        const item = itemMap.get(ln.getAttribute("data-item-id"));
        const hasOwnPoly = !!(item && Array.isArray(item.polyCoords) && item.polyCoords.length > 0);
        ln.setAttribute("stroke", ln.getAttribute("data-default-stroke") || (item && (item.lineColor || item.fillColor)) || baseColor);
        ln.removeAttribute("data-active-sw");
        ln.style.display = "";
        ln.style.opacity = ln.getAttribute("data-default-opacity") || (hasOwnPoly ? "0.62" : "0.85");
        ln.style.pointerEvents = "none";
        applyZoomScaleToElement(ln);
      });

      modLayer.querySelectorAll(".generic-route-halo, .generic-route-node").forEach((el2) => {
        el2.style.display = "";
        const isHalo = el2.classList.contains("generic-route-halo");
        el2.style.opacity = isHalo ? (isDark ? "0.62" : "0.75") : "1";
        if (isHalo) applyZoomScaleToElement(el2);
      });

      modLayer.querySelectorAll(".generic-hit-line").forEach((hl) => {
        hl.style.display = "";
        hl.style.pointerEvents = "stroke";
      });

      modLayer.querySelectorAll(".generic-pin-hit").forEach((hc) => {
        const item = itemMap.get(hc.getAttribute("data-item-id"));
        const isLinearCorridor = isCorridorOrNH && !(item && item.isFlagshipHub);
        hc.style.display = isLinearCorridor ? "none" : "";
        hc.style.pointerEvents = isLinearCorridor ? "none" : "all";
        applyZoomScaleToElement(hc);
      });

      modLayer.querySelectorAll(".generic-region-poly").forEach((poly) => {
        const item = itemMap.get(poly.getAttribute("data-item-id"));
        const defFill = poly.getAttribute("data-default-fill") || (item && item.fillColor) || baseColor;
        const isOfficial = poly.getAttribute("data-is-official-topo") === "true";
        const isPlateauPoly = !!(item && item.isPlateau === true);
        const noClip = !!(item && item.noClip);
        poly.classList.remove("animate-success-glow", "animate-target-pulse");
        poly.setAttribute("fill", defFill);
        poly.setAttribute("fill-opacity", isOfficial ? "0.76" : (noClip ? (isThematicArea ? "0.30" : "0.22") : (isThematicArea ? (isDark ? "0.48" : "0.44") : (isPlateauPoly ? (isDark ? "0.21" : "0.14") : (isDark ? "0.30" : "0.23")))));
        poly.setAttribute("stroke", isOfficial ? (isDark ? "#000000" : "#FFFFFF") : (noClip ? defFill : (isThematicArea ? (isDark ? "#000000" : "#FFFFFF") : defFill)));
        poly.setAttribute("stroke-opacity", isOfficial ? "1" : (noClip ? "0.92" : (isThematicArea ? "0.85" : (isPlateauPoly ? "0.86" : "0.88"))));
        poly.setAttribute("stroke-width", isOfficial ? "0.75" : (noClip ? "1.6" : (isThematicArea ? "1.1" : (isPlateauPoly ? "1.28" : "0.95"))));
        if (noClip && !isOfficial) poly.setAttribute("stroke-dasharray", "4 3");
        else poly.removeAttribute("stroke-dasharray");
        poly.style.display = "";
        poly.style.opacity = "1";
        poly.style.pointerEvents = "auto";
      });
    });
  }

  if (typeof currentSession !== "undefined" && currentSession.mode === "study") {
    const modId = currentSession.moduleId;
    if (modId === "states" && typeof activeStatesStudyFilter !== "undefined" && activeStatesStudyFilter !== "all" && typeof applyStatesStudyFilter === "function") {
      applyStatesStudyFilter(activeStatesStudyFilter, true);
    } else if (modId === "capitals_quiz" && typeof activeCapitalsStudyFilter !== "undefined" && activeCapitalsStudyFilter !== "all" && typeof applyCapitalsStudyFilter === "function") {
      applyCapitalsStudyFilter(activeCapitalsStudyFilter, true);
    } else if (modId === "tribes_pvtg" && typeof activeTribesStudyFilter !== "undefined" && activeTribesStudyFilter !== "all" && typeof applyTribesStudyFilter === "function") {
      applyTribesStudyFilter(activeTribesStudyFilter);
    } else if (
      typeof activeGenericStudyFilterByModule === "object" &&
      activeGenericStudyFilterByModule[modId] &&
      activeGenericStudyFilterByModule[modId] !== "all" &&
      typeof applyGenericStudyFilter === "function"
    ) {
      applyGenericStudyFilter(modId, activeGenericStudyFilterByModule[modId]);
    }
  }
}

function configureVisibleLayersForModule(moduleId) {
  const isCorridors = moduleId === "industrial_corridors";
  const isNH = moduleId === "national_highways";
  const legendEl = document.getElementById("corridorLegendPanel");
  if (legendEl) legendEl.classList.toggle("hidden", !isCorridors);
  const nhLegendEl = document.getElementById("nhLegendPanel");
  if (nhLegendEl) nhLegendEl.classList.toggle("hidden", !isNH);
  const utGrp = document.getElementById("quickFocusUTGroup");
  const corGrp = document.getElementById("quickFocusCorridorGroup");
  const nhGrp = document.getElementById("quickFocusNHGroup");
  if (utGrp) utGrp.classList.toggle("hidden", isCorridors || isNH);
  if (corGrp) {
    corGrp.classList.toggle("hidden", !isCorridors);
    corGrp.classList.toggle("flex", isCorridors);
  }
  if (nhGrp) {
    nhGrp.classList.toggle("hidden", !isNH);
    nhGrp.classList.toggle("flex", isNH);
  }

  const layerMap = {
    districts: "districtsLayer",
    rivers: "riversLayer",
    mountains: "mountainsLayer",
    lakes: "lakesLayer",
    reserves: "reservesLayer",
    tribes_pvtg: "tribesLayer",
    emblems: "emblemsLayer"
  };

  Object.entries(layerMap).forEach(([key, domId]) => {
    const el = document.getElementById(domId);
    if (!el) return;
    if (moduleId === "atlas") {
      const enabled = typeof getAtlasLayerEnabled === "function" ? getAtlasLayerEnabled(key) : key !== "districts" && key !== "emblems";
      el.classList.toggle("hidden", !enabled);
    } else if (moduleId === "master_quiz") {
      el.classList.add("hidden");
    } else if (key === "emblems") {
      el.classList.add("hidden");
    } else if (key === "tribes_pvtg") {
      const showTribes = moduleId === "tribes_pvtg" && (currentSession.mode === "study" || currentSession.subMode === "tribe_to_state");
      el.classList.toggle("hidden", !showTribes);
    } else if (["rivers", "mountains", "lakes", "reserves"].includes(key)) {
      const showPhys = moduleId === key && (currentSession.mode === "study" || isGenericPointQuizMode(currentSession.subMode));
      el.classList.toggle("hidden", !showPhys);
    } else {
      el.classList.toggle("hidden", moduleId !== key);
    }
  });

  const activeMod = getModuleConfig(moduleId);
  if (activeMod && isGenericModule(activeMod)) {
    const activeLayer = ensureGenericLayerElement(activeMod.id);
    if (activeLayer && activeLayer.children.length === 0 && geoProjection) {
      renderGenericModuleLayer(activeMod);
    }
  }
  if (typeof MODULES_CONFIG !== "undefined") {
    MODULES_CONFIG.forEach((mod) => {
      if (!isGenericModule(mod)) return;
      let el = document.getElementById(`${mod.id}Layer`);
      if (!el && moduleId === "atlas" && mod.active && geoProjection) {
        renderGenericModuleLayer(mod);
        el = document.getElementById(`${mod.id}Layer`);
      }
      if (!el) return;
      if (moduleId === "atlas") {
        const showAtlasGeneric = mod.active && (typeof getAtlasLayerEnabled === "function" ? getAtlasLayerEnabled(mod.id) : true);
        el.classList.toggle("hidden", !showAtlasGeneric);
      } else if (moduleId === "master_quiz") {
        el.classList.add("hidden");
      } else {
        const showGeneric = mod.id === moduleId && (currentSession.mode === "study" || isGenericPointQuizMode(currentSession.subMode));
        el.classList.toggle("hidden", !showGeneric);
      }
    });
  }

  const distBordersLayer = document.getElementById("districtsStateBordersLayer");
  const distLabelsLayer = document.getElementById("districtsLabelsLayer");
  const showAtlasDistricts = moduleId === "atlas" && (typeof getAtlasLayerEnabled === "function" ? getAtlasLayerEnabled("districts") : false);
  const distHideForQuizSub = moduleId === "districts" && currentSession.mode === "quiz" && (currentSession.subMode === "dist_to_state" || currentSession.subMode === "dist_prelims");
  if (distBordersLayer) {
    const showBorders = (moduleId === "districts" && !distHideForQuizSub) || showAtlasDistricts;
    distBordersLayer.classList.toggle("hidden", !showBorders);
  }
  const distMainLayer = document.getElementById("districtsLayer");
  if (distMainLayer && distHideForQuizSub) {
    distMainLayer.classList.add("hidden");
  }
  if (distLabelsLayer) {
    const showDistModule = moduleId === "districts" && currentSession.mode !== "quiz";
    distLabelsLayer.classList.toggle("hidden", !(showDistModule || showAtlasDistricts));
  }

  const atlasStatesOn = moduleId === "atlas" && (typeof getAtlasLayerEnabled === "function" ? getAtlasLayerEnabled("states") : true);
  const atlasCapitalsOn = moduleId === "atlas" && (typeof getAtlasLayerEnabled === "function" ? getAtlasLayerEnabled("capitals_quiz") : true);

  const stateBaseModules = ["states", "emblems", "capitals_quiz"];
  const isStateMapQuiz = currentSession.mode === "quiz" && (currentSession.subMode === "item_to_map" || currentSession.subMode === "tribe_to_map" || moduleId === "master_quiz");
  const allowStateInteraction = stateBaseModules.includes(moduleId) || atlasStatesOn || isStateMapQuiz;

  const statesLayerEl = document.getElementById("statesLayer");
  if (statesLayerEl) {
    statesLayerEl.classList.toggle("states-non-interactive", !allowStateInteraction);
    statesLayerEl.style.pointerEvents = allowStateInteraction ? "auto" : "none";
  }

  const showStateLabelsAndUTs = stateBaseModules.includes(moduleId) || atlasStatesOn;
  const hideNames = !showStateLabelsAndUTs || currentSession.mode === "quiz";

  const contextLabelsLayer = document.getElementById("geoContextLabelsLayer");
  if (contextLabelsLayer) contextLabelsLayer.style.opacity = hideNames ? "0" : "1";

  const showCap = (currentSession.mode !== "quiz" && (moduleId === "states" || moduleId === "capitals_quiz")) || atlasCapitalsOn;
  document.querySelectorAll(".capital-pin-group").forEach((capG) => {
    capG.style.opacity = showCap ? "1" : "0";
    capG.style.pointerEvents = (showCap && currentSession.mode === "study") ? "auto" : "none";
  });

  STATES_META.forEach((st) => {
    const lbl = document.getElementById(`label_${st.id}`);
    if (lbl) lbl.style.opacity = hideNames ? "0" : "1";
    const pin = document.getElementById(`ut_pin_${st.id}`);
    if (pin) {
      const showUtPin = showStateLabelsAndUTs || isStateMapQuiz;
      pin.style.display = showUtPin ? "inline" : "none";
      const pinText = pin.querySelector("text");
      if (pinText) pinText.style.opacity = hideNames ? "0" : "1";
      pin.querySelectorAll(".ut-leader-line").forEach((ln) => { ln.style.opacity = hideNames ? "0" : "1"; });
    }
  });

  const hideDistrictNames = moduleId === "districts" && currentSession.mode === "quiz";
  currentDistrictsData.forEach((d) => {
    const lbl = document.getElementById(`label_${d.id}`);
    if (lbl) lbl.style.opacity = hideDistrictNames ? "0" : "1";
  });

  updateLabelsForZoom(currentMapZoomK, false);
}
