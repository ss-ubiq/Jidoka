/**
 * Second set of guide pages, one per product type that the JIDOKA catalogues contain but
 * no guide covered. Same content rules as data/keywords.ts: general engineering knowledge,
 * and any size, module or material listed as available is read from data/catalogueItems.json.
 */
import type { KeywordPage } from "./keywords";

const quoteFaq = (thing: string, details: string) => ({
  q: `How do I get a price for ${thing} in India?`,
  a: `Send ${details} through the Request a Quote form, or call or WhatsApp us. A part number, photo or drawing is enough to start. JIDOKA supplies across India and replies with a quotation.`,
});

export const cataloguePages: KeywordPage[] = [
  {
    slug: "gears",
    term: "Gears",
    searchTitle: "Gear – Spur, Bevel, Helical & Rack Gears",
    metaDescription:
      "Gears for machines and automation: spur gears module 0.5 to 3, bevel gears, helical gears and gear racks in steel and stainless steel. Get a price from JIDOKA, India.",
    keywords: ["gear", "gears", "gear price", "gear supplier", "steel gear", "machine gear", "types of gears", "pinion"],
    intro:
      "Gears pass rotation and torque from one shaft to another through meshing teeth. The right type depends on how the shafts sit, how much torque they carry and how quiet the drive must be.",
    whatIs:
      "A gear is a toothed wheel that meshes with another gear or a rack. The ratio between the tooth counts sets the change in speed and torque. Two gears only mesh if they share the same module (tooth size) and pressure angle, so those are the first two things to check when replacing one.",
    types: [
      { name: "Spur gears", desc: "Straight teeth, parallel shafts. The simplest and most common type; catalogue modules 0.5, 1, 1.5, 2, 2.5 and 3." },
      { name: "Bevel gears", desc: "Cone-shaped gears that turn the drive through an angle, usually 90 degrees." },
      { name: "Helical gears", desc: "Angled teeth engage gradually, so they run quieter and carry more load than spur gears of the same size." },
      { name: "Gear racks", desc: "A straight bar with teeth. With a pinion it turns rotation into straight-line movement." },
    ],
    materials: "Carbon steel S45C for general use, stainless steel SUS304 where corrosion matters, and alloy steel SCM440 for ground helical gears.",
    selection: [
      "Shaft layout: parallel shafts use spur or helical gears; crossing shafts use bevel gears.",
      "Module and pressure angle: must match the mating gear. The catalogue gears use 20 degrees.",
      "Number of teeth: sets the ratio and the diameter. Pitch diameter = module × teeth.",
      "Bore, keyway and set-screw holes to suit your shaft.",
      "Material and hardness for the load, speed and environment.",
    ],
    faqs: [
      { q: "How do I find the module of a gear?", a: "Measure the outside diameter in millimetres and divide it by the number of teeth plus two. A standard spur gear of 44 mm outside diameter with 20 teeth is module 2." },
      { q: "Can gears of different modules run together?", a: "No. Both gears must have the same module and pressure angle, otherwise the teeth will not mesh and will wear or break quickly." },
      quoteFaq("gears", "the module, number of teeth, bore, material and quantity"),
    ],
    familyId: "power-transmission",
    related: ["spur-gears", "gear-racks", "bevel-and-helical-gears"],
  },
  {
    slug: "spur-gears",
    term: "Spur Gears",
    searchTitle: "Spur Gear – Module 0.5, 1, 1.5, 2, 2.5 & 3",
    metaDescription:
      "Spur gears in module 0.5, 1, 1.5, 2, 2.5 and 3, 20° pressure angle, S45C steel and SUS304 stainless, plain bore, tapped or keyway. Get a price from JIDOKA, India.",
    keywords: ["spur gear", "spur gears", "module 1 gear", "module 2 gear", "pinion gear", "steel spur gear", "stainless steel gear", "small gear"],
    intro: "Spur gears have straight teeth and connect parallel shafts. They are efficient, easy to fit and the usual first choice for machine drives.",
    whatIs:
      "A spur gear has teeth cut parallel to its shaft. Because the teeth meet along their full width at once, the gear creates no side thrust, which keeps the bearings simple. The trade-off is more noise at high speed than a helical gear.",
    types: [
      { name: "Straight bore", desc: "Plain hole, for your own fixing method or further machining." },
      { name: "Straight bore with tapped hole", desc: "A set screw locks the gear to the shaft for light loads." },
      { name: "Keyway with tapped hole", desc: "A key carries the torque and a set screw holds the position. Offered from module 1 to 3." },
    ],
    materials: "S45C carbon steel, with stainless steel SUS304 available in every catalogue module except 2.5.",
    selection: [
      "Module: small modules for light, compact drives; larger modules for more torque.",
      "Number of teeth for the ratio and centre distance.",
      "Bore size and fixing: set screw or keyway.",
      "Hardened teeth for higher load and longer life.",
    ],
    faqs: [
      { q: "What is the centre distance between two spur gears?", a: "Add the two tooth counts, multiply by the module and divide by two. A 20-tooth and a 40-tooth gear in module 1.5 sit 45 mm apart." },
      { q: "Which module should I choose?", a: "If you are replacing a gear, match its module exactly. For a new design, start from the torque and choose the smallest module whose teeth are strong enough, or ask our engineers." },
      quoteFaq("spur gears", "the module, number of teeth, face width, bore and quantity"),
    ],
    familyId: "power-transmission",
    related: ["gears", "gear-racks", "bevel-and-helical-gears"],
  },
  {
    slug: "gear-racks",
    term: "Gear Racks",
    searchTitle: "Gear Rack – Rack and Pinion, Module 1 to 3",
    metaDescription:
      "Gear racks in module 1, 1.5, 2, 2.5 and 3 with fixed or custom length and mounting holes, plus ground helical racks. Rack and pinion quotes from JIDOKA, India.",
    keywords: ["gear rack", "rack gear", "rack and pinion", "rack and pinion gear", "module 2 rack", "helical rack", "cnc rack"],
    intro: "A gear rack and its pinion turn rotation into straight-line movement. They suit long travel, where a screw would be slow or would sag.",
    whatIs:
      "A gear rack is a straight bar with teeth along one face. A pinion rolling along it moves the carriage or the rack. Racks can be joined end to end, so travel length is limited only by the machine.",
    types: [
      { name: "Straight rack, standard length", desc: "Fixed length and hole positions for quick selection." },
      { name: "Straight rack, custom length", desc: "Length made to your dimension." },
      { name: "Straight rack, custom holes", desc: "You choose the number of mounting holes." },
      { name: "Helical rack", desc: "Milled or ground angled teeth for smoother, quieter axes." },
    ],
    materials: "S45C carbon steel.",
    selection: [
      "Module and pressure angle must match the pinion.",
      "Travel length, and whether racks need joining.",
      "Straight teeth for simple drives; helical for smoother, faster axes.",
      "Mounting hole size and spacing on your machine.",
    ],
    faqs: [
      { q: "How far does a rack move per pinion turn?", a: "Pi × module × number of pinion teeth. A module 2 pinion with 20 teeth moves the rack about 125.7 mm per turn." },
      { q: "Can I get the rack and pinion together?", a: "Yes. Send the travel, load and speed, or the part numbers you use now, and we quote a matching rack and pinion." },
      quoteFaq("gear racks", "the module, length, hole pattern and quantity"),
    ],
    familyId: "power-transmission",
    related: ["gears", "spur-gears", "linear-guide-rails"],
  },
  {
    slug: "bevel-and-helical-gears",
    term: "Bevel & Helical Gears",
    searchTitle: "Bevel Gear & Helical Gear – Types, Modules",
    metaDescription:
      "Straight bevel gears in module 1, 1.5 and 2 for right-angle drives, and ground helical gears for quiet, high-load drives. Get a price from JIDOKA, India.",
    keywords: ["bevel gear", "helical gear", "straight bevel gear", "right angle gear", "ground helical gear", "90 degree gear"],
    intro: "Bevel gears turn a drive through a corner. Helical gears make a straight drive smoother and quieter.",
    whatIs:
      "Bevel gears are cone-shaped so that two shafts can meet at an angle. Helical gears have teeth cut at an angle to the shaft, so several teeth share the load at once. That lowers noise, but creates side thrust that the bearings must hold.",
    types: [
      { name: "Straight bevel gears", desc: "Straight teeth on a cone, for right-angle drives at moderate speed. Modules 1, 1.5 and 2." },
      { name: "Ground helical gears", desc: "Teeth finished by grinding for accuracy and low noise, used with a matching helical rack." },
    ],
    materials: "S45C carbon steel for bevel gears; SCM440 alloy steel for ground helical gears.",
    selection: [
      "Shaft angle and ratio for bevel gears. Order them as a matched pair.",
      "Module and helix direction for helical gears: the mating part must match.",
      "Bearings that can carry the side thrust.",
      "Bore and keyway to suit your shafts.",
    ],
    faqs: [
      { q: "What is the difference between a bevel gear and a mitre gear?", a: "A mitre gear is a bevel gear pair with equal tooth counts, so it changes direction by 90 degrees without changing speed." },
      { q: "Are helical gears better than spur gears?", a: "They are quieter and carry more load for the same size, but cost more and push the shaft sideways. Spur gears are simpler for low-speed drives." },
      quoteFaq("bevel or helical gears", "the module, tooth counts, bore sizes and quantity"),
    ],
    familyId: "power-transmission",
    related: ["gears", "spur-gears", "gear-racks"],
  },
  {
    slug: "timing-pulleys",
    term: "Timing Pulleys",
    searchTitle: "Timing Pulley – MXL, XL, L, H, T5, T10, S5M, S8M",
    metaDescription:
      "Timing pulleys in MXL, XL, L, H, T5, T10, S2M, S3M, S5M and S8M, in aluminium or steel, with keyless and idler types. Get a price from JIDOKA, India.",
    keywords: ["timing pulley", "timing pulleys", "belt pulley", "pulley", "toothed pulley", "T5 pulley", "S5M pulley", "XL pulley", "idler pulley", "timing belt pulley"],
    intro: "A timing pulley has teeth that lock into a timing belt, so the drive cannot slip and the shafts stay in step.",
    whatIs:
      "Timing pulleys, also called synchronous or toothed pulleys, carry a toothed belt between shafts. The pulley and belt must share the same profile and pitch: an S5M belt needs an S5M pulley, even though a T5 pulley has the same 5 mm pitch.",
    types: [
      { name: "Trapezoidal tooth pulleys", desc: "MXL, XL, L, H, T5 and T10 for general drives." },
      { name: "High-torque pulleys", desc: "S2M, S3M, S5M and S8M with rounded teeth for higher load and less backlash." },
      { name: "Keyless pulleys", desc: "Clamp onto a plain shaft with a bushing, so no keyway is needed and the angle is easy to adjust." },
      { name: "Toothed idlers", desc: "Free-running pulleys that guide or tension the belt." },
    ],
    materials: "Aluminium alloy for low weight, S45C steel for wear and load.",
    selection: [
      "Belt profile and pitch, printed on most belts.",
      "Number of teeth for the ratio. Very small pulleys shorten belt life.",
      "Width to suit the belt.",
      "Bore, and fixing by set screw, keyway or keyless bushing.",
      "Flanges to keep the belt on track.",
    ],
    faqs: [
      { q: "How do I identify my timing pulley?", a: "Count the teeth, then measure the pitch from one tooth centre to the next on the belt. Send us both with a photo of the tooth shape and we will confirm the profile." },
      { q: "Can I order the belt and pulley together?", a: "Yes. Send both sizes, or your speed, load and centre distance, and we quote a matching set." },
      quoteFaq("timing pulleys", "the profile, number of teeth, width, bore and quantity"),
    ],
    familyId: "power-transmission",
    related: ["timing-belts-and-pulleys", "conveyor-belts", "couplings"],
  },
  {
    slug: "ball-screws",
    term: "Ball Screws",
    searchTitle: "Ball Screw – Rolled & Precision, Support Units",
    metaDescription:
      "Rolled ball screws from 8 to 32 mm and precision ball screws from 12 to 25 mm, with fixed and support side units. Get a price from JIDOKA, India.",
    keywords: ["ball screw", "ball screws", "ballscrew", "cnc ball screw", "precision ball screw", "rolled ball screw", "ball screw support", "bk bf support unit"],
    intro: "A ball screw turns motor rotation into accurate straight-line movement. Rolling balls replace sliding contact, so little power is lost to friction.",
    whatIs:
      "A ball screw is a threaded shaft and a nut with steel balls running between them. It moves loads precisely and efficiently, which is why CNC machines and automation axes use it. Because it turns so easily, a vertical axis needs a brake to stop the load dropping.",
    types: [
      { name: "Rolled ball screws", desc: "Economical choice for handling and general automation. Shaft diameters 8 to 32 mm." },
      { name: "Precision ball screws", desc: "Tighter lead accuracy for positioning axes. Shaft diameters 12 to 25 mm." },
      { name: "Fixed-side support units", desc: "Hold the driven end of the screw against axial load." },
      { name: "Support-side units", desc: "Carry the free end and allow for heat expansion." },
    ],
    materials: "S55C steel shafts with SCM415H nuts; support units in S50C.",
    selection: [
      "Shaft diameter from the load and unsupported length.",
      "Lead: how far the nut moves per turn. Larger is faster, smaller gives more force.",
      "Accuracy: rolled for handling, precision for positioning.",
      "End machining to fit your support units and coupling.",
    ],
    faqs: [
      { q: "What does 2005 mean on a ball screw?", a: "It is a common size code: 20 mm shaft diameter and 5 mm lead. A 1605 screw is 16 mm diameter with 5 mm lead." },
      { q: "What is the difference between a ball screw and a lead screw?", a: "A ball screw rolls on steel balls, so it is more efficient and accurate. A lead screw slides, costs less, and usually holds its position without a brake." },
      quoteFaq("ball screws", "the diameter, lead, length, end machining and quantity"),
    ],
    familyId: "linear-motion",
    related: ["lead-screws", "linear-guide-rails", "linear-actuators"],
  },
  {
    slug: "lead-screws",
    term: "Lead Screws",
    searchTitle: "Lead Screw & Nut – Trapezoidal Screw",
    metaDescription:
      "Trapezoidal lead screws, lead screw nuts, block nuts and supports for lifting, adjusting and slow positioning. Get a price from JIDOKA, India.",
    keywords: ["lead screw", "lead screws", "trapezoidal screw", "lead screw nut", "trapezoidal lead screw", "threaded rod", "power screw", "lead screw price"],
    intro: "A lead screw moves a nut along a threaded shaft by sliding contact. It is simple, economical and good at holding a load in place.",
    whatIs:
      "Most metric lead screws use a trapezoidal thread, which is strong and easy to make. Friction makes them slower and less efficient than ball screws, but that same friction usually stops the load moving when the motor stops.",
    types: [
      { name: "Lead screws", desc: "Trapezoidal threaded shafts, cut and machined to length." },
      { name: "Lead screw nuts", desc: "Flanged and round nuts that carry the moving part." },
      { name: "Block nuts", desc: "A nut built into a square block for direct bolting." },
      { name: "Lead screw supports", desc: "Housings that hold the screw ends." },
    ],
    selection: [
      "Diameter and pitch from the load and speed.",
      "Right-hand or left-hand thread.",
      "Nut material: softer than the screw, so the nut wears first.",
      "End machining and supports.",
    ],
    faqs: [
      { q: "Will a lead screw hold its position without a brake?", a: "Usually, when the lead is small compared with the diameter. Vibration and large leads can still let it move, so add a brake or lock if a falling load could hurt someone." },
      { q: "Is a trapezoidal screw the same as an ACME screw?", a: "They are similar but not interchangeable. Trapezoidal threads are metric with a 30 degree angle; ACME threads are inch-based with 29 degrees." },
      quoteFaq("lead screws", "the diameter, pitch, length, nut type and quantity"),
    ],
    familyId: "linear-motion",
    related: ["ball-screws", "linear-shafts", "linear-stages"],
  },
  {
    slug: "ball-bearings",
    term: "Ball Bearings",
    searchTitle: "Bearing – Ball, Roller, Thrust & Angular Contact",
    metaDescription:
      "Bearings for machines: deep groove ball bearings, angular contact, thrust, cylindrical and tapered roller bearings and rod ends. Get a price from JIDOKA, India.",
    keywords: ["bearing", "bearings", "ball bearing", "ball bearings", "deep groove ball bearing", "angular contact bearing", "thrust bearing", "roller bearing", "rod end bearing", "bearing shop", "6204 bearing", "6205 bearing", "608zz bearing", "6204zz", "6204 2rs", "taper roller bearing", "needle bearing"],
    intro: "Bearings let a shaft turn with little friction while carrying its load. The deep groove ball bearing is the most widely used type.",
    whatIs:
      "A ball bearing has an inner ring, an outer ring and balls that roll between them. Ball bearings suit higher speeds and moderate loads. Roller bearings carry heavier loads because their rollers touch the rings along a line, not at a point.",
    types: [
      { name: "Deep groove ball bearings", desc: "Open, metal-shielded or rubber-sealed. The general-purpose choice." },
      { name: "Angular contact ball bearings", desc: "Carry combined radial and axial load, for example in spindles and screw supports." },
      { name: "Thrust bearings", desc: "Ball and needle types for load along the shaft." },
      { name: "Cylindrical and tapered roller bearings", desc: "For heavier loads." },
      { name: "Self-aligning bearings", desc: "Tolerate shaft bending and small mounting errors." },
      { name: "Rod ends and spherical bearings", desc: "For linkages that swivel." },
    ],
    materials: "Bearing steel SUJ2 as standard, with stainless steel in selected types.",
    selection: [
      "Bore, outside diameter and width, or the number stamped on the old bearing.",
      "Load direction: radial, axial or both.",
      "Speed and working temperature.",
      "Seals: rubber for dust and moisture, metal shields for higher speed.",
    ],
    faqs: [
      { q: "What do ZZ and 2RS mean on a bearing?", a: "ZZ means a metal shield on both sides. 2RS means a rubber seal on both sides, which keeps out dust and moisture better but adds a little friction." },
      { q: "How do I read a bearing number such as 6204?", a: "62 is the series, and 04 gives the bore: multiply by 5 for a 20 mm bore. That rule works from 04 upwards." },
      { q: "Which bearing brands does JIDOKA supply?", a: "JIDOKA is the sole distributor in India for CLUNT bearings and accessories. If you need another make, send the number and we will review it." },
      quoteFaq("bearings", "the bearing number or its three dimensions, and the quantity"),
    ],
    familyId: "linear-motion",
    related: ["pillow-block-bearings", "cam-followers", "linear-bearings"],
  },
  {
    slug: "pillow-block-bearings",
    term: "Pillow Block Bearings",
    searchTitle: "Pillow Block Bearing & Bearing Housing",
    metaDescription:
      "Pillow block bearings, flanged bearing units, take-up units and bearing housings for conveyors, fans and machines. Get a price from JIDOKA, India.",
    keywords: ["pillow block", "pillow block bearing", "plummer block", "bearing housing", "flange bearing", "bearing block", "UCP bearing", "UCF bearing"],
    intro: "A pillow block is a bearing already fitted in a housing. Bolt it down, slide in the shaft and it is ready to run.",
    whatIs:
      "Mounted bearing units combine an insert bearing and a housing. They save machining a precise bore in your frame, and most insert bearings can tilt slightly in the housing to make up for small mounting errors.",
    types: [
      { name: "Pillow type", desc: "Base-mounted, for shafts running parallel to the mounting face." },
      { name: "Square and diamond flanged", desc: "Bolt to a wall or plate that the shaft passes through." },
      { name: "Take-up units", desc: "Slide in a frame to tension a conveyor belt or chain." },
      { name: "Machined bearing housings", desc: "Compact flanged, T-shaped and double-bearing housings for precision machines." },
    ],
    materials: "HT200 grey cast iron or sheet metal for pillow units; aluminium, S45C and SUS304 for machined housings.",
    selection: [
      "Shaft diameter.",
      "Mounting face: base, flange or take-up.",
      "Load and speed.",
      "Greasing: units with grease fittings suit dirty or continuous work.",
    ],
    faqs: [
      { q: "What is the difference between UCP and UCF bearings?", a: "These are common market codes. UCP is a pillow block with a base mount; UCF is a four-bolt square flange unit. Both use the same type of insert bearing." },
      { q: "What is the difference between a pillow block and a plummer block?", a: "The names are often used for the same thing. Strictly, a plummer block usually means a larger split housing with a separately chosen bearing." },
      quoteFaq("pillow block bearings", "the shaft size, mounting type and quantity, or the number on the old unit"),
    ],
    familyId: "linear-motion",
    related: ["ball-bearings", "cam-followers", "conveyor-rollers"],
  },
  {
    slug: "cam-followers",
    term: "Cam Followers",
    searchTitle: "Cam Follower & Roller Follower Bearing",
    metaDescription:
      "Cam followers with stud, miniature and resin types, and roller followers with or without inner ring. Get a price from JIDOKA, India.",
    keywords: ["cam follower", "cam followers", "cam follower bearing", "roller follower", "track roller", "stud type cam follower"],
    intro: "A cam follower is a thick-walled bearing that rolls directly on a cam, rail or track.",
    whatIs:
      "Normal bearings sit inside a housing. A cam follower has a heavy outer ring that needs no housing, because it runs straight on the track and takes the load itself. Stud types bolt on from one side; roller followers fit on a separate pin.",
    types: [
      { name: "Stud-type cam followers", desc: "Built-in threaded stud for one-sided mounting." },
      { name: "Miniature cam followers", desc: "For small, light mechanisms." },
      { name: "Resin cam followers", desc: "Plastic outer surface runs quietly and is gentle on the track." },
      { name: "Roller followers", desc: "Fit on a pin supported at both ends, for heavier loads." },
    ],
    materials: "Bearing steel SUJ2 and stainless steel SUS440C.",
    selection: [
      "Outside diameter and stud size.",
      "Cylindrical outer ring for full contact, crowned to forgive misalignment.",
      "Load on the track and the stud.",
      "Greasing access.",
    ],
    faqs: [
      { q: "Should I use a cylindrical or crowned cam follower?", a: "Use cylindrical when the track and follower are well aligned, because contact is wider. Use crowned when they may be slightly out of line, as it avoids loading one edge." },
      quoteFaq("cam followers", "the outside diameter, stud size and quantity, or the number on the old part"),
    ],
    familyId: "linear-motion",
    related: ["ball-bearings", "pillow-block-bearings", "linear-guide-rails"],
  },
  {
    slug: "conveyor-belts",
    term: "Conveyor Belts",
    searchTitle: "Conveyor Belt – PVC, PU, Food Grade & Flat Belt",
    metaDescription:
      "Conveyor belts and flat belts in PVC, PU and TPU: general, anti-static, food use, grip and incline types, plus round belts. Get a price from JIDOKA, India.",
    keywords: ["conveyor belt", "conveyor belts", "flat belt", "pvc conveyor belt", "pu belt", "food grade conveyor belt", "round belt", "anti static belt"],
    intro: "Flat conveyor belts carry products between machines. The surface and material depend on what you carry and whether it moves uphill.",
    whatIs:
      "A light conveyor belt is a fabric core with a PVC, PU or rubber cover, joined into a loop. Round belts are solid polyurethane cords used on grooved pulleys and driven rollers for light transfer.",
    types: [
      { name: "General-use belts", desc: "PVC and PU for cartons, trays and parts." },
      { name: "Anti-static belts", desc: "For electronics and dusty areas." },
      { name: "Food-use belts", desc: "PU belts intended for food handling." },
      { name: "Grip and incline belts", desc: "Textured surface to stop products sliding." },
      { name: "Round belts", desc: "Open length or welded into a loop." },
    ],
    selection: [
      "Belt width and loop length, or the pulley centre distance.",
      "Product weight, temperature, and any oil or water.",
      "Smallest pulley diameter: thick belts need larger pulleys.",
      "Flat or inclined conveying.",
    ],
    faqs: [
      { q: "How do I measure a conveyor belt?", a: "Measure the width, thickness and full loop length. If the belt is missing, give the distance between pulley centres and both pulley diameters." },
      { q: "PVC or PU conveyor belt?", a: "PVC is economical for general goods. PU is thinner, resists oil better and is the usual choice for food and small pulleys." },
      quoteFaq("conveyor belts", "the width, length, thickness, what you are carrying and the quantity"),
    ],
    familyId: "power-transmission",
    related: ["conveyor-rollers", "timing-belts-and-pulleys", "ball-transfer-units"],
  },
  {
    slug: "conveyor-rollers",
    term: "Conveyor Rollers",
    searchTitle: "Conveyor Roller – Steel, Stainless & Driven",
    metaDescription:
      "Conveyor rollers in steel, stainless and aluminium: spring-loaded, tapped, heavy-duty, driven grooved, lined and guide rollers. Get a price from JIDOKA, India.",
    keywords: ["conveyor roller", "conveyor rollers", "roller", "rollers", "gravity roller", "driven roller", "guide roller", "steel roller", "rubber roller"],
    intro: "Conveyor rollers carry boxes, pallets and sheets. They can roll freely by gravity or be driven by a belt.",
    whatIs:
      "A conveyor roller is a tube with bearings at each end turning on a fixed shaft. Goods should always rest on at least three rollers, so spacing depends on the shortest item you carry.",
    types: [
      { name: "Universal conveyor rollers", desc: "Spring-loaded, tapped or flat-ended shafts for general use." },
      { name: "Heavy-duty rollers", desc: "Stronger tube and shaft for pallets and heavy loads." },
      { name: "Driven rollers", desc: "Double-grooved for round-belt drive." },
      { name: "Lined rollers", desc: "Covered surface for grip and quiet running." },
      { name: "Guide rollers", desc: "Cylindrical, flanged and V-groove types to steer goods and strip." },
    ],
    materials: "Steel, stainless steel and aluminium.",
    selection: [
      "Roller diameter and tube length.",
      "Shaft end: spring-loaded, tapped or wrench flats.",
      "Load on each roller, counting only three rollers under the item.",
      "Gravity or driven.",
    ],
    faqs: [
      { q: "How far apart should conveyor rollers be?", a: "No more than one third of the length of your shortest item, so that at least three rollers are always under it." },
      quoteFaq("conveyor rollers", "the diameter, length, shaft type, load and quantity"),
    ],
    familyId: "power-transmission",
    related: ["conveyor-belts", "ball-transfer-units", "pillow-block-bearings"],
  },
  {
    slug: "ball-transfer-units",
    term: "Ball Transfer Units",
    searchTitle: "Ball Transfer Unit – Ball Roller & Ball Caster",
    metaDescription:
      "Ball transfer units and ball rollers: flange, press-fit, threaded and heavy-duty types in steel, stainless steel and plastic. Get a price from JIDOKA, India.",
    keywords: ["ball transfer unit", "ball roller", "ball caster", "ball transfer", "ball bearing roller", "steel ball roller"],
    intro: "A ball transfer unit holds a free-turning ball that lets a load slide in any direction by hand.",
    whatIs:
      "A large ball sits on many small balls inside a cup. Several units set in a table let you push, turn and position heavy plates or boxes easily, for example when feeding a press or changing conveyor direction.",
    types: [
      { name: "Flange type", desc: "Screws onto a flat surface." },
      { name: "Press-fit type", desc: "Pushes into a drilled hole." },
      { name: "Threaded stud type", desc: "Fixed with a nut, with adjustable height." },
      { name: "Heavy-duty milled type", desc: "Solid body for higher loads." },
      { name: "Plastic type", desc: "Light, corrosion-resistant and gentle on surfaces." },
    ],
    materials: "Pressed steel, S45C, SUS304 stainless steel, POM and nylon.",
    selection: [
      "Load per unit: divide the total by three, because three units may carry it all on an uneven load.",
      "Mounting: flange, press-fit or stud.",
      "Plastic balls for painted or polished surfaces.",
      "Ball facing up, or down as a caster.",
    ],
    faqs: [
      { q: "How many ball transfer units do I need?", a: "Space them so that at least three always support the smallest item. A common starting point is the shortest item length divided by 2.5." },
      quoteFaq("ball transfer units", "the mounting type, ball size, load and quantity"),
    ],
    familyId: "power-transmission",
    related: ["conveyor-rollers", "casters", "conveyor-belts"],
  },
  {
    slug: "drag-chains",
    term: "Drag Chains",
    searchTitle: "Drag Chain – Cable Carrier & Cable Chain",
    metaDescription:
      "Plastic drag chains and cable carriers in 7, 10, 15, 18, 21, 25 and 30 series, with mounting brackets and separators. Get a price from JIDOKA, India.",
    keywords: ["drag chain", "drag chains", "cable chain", "cable drag chain", "cable carrier", "cnc drag chain", "wire chain"],
    intro: "A drag chain guides and protects cables and hoses on a moving machine axis.",
    whatIs:
      "A drag chain, also called a cable carrier or cable chain, is a row of linked frames. It bends in one direction only and never tighter than its set radius, so cables do not kink, tangle or rub.",
    types: [
      { name: "Small series (7, 10, 15)", desc: "For compact axes with a few thin cables." },
      { name: "Larger series (18, 21, 25, 30)", desc: "For more or thicker cables and air hoses." },
      { name: "Mounting brackets", desc: "Fix the moving and stationary ends." },
      { name: "Separators", desc: "Keep cables and hoses apart inside the chain." },
    ],
    materials: "Engineering plastic.",
    selection: [
      "Inner height: at least 10% more than the thickest cable.",
      "Inner width for all cables side by side, with space between them.",
      "Bend radius to suit the stiffest cable.",
      "Travel length, which sets the chain length.",
    ],
    faqs: [
      { q: "How long should a drag chain be?", a: "With the fixed end at the middle of the travel, use half the travel plus the length of the bend (about 3.14 × bend radius, plus a small allowance)." },
      quoteFaq("drag chains", "the inner height and width, bend radius, travel and quantity"),
    ],
    familyId: "power-transmission",
    related: ["linear-actuators", "linear-guide-rails", "aluminium-profile"],
  },
  {
    slug: "toggle-clamps",
    term: "Toggle Clamps",
    searchTitle: "Toggle Clamp – Horizontal, Vertical & Push-Pull",
    metaDescription:
      "Toggle clamps for welding, drilling and assembly fixtures: vertical, horizontal, push-pull, latch and pneumatic types in steel and stainless. Quotes from JIDOKA, India.",
    keywords: ["toggle clamp", "toggle clamps", "clamp", "clamps", "horizontal toggle clamp", "vertical toggle clamp", "push pull clamp", "latch clamp", "fixture clamp", "pneumatic clamp"],
    intro: "A toggle clamp holds a workpiece firmly with one quick movement of a handle and releases it just as fast.",
    whatIs:
      "A toggle clamp uses linked arms that lock when they pass a centre point. Once locked, pushing on the workpiece does not open the clamp. Welding jigs, drilling fixtures and assembly benches all use them.",
    types: [
      { name: "Vertical handle clamps", desc: "Handle stands upright when clamped. Good where floor space is tight." },
      { name: "Horizontal handle clamps", desc: "Handle lies flat when clamped. Good where height is limited." },
      { name: "Push-pull clamps", desc: "Clamp in a straight line." },
      { name: "Latch clamps", desc: "Pull two parts together, for doors, lids and moulds." },
      { name: "Pneumatic clamps", desc: "Driven by an air cylinder for repeated or automatic clamping." },
    ],
    materials: "SS400 steel, with SUS304 stainless steel in selected models.",
    selection: [
      "Holding force needed at the workpiece.",
      "Handle position and the space around it.",
      "Base: flange or side mount.",
      "Tip: rubber to protect surfaces, or steel screw.",
    ],
    faqs: [
      { q: "What is the difference between holding force and clamping force?", a: "Clamping force is what the clamp applies when you close it. Holding force is how much it resists being pushed open once locked, and is higher. Fixtures are normally sized on holding force." },
      quoteFaq("toggle clamps", "the type, holding force, base style and quantity, or the model number"),
    ],
    familyId: "pneumatics",
    related: ["locating-pins", "plungers", "pneumatic-fittings"],
  },
  {
    slug: "vacuum-suction-cups",
    term: "Vacuum Suction Cups",
    searchTitle: "Suction Cup – Vacuum Cup & Vacuum Pad",
    metaDescription:
      "Vacuum suction cups and pads: flat, bellows, deep, oval and thin-object types in NBR and silicone, with fittings and spring mounts. Get a price from JIDOKA, India.",
    keywords: ["suction cup", "suction cups", "vacuum cup", "vacuum cups", "vacuum pad", "vacuum suction cup", "bellows suction cup", "silicone suction cup"],
    intro: "Vacuum suction cups pick up sheets, bottles, boxes and parts without gripping their edges.",
    whatIs:
      "A suction cup seals against a surface while a vacuum generator or pump removes the air. Outside air pressure then holds the part to the cup. Lifting force grows with cup area and vacuum level.",
    types: [
      { name: "Flat cups", desc: "Stable and fast, for smooth flat parts." },
      { name: "Bellows cups", desc: "Folds adapt to uneven, tilted or curved parts." },
      { name: "Deep cups", desc: "For rounded surfaces." },
      { name: "Oval cups", desc: "For long, narrow parts." },
      { name: "Cups for thin objects", desc: "Support film and thin sheet so they do not wrinkle." },
    ],
    materials: "Nitrile rubber (NBR) for general and oily parts; silicone for heat and delicate parts; conductive silicone for electronics.",
    selection: [
      "Part weight and surface: smooth, curved, porous or oily.",
      "Cup diameter and number of cups, with a safety margin.",
      "Material for temperature and marking.",
      "Mount: fixed, or spring type for uneven heights.",
    ],
    faqs: [
      { q: "How much can a suction cup lift?", a: "In theory, cup area × vacuum pressure. A 40 mm cup at -60 kPa gives about 75 N. Divide by a safety factor of about 4 for lifting flat parts, and more for vertical holding." },
      quoteFaq("vacuum suction cups", "the cup diameter, material, fitting and quantity, or a photo of the old cup"),
    ],
    familyId: "pneumatics",
    related: ["pneumatic-fittings", "linear-actuators", "toggle-clamps"],
  },
  {
    slug: "pneumatic-fittings",
    term: "Pneumatic Fittings",
    searchTitle: "Pneumatic Fitting – Push-In & PU Tube Connectors",
    metaDescription:
      "Pneumatic push-in fittings: straight, elbow, tee and Y types in plastic, brass, iron and stainless steel, plus speed control valves. Get a price from JIDOKA, India.",
    keywords: ["pneumatic fitting", "pneumatic fittings", "air fitting", "push in fitting", "one touch fitting", "pneumatic connector", "speed controller", "flow control valve", "pu tube connector"],
    intro: "Pneumatic fittings connect air tubes to cylinders, valves and each other. Push-in types need no tools.",
    whatIs:
      "A push-in or one-touch fitting grips the tube with a small toothed ring and seals it with an O-ring. Pressing the collar releases it. Speed control valves fit in the same line and set how fast a cylinder moves.",
    types: [
      { name: "Threaded straight and elbow", desc: "Connect a tube to a threaded port." },
      { name: "Union, tee and Y", desc: "Join or split tubes." },
      { name: "Miniature fittings", desc: "For small tubes and tight spaces." },
      { name: "All-metal fittings", desc: "Brass, iron or stainless steel for heat and harsh areas." },
      { name: "Speed control valves", desc: "Adjust cylinder speed." },
    ],
    materials: "PBT plastic, brass, iron and SUS304 stainless steel.",
    selection: [
      "Tube outside diameter.",
      "Thread size and type at the port.",
      "Shape: straight, elbow, tee or Y.",
      "Material for temperature, washing or weld spatter.",
    ],
    faqs: [
      { q: "Is the tube size the inside or outside diameter?", a: "Push-in fittings use the outside diameter. An 8 mm fitting takes a tube that measures 8 mm across the outside." },
      { q: "Why does my push-in fitting leak?", a: "Most often the tube end is cut at an angle, scratched, or not pushed fully in. Cut it square, push it to the stop and pull gently to check." },
      quoteFaq("pneumatic fittings", "the tube size, thread, shape and quantity"),
    ],
    familyId: "pneumatics",
    related: ["vacuum-suction-cups", "toggle-clamps", "o-rings-and-seals"],
  },
  {
    slug: "linear-stages",
    term: "Linear Stages",
    searchTitle: "Linear Stage – XY Table, Z Stage & Goniometer",
    metaDescription:
      "Manual linear stages: X, XY and Z axis tables, dovetail, cross roller and ball guide types, goniometers, rotary stages and lab jacks. Get a price from JIDOKA, India.",
    keywords: ["linear stage", "xy table", "xy stage", "z stage", "micrometer stage", "goniometer", "lab jack", "rotary stage", "manual positioning stage"],
    intro: "Manual stages move a part, camera or sensor by small, repeatable amounts using a micrometer, screw or rack.",
    whatIs:
      "A linear stage is a small guided table with an adjuster. Stack an X, Y and Z stage, or add a goniometer, to line something up in several directions. Inspection, optics and assembly fixtures use them.",
    types: [
      { name: "Dovetail stages", desc: "Robust sliding guide, with screw or rack-and-pinion feed for longer travel." },
      { name: "Linear ball guide stages", desc: "Smooth, light movement with a micrometer or fine screw." },
      { name: "Cross roller stages", desc: "High rigidity and accuracy." },
      { name: "Goniometer stages", desc: "Tilt a part around a fixed point." },
      { name: "Rotary stages and lab jacks", desc: "Turn a part, or raise and lower it." },
    ],
    selection: [
      "Axes needed: X, XY, Z, tilt or rotation.",
      "Travel and smallest step.",
      "Load and where it sits on the table.",
      "Feed: micrometer for precision, rack and pinion for speed.",
    ],
    faqs: [
      { q: "Which stage is most accurate?", a: "Cross roller and ball guide stages with a micrometer head give the finest control. Dovetail stages are tougher and cheaper for coarse adjustment." },
      quoteFaq("linear stages", "the axes, travel, table size, load and quantity"),
    ],
    familyId: "linear-motion",
    related: ["linear-actuators", "linear-guide-rails", "ball-screws"],
  },
  {
    slug: "linear-actuators",
    term: "Linear Actuators",
    searchTitle: "Linear Actuator – Single-Axis Robot & Module",
    metaDescription:
      "Motor-driven linear actuators and single-axis robots with ball screw or timing belt drive, for general and clean room use. Get a price from JIDOKA, India.",
    keywords: ["linear actuator", "linear actuators", "single axis robot", "linear module", "electric slide", "belt driven actuator", "ball screw actuator", "linear robot"],
    intro: "A linear actuator is a ready-built moving axis: guide, drive and carriage in one body. Add a motor and mount your load.",
    whatIs:
      "Also called single-axis robots or linear modules, these units save you from designing and aligning a guide, screw and housing yourself. Two or three can be combined into an XY or gantry system.",
    types: [
      { name: "Ball screw driven", desc: "Accurate and strong, for precise positioning." },
      { name: "Timing belt driven", desc: "Fast, with long travel." },
      { name: "Built-in guide type", desc: "Compact body with the guide formed inside." },
      { name: "KK type drivers", desc: "Rigid steel base with a combined guide and screw." },
      { name: "Clean room versions", desc: "Sealed design for low dust." },
    ],
    selection: [
      "Travel, speed and cycle time.",
      "Load and its distance from the carriage.",
      "Accuracy: screw for precision, belt for speed and length.",
      "Motor type and mounting position. Vertical axes need a brake.",
    ],
    faqs: [
      { q: "Ball screw or belt-driven actuator?", a: "Choose a ball screw for accuracy, heavy load or vertical movement. Choose a belt for long travel and high speed with moderate accuracy." },
      quoteFaq("linear actuators", "the stroke, load, speed, mounting direction and quantity"),
    ],
    familyId: "automation",
    related: ["ball-screws", "linear-stages", "linear-guide-rails"],
  },
  {
    slug: "hinges",
    term: "Hinges",
    searchTitle: "Hinge – Stainless, Torque, Concealed & Heavy-Duty",
    metaDescription:
      "Industrial hinges for machine doors, cabinets and covers: stainless, aluminium, torque, spring, concealed, detachable and weld-on types. Get a price from JIDOKA, India.",
    keywords: ["hinge", "hinges", "cabinet hinge", "door hinge", "stainless steel hinge", "torque hinge", "concealed hinge", "industrial hinge", "heavy duty hinge"],
    intro: "Industrial hinges carry machine doors, guards, panels and covers through years of opening and closing.",
    whatIs:
      "A hinge joins two parts so that one can swing. Machine hinges differ from furniture hinges in load, material and mounting: many fit aluminium profile, weld to a frame, or hold a cover at any angle.",
    types: [
      { name: "Flat hinges", desc: "Stainless, aluminium, zinc or steel with round, slotted or countersunk holes." },
      { name: "Torque hinges", desc: "Hold a lid or screen at any angle without a stay." },
      { name: "Concealed hinges", desc: "Hidden when closed, for enclosures." },
      { name: "Detachable hinges", desc: "Let you lift a door off for service." },
      { name: "Spring and weld-on hinges", desc: "Self-closing, or welded directly to steel frames." },
    ],
    materials: "SUS304 and SUS316 stainless steel, aluminium A6063, zinc die-cast, carbon steel and PA6 plastic.",
    selection: [
      "Door weight, width and height.",
      "Mounting: screw, weld or profile slot.",
      "Stainless steel for wet, food or outdoor use.",
      "Whether the door must hold its position, self-close or lift off.",
    ],
    faqs: [
      { q: "How many hinges does a machine door need?", a: "Two for most doors. Add a third for tall or heavy doors, and check that each hinge can carry its share." },
      quoteFaq("hinges", "the size, material, hole pattern and quantity, or a photo of the old hinge"),
    ],
    familyId: "functional",
    related: ["latches-and-locks", "handles-and-levers", "aluminium-profile"],
  },
  {
    slug: "latches-and-locks",
    term: "Latches & Locks",
    searchTitle: "Latch & Panel Lock – Draw, Compression, Cabinet",
    metaDescription:
      "Latches and locks for machine doors and panels: draw latches, compression latches, flat locks, rod control locks and catches. Get a price from JIDOKA, India.",
    keywords: ["latch", "door latch", "panel lock", "cabinet lock", "draw latch", "toggle latch", "compression latch", "cam lock", "electrical panel lock", "snap lock"],
    intro: "Industrial latches keep machine doors, control panels and covers shut, and sealed where needed.",
    whatIs:
      "A latch holds a door closed; a lock adds a key or tool. Compression types also pull the door tight against its seal, which keeps out dust and water and stops rattling.",
    types: [
      { name: "Flat and panel locks", desc: "Sit flush with control panels and enclosures." },
      { name: "Compression latches", desc: "Press the door against its seal." },
      { name: "Draw latches", desc: "Pull two parts together, for lids and cases." },
      { name: "Rod control locks", desc: "One handle locks a tall door at two or three points." },
      { name: "Catches and rotary latches", desc: "Push-to-close or automatic locking." },
    ],
    materials: "Zinc die-cast, SUS304 stainless steel, steel and engineering plastic.",
    selection: [
      "Panel thickness and cut-out size.",
      "Single-point or multi-point locking.",
      "Seal compression for dust or water protection.",
      "Key, tool or handle operation.",
    ],
    faqs: [
      { q: "Which lock suits a tall control panel door?", a: "A rod control lock. Its rods hold the top and bottom as well as the centre, so the door seals evenly." },
      quoteFaq("latches and locks", "the panel cut-out, thickness, type and quantity, or a photo"),
    ],
    familyId: "functional",
    related: ["hinges", "handles-and-levers", "casters"],
  },
  {
    slug: "leveling-mounts",
    term: "Levelling Mounts",
    searchTitle: "Levelling Mount – Machine Feet & Vibration Mounts",
    metaDescription:
      "Machine levelling mounts and adjustable feet: fixed, swivel, stainless, non-slip and anti-vibration types for light to extra heavy load. Quotes from JIDOKA, India.",
    keywords: ["levelling mount", "leveling mount", "levelling feet", "machine feet", "adjustable foot", "machine mount", "anti vibration mount", "vibration pad", "leveling pad"],
    intro: "Levelling mounts support a machine, take up uneven floors and can reduce vibration.",
    whatIs:
      "A levelling mount is a threaded bolt on a wide foot. Turning the bolt raises or lowers that corner of the machine. Rubber-based types also absorb vibration and stop the machine walking.",
    types: [
      { name: "Fixed mounts", desc: "Rigid foot for level floors." },
      { name: "Swivel mounts", desc: "Foot tilts to suit sloping floors." },
      { name: "Anti-vibration mounts", desc: "Rubber base for presses, pumps and machine tools." },
      { name: "Non-slip mounts", desc: "Rubber mat for smooth floors." },
      { name: "Stainless mounts", desc: "For washdown and food areas." },
    ],
    materials: "S45C steel, SUS304 stainless steel, nylon and nitrile rubber.",
    selection: [
      "Load per foot: total weight divided by the number of feet, with a margin for uneven load.",
      "Thread size and bolt length.",
      "Fixed or swivel foot.",
      "Rubber base if vibration or slipping is a problem.",
    ],
    faqs: [
      { q: "How do I choose the load rating?", a: "Divide the machine weight by the number of feet, then allow extra because the weight is rarely shared equally. Add more margin for presses and machines with moving mass." },
      quoteFaq("levelling mounts", "the thread, load per foot, base type and quantity"),
    ],
    familyId: "functional",
    related: ["casters", "aluminium-profile", "shock-absorbers-and-dampers"],
  },
];
