/**
 * What people in India type into Google about parts that already have a guide page, collected
 * from Google's own search suggestions in December 2026. Names feed the site search; the
 * questions are answered on the page. Sizes are the common industry sizes, not JIDOKA stock.
 */
import type { KeywordFaq } from "./keywords";

export const searchedFor: Record<string, { keywords?: string[]; faqs?: KeywordFaq[] }> = {
  "die-springs": {
    keywords: ["die spring color chart", "die spring color code", "die spring size chart", "die spring catalogue", "heavy load spring", "mould spring size chart"],
    faqs: [{ q: "What do die spring colours mean?", a: "It depends on the standard. In ISO 10243: green is light load, blue is medium, red is heavy and yellow is extra heavy. Our catalogue follows a different series: from lightest to heaviest they are purple, yellow, blue, red, green and brown. Always tell us the standard or part number, not only the colour." }],
  },
  "coil-springs": { keywords: ["compression spring catalogue", "round wire spring", "spring size", "coil spring color code"] },
  "gas-springs": { keywords: ["gas spring cylinder", "gas spring hydraulic", "gas spring for machine cover", "gas strut cylinder"] },
  "linear-bearings": {
    keywords: ["linear bearing size chart", "lm8uu", "lm10uu", "lm12uu", "lm16uu", "lm20uu", "linear bearing 8mm", "linear bush bearing", "linear ball bearing", "flanged linear bearing"],
    faqs: [
      { q: "What are the common linear bearing sizes?", a: "For the usual LM..UU type, as shaft × outside diameter × length in mm: LM8UU 8 × 15 × 24, LM10UU 10 × 19 × 29, LM12UU 12 × 21 × 30, LM16UU 16 × 28 × 37, LM20UU 20 × 32 × 42, LM25UU 25 × 40 × 59, LM30UU 30 × 45 × 64. Check the catalogue drawing before you machine the housing." },
      { q: "Are a linear bearing and a linear bush the same?", a: "In India both names are used for the ball type that slides on a round shaft. A plain bush without balls is a different part." },
    ],
  },
  "linear-guide-rails": {
    keywords: ["lm guide size chart", "lm guide rail", "lm guide bearing", "lm guide catalogue", "linear motion guideway", "miniature linear guide", "mgn12"],
    faqs: [
      { q: "What are the common LM guide sizes?", a: "The size number is close to the rail width: 15, 20, 25, 30, 35 and 45 are standard sizes, and 7, 9, 12 and 15 are common miniature sizes. Blocks from different makers do not always fit another maker's rail, so keep both the same." },
      { q: "What is the full form of LM guide?", a: "Linear Motion guide." },
    ],
  },
  "linear-shafts": { keywords: ["linear shaft rod", "guide rod material", "hollow shaft", "hardened shaft", "chrome plated rod", "linear shaft 8mm"] },
  "timing-pulleys": {
    keywords: ["timing belt pulley size chart", "t5 pulley", "t10 pulley", "s5m pulley", "s8m pulley", "s3m pulley", "xl pulley", "mxl pulley", "l type timing pulley", "h type timing pulley", "timer pulley"],
    faqs: [{ q: "What are the timing pulley pitches?", a: "In our catalogue: MXL 2.032 mm, XL 5.08 mm, L 9.525 mm, H 12.7 mm, T5 5 mm, T10 10 mm, S2M 2 mm, S3M 3 mm, S5M 5 mm and S8M 8 mm. Belt and pulley must have the same type, not only the same pitch, because the tooth shape differs." }],
  },
  "timing-belts-and-pulleys": {
    keywords: ["industrial timing belt", "t5 timing belt", "t10 timing belt", "s5m belt", "s8m belt", "timing belt size", "timing belt conveyor", "timer belt"],
    faqs: [{ q: "How do I find the size of a timing belt?", a: "Read the marking on the back of the belt. If it is worn off, measure the pitch (centre of one tooth to the next), count the teeth and measure the width. Pitch × number of teeth gives the length." }],
  },
  "ball-bearings": {
    keywords: ["ball bearing size chart", "deep groove ball bearing", "6200 bearing", "6201 bearing", "6202 bearing", "6203 bearing", "6204 bearing", "6205 bearing", "608 bearing", "bearing number"],
    faqs: [
      { q: "What are the common ball bearing sizes?", a: "As bore × outside diameter × width in mm: 608 is 8 × 22 × 7, 6200 is 10 × 30 × 9, 6201 is 12 × 32 × 10, 6202 is 15 × 35 × 11, 6203 is 17 × 40 × 12, 6204 is 20 × 47 × 14 and 6205 is 25 × 52 × 15." },
      { q: "How do I find a bearing number from the ID and OD?", a: "Measure the bore, the outside diameter and the width in mm, then type them into the box on our ball bearing size chart. For example, 25 52 15 gives 6205." },
      { q: "What does the bearing number 6204 ZZ mean?", a: "6 is a deep groove ball bearing, 2 is the size series and 04 is the bore code. From 04 upwards, multiply the code by 5 to get the bore, so 04 is 20 mm. ZZ means a metal shield on both sides. 2RS means a rubber seal on both sides." },
      { q: "Bearing number kya hota hai?", a: "Bearing number bearing ka type aur size batata hai. Jaise 6204 mein 04 ko 5 se multiply karein to bore 20 mm milta hai. (The number tells you the type and size of the bearing.)" },
    ],
  },
  "ball-screws": {
    keywords: ["ball screw nut", "ball screw assembly", "ball screw size", "1605 ball screw", "ball screw price", "ground ball screw", "rolled ball screw"],
    faqs: [{ q: "What does 1605 mean on a ball screw?", a: "16 mm nominal diameter and 5 mm lead, so the nut moves 5 mm per turn. In the same way, 2010 means 20 mm diameter and 10 mm lead." }],
  },
  "lead-screws": { keywords: ["lead screw nut", "trapezoidal nut", "trapezoidal thread", "tr8 lead screw", "acme screw", "lead screw size"] },
  "spur-gears": {
    keywords: ["module 1 gear", "module 2 gear", "spur gear size", "steel spur gear", "pinion"],
    faqs: [{ q: "Spur gear kya hota hai?", a: "Spur gear ek gol gear hai jiske daant seedhe aur shaft ke parallel hote hain. Yeh do parallel shaft ke beech power aur speed transfer karta hai. (A spur gear has straight teeth parallel to the shaft and passes power between two parallel shafts.)" }],
  },
  "gear-racks": { keywords: ["rack and pinion gear", "rack gear dimensions", "helical rack", "cnc gear rack", "sliding gate rack"] },
  "chain-and-sprockets": {
    keywords: ["roller chain size chart", "industrial chain", "conveyor chain", "sprocket wheel", "chain tensioner"],
    faqs: [{ q: "How do I find my roller chain size?", a: "Measure the pitch, which is the distance between two pin centres. Common sizes are 08B with 12.7 mm pitch, 10B with 15.875 mm, 12B with 19.05 mm and 16B with 25.4 mm. Then check the width between the inner plates." }],
  },
  "allen-bolts": {
    keywords: ["allen bolt size chart", "allen key size", "m6 allen bolt", "m8 allen bolt", "m10 allen bolt", "12.9 bolt"],
    faqs: [{ q: "Which Allen key fits which bolt?", a: "For standard socket head cap screws: M3 uses 2.5 mm, M4 uses 3 mm, M5 uses 4 mm, M6 uses 5 mm, M8 uses 6 mm, M10 uses 8 mm and M12 uses 10 mm. Low head and countersunk screws use smaller keys." }],
  },
  "pneumatic-fittings": {
    keywords: ["pneumatic fittings size chart", "pu tube connector", "pneumatic pipe connector", "push fit connector", "6mm pneumatic fitting", "8mm pneumatic fitting", "one touch coupling"],
    faqs: [{ q: "How do I choose the size of a pneumatic fitting?", a: "You need two sizes: the outside diameter of the tube, commonly 4, 6, 8, 10 or 12 mm, and the port thread, such as M5, 1/8, 1/4, 3/8 or 1/2 inch. Example: 8 mm tube with a 1/4 inch thread." }],
  },
  "cam-followers": { keywords: ["cam follower bearing", "cam follower bearing size chart", "track roller bearing", "roller follower", "urethane cam follower"] },
  "pillow-block-bearings": {
    keywords: ["pillow block bearing size chart", "ucp bearing", "ucp204", "ucp205", "ucf bearing", "flange bearing", "bearing block"],
    faqs: [{ q: "What does UCP 204 mean?", a: "UC is the bearing insert, P is the pillow block housing and 204 is the size, with a 20 mm shaft. In the same way 205 is for 25 mm and 206 for 30 mm. UCF is the same insert in a square flange housing." }],
  },
  "rod-end-bearings": { keywords: ["rod end bearing size chart", "spherical bearing", "tie rod end", "si rod end", "sa rod end"] },
  "toggle-clamps": { keywords: ["vertical toggle clamp", "horizontal toggle clamp", "push pull toggle clamp", "toggle clamp catalogue", "heavy duty toggle clamp", "welding fixture clamp"] },
  "ejector-pins": { keywords: ["ejector pin size chart", "ejector pin material", "ejector pin for mould", "ejector pin standard size", "injection mould ejector pin"] },
  punches: { keywords: ["press tool components", "press tool punch and die", "power press punch", "standard punch"] },
  "button-dies": { keywords: ["die button in press tool", "button die insert", "press tool die bush"] },
  "locating-pins": {
    keywords: ["locating pins for fixtures", "diamond pin", "locating pin and bushing", "jig bush", "locating bush", "threaded locating pin"],
    faqs: [{ q: "Why use one round pin and one diamond pin?", a: "The round pin fixes the position. The diamond pin stops the part turning, but leaves room for small differences in hole distance, so parts still load easily." }],
  },
  "guide-pins-and-bushes": { keywords: ["guide pillar and guide bush", "guide pillar set", "guide bush material", "jig bush"] },
  "dowel-pins": { keywords: ["dowel pin size", "dowel pin standard", "dowel pin material", "shaft key size chart", "hardened dowel pin"] },
  couplings: { keywords: ["motor shaft coupling", "disc coupling", "servo coupling", "jaw coupling", "spider coupling", "rigid coupling", "shaft coupler", "coupling size chart", "encoder coupling"] },
  "o-rings-and-seals": {
    keywords: ["o ring size chart", "o ring seal", "fkm o ring", "silicone o ring", "nbr o ring", "rubber o ring"],
    faqs: [{ q: "How do I measure an O-ring?", a: "Measure the inside diameter and the thickness of the rubber (cross section) in mm. An old ring may be stretched or flattened, so measure the groove too if you can." }],
  },
  circlips: { keywords: ["external circlip", "internal circlip", "circlip size chart", "din 471", "din 472", "snap ring for shaft"] },
  casters: { keywords: ["heavy duty castor wheel", "castor wheel with brake", "industrial castor wheel", "trolley wheel", "leveling caster", "caster wheel with lock"] },
  "leveling-mounts": { keywords: ["machine leveling pad", "leveling pad", "levelling foot m12", "adjustable machine foot", "anti vibration pad", "leveling feet"] },
  "drag-chains": { keywords: ["cable drag chain", "cnc drag chain", "plastic drag chain", "cable carrier chain", "drag chain size"] },
  "conveyor-rollers": { keywords: ["gravity roller conveyor", "conveyor roller size", "steel conveyor roller", "rubber roller", "urethane roller", "idler roller"] },
  "ball-transfer-units": { keywords: ["ball transfer unit heavy duty", "ball transfer table", "ball caster wheel", "steel ball roller"] },
  "conveyor-belts": { keywords: ["pvc conveyor belt", "food grade conveyor belt", "antistatic belt", "nylon flat belt", "pu round belt", "green conveyor belt"] },
  "vacuum-suction-cups": { keywords: ["vacuum pad", "suction cup for robot", "silicone suction cup", "bellows suction cup", "vacuum gripper cup"] },
  "vacuum-generators": { keywords: ["venturi vacuum generator", "digital pressure switch", "vacuum switch"] },
  "linear-actuators": { keywords: ["single axis robot", "ball screw linear actuator", "linear module", "kk module", "electric linear actuator", "linear axis"] },
  "aluminium-profile": { keywords: ["20x20 aluminium profile", "30x30 aluminium profile", "40x40 aluminium profile", "aluminium profile for machine frame", "t slot aluminium extrusion", "industrial aluminium profile"] },
  "aluminium-profile-accessories": { keywords: ["aluminium profile connector", "corner bracket", "l bracket", "angle bracket", "end cap", "profile joint"] },
  "latches-and-locks": { keywords: ["panel lock", "electrical panel lock", "compression latch", "panel door lock", "control panel lock", "door catch", "ball catch"] },
  hinges: { keywords: ["industrial hinge", "machine door hinge", "panel hinge", "torque hinge", "friction hinge", "heavy duty hinge", "stainless steel hinge"] },
  "handles-and-levers": { keywords: ["machine handle", "panel handle", "door pull handle", "recessed handle", "folding handle", "ss handle"] },
  "telescopic-slides": { keywords: ["heavy duty telescopic slide", "telescopic rail", "ball bearing slide", "drawer slide heavy duty"] },
  "shaft-collars": { keywords: ["shaft collar with set screw", "split shaft collar", "clamp collar", "shaft clamp", "shaft lock ring"] },
  "shaft-supports": { keywords: ["shaft support block", "sk shaft support", "linear shaft end support", "flanged shaft support", "shaft clamp block"] },
  "oil-free-bushings": { keywords: ["oilless bush", "graphite bronze bush", "self lubricating bearing", "flanged bush", "bronze bush"] },
  "shock-absorbers-and-dampers": { keywords: ["industrial shock absorber", "hydraulic shock absorber", "pneumatic cylinder shock absorber", "urethane bumper", "machine stopper"] },
  "rubber-mounts": { keywords: ["anti vibration mount", "anti vibration pad", "rubber foot", "vibration damper mount", "machine rubber pad"] },
  "heat-insulating-plates": { keywords: ["heat insulation plate", "mould insulation plate", "thermal insulation plate", "heat resistant sheet", "hot press insulation plate"] },
  "washers-and-shims": { keywords: ["shim washer", "shim plate", "spacer washer", "precision washer", "nylon washer", "thin washer"] },
  plungers: { keywords: ["spring plunger", "ball plunger", "index plunger", "ball plunger screw", "spring loaded pin"] },
  "tension-springs": { keywords: ["extension spring with hook", "extension spring size", "spring with hooks"] },
  "eye-bolts": { keywords: ["eye bolt m12", "eye bolt size chart", "lifting eye bolt", "lifting hook bolt", "hoist ring"] },
  "thread-inserts": { keywords: ["wire thread insert", "thread insert size chart", "thread insert m6", "keylocking insert", "self tapping insert"] },
  "stand-posts-and-clamps": { keywords: ["sensor mounting bracket", "camera mounting stand", "rod clamp holder", "support post", "strut clamp"] },
  "floating-joints": { keywords: ["floating joint for pneumatic cylinder", "cylinder floating joint", "cylinder rod joint"] },
  gears: { keywords: ["gear manufacturer", "machine gear", "industrial gear", "steel gear", "gear module"] },
};
