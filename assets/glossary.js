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
  G("dead load|permanent load|permanent action", "The weight that is always there: the structure itself, floor screeds, finishes, ceilings and fixed services, usually given in kN/m².", "load-paths");
  G("live load|imposed load|variable load", "Load that comes and goes, such as people, furniture and stored goods; codes give it as a uniform pressure for each type of use.", "load-paths");
  G("footing|pad footing|spread footing", "The widened base of a column or wall that spreads its force over enough ground for the soil to carry it safely.", "load-paths");
  G("progressive collapse", "A chain reaction in which the failure of one member overloads its neighbours, which fail in turn, so a local failure brings down a large part of a building.", "load-paths");
  G("support reaction|reaction force", "The force a support exerts back on a structure to hold it in place; it is found from the equilibrium of the structure.", "equilibrium");
  G("free-body diagram|free body diagram", "A sketch of one piece of a structure cut free from everything it touches, with all the forces acting on it drawn in, used to apply the equilibrium equations.", "equilibrium");
  G("static equilibrium", "The state of a body at rest: all forces on it add up to zero and all their turning effects (moments) about any point add up to zero.", "equilibrium");
  G("lever arm|moment arm", "The perpendicular distance from a point to the line of a force; the force times the lever arm is the force's moment (turning effect) about that point.", "equilibrium");
  G("pinned support|pin support", "A support that stops a structure from moving in any direction but lets it rotate, so it provides a vertical and a horizontal reaction.", "equilibrium");
  G("roller support", "A support that stops movement only at right angles to its surface and lets the structure slide and rotate, so it provides a single reaction.", "equilibrium");
  G("statically indeterminate|statically determinate", "A structure is statically determinate when equilibrium alone gives all its support and member forces; if it has more unknowns than equations it is indeterminate and the stiffness of its members also matters.", "equilibrium");
  G("cantilever", "A beam or slab supported at one end only, like a balcony or a diving board; the support must resist both the load and its turning effect.", "equilibrium");
  G("tributary area", "The patch of floor nearest to a beam or column, reaching halfway to its neighbours, whose load that member collects.", "tributary-load-takedown");
  G("load takedown", "Adding up the loads on a column or wall floor by floor, from the roof down to the foundation, to find the force at every level.", "tributary-load-takedown");
  G("live load reduction|live-load reduction", "A code rule that lets members supporting large areas be designed for less than the full live load, because not every part of every floor is fully loaded at the same time.", "tributary-load-takedown");
  G("partial safety factor|partial factor|load factor", "A code coefficient that multiplies loads up (for example 1.35 for dead and 1.5 for live load in Eurocode) or divides strengths down, to cover uncertainty in design.", "tributary-load-takedown");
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

  window.GLOSSARY = out;
})();
