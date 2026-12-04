import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Desk-break week, 5 min a day, no equipment. Gentle moves only — never bounce, force, or hold your breath. Each day ends: in 4, out 6, 3 breaths.
Mon 9:30 Shoulders: roll back x10; elbow circles x8 each way; clasp hands behind back, lift, hold 10s.
Tue 11:00 Eyes: gaze far 20s; palms over eyes 15s; slow blinks x10; jaw open 5s x3.
Wed 1:30 Spine: cat-cow x8; arm up, lean side to side, hold 10s each; gentle twist, hold 10s each.
Thu 10:15 Hands: palms together, lower, hold 10s; fingers wide 5s x5; wrists back, hold 10s each.
Fri 3:30 Hips & legs: knee lifts x10 each; toe taps x20; desk heel lifts x12; step back, bend knee, hold 10s each.
Sat 10:00 Posture: ear to shoulder 10s each; press hands into desk 5s x5; stretch tall 15s.
Sun 11:00 Full reset: 5 shoulder rolls, 10 slow blinks, 5 knee lifts, one side bend each way, then in 4, out 6, 5 breaths.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the entry must be non-empty and within the 1–1000 character gate.
// Fail loudly instead of writing a bad entry.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} is outside the 1–1000 character gate`);
}

// Safe output: only ever overwrite the entry.txt file we own. Never delete
// the output directory itself or any other file inside it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
