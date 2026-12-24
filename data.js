/* Looks, weapons, powers, arenas and the timed shots. {A}{B} fighters, {aw}{bw} weapons, {ap}{bp} powers, {W}{L} winner and loser, {g} ground, {s} sky */
var LOOK=[
['Masked swordsman','a lean man of about 25, white shoulder-length braided locs, a smooth metal half-mask covering the nose and jaw with the eyes always visible, a long white coat with gold trim and torn hem, black wrapped forearms'],
['Armoured knight','a tall broad man of about 35, open-faced dark steel helmet with two short swept-back horns, brown skin, mouth and short beard always visible, heavy layered plate armour with glowing seams, a ragged half-cape on the left shoulder'],
['Street fighter','a wiry young woman of about 20, short black hair shaved on one side, a small scar through the left eyebrow, an open cropped bomber jacket, taped fists, loose cargo trousers, bare ankles and worn trainers'],
['Shrine guardian','a tall woman of about 30, floor-length silver hair tied low, calm narrow eyes, layered dark red robes with wide sleeves, wooden bead cord across the chest, one bare shoulder with a circle tattoo'],
['Desert wanderer','a man of about 40, sun-worn dark skin, grey cropped hair, a long sand-coloured scarf that always trails behind him, patched leather vest, one brass mechanical left arm'],
['Fallen prince','a slim man of about 22, long black hair over one eye, pale skin with fine glowing cracks on the neck, a broken crown worn low, a black high-collar coat open over bare bandaged chest'],
['Storm courier','a compact woman of about 25, dark skin, thick curly hair in a high puff, round amber goggles on the forehead, a short waxed raincoat, knee-high boots with metal heels'],
['Old master','a short man of about 70, long white beard tied with a red cord, deep scars on both cheeks, a plain faded grey training robe, straw sandals, a straight back that never bends']];
var WEAP=[['Long curved sword','a long curved single-edged sword with a plain black guard'],['Twin daggers','two short jagged daggers held in reverse grip'],['Giant axe','a huge double-headed axe as tall as its owner'],['Bare fists','bare wrapped fists, no weapon'],['Chain blade','a hooked blade on a long heavy chain'],['Spear','a long plain spear with a leaf-shaped steel tip'],['Staff','a tall iron-ringed wooden staff'],['Broken greatsword','a massive greatsword with its tip snapped off']];
var POW=[['Gold lightning','gold lightning','#ffc545'],['Black fire','black fire with ember-red edges','#ff5a2c'],['White wind','white cutting wind','#f1ede2'],['Crimson chains','crimson chains made of light','#ff3b4e'],['Green spirit beasts','green ghost-light shaped like wolves','#74e08a'],['Violet shadow','violet living shadow','#b57bff'],['Molten glass','orange molten glass shards','#ff9836'],['Ice bloom','pale ice that grows like flowers','#a9ecec']];
var ARENA=[
['Volcano ridge','a black volcanic ridge above slow lava','cracked black rock','a low orange sunset under smoke'],
['Ruined cathedral','a roofless stone cathedral half swallowed by sand','old marble tiles','pale gold morning light with drifting dust'],
['Flooded city','a sunken city street under ankle-deep water','shallow mirror-still water','a red evening sky reflected in the water'],
['Cloud temple','a wide stone platform floating above the clouds','worn stone slabs','deep pink sky with long thin clouds'],
['Night market roof','a rain-soaked rooftop above a lantern-lit market','wet roof tiles','a dark sky glowing amber from the lanterns below'],
['Frozen lake','a huge frozen lake ringed by dead trees','thick clear ice','a white sky with a small cold sun'],
['Bamboo valley','a narrow valley of giant bamboo','packed earth and fallen leaves','green-gold light in broken beams'],
['Dead desert','an endless desert of half-buried giant bones','hard salt crust','a hot copper sky with no clouds']];
/* priority|length weight|shot. Priority 1 is used in every version, 2 from 30 seconds, 3 only at 45 */
var ARC=[
{n:'The stare',one:'{A} and {B} face each other for the first time and the air breaks before they move',end:'{A} on the left and {B} on the right, both leaning into the first step, weapons ready, the ground cracked between them',b:`
1|3|Extreme wide shot, slow push in. {A} stands far left and {B} far right, tiny against {s}.
2|2|Low shot along {g}. Dust rolls past {A}'s feet. The feet do not move.
1|2|Close-up on {A}'s eyes, half in shadow. One slow blink.
1|2|Close-up on {B}'s face, chin raised, a small confident smile.
3|1|Insert: {A}'s fingers close around {aw}.
3|1|Insert: {B} shifts {bw} and the light slides along it.
2|2|Side view, camera glides from {A} to {B} in one move, showing the full distance.
1|2|{B} takes one slow step. {g} cracks under the foot in a clean star shape.
2|2|{ap} wakes around {A}'s shoulders, thin at first, drawn as sharp flat shapes.
2|2|{bp} answers around {B}, wider and louder, pushing the dust away.
1|2|Wide shot. The two powers touch in the middle and a straight line splits the ground between them.
3|1|A single pebble rises off the ground and stops in the air.
3|1|{A} breathes out. The breath is visible.
2|1|Crash zoom into {B}'s eyes as they narrow.
1|1|The pebble drops. Total silence.
1|2|Both lean forward at the same instant, camera low between them, and hold.`},
{n:'First clash',one:'{A} and {B} trade the first real blows and learn how strong the other is',end:'{A} on the left and {B} on the right, sliding apart on one knee each, weapons low, dust hanging between them',b:`
1|1|Both vanish from their spots, leaving two rings of dust.
1|2|Whip pan to the centre. {A}'s {aw} meets {B}'s {bw}, full contact, a white impact frame, then a round shockwave across {g}.
2|1|Close-up on the point of contact, sparks drawn as sharp triangles.
2|1|{B} shoves forward. {A}'s heels carve two lines backwards.
1|2|Tracking shot at ground level. {A} ducks under a wide swing and the wind of it cuts the dust in half.
3|1|{A}'s elbow lands clean in {B}'s ribs, body to body, the cloth folds around it.
1|2|{B} catches {A}'s arm, turns the hip and throws {A} over the shoulder.
2|1|{A} twists in the air, lands on one hand and springs back up.
1|3|One long side-tracking shot: five fast exchanges, block, strike, block, kick, strike, every hit touching.
3|1|Insert: a thin cut opens on {B}'s cheek.
3|1|{B} touches the cut and looks at the fingers.
2|2|Overhead shot. The two circle, footprints drawing a ring in the ground.
2|1|{B} feints high and sweeps low. {A} jumps over it.
1|2|Both strike at once and both land. Impact frame in black and gold, then real colour returns.
3|1|Bodies fly apart in opposite directions, cloth trailing.
1|2|Wide shot. Both slide to a stop on one knee and look up.`},
{n:'Powers revealed',one:'{A} and {B} stop testing each other and show their real powers one step at a time',end:'{A} on the left inside {ap}, {B} on the right inside {bp}, the arena behind them half destroyed',b:`
1|2|{A} stands up slowly and wipes the mouth with the back of one hand.
1|2|{ap} runs from {A}'s chest, down the arms, into {aw}, in that order, clearly readable.
3|1|Close-up: the light of it reflects in {A}'s eyes.
1|2|{A} swings once from far away. {ap} crosses the whole arena as one thin bright arc.
2|1|{B} tilts the head. The arc passes by a hair and cuts a pillar or cliff behind in half.
3|1|The cut piece slides down behind {B} without a sound.
2|2|{B} laughs once, looks at the damage, then back at {A}.
1|2|{bp} pours out of the ground around {B}, climbs the legs and the back and stands up behind like a second body.
1|2|{B} throws one open palm forward. {bp} races across {g} in a straight line towards {A}.
2|2|{A} runs beside it, camera tracking low, debris exploding one step behind.
3|1|{A} kicks off a falling rock.
2|2|From the air {A} fires three arcs. {B} breaks two with {bw}.
1|2|The third arc hits. Impact frame, speed lines, {B} pushed back ten steps.
3|1|{B} lowers the arms. Smoke curls off them.
2|1|Crash zoom out from {B}'s face to the full ruined arena.
1|2|Both powers rise to full height, facing each other across the frame.`},
{n:'The fall',one:'{B} takes control and beats {A} down until {A} cannot stand',end:'{A} lying on the left in a broken crater, one hand open, {B} standing on the right looking down',b:`
1|1|{B} is suddenly inside {A}'s guard. No travel shown, only the dust arriving late.
1|2|{B}'s knee lands in {A}'s stomach. Hold on the contact for three drawings.
2|1|{A}'s eyes go wide, the background drops to flat dark colour.
2|2|{B} grabs {A} by the collar and drags {A} through {g}, camera beside them at full speed.
1|2|{B} throws {A} straight up.
3|1|View from above: {A} rises towards the lens, limp.
1|2|{B} appears over {A} and brings both hands down. {A} drops like a stone.
1|2|Ground level: the impact, a ring of {g} lifts and hangs in the air.
3|1|The pieces fall one by one.
2|2|Smoke. {A} tries to push up on one arm. The arm shakes.
3|1|Insert: {aw} lying out of reach, or the fists slowly opening.
2|2|{B} walks in, feet only, slow, each step heavy.
2|1|{A}'s view: {B} blurred against {s}.
1|2|{B} says nothing, turns the head and looks away as if it is already finished.
3|1|{A}'s arm gives out.
1|2|Slow pull up from the crater. {A} lies still, {B} stands at the edge.`},
{n:'The rise',one:'{A} refuses to stay down and wakes a stronger form',end:'{A} on the left standing tall in a new glowing form, {B} on the right half turned back in surprise',b:`
1|3|Black frame. A slow heartbeat. A thin line of {ap} appears with each beat.
2|2|Memory, soft faded colour: {A} as a child, sitting alone, tying a cloth around small hands.
2|1|The child looks up at the lens.
1|1|Hard cut: {A}'s eye opens, full screen.
1|2|{A}'s fingers press into {g} and the stone bends around them.
3|1|{B}'s head turns slightly.
1|2|{A} rises, back to the camera, one knee, then both feet.
2|2|{ap} circles the body slowly, close, controlled, no longer wild.
3|1|Insert: old wounds close into thin glowing lines.
2|2|The outfit changes piece by piece: shoulders, arms, chest, each piece drawn landing with a small flash.
3|1|Hair and cloth lift as if under water.
1|2|A column of {ap} breaks the clouds. Wide shot, tiny figures, huge light.
2|2|{B} raises an arm to block the wind, coat or cape snapping behind.
3|1|The light shuts off at once. Quiet.
1|2|Slow push in on {A}, new form, calm face, eyes glowing.
1|2|{A} takes one step and {B} steps back without meaning to.`},
{n:'The true form',one:'{B} answers by letting out something far bigger',end:'{A} on the left, small and steady, {B} on the right as a giant form filling the sky behind',b:`
1|2|{B} looks at the foot that stepped back, then laughs quietly.
2|2|{B} drops {bw} or opens both fists. It lands and the sound is far too heavy.
1|2|Cracks of {bp} open across {B}'s armour, clothes and skin, from the heart outwards.
3|1|Close-up on one crack, light moving inside it.
1|3|{bp} bursts upwards and builds a giant shape around {B}: ribs first, then arms, then a horned head.
2|2|Low angle. The giant's shadow slides over {A} and past the camera.
3|1|{A}'s hair moves in the wind. {A} does not.
1|2|The giant's hand comes down like a falling building.
1|2|{A} stops it with one arm raised. {g} sinks in a perfect circle.
2|1|{A}'s knees bend, teeth set.
2|2|{A} slides sideways, the hand crashes, and {A} runs up the giant arm. Camera follows close behind.
3|1|Shards of {bp} shoot up from the arm. {A} weaves between three of them.
3|1|{A} leaps off the shoulder.
1|2|Slash across the giant's chest, {ap} drawn as one long clean line.
2|2|The giant staggers, then the line closes. It is not enough.
1|2|Wide shot. {A} lands and looks up at the full size of it.`},
{n:'Last strike',one:'{W} and {L} put everything into one final blow and only one is left standing',end:'{W} standing with the back to {L}, {L} frozen in place behind, a thin line of light between them',b:`
1|2|{A} closes the eyes. Every sound drops out.
1|2|{ap} shrinks from the whole sky into one point on {A}'s weapon or fist.
1|2|{B}'s giant form folds inwards into {B}, denser and brighter.
2|1|Split screen, two pairs of eyes.
3|1|A drop of sweat falls past the lens.
2|2|Both start to run. Side view, the camera races between them.
2|1|Feet only, {g} breaking behind each step.
1|2|They jump. Two trails, {ap} and {bp}, cross and circle each other in the sky.
3|2|The trails clash three times, each time higher, each with a round shockwave.
3|1|Close-up on {A} shouting without sound.
3|1|Close-up on {B} shouting without sound.
2|1|Both fall towards each other, weapons back.
1|2|Contact. Pure white frame, black ink lines only, held.
1|2|Colour returns slowly. They have passed each other and stand back to back.
2|2|Nothing moves. Dust drifts through the frame.
1|2|A thin line of light appears across {L}'s chest. {W} lowers the head.`},
{n:'After the storm',one:'{W} and {L} share a quiet last moment and the arena goes still',end:'{W} walking away small under the open sky, the broken arena behind',b:`
1|2|{L} drops to one knee, then smiles for the first time.
2|2|{L}'s power breaks into small bits of light that float up like sparks from a fire.
1|2|{W} turns around and walks back slowly.
3|1|Insert: {W}'s hand, cut and shaking, still open.
1|2|{W} holds the hand out to {L}.
2|2|{L} looks at the hand for a long moment.
1|2|{L} takes it. Close-up on the grip.
3|2|Behind them the last standing piece of the arena finally falls. Neither looks.
2|2|The clouds open and {s} softens over both faces.
2|1|{L} says one short line and looks away.
3|1|{W} almost smiles.
3|1|Wind lifts the dust off {g} and shows the full ring of damage.
2|2|High wide shot, two small figures in a huge scar in the ground.
1|2|{W} walks past the camera, out of focus, then clear.
3|2|{L} stays behind, sitting, looking up.
1|3|Very wide final shot, slow pull back. {W} walks towards the light. Hold.`}];
var SOLO={n:'Full fight in one clip',one:'{A} and {B} fight from the first stare to the last strike and {W} wins',end:'{W} standing, {L} on one knee behind, dust settling',b:`
1|2|Extreme wide shot. {A} far left, {B} far right, still, under {s}.
3|1|Close-up on {A}'s eyes.
3|1|Close-up on {B}'s eyes.
1|1|Both vanish, leaving two rings of dust.
1|2|{aw} meets {bw} in the centre. White impact frame, round shockwave.
2|2|Side-tracking shot, four fast exchanges, every hit touching.
2|1|{B} catches {A}'s arm and throws {A} hard into {g}.
1|2|{bp} pours out around {B} and races along the ground.
3|1|{A} is swallowed by it. Black frame.
2|2|A single thin line of {ap} cuts the black open.
1|2|{A} steps out, eyes glowing, {ap} tight around the body.
3|2|{A} walks, then runs, camera low beside the feet.
2|1|Both jump, trails of {ap} and {bp} crossing in the air.
1|2|Contact. Pure white frame, black ink lines only, held.
2|1|They land back to back. Silence.
1|2|{L} drops to one knee. {W} lowers the head. Slow pull back.`};
var FIGHTS=[
{t:'The lava duel',a:['Kaelo',0,0,0],b:['Dravorn',1,2,1],r:0,w:'A'},
{t:'Rooftop at midnight',a:['Rika',2,3,3],b:['Vessin',5,1,5],r:4,w:'A'},
{t:'The last guardian',a:['Ona',3,6,2],b:['Morrun',1,7,6],r:3,w:'B'},
{t:'Bones of giants',a:['Tarek',4,4,6],b:['Ilvane',5,0,7],r:7,w:'A'},
{t:'Master and student',a:['Suli',6,5,0],b:['Old Bao',7,6,4],r:6,w:'B'},
{t:'Red water',a:['Nyra',3,0,4],b:['Corvek',1,2,3],r:2,w:'A'},
{t:'Winter verdict',a:['Ashel',5,7,1],b:['Yumeka',2,1,7],r:5,w:'B'},
{t:'Prayer in the sand',a:['Zuri',6,1,0],b:['Halven',4,3,6],r:1,w:'A'}];
var WORDS={
'Hits':['Impact frame|One or two drawings in black, white and one colour at the moment of contact','Hit stop|The picture freezes for two or three drawings on contact, then snaps back','Body-to-body contact|The fist or blade really touches and the body bends around it','Shockwave ring|A clean round line pushes dust away from the hit','Delayed damage|The cut or crack appears one second after the hit'],
'Camera':['Crash zoom|A very fast zoom into the eyes or the fist','Whip pan|The camera snaps sideways and blurs between two fighters','Side-tracking shot|The camera runs next to them at the same speed','Low angle|The camera sits near the ground and looks up, so they look huge','Slow pull back|The camera drifts away to show the damage'],
'Drawing':['Smear frame|The arm or blade is stretched into one long shape for a single drawing','Speed lines|Straight sharp lines that show direction','Held key pose|A strong pose stays still before the fast move','Two-tone cel shadow|One flat light colour and one hard shadow, no soft blending','Drawn on twos|Each drawing stays for two frames, so it feels like TV anime'],
'Powers':['Step-by-step power|It starts at the chest, moves to the arm, then the weapon','Sharp-shape effects|Fire, sparks and smoke drawn with hard edges, not foggy glow','Light trail|A line of colour stays behind the moving fighter','Aura push|Dust and cloth move away from the body when power rises','Quiet before release|All light and sound drop out for half a second first']};
var FIX=[
['The face keeps changing','Attach the character sheet to every clip. Then add this line.','The face is identical to the character sheet in every shot: same eyes, same scars, same hair shape. The face is never covered.'],
['The hits don\'t touch','The AI is keeping them apart. Say where the hit lands.','Every strike makes full contact with the body or the weapon. The hit body bends and reacts in the same shot.'],
['Too many cuts, hard to follow','Go down to one idea per shot and give each shot more time.','No extra cuts beyond the shot list. Hold each shot for its full written time.'],
['They swap sides','Lock the left and right side.','{A} always stays on the left of the frame and {B} always stays on the right unless a shot says they cross.'],
['It looks 3D or plastic','Push it back to drawn lines.','Flat hand-drawn 2D animation only. No 3D render, no plastic skin, no soft gradients, no lens blur.'],
['The next clip jumps','Use the last picture of clip 1 as the start frame of clip 2.','The first frame is exactly the attached start frame. Same poses, same light, same damage on the ground.'],
['Extra arms or weapons','Count them for the AI.','Each fighter has two arms, two legs and only the weapon on the character sheet. No duplicates.'],
['Effects hide the fight','Keep the bodies in front.','Effects stay behind or beside the fighters. The bodies are always readable.']];
