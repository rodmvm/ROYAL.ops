# Shipment globe

The Shipments page defaults to a geographic workspace within the established Royal shell. It combines a selectable shipment list, an interactive 3D Earth, and a contextual detail card. Dark mode uses lime for the selected route and blue for other connections. Light mode uses pale blue oceans, light land, a steel-blue selected route, and a deeper green destination marker; labels, controls and the legend follow the theme. Written status and deadline labels preserve the existing operational color language. Light/dark themes and English/Spanish labels are supported.

Select a shipment card or a visible arc; drag or use arrow keys to rotate. Plus/minus zoom, Home resets, and controls focus the selected connection, pause illustrative flow, toggle automatic rotation, or request browser fullscreen. Ctrl+wheel and two-finger pinch zoom; ordinary wheel scrolling remains available. Mode filters focus their relevant region. Search covers shipment, customer, equipment, cities, carrier and owner. Delivered records are excluded by default and can be included. Unmapped cities remain selectable in the list and details; the app does not guess coordinates. Table view preserves the existing list and status filters.

Shipment details link to the existing record, independently tracked container deadline, communication hub and contextual demo Copilot. No new operational status, ETA, deadline or position is inferred from geographic appearance. Dates and statuses come from the same browser-local demo records as the other pages.

## Geometry and limitations

City coordinates are approximate display hubs for the original sample cities and the additional presentation routes across Asia, Europe, the Americas, the US and Mexico. See DEMO-WORKLOAD.md for the expanded dataset. Globe arcs are elevated great-circle connections between origin and destination. They are illustrative, including where an ocean shipment has an inland destination. They are not verified vessel routes, road itineraries, flight paths, port legs or current vehicle positions. Animated particles illustrate direction only; they do not encode progress or live GPS. There is no geocoding service, tracking subscription, API key or external map tile request.

`dist/assets/earth-land.json` contains rounded exterior country boundaries derived from Natural Earth 1:110m admin-0 countries (288 rings, 10,642 vertices). Natural Earth declares its map data public domain: https://www.naturalearthdata.com/about/terms-of-use/. Source GeoJSON: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson. Boundaries are approximate display geography and make no political or navigational assertion.

## Rendering and access

A dependency-free WebGL sphere uses a locally rasterized geographic mask, lighting and a subtle atmosphere. A second canvas projects routes with hemisphere occlusion and hit testing. A simplified outline globe is implemented for browsers without WebGL. Shipment cards and Table view remain available if graphics or geography cannot load. The source map is cached in memory between views.

Animation is capped around 30 fps, pixel ratio at 2, and stops when the globe is off screen or the tab is hidden. WebGL resources, observers, events and animation frames are disposed on navigation/re-render. Reduced-motion preferences disable route flow initially; globe auto-rotation always starts off. Accessible cards provide a non-canvas way to select every shipment. Narrow layouts place a horizontally scrollable card list above the map.

`node checks/globe-geometry.cjs` validates date-line routing, spherical distance, camera projection, back-side occlusion, endpoint interpolation, antipodes, identical locations and map coordinate bounds. The fallback renderer is implemented but has not been visually verified on a device without WebGL. Enterprise load/performance and actual tracking integrations remain outside this prototype.

## Open globe environment

The globe now fills the shipment workspace behind the header and floating instruments, without the previous enclosing map card. Route filters, the shipment list and details use 30–36 px backdrop blur, Royal-tinted glass, readable text, and a solid fallback where transparency is reduced or unsupported. Light and dark environments retain distinct palettes. Desktop uses a viewport-height scene; below 800 px the list and details follow the globe vertically, with the background continuing through the full page. CSS owns the globe's responsive vertical anchor so mobile panels do not stretch or recenter the camera.

Selecting a shipment now updates its route emphasis and detail panel in place. It preserves latitude, longitude, zoom, running/paused rotation, route flow, runtime instance and route ordering. Selecting a route on the canvas behaves the same way. Camera changes remain explicit through dragging, keyboard controls, zoom, Reset view and Focus selected route. Mode filters retain camera settings. Geometry checks now include both running and paused selection continuity, including unmapped records.
