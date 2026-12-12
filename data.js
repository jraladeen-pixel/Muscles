// Exercise + muscle data (generated from the earlier version)
const GT={chest:"Chest",shoulders:"Shoulders",biceps:"Biceps",triceps:"Triceps",forearms:"Forearms",core:"Core / Abs",back:"Back",glutes:"Glutes",quads:"Quads",inner:"Inner Thighs",hams:"Hamstrings",calves:"Calves & Shins"};

// Exercises, best first: "gym list" / "home list" separated by |
const E=(a,b)=>({gym:a.split("|"),home:b.split("|")});
const GE={
chest:E("Barbell Bench Press|Incline Dumbbell Press|Cable Fly|Chest Dips|Machine Chest Press","Push-Ups|Feet-Elevated Push-Ups|Wide-Grip Push-Ups|Archer Push-Ups"),
shoulders:E("Seated Dumbbell Shoulder Press|Dumbbell Lateral Raise|Face Pull|Reverse Pec Deck|Arnold Press","Pike Push-Ups|Band Lateral Raise|Band Face Pull|Backpack Overhead Press|Plank Shoulder Taps"),
biceps:E("Incline Dumbbell Curl|Barbell Curl|Hammer Curl|Preacher Curl|Cable Curl","Chin-Ups|Band Curl|Backpack Curl|Towel Isometric Curl"),
triceps:E("Close-Grip Bench Press|Overhead Cable Extension|Rope Pushdown|Weighted Dips|Skull Crushers","Diamond Push-Ups|Bench Dips|Overhead Backpack Extension|Band Pushdown|Bodyweight Triceps Extension"),
forearms:E("Barbell Wrist Curl|Reverse Curl|Farmer’s Carry|Reverse Wrist Curl","Dead Hang|Water-Bottle Wrist Curl|Reverse Wrist Curl|Towel Wring"),
core:E("Cable Crunch|Hanging Leg Raise|Ab Wheel Rollout|Cable Woodchop|Decline Sit-Up","Plank|Dead Bug|Lying Leg Raise|Bicycle Crunch|Mountain Climbers"),
back:E("Pull-Ups / Lat Pulldown|Barbell Row|Seated Cable Row|One-Arm Dumbbell Row|Back Extension","Pull-Ups|Inverted Row|Backpack Bent-Over Row|Band Row|Superman Hold"),
glutes:E("Barbell Hip Thrust|Romanian Deadlift|Bulgarian Split Squat|Cable Kickback|Walking Lunges","Single-Leg Glute Bridge|Bulgarian Split Squat|Reverse Lunge|Donkey Kicks|Frog Pumps"),
quads:E("Barbell Back Squat|Leg Press|Hack Squat|Leg Extension|Bulgarian Split Squat","Bulgarian Split Squat|Tempo Squat (3-sec lowering)|Reverse Lunge|Step-Ups|Wall Sit"),
inner:E("Adductor Machine|Sumo Squat|Cable Hip Adduction|Copenhagen Plank","Copenhagen Plank|Sumo Squat|Side Lunge (Cossack)|Pillow Squeeze Hold"),
hams:E("Romanian Deadlift|Lying Leg Curl|Seated Leg Curl|Good Morning|Glute-Ham Raise","Nordic Curl|Single-Leg Romanian Deadlift|Towel Slide Leg Curl|Single-Leg Glute Bridge"),
calves:E("Standing Calf Raise|Seated Calf Raise|Leg Press Calf Raise|Tibialis Raise","Single-Leg Calf Raise (on a step)|Slow Double-Leg Calf Raise|Jump Rope|Wall Tibialis Raise")
};
// Detailed muscles (missing ones fall back to their group)
const ME={
upperChest:E("Incline Barbell Press|Incline Dumbbell Press|Low-to-High Cable Fly|Incline Machine Press","Feet-Elevated Push-Ups|Archer Push-Ups|Band Low-to-High Fly"),
lowerChest:E("Flat Barbell Bench Press|Chest Dips|High-to-Low Cable Fly|Decline Dumbbell Press","Push-Ups|Chair Dips (lean forward)|Hands-Elevated Push-Ups|Band High-to-Low Fly"),
frontDelt:E("Overhead Barbell Press|Machine Shoulder Press|Plate Front Raise|Arnold Press","Pike Push-Ups|Backpack Overhead Press|Band Front Raise"),
sideDelt:E("Dumbbell Lateral Raise|Cable Lateral Raise|Machine Lateral Raise|Wide-Grip Upright Row","Band Lateral Raise|Water-Bottle Lateral Raise|Prone Y Raise"),
rearDelt:E("Reverse Pec Deck|Face Pull|Bent-Over Dumbbell Rear Fly|Cable Rear Delt Fly","Band Pull-Apart|Prone Rear Delt Raise|Bent-Over Water-Bottle Fly|Band Face Pull"),
tricepsLong:E("Overhead Cable Extension|Overhead Dumbbell Extension|Skull Crushers|Close-Grip Bench Press","Overhead Backpack Extension|Bench Dips|Band Overhead Extension|Bodyweight Skull Crushers"),
tricepsLateral:E("Rope Pushdown|Straight-Bar Pushdown|Reverse-Grip Pushdown|Close-Grip Bench Press","Diamond Push-Ups|Band Pushdown|Close-Grip Push-Ups|Bench Dips"),
forearmFlexors:E("Barbell Wrist Curl|Farmer’s Carry|Behind-the-Back Wrist Curl|Plate Pinch Hold","Dead Hang|Water-Bottle Wrist Curl|Towel Wring|Grip Squeezes"),
forearmExtensors:E("Reverse Wrist Curl|Reverse Curl|Hammer Curl|Wrist Roller","Reverse Wrist Curl (bottle or backpack)|Backpack Reverse Curl|Band Wrist Extension"),
upperAbs:E("Cable Crunch|Decline Sit-Up|Machine Crunch|Ab Wheel Rollout","Crunches|Sit-Ups|Hollow Body Hold|Plank"),
lowerAbs:E("Hanging Leg Raise|Captain’s Chair Leg Raise|Hanging Knee Raise|Decline Reverse Crunch","Reverse Crunch|Lying Leg Raise|Flutter Kicks|Dead Bug"),
obliques:E("Cable Woodchop|Pallof Press|Dumbbell Side Bend|Hanging Oblique Knee Raise","Side Plank|Bicycle Crunch|Russian Twist|Standing Oblique Crunch"),
upperTraps:E("Barbell Shrug|Dumbbell Shrug|Farmer’s Carry|Rack Pull","Backpack Shrug|Water-Jug Shrug|Band Shrug|Prone Y Raise"),
midBack:E("Chest-Supported Row|Seated Cable Row (wide grip)|Face Pull|Reverse Pec Deck","Inverted Row|Band Row|Band Pull-Apart|Prone Y-T-W Raise"),
lats:E("Pull-Ups|Lat Pulldown|One-Arm Dumbbell Row|Straight-Arm Pulldown","Pull-Ups|Chin-Ups|Inverted Row|Band Lat Pulldown"),
lowerBack:E("Back Extension (45 degree)|Barbell Deadlift|Good Morning|Reverse Hyperextension","Superman Hold|Bird Dog|Bodyweight Good Morning|Reverse Hyperextension (bed edge)"),
gluteMax:E("Barbell Hip Thrust|Romanian Deadlift|Cable Pull-Through|Walking Lunges","Single-Leg Hip Thrust (couch)|Single-Leg Glute Bridge|Bulgarian Split Squat|Frog Pumps"),
gluteMed:E("Cable Hip Abduction|Hip Abduction Machine|Banded Lateral Walk|Single-Leg Romanian Deadlift","Side-Lying Leg Raise|Banded Lateral Walk|Fire Hydrants|Curtsy Lunge"),
outerQuad:E("Barbell Back Squat|Hack Squat|Leg Press|Leg Extension","Tempo Squat|Bulgarian Split Squat|Step-Ups|Wall Sit"),
rectus:E("Leg Extension (lean back)|Front Squat|Sissy Squat","Sissy Squat|Reverse Nordic Curl|Upright-Torso Lunge"),
innerQuad:E("Heel-Elevated Squat|Hack Squat (feet low)|Leg Extension (pause at top)|Cable Terminal Knee Extension","Heel-Elevated Squat|Spanish Squat (band)|Band Terminal Knee Extension|Step-Ups"),
outerHam:E("Lying Leg Curl|Romanian Deadlift|Seated Leg Curl (toes out)|Good Morning","Single-Leg Romanian Deadlift|Nordic Curl|Towel Slide Leg Curl|Hamstring Bridge Hold"),
innerHam:E("Romanian Deadlift|Seated Leg Curl (toes in)|Glute-Ham Raise|Sumo Deadlift","Nordic Curl|Towel Slide Leg Curl|Hamstring Walkouts|Single-Leg Romanian Deadlift"),
gastroc:E("Standing Calf Raise|Donkey Calf Raise|Leg Press Calf Raise","Single-Leg Calf Raise (straight knee)|Calf Raise on a Step|Jump Rope"),
soleus:E("Seated Calf Raise|Bent-Knee Barbell Calf Raise|Leg Press Calf Raise (bent knee)","Seated Calf Raise (backpack on knees)|Bent-Knee Wall Calf Raise|Slow Single-Leg Bent-Knee Raise"),
tibialis:E("Tibialis Raise (bar or machine)|Cable Toe Pull|Heel Walks","Wall Tibialis Raise|Heel Walks|Band Toe Raise")
};


const META=[{"id": "obliques", "name": "Obliques", "group": "core"}, {"id": "upperChest", "name": "Upper Chest", "group": "chest"}, {"id": "lowerChest", "name": "Mid & Lower Chest", "group": "chest"}, {"id": "frontDelt", "name": "Front Delts", "group": "shoulders"}, {"id": "sideDelt", "name": "Side Delts", "group": "shoulders"}, {"id": "biceps", "name": "Biceps", "group": "biceps"}, {"id": "forearmFlexors", "name": "Forearm Flexors (Inner)", "group": "forearms"}, {"id": "upperAbs", "name": "Upper Abs", "group": "core"}, {"id": "lowerAbs", "name": "Lower Abs", "group": "core"}, {"id": "adductors", "name": "Adductors (Inner Thigh)", "group": "inner"}, {"id": "outerQuad", "name": "Outer Quad (Vastus Lateralis)", "group": "quads"}, {"id": "rectus", "name": "Rectus Femoris (Front Quad)", "group": "quads"}, {"id": "innerQuad", "name": "Inner Quad (Teardrop)", "group": "quads"}, {"id": "tibialis", "name": "Shins (Tibialis)", "group": "calves"}, {"id": "lats", "name": "Lats", "group": "back"}, {"id": "lowerBack", "name": "Lower Back", "group": "back"}, {"id": "midBack", "name": "Mid Back (Traps & Rhomboids)", "group": "back"}, {"id": "upperTraps", "name": "Upper Traps", "group": "back"}, {"id": "rearDelt", "name": "Rear Delts", "group": "shoulders"}, {"id": "tricepsLateral", "name": "Triceps (Lateral Head)", "group": "triceps"}, {"id": "tricepsLong", "name": "Triceps (Long Head)", "group": "triceps"}, {"id": "forearmExtensors", "name": "Forearm Extensors (Outer)", "group": "forearms"}, {"id": "gluteMax", "name": "Gluteus Maximus", "group": "glutes"}, {"id": "gluteMed", "name": "Gluteus Medius (Side Glute)", "group": "glutes"}, {"id": "outerHam", "name": "Outer Hamstring (Biceps Femoris)", "group": "hams"}, {"id": "innerHam", "name": "Inner Hamstring", "group": "hams"}, {"id": "gastroc", "name": "Calves (Gastrocnemius)", "group": "calves"}, {"id": "soleus", "name": "Soleus (Lower Calf)", "group": "calves"}];

// Body parts as loft stations (ascending y): [y, radiusX, radiusZ, centerX, centerZ]. Left side (+x) for arm/leg.
const PARTS={
torso:[[.78,.14,.10,0,0],[.86,.175,.115,0,0],[.94,.185,.12,0,0],[1.02,.168,.108,0,0],[1.10,.155,.10,0,0],[1.18,.163,.105,0,.005],[1.26,.178,.115,0,.008],[1.34,.195,.125,0,.01],[1.42,.20,.112,0,0],[1.47,.19,.09,0,-.005],[1.51,.11,.072,0,0],[1.55,.058,.058,0,.005],[1.62,.054,.056,0,.01]],
arm:[[.84,.027,.022,.335,0],[.92,.033,.03,.328,0],[1.02,.046,.044,.318,0],[1.12,.040,.040,.30,0],[1.15,.041,.041,.293,0],[1.22,.047,.046,.282,0],[1.30,.052,.05,.268,0],[1.38,.056,.054,.252,0],[1.44,.052,.05,.238,0]],
leg:[[.04,.036,.04,.073,.005],[.12,.033,.036,.073,0],[.25,.045,.05,.075,-.005],[.36,.058,.064,.078,-.012],[.43,.056,.062,.08,-.005],[.50,.055,.06,.082,.005],[.56,.066,.07,.085,.01],[.66,.082,.085,.09,.01],[.78,.092,.095,.093,.005],[.90,.10,.10,.095,0]]
};
// Female torso: narrower shoulders and waist, wider hips
const TORSO_F=[[.78,.145,.105,0,0],[.86,.19,.12,0,0],[.94,.205,.13,0,0],[1.02,.17,.108,0,0],[1.10,.135,.092,0,0],[1.17,.143,.098,0,.005],[1.25,.158,.11,0,.012],[1.32,.17,.12,0,.02],[1.40,.172,.105,0,0],[1.45,.165,.085,0,0],[1.49,.095,.068,0,0],[1.53,.05,.052,0,.005],[1.58,.048,.052,0,.01]];

// Muscle placement: [id, part, y, angle around part (0 = front, PI/2 = outer side, PI = back), width, height, thickness, tilt]
// Everything is mirrored to the other side automatically.
const SPEC=[
["upperChest","torso",1.385,.62,.15,.06,.05,.18],
["lowerChest","torso",1.29,.58,.17,.075,.05,0],
["upperAbs","torso",1.19,.2,.07,.07,.04,0],["upperAbs","torso",1.115,.2,.07,.065,.04,0],
["lowerAbs","torso",1.04,.2,.07,.065,.04,0],["lowerAbs","torso",.965,.2,.065,.06,.035,0],
["obliques","torso",1.08,1.0,.09,.20,.04,0],
["upperTraps","torso",1.47,2.7,.16,.08,.04,0],
["midBack","torso",1.34,2.75,.11,.12,.04,0],
["lats","torso",1.20,2.2,.15,.24,.045,-.5],
["lowerBack","torso",1.05,2.95,.06,.17,.04,0],
["gluteMax","torso",.93,2.55,.14,.13,.07,0],
["gluteMed","torso",1.03,2.0,.10,.075,.04,0],
["frontDelt","arm",1.395,.25,.06,.11,.05,0],
["sideDelt","arm",1.405,1.5,.06,.11,.05,0],
["rearDelt","arm",1.395,2.85,.06,.10,.05,0],
["biceps","arm",1.25,.1,.055,.17,.045,0],
["tricepsLateral","arm",1.25,2.44,.045,.17,.04,0],
["tricepsLong","arm",1.25,3.84,.045,.17,.04,0],
["forearmFlexors","arm",1.0,-.5,.05,.2,.035,0],
["forearmExtensors","arm",1.0,2.4,.05,.2,.035,0],
["outerQuad","leg",.70,.95,.065,.27,.045,0],
["rectus","leg",.72,0,.065,.29,.05,0],
["innerQuad","leg",.57,-.8,.05,.13,.04,0],
["adductors","leg",.78,-1.5,.055,.22,.04,0],
["tibialis","leg",.30,.55,.04,.2,.028,0],
["outerHam","leg",.70,2.3,.065,.27,.045,0],
["innerHam","leg",.70,3.98,.06,.27,.045,0],
["gastroc","leg",.40,2.65,.05,.16,.045,0],["gastroc","leg",.40,3.63,.05,.16,.045,0],
["soleus","leg",.26,3.14,.07,.13,.035,0]
];
