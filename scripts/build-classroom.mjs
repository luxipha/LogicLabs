import fs from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {build} from 'esbuild';

const root = process.cwd();
const outdir = path.join(root, 'docs');
const assetsDir = path.join(outdir, 'assets');
const modelsDir = path.join(outdir, 'models');
const publicAssetsDir = path.join(root, 'public/assets');
const banknoteActivitiesDir = path.join(root, 'public/banknote-activities');
const elevatorActivitiesDir = path.join(root, 'public/elevator-activities');
const frogActivitiesDir = path.join(root, 'public/frog-activities');
const publicBasePath = (process.env.PUBLIC_BASE_PATH ?? '/LogicLabs/').replace(/\/?$/, '/');

// Regenerate scoped lesson stylesheets from canonical sources, awaiting them.
const {run: runScoping} = await import('./scope-css.mjs');
await runScoping();

await fs.rm(outdir, {recursive: true, force: true});
await fs.mkdir(assetsDir, {recursive: true});
await fs.mkdir(modelsDir, {recursive: true});
await fs.copyFile(path.join(root, 'public/models/cup_anemometer_and_wind_vane.glb'), path.join(modelsDir, 'cup_anemometer_and_wind_vane.glb'));

// Classroom illustrations are referenced as app-relative static assets.
await fs.cp(publicAssetsDir, assetsDir, {recursive: true});
const mudslideCodeDir = path.join(root, 'src/assets/mudslide/code');
await fs.mkdir(path.join(assetsDir, 'mudslide-code'), {recursive: true});
for (let step = 1; step <= 8; step++) {
  await fs.copyFile(path.join(mudslideCodeDir, `${step}.png`), path.join(assetsDir, 'mudslide-code', `${step}.png`));
}
// Earthquake's seven progressive coding images.
await fs.mkdir(path.join(assetsDir, 'earthquake-code'), {recursive: true});
for (let step = 1; step <= 7; step++) {
  for (const prefix of ['', 'full-']) {
    await fs.copyFile(path.join(root, 'src/assets/earth_quake/code', `${prefix}${step}.png`), path.join(assetsDir, 'earthquake-code', `${prefix}${step}.png`));
  }
}
// Field Goal: cached official MakeCode programs using the pinned Nezha2 extension.
const fieldGoalStages = JSON.parse(await fs.readFile(path.join(root, 'src/lessons/field-goal/coding-stages.json'), 'utf8'));
await fs.mkdir(path.join(assetsDir, 'field-goal-code'), {recursive: true});
for (let step = 1; step <= fieldGoalStages.stages.length; step++) {
  const stacks = ['full', 'start', ...(step >= 3 ? ['forever'] : []), ...(step >= 4 ? ['button'] : []), ...(step === 6 ? ['ending'] : [])];
  for (const stack of stacks) {
    await fs.copyFile(path.join(root, 'src/assets/field-goal/code/rendered', `${stack}-${step}.png`), path.join(assetsDir, 'field-goal-code', `${stack}-${step}.png`));
  }
}
// Microbit Earth Quake Alert: cached, authentic MakeCode teaching cards.
const alertStages = JSON.parse(await fs.readFile(path.join(root, 'src/lessons/earth-quake-alert/coding-stages.json'), 'utf8'));
// Dragster: cached authentic Bricks4Kidz + NeoPixel progressive cards.
const dragsterStages = JSON.parse(await fs.readFile(path.join(root, 'src/lessons/dragster/coding-stages.json'), 'utf8'));
await fs.mkdir(path.join(assetsDir, 'dragster-code'), {recursive: true});
for (let step = 1; step <= dragsterStages.stages.length; step++) {
  for (const prefix of ['', 'full-']) {
    await fs.copyFile(path.join(root, 'src/assets/dragster/code', `${prefix}${step}.png`), path.join(assetsDir, 'dragster-code', `${prefix}${step}.png`));
  }
  await fs.copyFile(path.join(root, 'src/assets/dragster/code/rendered', `${step}.png`), path.join(assetsDir, 'dragster-code', `blocks-${step}.png`));
  await fs.copyFile(path.join(root, 'src/assets/dragster/code/rendered', `full-${step}.png`), path.join(assetsDir, 'dragster-code', `full-blocks-${step}.png`));
}
// Cached official MakeCode/Nezha exports: no network needed for classroom builds.
const elephantStages = JSON.parse(await fs.readFile(path.join(root, 'src/lessons/elephant/coding-stages.json'), 'utf8'));
await fs.mkdir(path.join(assetsDir, 'elephant-code'), {recursive: true});
for (let step = 1; step <= elephantStages.stages.length; step++) {
  for (const prefix of ['', 'full-']) {
    await fs.copyFile(path.join(root, 'src/assets/elephant/code', `${prefix}${step}.png`), path.join(assetsDir, 'elephant-code', `${prefix}${step}.png`));
  }
  await fs.copyFile(path.join(root, 'src/assets/elephant/code/rendered', `${step}.png`), path.join(assetsDir, 'elephant-code', `blocks-${step}.png`));
}
await fs.mkdir(path.join(assetsDir, 'earthquake-alert-code'), {recursive: true});
for (let step = 1; step <= alertStages.stages.length; step++) {
  for (const prefix of ['', 'full-']) {
    const filename = `${prefix}${step}.png`;
    await fs.copyFile(path.join(root, 'src/assets/earth_quake_alert/code', filename), path.join(assetsDir, 'earthquake-alert-code', filename));
  }
}
// Keep the supplied coding images in numeric order at stable public URLs.
const ultrasonicCodeDir = path.join(root, 'public/ultrasonic_code');
await fs.mkdir(path.join(assetsDir, 'ultrasonic-code'), {recursive: true});
for (let step = 1; step <= 5; step++) {
  await fs.copyFile(path.join(ultrasonicCodeDir, `${step}.png`), path.join(assetsDir, 'ultrasonic-code', `${step}.png`));
}
const trexCodeDir = path.join(root, 'src/assets/trex/code');
await fs.mkdir(path.join(assetsDir, 'trex-code'), {recursive: true});
for (let step = 1; step <= 14; step++) {
  await fs.copyFile(path.join(trexCodeDir, `${step}.png`), path.join(assetsDir, 'trex-code', `${step}.png`));
}
const fanCodeDir = path.join(root, 'src/assets/fan/code');
await fs.mkdir(path.join(assetsDir, 'fan-code'), {recursive: true});
for (let step = 1; step <= 15; step++) {
  await fs.copyFile(path.join(fanCodeDir, `${step}.png`), path.join(assetsDir, 'fan-code', `${step}.png`));
}
const compassCodeDir = path.join(root, 'src/assets/compass/code');
await fs.mkdir(path.join(assetsDir, 'compass-code'), {recursive: true});
for (let step = 1; step <= 13; step++) {
  await fs.copyFile(path.join(compassCodeDir, `${step}.png`), path.join(assetsDir, 'compass-code', `${step}.png`));
}
const salmonCodeDir = path.join(root, 'src/assets/salmon/code');
await fs.mkdir(path.join(assetsDir, 'salmon-code'), {recursive: true});
for (let step = 1; step <= 11; step++) {
  await fs.copyFile(path.join(salmonCodeDir, `${step}.png`), path.join(assetsDir, 'salmon-code', `${step}.png`));
}
await fs.cp(elevatorActivitiesDir, path.join(outdir, 'elevator-activities'), {recursive: true});
await fs.cp(frogActivitiesDir, path.join(outdir, 'frog-activities'), {recursive: true});
await fs.cp(banknoteActivitiesDir, path.join(outdir, 'banknote-activities'), {recursive: true});

await build({
  entryPoints: [path.join(root, 'src/app/index.tsx')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  outdir: assetsDir,
  entryNames: '[name]',
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
  jsx: 'automatic',
  // React's package entry selects its production runtime only when this is inlined.
  define: {'process.env.NODE_ENV': '"production"'},
  minify: true,
  sourcemap: false,
  loader: {'.json': 'json', '.png': 'file', '.jpg': 'file', '.jpeg': 'file'},
});

// Lazy lesson imports produce separate CSS files. The static shell only loads
// index.css, so merge those scoped styles into it before removing the chunks.
const chunkDir = path.join(assetsDir, 'chunks');
const chunkCssFiles = (await fs.readdir(chunkDir)).filter((file) => file.endsWith('.css'));
for (const file of chunkCssFiles) {
  const css = await fs.readFile(path.join(chunkDir, file), 'utf8');
  await fs.appendFile(path.join(assetsDir, 'index.css'), `\n/* ${file} */\n${css}`);
  await fs.rm(path.join(chunkDir, file));
}

// The base path keeps asset URLs inside the GitHub Pages project URL rather
// than incorrectly resolving them from luxipha.github.io's domain root.
const sourceShell = await fs.readFile(path.join(root, 'src/app/index.html'), 'utf8');
const shell = sourceShell.replace('{{BASE_PATH}}', publicBasePath);
await fs.writeFile(path.join(outdir, 'index.html'), shell);

// Emit directory indexes so static hosts can serve `/lessons/<slug>` without
// an SPA rewrite. Each is the same shell; the SPA reads the requested path.
const lessonRoutes = [
  '/lessons/airplane',
  '/lessons/butterfly',
  '/lessons/button-golfer',
  '/lessons/mobile-radar',
  '/lessons/bee',
  '/lessons/elevator',
  '/lessons/monster-truck',
  '/lessons/trex-fossil',
  '/lessons/electric-tractor',
  '/lessons/banknote-verifier',
  '/lessons/printer',
  '/lessons/soccer',
  '/lessons/seesaw',
  '/lessons/kangaroo',
  '/lessons/hot-classroom',
  '/lessons/electric-fan',
  '/lessons/waterwheel',
  '/lessons/alligator',
  '/lessons/salmon',
  '/lessons/compass',
  '/lessons/advance-compass',
  '/lessons/ultrasonic',
  '/lessons/earth-quake',
  '/lessons/earth-quake-alert',
  '/lessons/field-goal',
  '/lessons/sunflower',
  '/lessons/firetruck',
  '/lessons/trolley',
  '/lessons/chainsaw',
  '/lessons/bicycle',
  '/lessons/snow-plow',
  '/lessons/motobike',
  '/lessons/mudslide',
  '/lessons/volcano-eruption',
  '/lessons/anemometer',
  '/lessons/dragster',
  '/lessons/review',
  '/lessons/clock',
  '/lessons/electric-beater',
  '/lessons/snail',
  '/lessons/robot-arm',
  '/lessons/elephant',
  '/lessons/smart-light',
];
const drawRoutes = lessonRoutes.map((route) => `/draw${route.slice('/lessons'.length)}`);
const routes = [...lessonRoutes, ...drawRoutes];
for (const route of routes) {
  const filePath = path.join(outdir, route.replace(/^\//, ''), 'index.html');
  await fs.mkdir(path.dirname(filePath), {recursive: true});
  await fs.writeFile(filePath, shell);
}

// Static lesson models.
// Derivative: node scripts/optimize-trex-glb.mjs public/models/top_fuel_dragster.glb public/models/dragster-classroom.glb
await fs.copyFile(path.join(root, 'public/models/dragster-classroom.glb'), path.join(modelsDir, 'dragster-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/low_poly_kids_tricycle.glb'), path.join(modelsDir, 'low_poly_kids_tricycle.glb'));
await fs.copyFile(path.join(root, 'public/models/elephant-classroom.glb'), path.join(modelsDir, 'elephant-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/ultrasonic-classroom.glb'), path.join(modelsDir, 'ultrasonic-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/robotic-arm-classroom.glb'), path.join(modelsDir, 'robotic-arm-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/hand-mixer-classroom.glb'), path.join(modelsDir, 'hand-mixer-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/snail-classroom.glb'), path.join(modelsDir, 'snail-classroom.glb'));
await fs.copyFile(path.join(root, 'public/models/firetruck-with-hose.glb'), path.join(modelsDir, 'firetruck-with-hose.glb'));
await fs.copyFile(path.join(root, 'public/models/airplane.glb'), path.join(modelsDir, 'airplane.glb'));
await fs.copyFile(path.join(root, 'public/models/butterfly.glb'), path.join(modelsDir, 'butterfly.glb'));
await fs.copyFile(
  path.join(root, 'public/models/renault_trm_radar_truck.glb'),
  path.join(modelsDir, 'radar-truck.glb'),
);
await fs.copyFile(path.join(root, 'public/models/bee.glb'), path.join(modelsDir, 'bee.glb'));
// The frog model ships without a sampler array, which the standard GLTFLoader
// cannot handle. Patch it (reproducibly) as it is copied into the output.
const frogSrc = path.join(root, 'public/models/frog_lifecycle_stages.glb');
const frogOut = path.join(modelsDir, 'frog.glb');
await new Promise((resolve, reject) => {
  execFile(
    process.execPath,
    [path.join(root, 'scripts/patch-frog-glb.mjs'), frogSrc, frogOut],
    (error, stdout, stderr) => {
      if (error) {
        reject(new Error(stderr || error.message));
        return;
      }
      process.stdout.write(`${stdout}`);
      resolve();
    },
  );
});
await fs.copyFile(path.join(root, 'public/models/elevator.glb'), path.join(modelsDir, 'elevator.glb'));
await fs.copyFile(
  path.join(root, 'public/models/animated_female_character_swings_golf_club.glb'),
  path.join(modelsDir, 'golfer.glb'),
);
await fs.copyFile(
  path.join(root, 'public/models/monster_truck.glb'),
  path.join(modelsDir, 'monster-truck.glb'),
);
await fs.copyFile(path.join(root, 'public/models/TREX.glb'), path.join(modelsDir, 'trex.glb'));
await fs.copyFile(path.join(root, 'public/models/tractor_04__trailer.glb'), path.join(modelsDir, 'electric-tractor.glb'));
await fs.copyFile(path.join(root, 'public/models/goalkeeper-optimized.glb'), path.join(modelsDir, 'goalkeeper-optimized.glb'));
await fs.copyFile(path.join(root, 'public/models/seesaw_from_poly_by_google.glb'), path.join(modelsDir, 'seesaw.glb'));
await fs.copyFile(path.join(root, 'public/models/kangaroo.glb'), path.join(modelsDir, 'kangaroo.glb'));
await fs.copyFile(path.join(root, 'public/models/waterwheel.glb'), path.join(modelsDir, 'waterwheel.glb'));
await fs.copyFile(path.join(root, 'public/models/salmon.glb'), path.join(modelsDir, 'salmon.glb'));
await fs.copyFile(path.join(root, 'public/models/canon_desktop_printer.glb'), path.join(modelsDir, 'printer.glb'));
await fs.copyFile(
  path.join(root, 'public/models/alligator_with_animations_granny_3.glb'),
  path.join(modelsDir, 'alligator.glb'),
);
await fs.copyFile(
  path.join(root, 'public/models/electric_fan.glb'),
  path.join(modelsDir, 'electric_fan.glb'),
);
await fs.copyFile(path.join(root, 'public/models/compass.glb'), path.join(modelsDir, 'compass.glb'));
await fs.copyFile(path.join(root, 'public/models/kite_animation.glb'), path.join(modelsDir, 'kite_animation.glb'));
await fs.copyFile(
  path.join(root, 'public/models/modern_digital_table_clock___alarm_clock.glb'),
  path.join(modelsDir, 'modern_digital_table_clock___alarm_clock.glb'),
);

console.log('Built classroom app into docs/');
