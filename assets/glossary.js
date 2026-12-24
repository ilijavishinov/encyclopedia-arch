/* Glossary of technical terms. lib.js loads this file and underlines the first occurrence of each
 * term in every paragraph of a lesson; hovering (or tapping) shows the definition and a link to the page
 * that covers the concept (if any). Add terms with tools/add_glossary.py, change them with tools/edit_glossary.py.
 * G("name|alias|alias", "plain-language definition", "page-slug")
 * Plurals ("…s", "…es", "…ies") are matched automatically. ALL-CAPS acronyms and one-word names with
 * capitals inside (pH, LiDAR) match only in exactly that spelling. */
(function () {
  const out = [];
  const G = (names, def, slug) => out.push({ names: names.split("|"), def, slug: slug || "" });

  G("load path", "The chain of members (slab, beam, column or wall, footing) that carries a load from where it lands down into the ground; every link must be present and strong enough.", "load-paths");
  G("dead load|permanent load|permanent action", "The weight that is always there: the structure itself, floor screeds, finishes, ceilings and fixed services, usually given in kN/m².", "dead-loads");
  G("live load|imposed load|variable load", "Load that comes and goes, such as people, furniture and stored goods; codes give it as a uniform pressure for each type of use.", "live-loads");
  G("footing|pad footing|spread footing", "The widened base of a column or wall that spreads its force over enough ground for the soil to carry it safely.", "load-paths");
  G("progressive collapse", "A chain reaction in which the failure of one member overloads its neighbours, which fail in turn, so a local failure brings down a large part of a building.", "robustness");
  G("support reaction|reaction force", "The force a support exerts back on a structure to hold it in place; it is found from the equilibrium of the structure.", "equilibrium");
  G("free-body diagram|free body diagram", "A sketch of one piece of a structure cut free from everything it touches, with all the forces acting on it drawn in, used to apply the equilibrium equations.", "equilibrium");
  G("static equilibrium", "The state of a body at rest: all forces on it add up to zero and all their turning effects (moments) about any point add up to zero.", "equilibrium");
  G("lever arm|moment arm", "The perpendicular distance from a point to the line of a force; the force times the lever arm is the force's moment (turning effect) about that point.", "forces-moments");
  G("pinned support|pin support", "A support that stops a structure from moving in any direction but lets it rotate, so it provides a vertical and a horizontal reaction.", "supports-determinacy");
  G("roller support", "A support that stops movement only at right angles to its surface and lets the structure slide and rotate, so it provides a single reaction.", "supports-determinacy");
  G("statically indeterminate|statically determinate", "A structure is statically determinate when equilibrium alone gives all its support and member forces; if it has more unknowns than equations it is indeterminate and the stiffness of its members also matters.", "supports-determinacy");
  G("cantilever", "A beam or slab supported at one end only, like a balcony or a diving board; the support must resist both the load and its turning effect.", "equilibrium");
  G("tributary area", "The patch of floor nearest to a beam or column, reaching halfway to its neighbours, whose load that member collects.", "tributary-load-takedown");
  G("load takedown", "Adding up the loads on a column or wall floor by floor, from the roof down to the foundation, to find the force at every level.", "tributary-load-takedown");
  G("live load reduction|live-load reduction", "A code rule that lets members supporting large areas be designed for less than the full live load, because not every part of every floor is fully loaded at the same time.", "tributary-load-takedown");
  G("partial safety factor|partial factor|load factor", "A code coefficient that multiplies loads up (for example 1.35 for dead and 1.5 for live load in Eurocode) or divides strengths down, to cover uncertainty in design.", "load-combinations");
  G("stress", "Force per unit area inside a material, in MPa (N/mm²); it measures how hard each square millimetre is being pulled or squeezed.", "stress-strain");
  G("strain", "Change in length divided by the original length; a dimensionless measure of how much a material is stretched or squashed.", "stress-strain");
  G("Young's modulus|modulus of elasticity|elastic modulus", "A material's stiffness: stress divided by strain in the elastic range, in GPa; about 210 GPa for steel, 70 GPa for glass and 11 GPa for softwood along the grain.", "stress-strain");
  G("Hooke's law", "The rule that, for small loads, stretch is proportional to force; for a material, stress equals Young's modulus times strain.", "stress-strain");
  G("axial stiffness", "The force needed to stretch or shorten a bar by one unit of length, EA/L: it grows with the modulus and the cross-section and falls with the length.", "stress-strain");
  G("characteristic strength|characteristic value", "The strength that only 5 % of tested pieces fall below; design codes use it instead of the average so weak pieces are covered.", "stress-strain");
  G("megapascal|MPa", "Unit of stress or pressure: one million pascals, the same as one newton per square millimetre.", "stress-strain");
  G("yield strength|yield stress|yield point", "The stress at which a ductile material such as steel stops springing back and starts to stretch permanently.", "stress-strain-curves");
  G("tensile strength|ultimate tensile strength", "The highest engineering stress a material reaches in a tensile test, the peak of its stress–strain curve.", "stress-strain-curves");
  G("ductility|ductile", "The ability of a material to stretch or deform a lot plastically before it breaks, giving visible warning; mild steel is ductile, glass is not.", "stress-strain-curves");
  G("brittle|brittle fracture", "Breaking suddenly while still elastic, with little stretch and no warning, as glass and concrete in tension do.", "stress-strain-curves");
  G("necking", "The local thinning of a ductile bar near the end of a tensile test, after which the force falls until the bar breaks.", "stress-strain-curves");
  G("strain hardening|work hardening", "The rise in stress a metal needs to keep deforming after it has yielded, because plastic deformation makes it harder.", "stress-strain-curves");
  G("toughness", "The energy a material absorbs per unit volume before it breaks: the area under its stress–strain curve, in J/cm³.", "stress-strain-curves");
  G("plastic deformation|permanent deformation", "Deformation that remains after the load is removed, as when steel has been stretched beyond its yield point.", "stress-strain-curves");
  G("stress–strain curve|stress-strain curve", "A graph of stress against strain from loading a specimen to failure, showing a material's stiffness, strength, ductility and toughness.", "stress-strain-curves");

  G("shear force|internal shear", "The internal force across a cut through a beam that stops one piece sliding up or down past the other; it equals the sum of the up and down forces on either side of the cut.", "shear-moment-diagrams");
  G("bending moment", "The internal turning effect at a cut through a beam that stops one piece rotating relative to the other; it bends the beam and causes the bending stresses.", "shear-moment-diagrams");
  G("sagging moment|sagging", "A bending moment that curves a beam into a smile, squeezing its top face and stretching its bottom face, as in the middle of a simply supported beam.", "shear-moment-diagrams");
  G("hogging moment|hogging", "A bending moment that curves a beam into a frown, stretching its top face, as over an inner support or at the root of a cantilever.", "shear-moment-diagrams");
  G("point of contraflexure|contraflexure", "A point along a beam where the bending moment changes sign between sagging and hogging, so the moment there is zero.", "shear-moment-diagrams");
  G("distributed load|uniformly distributed load", "A load spread along a beam, given in kilonewtons per metre (kN/m), such as a floor's weight carried by a joist.", "shear-moment-diagrams");
  G("point load|concentrated load", "A load applied at one point of a beam, such as a post standing on it, given in kilonewtons (kN).", "shear-moment-diagrams");
  G("neutral axis", "The line through a bent beam's cross-section where the material is neither squeezed nor stretched; for an elastic beam it passes through the centroid of the section.", "bending-stress");
  G("second moment of area|area moment of inertia", "A property of a cross-section's shape (mm⁴) that measures how far its material lies from the neutral axis; it sets how strongly the section resists bending.", "bending-stress");
  G("section modulus|elastic section modulus", "The second moment of area divided by the distance to the outer fibre (mm³); the bending moment divided by it gives the peak bending stress.", "bending-stress");
  G("I-beam|I-section", "A beam whose cross-section is shaped like the letter I: two wide flanges far from the middle joined by a thin web, which gives a lot of bending strength per kilogram.", "bending-stress");
  G("deflection", "How far a structural member moves under load, usually the sag of a beam at mid-span, in millimetres.", "beam-deflection");
  G("bending stiffness|flexural rigidity", "The product E·I of a beam's material stiffness and its second moment of area; the larger it is, the less the beam curves under a given moment.", "beam-deflection");
  G("deflection limit", "The largest sag a code or a project allows for a member, often written as a fraction of the span such as span/360.", "beam-deflection");
  G("creep", "The slow growth of deformation of a material such as timber or concrete under a load that stays on for a long time.", "beam-deflection");
  G("buckling|buckle", "Sudden sideways bowing of a slender member under compression, at a load that can be far below what the material could carry if it stayed straight.", "column-buckling");
  G("Euler critical load|critical load|Euler load", "The compressive load at which a perfectly straight elastic column buckles: pi squared times E times I, divided by the square of its effective length.", "column-buckling");
  G("effective length|effective length factor", "The length of the pinned-end column that would buckle at the same load as the real one; it depends on how the ends are held (K times the actual length).", "column-buckling");
  G("slenderness ratio|slenderness", "A column's effective length divided by its radius of gyration; large values mean the column buckles before it crushes.", "column-buckling");
  G("squash load", "The load at which a short column would crush or yield over its whole cross-section: the material strength times the area.", "column-buckling");
  G("P-delta effect|P-delta", "The extra bending caused when an axial load P acts on a member that has already bowed or swayed by a distance delta; it makes the bow grow.", "column-buckling");
  G("radius of gyration", "The square root of a section's second moment of area divided by its area (mm): a measure of how far its material lies from the axis.", "column-buckling");
  G("reinforced concrete", "Concrete with steel bars cast into it where tension will occur, so the steel carries the pull and the concrete the push.", "reinforced-concrete");
  G("reinforcing bar|rebar|reinforcement bar", "A ribbed steel bar cast into concrete to carry tension; common grades yield at about 500 MPa.", "reinforced-concrete");
  G("cracking moment", "The bending moment at which the stretched face of a concrete member first cracks, when the tensile stress reaches the concrete's tensile strength.", "reinforced-concrete");
  G("under-reinforced|over-reinforced", "An under-reinforced concrete beam has little enough steel that the bars yield before the concrete crushes (ductile, with warning); an over-reinforced beam crushes first (brittle).", "reinforced-concrete");
  G("concrete cover", "The thickness of concrete between a reinforcing bar and the nearest surface; it protects the steel from corrosion and fire.", "durability");
  G("stirrup|shear link", "A closed loop of reinforcing bar wrapped around the main bars of a concrete beam or column to carry shear and hold the bars in place.", "reinforced-concrete");
  G("carbonation", "The slow reaction of carbon dioxide from the air with concrete, which lowers its alkalinity and, once it reaches the bars, lets them rust.", "durability");

  G("truss|pin-jointed truss", "A frame of straight members joined in triangles at their ends, so that each member is only pulled or pushed along its length.", "truss-method-of-joints");
  G("method of joints", "Finding the forces in a truss by balancing the forces at one joint after another, starting where only two member forces are unknown.", "truss-method-of-joints");
  G("two-force member", "A member loaded only at its two pinned ends, so the force in it must act along the line between them: pure tension or compression.", "truss-method-of-joints");
  G("zero-force member", "A truss member that carries no force under a particular load case; it still braces other members and carries load under other cases.", "truss-method-of-joints");
  G("top chord|bottom chord", "The top and bottom members that run along the length of a truss; under gravity load they carry the bending as a push and a pull.", "truss-method-of-joints");
  G("Pratt truss|Howe truss|Warren truss", "Classic truss patterns of the 1840s: Pratt diagonals slope down to the middle and are in tension, Howe diagonals the other way and in compression, Warren is a zig-zag without verticals.", "truss-forms");
  G("funicular|funicular shape", "The shape a hanging cable or chain takes under a given set of loads; it carries them in pure tension, and turned upside down in pure compression.", "funicular-shapes");
  G("catenary", "The curve of a chain or cable hanging under its own weight; inverted, the ideal shape of an arch carrying only its own weight.", "funicular-shapes");
  G("force polygon|force diagram", "A drawing in which forces are laid end to end as arrows to scale; if the polygon closes, the forces are in balance.", "graphic-statics");
  G("horizontal thrust", "The outward horizontal push of an arch or vault on its supports (or the inward pull of a hanging cable), which abutments, buttresses or ties must resist.", "arches-thrust-line");
  G("line of thrust|thrust line", "The path of the resultant compressive force through a masonry arch, joint by joint; the arch can stand while one such line fits inside its thickness.", "arches-thrust-line");
  G("voussoir", "One of the wedge-shaped stones or bricks that make up an arch.", "arches-thrust-line");
  G("abutment", "The heavy support at the end of an arch, vault or bridge that takes its vertical load and horizontal thrust.", "arches-thrust-line");
  G("intrados|extrados", "The inner (lower) and the outer (upper) curved surfaces of an arch.", "arches-thrust-line");
  G("springing", "The point or level where an arch starts to curve up from its support.", "arches-thrust-line");
  G("haunch|haunches", "The parts of an arch roughly halfway between the springing and the crown.", "arches-thrust-line");
  G("safe theorem|lower bound theorem", "Heyman's rule for masonry: if any line of thrust in balance with the loads fits inside the arch everywhere, the arch is safe from collapse.", "arches-thrust-line");
  G("collapse mechanism|four-hinge mechanism", "The way a masonry arch fails: joints open as hinges where the line of thrust reaches the edge, and with four hinges the pieces can move.", "arches-thrust-line");
  G("bearing capacity|ultimate bearing capacity", "The pressure under a footing at which the soil fails in shear and the footing plunges.", "bearing-capacity");
  G("bearing capacity factors", "Numbers (Nc, Nq, Nγ) that depend only on the soil's friction angle and scale the cohesion, overburden and weight terms of the bearing capacity equation.", "bearing-capacity");
  G("friction angle|angle of internal friction", "The soil's resistance to sliding expressed as an angle: the steeper it is, the more shear strength the soil gains from the pressure on it.", "bearing-capacity");
  G("cohesion", "The part of a soil's shear strength that does not depend on the pressure on it, like the stickiness of clay.", "bearing-capacity");
  G("overburden pressure|effective overburden", "The vertical pressure from the weight of the soil above a given depth (with buoyancy subtracted below the water table).", "bearing-capacity");
  G("water table|groundwater table", "The level below which the soil's pores are filled with water.", "effective-stress");
  G("factor of safety", "How many times the capacity exceeds the load actually applied; a classic value for footings is about 3.", "bearing-capacity");
  G("allowable bearing pressure", "The ultimate bearing capacity divided by a factor of safety: the pressure a footing may put on the soil in service.", "bearing-capacity");
  G("effective stress", "The part of the stress in a soil carried by the grains, the total stress minus the pore water pressure; it controls strength and compression.", "effective-stress");
  G("pore water pressure|pore pressure|excess pore pressure", "The pressure of the water in the pores of a soil; a new load first raises it, and it falls again as water drains away.", "consolidation");
  G("consolidation|consolidation settlement", "The slow compression of a saturated clay as water squeezes out of its pores under a new load.", "consolidation");
  G("coefficient of consolidation", "A soil property (m²/year) that sets how fast a clay consolidates; it combines permeability and compressibility.", "consolidation");
  G("drainage path", "The longest distance pore water must travel to reach a draining layer; consolidation time grows with its square.", "consolidation");
  G("time factor", "Time made dimensionless by the drainage path and the coefficient of consolidation; every clay layer follows the same curve against it.", "consolidation");
  G("coefficient of volume compressibility", "The change in volume of a soil per unit volume per unit increase of effective stress (m²/kN).", "consolidation");
  G("oedometer|consolidometer", "A laboratory test in which a disc of soil in a rigid ring is loaded between porous stones to measure its compression over time.", "consolidation");
  G("vertical drain|wick drain|sand drain", "A column of sand or a plastic strip installed in clay to shorten the drainage path and speed up consolidation.", "consolidation");
  G("secondary compression", "The slow creep compression of a soil that continues after the excess pore pressure has drained away.", "consolidation");
  G("permeability|hydraulic conductivity", "How easily water flows through a soil; clays are millions of times less permeable than sands.", "consolidation");

  G("natural period|fundamental period", "The time a structure takes for one full free swing there and back after a push; it grows with the mass and falls with the stiffness.", "natural-period");
  G("natural frequency", "The number of free swings per second, one over the natural period, in hertz (Hz).", "natural-period");
  G("damping ratio", "How quickly a free vibration dies out: the fraction of the critical damping a structure has; buildings have roughly 1 to 5 %.", "resonance-damping");
  G("mode shape|vibration mode|fundamental mode", "One of the patterns in which a structure can vibrate freely, each with its own period; the slowest is the fundamental mode.", "soft-storey");
  G("shear building", "A teaching model of a multi-storey frame: rigid floors that carry the mass, joined by massless columns that act as springs.", "natural-period");
  G("lateral stiffness|storey stiffness", "The sideways force needed to move a structure or one storey sideways by one unit, for example in kN/mm.", "lateral-systems");
  G("storey drift|inter-storey drift|drift ratio", "The sideways movement of one floor relative to the floor below, often given as a fraction of the storey height.", "lateral-systems");
  G("storey shear|base shear", "The total sideways force a storey must carry: the sum of the lateral forces on all the floors above it (at the foundation, the base shear).", "lateral-systems");
  G("shear wall", "A solid wall, usually of concrete or masonry, that resists sideways forces in its own plane and so stiffens a building against wind and earthquakes.", "lateral-systems");
  G("moment frame|moment-resisting frame|rigid frame", "A frame whose beam-to-column joints are rigid, so it resists sideways forces by bending its beams and columns; it keeps bays open but is flexible.", "lateral-systems");
  G("braced frame|cross-bracing|chevron brace", "A frame stiffened by diagonal members that turn its rectangles into triangles and carry sideways forces as tension and compression.", "lateral-systems");
  G("soft storey|soft story|weak storey", "A storey much more flexible or weaker than those above it, often an open ground floor; sideways movement concentrates there, and it has caused many earthquake collapses.", "soft-storey");
  G("overturning moment", "The tipping effect of sideways forces acting high up on a building, resisted by a pull in the columns on one side and a push on the other.", "lateral-systems");
  G("direct stiffness method|stiffness method", "The matrix method of structural analysis: assemble the stiffness of every member into one system of equations and solve for the joint displacements.", "lateral-systems");
  G("thermal conductivity|lambda value", "How well a material conducts heat: the heat flow through 1 m of it per square metre and per degree of temperature difference, in W/(m·K).", "u-values");
  G("thermal resistance|R-value", "How strongly a layer holds back heat flow: its thickness divided by its conductivity, in m²K/W; resistances of layers in series add up.", "u-values");
  G("U-value|thermal transmittance", "The heat flow through one square metre of a building element for each degree of temperature difference between the air on its two sides, in W/(m²K); one over the total resistance.", "u-values");
  G("surface resistance", "The thermal resistance of the thin film of still air on a surface: 0.13 m²K/W inside and 0.04 outside a wall in ISO 6946.", "u-values");
  G("heating degree-days|degree-days", "The sum over a year of how many degrees each day's outdoor temperature lies below an indoor base temperature; a measure of how much heating a climate needs.", "u-values");
  G("thermal bridge|cold bridge", "A spot where heat bypasses the insulation, such as a steel tie, a stud, a slab edge or a window reveal; it adds heat loss and creates cold, damp-prone spots.", "thermal-bridges");
  G("vapour pressure|vapor pressure", "The part of the air pressure due to water vapour, in pascals (Pa); vapour diffuses from high to low vapour pressure.", "glaser-condensation");
  G("saturation vapour pressure|saturation pressure", "The highest vapour pressure air can hold at a given temperature before the vapour condenses; it roughly doubles for every 11 °C warmer.", "glaser-condensation");
  G("relative humidity", "The vapour pressure of the air as a percentage of the saturation vapour pressure at its temperature.", "glaser-condensation");
  G("vapour resistance factor|mu value", "How many times more a material resists water vapour than a layer of still air of the same thickness (μ); 1 for mineral wool, about 200 for plywood.", "glaser-condensation");
  G("sd value|equivalent air layer thickness|vapour-equivalent air layer thickness", "A layer's vapour resistance written as the thickness of still air that resists the same: its thickness times its vapour resistance factor, in metres.", "glaser-condensation");
  G("interstitial condensation|condensation plane", "Water that forms inside a wall or roof where the diffusing vapour reaches the saturation pressure of a cold layer.", "glaser-condensation");
  G("vapour control layer|vapour barrier|vapour retarder", "A membrane or foil, placed on the warm side of the insulation, that slows water vapour from the room getting into a wall or roof.", "glaser-condensation");
  G("daylight factor", "The illuminance indoors as a percentage of the illuminance on open ground outdoors under the same overcast sky.", "daylight-factor");
  G("sky component", "The part of the daylight factor that comes straight from the sky seen through the window.", "daylight-factor");
  G("internally reflected component", "The part of the daylight factor that arrives after reflection from the room's floor, walls and ceiling.", "daylight-factor");
  G("externally reflected component", "The part of the daylight factor reflected from buildings and ground outside the window.", "daylight-factor");
  G("CIE overcast sky|overcast sky", "The standard model of a fully overcast sky, three times brighter at the zenith than at the horizon, used for daylight factors.", "daylight-factor");
  G("no-sky line", "The line in a room beyond which the working plane can no longer see any sky through the window.", "daylight-factor");
  G("reflectance", "The fraction of the light falling on a surface that it reflects, from 0 (black) to 1 (perfect white).", "daylight-factor");
  G("illuminance", "The amount of light falling on a surface per unit area, in lux (lumens per square metre).", "daylight-factor");
  G("working plane", "The imaginary horizontal plane at desk height (often 0.85 m) on which indoor light levels are calculated.", "daylight-factor");
  G("light transmittance|visible transmittance", "The fraction of visible light a pane of glazing lets through, about 0.7 to 0.8 for clear double glazing.", "daylight-factor");
  G("solid angle", "The size of a patch as seen from a point, measured on a sphere around the point, in steradians; the whole sky is 2π.", "daylight-factor");

  G("reverberation time|RT60|T60", "The time it takes for sound in a room to die away by 60 decibels (to a millionth of its energy) after the source stops; short for speech rooms, long for concert halls.", "reverberation-time");
  G("absorption coefficient|sound absorption coefficient", "The fraction of sound energy a surface absorbs instead of reflecting: about 0.02 for bare concrete, 0.6 or more for acoustic ceiling tile; it changes with frequency.", "reverberation-time");
  G("sabin|sabins", "The unit of sound absorption: one square metre (or, in US units, one square foot) of perfectly absorbing surface, like an open window.", "reverberation-time");
  G("Sabine formula|Sabine equation", "Wallace Sabine's rule (1898–1900) that a room's reverberation time is 0.161 times its volume divided by its total absorption (SI units).", "reverberation-time");
  G("Eyring formula|Eyring equation", "Carl Eyring's 1930 refinement of the Sabine formula that stays correct in highly absorbent rooms, using the logarithm of the share reflected at each hit.", "reverberation-time");
  G("mean free path", "The average distance a sound path travels between two hits on the room's surfaces, four times the volume divided by the surface area.", "reverberation-time");
  G("image source|image-source method|mirror-image source", "A reflection treated as sound coming straight from a mirror image of the source behind the wall; images of images give the higher-order reflections.", "reverberation-time");
  G("diffuse field|diffuse sound field", "A sound field in which sound arrives equally from all directions with the same energy everywhere, the assumption behind the Sabine and Eyring formulas.", "reverberation-time");
  G("decibel|dB", "A logarithmic unit for ratios of sound energy: every 10 dB is a factor of ten, so 60 dB is a factor of a million.", "sound-decibels");

  G("control layer|control layers", "One continuous layer of a building envelope that does one job: stopping rain, air, vapour or heat. Each must run unbroken around the whole building.", "control-layers");
  G("water-resistive barrier|rain control layer|WRB", "The membrane or board behind the cladding that stops water which gets past the cladding and leads it down and out.", "control-layers");
  G("air barrier|air control layer", "The continuous layer that stops air leaking through the envelope, and with it most of the heat and moisture that leaking air would carry.", "control-layers");
  G("rain screen|rainscreen", "A cladding held off the wall by a drained, vented cavity, so that wind pressure does not push water through its joints (G. K. Garden, 1963).", "control-layers");
  G("flashing|sill pan", "A formed strip or tray of metal or membrane that turns water out of a joint, for example under a window sill, and laps over the layer below it.", "control-layers");
  G("stack effect", "The pressure difference from warm indoor air being lighter than cold outdoor air: in winter it pushes air out at the top of a building and draws it in at the bottom.", "stack-effect");
  G("exfiltration|infiltration", "Air leaking out of (exfiltration) or into (infiltration) a building through gaps in its envelope, driven by wind, the stack effect or fans.", "control-layers");
  G("blower-door test|blower door", "An airtightness test in which a fan in a doorway pressurises or depressurises the building (often to 50 Pa) and measures how much air it leaks.", "control-layers");
  G("discharge coefficient", "A factor, about 0.6 for a sharp-edged hole, that says how much less air passes an opening than an ideal frictionless jet would.", "control-layers");

  G("air change rate|air changes per hour|ACH", "How many times per hour a volume of outdoor air equal to the room's volume passes through it: the fresh-air flow divided by the room volume.", "ventilation-co2");
  G("parts per million|ppm", "A concentration unit: one part in a million by volume. Outdoor air holds about 425 ppm of carbon dioxide.", "ventilation-co2");
  G("steady-state concentration|steady level", "The level a pollutant settles at when what the ventilation removes equals what the sources add: outdoor level plus production divided by fresh-air flow.", "ventilation-co2");
  G("time constant", "The time a first-order system takes to cover 63 % of the way to its new steady value; for a ventilated room it is the volume divided by the fresh-air flow.", "ventilation-co2");
  G("well-mixed room|well-mixed model", "The simplifying assumption that the air in a room is stirred so well that the concentration is the same everywhere.", "ventilation-co2");
  G("purge ventilation", "A short burst of very high ventilation, for example opening windows wide, to clear a room of stale air, smells or fumes quickly.", "ventilation-co2");
  G("carbon monoxide", "A poisonous, odourless gas made when fuel burns without enough air; it is the reason the air vents of boilers, fires and stoves must never be blocked.", "ventilation-co2");
  G("metabolic rate", "How fast the body uses energy, given in met: 1 met is a person resting quietly; sitting at a desk is about 1.2 met.", "ventilation-co2");

  G("means of escape|escape route|egress", "The protected path people use to leave a building in a fire, from any point to a place of safety outside or in a protected stair.", "egress");
  G("available safe escape time|ASET", "The time from ignition until smoke, heat or toxic gases make the escape routes untenable; it comes from fire and smoke modelling.", "egress");
  G("required safe escape time|RSET", "The time from ignition until the last person reaches safety: detection, alarm, pre-movement and movement added up. It must be clearly shorter than ASET.", "egress");
  G("pre-movement time", "The delay between hearing the alarm and starting to move towards an exit, spent recognising the danger and deciding what to do; often the longest part of an escape.", "egress");
  G("effective width", "The width of a door, corridor or stair that a crowd actually uses: the clear width minus a boundary layer (150 mm per side for doors) that people keep from walls and frames.", "egress");
  G("specific flow", "The number of people passing a door or corridor each second per metre of effective width; about 1.3 at most in the SFPE hydraulic model.", "egress");
  G("travel distance", "The walking distance from any point in a room or storey to the nearest exit; building codes limit it, for example 18 m (one direction) or 45 m (more than one) in English offices.", "egress");
  G("fire door", "A door that resists fire and smoke for a rated time, closes by itself and keeps escape routes and stairs usable; it must never be wedged open or locked.", "egress");

  G("critical path|critical path method|CPM", "The longest chain of dependent activities through a project network; it sets the shortest possible project duration, and any delay on it delays the finish.", "critical-path");
  G("total float|total slack", "How many days an activity can slip before the whole project finishes later: its latest start minus its earliest start.", "critical-path");
  G("free float|free slack", "How many days an activity can slip before it delays even the earliest start of the next activity.", "critical-path");
  G("forward pass", "The first sweep through a project network, from start to finish, that gives every activity its earliest start and earliest finish.", "critical-path");
  G("backward pass", "The second sweep, from the finish date back to the start, that gives every activity its latest finish and latest start.", "critical-path");
  G("Gantt chart", "A bar chart of a schedule: one bar per activity along a time axis, often with its float shown as a lighter bar behind it.", "critical-path");
  G("activity-on-node|precedence diagram", "A project network in which each activity is a box and the arrows between boxes show which must finish before the next can start.", "critical-path");
  G("PERT", "Program Evaluation and Review Technique (US Navy, 1958): a scheduling method like the critical path that treats durations as uncertain, with optimistic, likely and pessimistic estimates.", "critical-path");

  G("quantity take-off|take-off|quantity takeoff", "Measuring from the drawings how much of each element a building needs: square metres of wall, floor and roof, numbers of doors and so on.", "cost-estimation");
  G("unit rate", "The price of one unit of an element, such as one square metre of wall, including its labour, materials and plant.", "cost-estimation");
  G("elemental cost plan|cost plan", "A cost estimate split into the building's elements (substructure, frame, roof, external walls, services and so on), each with a quantity and a rate.", "cost-estimation");
  G("wall-to-floor ratio|wall to floor ratio", "The area of outside wall divided by the floor area: low for compact plans, high for long thin or small ones, and a strong driver of cost.", "cost-estimation");
  G("preliminaries", "The contractor's site costs that belong to no single element: site set-up, cranes, scaffolding, site management and welfare.", "cost-estimation");
  G("contingency|risk allowance", "A sum added to an estimate for costs that are expected but not yet known, because the design or the site is not fully known.", "cost-estimation");
  G("gross floor area|gross internal floor area|GIFA", "The total floor area of all storeys of a building, the usual base for comparing costs per square metre.", "cost-estimation");
  G("solar declination|declination", "The sun's angle north or south of the Earth's equator, from about +23.4° in late June to −23.4° in late December.", "sun-path");
  G("solar altitude|sun altitude", "The angle of the sun above the horizon.", "sun-path");
  G("solar azimuth|sun azimuth", "The compass direction of the sun, measured clockwise from north.", "sun-path");
  G("hour angle", "How far the Earth has turned since solar noon, 15° per hour: negative in the morning, positive in the afternoon.", "sun-path");
  G("solar noon|solar time", "Solar noon is the moment the sun is highest in the sky; local solar time counts the hours from it, so the sun is highest at 12:00.", "sun-path");
  G("sun-path diagram|sun path diagram", "A map of the sky flattened onto a disc, with the horizon as the outer ring and the zenith at the centre, showing the sun's track on chosen dates.", "sun-path");
  G("equation of time", "The difference between solar time and evenly running clock time, up to about a quarter of an hour, caused by the Earth's tilted, elliptical orbit.", "sun-path");
  G("embodied carbon", "The greenhouse gases released by making, transporting and building with a building's materials (and repairing and disposing of them), as opposed to those from running it.", "embodied-carbon");
  G("life-cycle assessment|LCA", "Counting the environmental effects of a product or building over all the stages of its life, from raw materials to disposal.", "embodied-carbon");
  G("carbon factor|embodied carbon factor", "The greenhouse gases caused by one kilogram (or one unit) of a material for a given life-cycle stage, in kg CO₂e per kg.", "embodied-carbon");
  G("CO2e|CO₂e|carbon dioxide equivalent", "A quantity of greenhouse gases expressed as the amount of carbon dioxide that would cause the same warming.", "embodied-carbon");
  G("environmental product declaration|EPD", "A manufacturer's verified statement of a product's environmental impacts, including its carbon factors by life-cycle module.", "embodied-carbon");
  G("operational carbon", "The greenhouse gases released by running a building: heating, cooling, lighting, appliances and water.", "embodied-carbon");
  G("GGBS|ground granulated blast-furnace slag", "A by-product of iron making, ground to a powder and used to replace part of the cement in concrete, lowering its carbon.", "embodied-carbon");
  G("cross-laminated timber|CLT", "Large panels of timber boards glued in layers at right angles, used for floors and walls.", "engineered-timber");
  G("glulam|glued laminated timber", "Timber beams and columns made of many boards glued together along the grain.", "engineered-timber");
  G("golden section|golden ratio|golden mean", "The ratio φ ≈ 1.618 in which the whole is to the larger part as the larger part is to the smaller.", "proportion");
  G("extreme and mean ratio", "Euclid's name for the division of a line in the golden section.", "proportion");
  G("regulating lines|regulating line|tracés régulateurs", "Diagonals drawn over a façade or plan to check that its rectangles share shapes: parallel or perpendicular diagonals mean similar rectangles.", "proportion");
  G("reciprocal rectangle", "The rectangle of the same shape as a given one, turned through 90°, cut off by a line from a corner at right angles to the diagonal.", "proportion");
  G("proportioning system", "A set of ratios used to size the parts of a building in relation to each other and to the whole.", "proportion");
  G("bubble diagram", "An early design sketch in which each space is a circle of its size and lines show which spaces should be near each other.", "programme-adjacency");
  G("architectural programme", "The client's list of the spaces a building needs, with their sizes, uses and relationships.", "programme-adjacency");
  G("adjacency matrix|relationship chart", "A table rating how close each pair of spaces should be, for example with the letters A, E, I, O, U and X.", "programme-adjacency");
  G("force-directed layout|force-directed placement", "Arranging a diagram by treating links as springs and pushing unrelated items apart, until the system settles.", "programme-adjacency");
  G("weighted travel distance", "The sum over pairs of spaces of their distance times how important it is that they are close.", "programme-adjacency");

  G("design brief", "The client's list of the spaces a building needs, with their sizes, uses and relationships; also called the programme.", "programme-adjacency");

  G("flying buttress|flying buttresses", "A slanting stone strut, usually on an arch, that leaps over a church's aisle roof and carries the outward push of the high vault to a heavy buttress pier standing outside.", "gothic-structure");
  G("pinnacle|pinnacles", "A pointed stone turret on top of a buttress pier; besides its decoration, its weight helps steer the thrust of the flyer down into the pier.", "gothic-structure");
  G("pointed arch|equilateral arch", "An arch made of two arcs meeting at a point at the crown; taller than a semicircle of the same span, so it pushes outwards less.", "gothic-structure");
  G("rib vault|ribbed vault", "A stone vault built on a frame of arched ribs that cross each bay, with thin panels (webs) filling the spaces between them.", "gothic-structure");
  G("nave", "The main, central space of a church, usually taller than the aisles on either side.", "gothic-structure");
  G("middle third|kern", "The central third of a base or joint: if the resultant of the forces passes through it, the whole joint stays in compression and no crack opens.", "toppling-sliding");
  G("floor area ratio|FAR|plot ratio|floor space index|FSI", "The total gross floor area of all storeys of the buildings on a plot divided by the area of the plot.", "density-far");
  G("ground space index|GSI|site coverage", "The share of a plot covered by buildings: their footprint divided by the plot area.", "density-far");
  G("open space ratio|OSR", "The unbuilt ground on a plot per square metre of floor area; the same floor area ratio can leave very different amounts.", "density-far");
  G("dwellings per hectare|dwelling density", "The number of homes on 10 000 m² of land; it depends on the floor area ratio and on how large the homes are.", "density-far");
  G("perimeter block", "A block of buildings set along the edges of a plot or street block, enclosing a courtyard or garden in the middle.", "density-far");
  G("water–cement ratio|water-cement ratio|w/c ratio", "The mass of water in a concrete mix divided by the mass of cement; the lower it is, the fewer pores the hardened paste has and the stronger it is.", "concrete");
  G("cement hydration|hydration of cement", "The chemical reaction of cement with water that turns the paste into a solid of crystals and gel; it needs water and runs faster when warm.", "concrete");
  G("Portland cement", "The common grey cement, made by burning limestone and clay to clinker in a kiln and grinding it with a little gypsum; patented by Joseph Aspdin in 1824.", "concrete");
  G("curing|cured", "Keeping fresh concrete moist and warm enough for the first days and weeks so that the cement can go on reacting and gain strength.", "concrete");
  G("capillary pores|capillary porosity", "The fine pores left in hardened cement paste where mixing water was not filled by hydration products; they weaken the paste and let water and salts in.", "concrete");
  G("Abrams' law|Abrams's law", "Duff Abrams' rule of 1918: for a given set of materials, concrete strength falls by the same factor for every step increase in the water–cement ratio.", "concrete");
  G("equivalent age|temperature-adjusted age", "The age a concrete would need at 20 °C to mature as much as it has at its real curing temperatures.", "concrete");
  G("degree of hydration", "The fraction of the cement in a paste that has already reacted with water, from 0 when mixed to near 1 when fully hydrated.", "concrete");
  G("austenite", "The form of iron that is stable at red heat (face-centred cubic); it can dissolve up to about 2 % carbon.", "steel");
  G("ferrite", "The form of iron that is stable at room temperature (body-centred cubic); soft and ductile, it can hold almost no carbon.", "steel");
  G("pearlite", "A microstructure of thin alternating plates of ferrite and cementite that forms when austenite with 0.76 % carbon cools slowly through 727 °C.", "steel");
  G("cementite|iron carbide", "Fe₃C, a hard and brittle compound of iron and carbon containing 6.7 % carbon by mass.", "steel");
  G("martensite", "A very hard, brittle form of steel made by quenching austenite so fast that the carbon is trapped in the iron lattice; it is tempered before use.", "steel");
  G("lever rule", "The rule that gives the shares of two phases in a mixture from the phase diagram: like a seesaw, the closer the overall composition lies to one phase, the more of that phase there is.", "steel");
  G("eutectoid", "The composition and temperature (0.76 % carbon, 727 °C in steel) at which one solid phase turns directly into two others on cooling.", "steel");
  G("carbon equivalent|CEV", "A single number that combines carbon with the alloying elements that act like it, used to judge how easily a steel can be welded without cracking.", "steel");
  G("iron–carbon diagram|iron-carbon diagram|iron–iron carbide diagram", "The phase diagram of iron and carbon, showing which phases of steel and cast iron are stable at each carbon content and temperature.", "steel");
  G("annealing", "Heating steel and cooling it slowly in the furnace, which gives soft, coarse pearlite and a ductile steel.", "steel");
  G("normalising|normalised|normalizing|normalized", "Heating steel and letting it cool in still air, which gives finer pearlite and a somewhat stronger steel than annealing.", "steel");
  G("tempering", "Reheating quenched steel to a moderate temperature to trade some of martensite's hardness for toughness.", "steel");
  G("reliability index|safety index", "How many standard deviations the mean safety margin (resistance minus load) lies above zero; a larger value means an exponentially smaller chance of failure.", "load-combinations");
  G("probability of failure|failure probability", "The chance that the load effect on a member exceeds its resistance during the reference period, for example 50 years.", "load-combinations");
  G("coefficient of variation|CoV", "The standard deviation of a quantity divided by its mean: a measure of its relative scatter.", "load-combinations");
  G("design load|design resistance", "A characteristic load multiplied by its partial factor, or a characteristic strength divided by its partial factor, as used in a design check.", "load-combinations");
  G("load combination|combination of actions", "A rule for adding loads that may act together in a design check, each multiplied by its own partial and combination factors.", "load-combinations");
  G("limit state|limit state design", "A condition beyond which a structure no longer does its job (collapse, or too much deflection or cracking); limit state design checks each one with partial factors.", "load-combinations");
  G("design point", "In reliability analysis, the most likely combination of load and resistance at which failure occurs.", "load-combinations");
  G("allowable stress design|working stress design", "The older design method that keeps stresses under working loads below the strength divided by one overall factor of safety.", "load-combinations");

  G("resultant|resultant force", "The single force that has the same effect as several forces acting together: their arrows added head to tail.", "forces-moments");
  G("triangle of forces|force triangle", "Three forces holding a point in balance, drawn head to tail to scale: they close a triangle, whose sides give the unknown sizes.", "forces-moments");
  G("parallelogram of forces", "Two forces at a point act like one force along the diagonal of the parallelogram they span (Stevin, Newton, Varignon).", "forces-moments");
  G("Varignon's theorem", "The moment of a resultant about any point equals the sum of the moments of the forces it replaces (Varignon, 1687).", "forces-moments");
  G("force component|components of a force", "One of the two parts, usually horizontal and vertical, that a force is split into; together they have the same effect as the force.", "forces-moments");

  G("fixed support|fixed end|encastré support", "A support that stops a member sliding in both directions and turning: it gives two reaction forces and a reaction moment, like a cantilever built into a wall.", "supports-determinacy");
  G("degree of indeterminacy|redundant restraint|degree of static indeterminacy", "How many more unknown forces a structure has than equilibrium equations; each one is a spare restraint that can only be found with the members' stiffness.", "supports-determinacy");
  G("internal hinge|internal pin", "A joint inside a structure that passes forces between two pieces but no moment, so each piece can turn relative to the other.", "supports-determinacy");
  G("geometric instability|geometrically unstable", "A structure that can move although it has enough reactions by count, because they are badly arranged: all parallel, or all passing through one point.", "supports-determinacy");

  G("eccentricity|eccentric load", "How far a force, or the resultant of several, acts from the centre of a base or cross-section; it adds a moment that tilts the pressure or stress.", "toppling-sliding");
  G("coefficient of friction|friction coefficient", "The ratio of the largest sideways force two surfaces can transmit to the force pressing them together, often 0.5 to 0.7 for masonry or concrete on a rough base.", "toppling-sliding");
  G("restoring moment|stabilising moment|stabilizing moment", "The moment of a body's own weight about the edge it could tip over, which resists overturning.", "toppling-sliding");

  G("graphic statics", "Solving the forces in a structure by drawing them to scale (force polygons and funicular polygons) instead of by calculation; founded as a method by Karl Culmann in 1866.", "graphic-statics");
  G("Bow's notation", "Lettering the spaces between the lines of action of the forces, so that each force is named by the two spaces it separates (ab, bc …) and appears as the line ab in the force diagram (R. H. Bow, 1873).", "graphic-statics");
  G("pole point|pole distance", "In graphic statics, the freely chosen point from which rays are drawn to the load line; its horizontal distance from the load line is the horizontal force H in the funicular polygon.", "graphic-statics");
  G("closing line|closing string", "The line joining the two ends of a funicular polygon; drawn through the pole it splits the load line into the two support reactions.", "graphic-statics");
  G("load line", "In a force polygon, the loads drawn end to end to scale, in the order they act along the structure.", "graphic-statics");
  G("reciprocal figures|reciprocal diagram", "A truss and its force diagram drawn so that every bar in one is parallel to a line in the other (Maxwell, 1864; Cremona, 1872).", "graphic-statics");

  G("unit weight|specific weight", "Weight per cubic metre of a material (kN/m³): density times gravity, about 25 kN/m³ for reinforced concrete and 4.2 kN/m³ for C24 softwood.", "dead-loads");
  G("self-weight|self weight", "The weight of a structural member itself, part of the dead load: unit weight times volume.", "dead-loads");
  G("screed|floor screed", "A layer of cement or anhydrite mortar laid on a slab to give a level surface for the finish, typically 40 to 75 mm thick and about 20 to 22 kN/m³.", "dead-loads");
  G("superimposed dead load|SDL", "The permanent load added on top of the structure itself: screeds, finishes, ceilings, fixed services and permanent partitions.", "dead-loads");

  G("sustained load|sustained live load", "The part of the live load that is normally present for long periods (furniture, equipment, the usual occupants), much smaller than the code value.", "live-loads");
  G("category of use|categories of use|use category", "The class a floor is put into by its use (homes, offices, assembly, shops, storage); each category has its own code value for the live load.", "live-loads");
  G("movable partition|partition allowance", "A light wall that can be moved during the building's life; codes add a uniform allowance to the live load for it instead of tracing each wall.", "live-loads");
  G("crowd density", "The number of people per square metre; at about 5 per m² and above, a standing crowd becomes dangerously dense.", "live-loads");

  G("snow load|ground snow load|characteristic snow load", "The weight of snow per square metre, read for the site from a national map (on the ground) and multiplied by shape and exposure factors for a roof.", "snow-loads");
  G("snow drift|drift load|drift wedge", "A wedge of snow piled by the wind in a sheltered place, such as against a roof step or a parapet, where the load can be several times the average.", "snow-loads");
  G("shape coefficient|snow load shape coefficient", "The code factor that turns ground snow into roof snow for a given roof form: 0.8 for a roof up to 30°, less for steeper ones, more in drifts.", "snow-loads");

  G("velocity pressure|dynamic pressure", "The pressure moving air can exert on a surface that stops it, half the air density times the wind speed squared: 1.0 kPa at 40 m/s.", "lateral-loads-intro");
  G("pressure coefficient|external pressure coefficient", "The code factor that turns the wind's velocity pressure into the push or suction on one face of a building, for example +0.8 windward and −0.5 leeward.", "lateral-loads-intro");
  G("seismic coefficient", "The design sideways earthquake force as a fraction of a building's weight, from the site's hazard, the building's period and its ductility.", "lateral-loads-intro");
  G("equivalent lateral force method|equivalent static method|lateral force method", "A code method that replaces earthquake shaking by static sideways forces at each floor, sharing the base shear out by mass times height.", "lateral-loads-intro");
  G("lateral load|sideways load", "A load that pushes a building sideways, mainly wind and earthquake (also earth and water pressure on walls).", "lateral-loads-intro");

  G("coefficient of thermal expansion|thermal expansion coefficient|thermal expansion", "How much a material grows per metre for each degree it warms: about 12 µm per metre per kelvin for steel, 23 for aluminium, 70 for uPVC.", "thermal-movement");
  G("movement joint|expansion joint|control joint", "A deliberate gap through a wall, slab or façade, filled with something soft, that lets the pieces on either side grow and shrink without cracking.", "thermal-movement");
  G("thermal stress|restraint stress", "The stress in a part that is prevented from growing or shrinking with temperature: Young's modulus times the strain it was denied.", "thermal-movement");
  G("movement capability", "How far a sealant joint may stretch or squeeze as a share of its width without tearing, commonly ±25 %.", "thermal-movement");

  G("Hankinson's formula|Hankinson formula", "An empirical rule for the strength of wood loaded at an angle to its grain, blending the strengths along and across the grain.", "timber");
  G("moisture content", "The weight of water in wood as a percentage of the weight of the oven-dry wood; about 8 to 12 % indoors, 30 % or more when green.", "timber");
  G("fibre saturation point|fiber saturation point", "The moisture content, about 30 %, below which water starts leaving the cell walls of wood, so that it begins to shrink and gain strength.", "timber");
  G("equilibrium moisture content", "The moisture content that wood settles at in a given air temperature and humidity, about 8 to 12 % in a heated building.", "timber");
  G("flat-sawn|plain-sawn|flatsawn", "A board cut so that the growth rings run roughly along its wide face; it shrinks most in width and tends to cup.", "timber");
  G("quarter-sawn|quartersawn", "A board cut so that the growth rings run through its thickness; it shrinks less in width and stays flatter.", "timber");
  G("service class", "The Eurocode 5 class of the moisture conditions a timber structure lives in, from heated interiors (1) to exposed outdoors (3); wetter classes get lower strength.", "timber");
  G("tangential shrinkage|radial shrinkage", "The shrinkage of wood around the growth rings (tangential, the largest, about 7 to 8 % from green to oven-dry) and across them (radial, about half that).", "timber");
  G("clear wood", "Small, straight-grained pieces of wood without knots or other defects, used to measure the basic properties of a species.", "timber");

  G("laminated veneer lumber|LVL", "An engineered timber product glued from thin peeled veneers, a few millimetres thick, with the grain of all layers running the same way; used for beams, headers and columns.", "engineered-timber");
  G("lamination|laminations", "One of the thin boards (or veneers) glued together to make an engineered timber member such as glulam or CLT.", "engineered-timber");
  G("finger joint|finger-jointed", "A glued end-to-end joint of interlocking wedge-shaped fingers, used to join short boards into long laminations.", "engineered-timber");
  G("strength class", "A label such as C24 or GL28h that a graded timber product is assigned to; its number is the characteristic bending strength in MPa.", "engineered-timber");

  G("carbonation coefficient", "The constant K in the carbonation law x = K√t: how many millimetres the carbonation front advances in a year, then slower; small for dense concrete.", "durability");
  G("initiation period|initiation time", "In durability design, the years an attack (carbon dioxide, chloride) needs to travel through the concrete cover before the steel starts to corrode.", "durability");
  G("passive film|passivation|passive layer", "A very thin oxide layer that forms on steel in alkaline concrete and stops it from rusting; carbonation or chlorides destroy it.", "durability");
  G("phenolphthalein", "An indicator sprayed on freshly broken concrete: it turns uncarbonated, alkaline concrete pink and leaves carbonated concrete colourless.", "durability");
  G("exposure class", "A code category for the environment of a concrete member (such as XC1 dry, XC4 wet and dry, XD de-icing salt, XS sea water) that sets its minimum cover and concrete quality.", "durability");
  G("spalling|spall", "Pieces of concrete breaking off the surface, for example when rusting bars push the cover off or in a fire.", "durability");
  G("chloride ingress|chloride attack", "Salt from de-icing or sea water working its way into concrete; at the steel it breaks down the passive film and causes deep pitting corrosion.", "durability");
  G("corrosion rate|corrosion current density", "How fast steel is lost by corrosion, often given as a current density in µA/cm²; 1 µA/cm² removes about 11.6 µm of iron a year.", "durability");

  G("span-to-depth ratio|span/depth ratio", "The span of a beam or truss divided by its depth; designers use rules of thumb for it (for steel roof trusses about 10 to 15) to choose a depth before calculating.", "truss-forms");
  G("web member|web members", "The diagonals and verticals of a truss, between the top and bottom chords; they carry the shear.", "truss-forms");
  G("strut|struts", "A member that is squeezed (in compression); unlike a tie, it must be stiff enough not to buckle.", "truss-forms");

  G("disproportionate collapse", "A collapse far larger than the event that caused it, such as a whole corner of a tower falling after one wall panel is lost; codes require buildings to be designed against it.", "robustness");
  G("robustness|robust structure", "The ability of a structure to survive local damage, such as the loss of one column, without collapsing out of proportion to the cause.", "robustness");
  G("alternative load path|alternate load path", "A second route by which load can reach the ground when a member is lost, for example through continuous beams, ties or a transfer structure.", "robustness");
  G("catenary action", "A floor or beam that has lost a support carrying load by hanging in tension between its neighbours, like a cable, once it sags far enough; it needs strong ties and anchorage.", "robustness");
  G("key element", "A member whose loss cannot be bridged, so it is designed to resist an accidental pressure (34 kN/m² recommended in EN 1991-1-7) instead.", "robustness");
  G("consequence class", "A category in the Eurocodes (1, 2a, 2b, 3) for how serious a building's failure would be, based on its use, size and occupancy; it sets the robustness measures required.", "robustness");
  G("horizontal ties|vertical ties|tie force", "Steel or reinforcement running continuously through floors (horizontal) or columns (vertical) that holds a building together so loads can be redistributed when a member is lost.", "robustness");
  G("plastic hinge|plastic moment", "A section of a steel or reinforced beam that has yielded through its depth and rotates at a constant moment, the plastic moment; enough hinges turn the beam into a mechanism.", "robustness");

  G("linear thermal transmittance|psi-value|psi value", "The extra heat loss of a junction (a balcony, a slab edge, a window reveal) per metre of its length and per kelvin, on top of the losses of the plain elements; in W/(m·K).", "thermal-bridges");
  G("temperature factor|fRsi", "Where the coldest inner surface temperature lies between outside (0) and inside (1) air temperature; dwellings should reach at least 0.75 to avoid mould.", "thermal-bridges");
  G("thermal break|thermal-break element", "An insulating piece placed where a structural element must cross the insulation, for example a block with stainless steel bars that carries a balcony across the insulation layer.", "thermal-bridges");

  G("total stress|total vertical stress", "The whole vertical pressure at a depth in the ground: the weight of all the soil, water and load above each square metre, before splitting it between grains and pore water.", "effective-stress");
  G("buoyant unit weight|submerged unit weight", "The unit weight of a saturated soil minus that of water, about 10 kN/m³: what each metre of soil below the water table adds to the effective stress.", "effective-stress");
  G("hydraulic gradient|critical hydraulic gradient", "The head of water lost per metre of flow through soil; when water flows upward at a gradient of about one, it cancels the grains' buoyant weight and sand turns quick.", "effective-stress");
  G("quicksand|quick condition|boiling sand", "Sand through which water flows upward hard enough to make the effective stress zero, so the grains float apart and the sand has no strength.", "effective-stress");
  G("liquefaction|soil liquefaction", "The loss of strength of loose saturated sand in an earthquake: shaking raises the pore water pressure until the effective stress is nearly zero and the sand flows like a liquid.", "effective-stress");
  G("Mohr–Coulomb|Mohr-Coulomb criterion", "The rule that a soil's shear strength is a cohesion plus the effective stress times the tangent of its friction angle.", "effective-stress");
  G("artesian pressure|artesian head", "Groundwater pressure in a confined layer that is higher than the water table above it would give, so the water pushes upward.", "effective-stress");

  G("resonance|resonant", "The large build-up of vibration when a structure is pushed repeatedly at, or near, its own natural period, so every push adds energy to the motion.", "resonance-damping");
  G("dynamic amplification factor|dynamic amplification", "How many times larger the steady sway under a rhythmic force is than the sway the same force would cause if applied slowly and held.", "resonance-damping");
  G("frequency ratio", "The forcing frequency divided by the natural frequency (equal to the natural period divided by the forcing period); resonance is at a ratio of one.", "resonance-damping");
  G("forcing period|forcing frequency", "The period (or its inverse, the frequency) of a repeated push on a structure, such as gusts, footsteps, machines or ground shaking.", "resonance-damping");
  G("tuned mass damper|TMD", "A heavy mass on springs and dampers near the top of a tall building or a bridge, tuned to swing against the structure's motion and soak up its energy.", "resonance-damping");
  G("aeroelastic flutter", "A self-feeding vibration in which a structure's own motion changes the wind forces on it so that they push it further; it destroyed the Tacoma Narrows bridge in 1940.", "resonance-damping");

  G("vertical irregularity|structural irregularity", "A design-code term for an abrupt change up the height of a building, such as a soft or weak storey or a sudden change of mass, that brings extra seismic design requirements.", "soft-storey");
  G("eigenvalue problem|eigenproblem", "The matrix equation whose solutions are a structure's natural modes: each mode shape with its own natural frequency.", "soft-storey");
  G("infill wall|masonry infill", "A wall of brick or block built inside a structural frame as a partition or facade; though not designed to carry load, it stiffens the frame and can create a soft storey where it is left out.", "soft-storey");

  G("neutral plane|neutral pressure plane|neutral pressure level", "The height in a building at which the inside and outside air pressures are equal, so air neither leaks in nor out; the stack effect pushes air in below it and out above it.", "stack-effect");
  G("reverse stack effect", "The summer stack effect in a cooled building: the inside air is heavier than the outside air, so air enters at the top and leaves at the bottom.", "stack-effect");
  G("door opening force", "The force needed at the handle to open a door, from its closer plus any air pressure difference across it; codes limit it so that people can escape through exit doors.", "stack-effect");

  G("sound pressure level|SPL", "The loudness of sound at a point in decibels: 20 times the logarithm of the sound pressure divided by 20 µPa, about the faintest tone a young ear can hear.", "sound-decibels");
  G("A-weighting|A-weighted", "A standard filter in sound level meters that turns down low (and very high) frequencies the way the ear does; levels measured with it are given in dB(A).", "sound-decibels");
  G("inverse square law", "The rule that the intensity of sound (or light) from a small source falls with the square of the distance, because the same energy spreads over a sphere of area 4πr²: −6 dB per doubling of distance.", "sound-decibels");
  G("sound power level", "The total acoustic power a source radiates, in decibels relative to 1 picowatt; unlike the sound pressure level, it does not depend on where you listen.", "sound-decibels");
  G("equal-loudness contour|equal-loudness curve", "A curve of the sound levels at which tones of different frequency sound equally loud, first measured by Fletcher and Munson in 1933.", "sound-decibels");
  G("free field", "Open space with no reflecting surfaces, where sound from a source simply spreads outwards and the level falls by 6 dB per doubling of distance.", "sound-decibels");

  window.GLOSSARY = out;
})();
