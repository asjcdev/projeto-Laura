'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFile } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'audio');
const TMP_DIR = path.join(AUDIO_DIR, '_tmp');
const MANIFEST_PATH = path.join(ROOT, 'js', 'audio-manifest.js');
const JOBS_JSON_PATH = path.join(TMP_DIR, 'jobs.json');
const PS_SCRIPT_PATH = path.join(TMP_DIR, 'synth.ps1');

function normalizeKey(text) {
  return String(text || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/[.!?]+$/g, '');
}

function loadAppData() {
  const win = {};
  win.window = win;
  [
    'js/curriculum-1.js',
    'js/curriculum-2.js',
    'js/curriculum-3.js',
    'js/data.js',
    'js/audio.js'
  ].forEach((rel) => {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), win);
  });
  return { D: win.LauraData, A: win.LauraAudio };
}

function collectPhrases(D, A) {
  const map = new Map();
  const add = (text) => {
    const clean = String(text || '').trim().replace(/\s+/g, ' ');
    if (!clean) return;
    const key = normalizeKey(clean);
    if (!map.has(key)) map.set(key, clean);
  };

  // Fixed UI & compositional cues
  add('Olá, Laura! Meu nome é Laura Tobias da Cunha! Escolha uma brincadeira para aprendermos sílabas e formar palavras!');
  add('Olá, Laura! Bê com á faz bá! Vamos formar a palavra bala!');
  add('Vamos escrever');
  add('Parabéns, Laura!');
  add('A sílaba está no início!');
  add('A sílaba está no meio!');
  add('A sílaba está no fim!');
  ['á', 'é', 'i', 'ó', 'u'].forEach((v) => {
    add(`Começa com a vogal ${v}!`);
  });

  // Name modes
  Object.values(D.NAME_MODES).forEach((cfg) => {
    add(cfg.introSpeech);
    add(cfg.celebrationSpeech);
    cfg.words.forEach((w) => {
      add(`${w.ttsWord}!`);
      add(`Vamos começar por ${w.ttsWord}.`);
      add(`Agora ${w.ttsWord}!`);
      w.syllables.forEach((syl) => {
        add(A.buildSyllableFormula(syl));
        add(`${syl.ttsSyllable || syl.text.toLowerCase()}!`);
        add(A.buildSyllablePrompt(syl));
      });
    });
  });

  // All 22 curriculum levels (compositional: "Vamos escrever" + "<word>!" + syllable formulas/prompts + "Parabéns, Laura!")
  D.WORDS.forEach((w) => {
    add(`${w.ttsWord}!`);
    w.syllables.forEach((syl) => {
      add(A.buildSyllableFormula(syl));
      add(`${syl.ttsSyllable || syl.text.toLowerCase()}!`);
      add(`Agora a sílaba ${syl.ttsSyllable}!`);
      add(A.buildSyllablePrompt(syl));
    });
  });

  // Syllable families
  D.SYLLABLE_FAMILIES.forEach((fam) => {
    fam.syllables.forEach((syl) => {
      add(A.buildSyllableFormula(syl));
      add(`${syl.ttsSyllable || syl.text.toLowerCase()}!`);
      add(A.buildSyllablePrompt(syl));
    });
  });

  // Individual letters
  Object.keys(D.LETTER_SPEECH).forEach((ch) => {
    const name = A.letterName(ch);
    add(`Isso! Agora digite ${name}.`);
    add(`Agora digite ${name}.`);
    add(`Quase! Procure a letra ${name} que está brilhando.`);
  });

  return Array.from(map.entries()).map(([key, text], idx) => {
    const id = `c${String(idx + 1).padStart(4, '0')}`;
    return {
      id,
      key,
      text,
      relMp3: `audio/${id}.mp3`,
      wavPath: path.join(TMP_DIR, `${id}.wav`),
      mp3Path: path.join(AUDIO_DIR, `${id}.mp3`)
    };
  });
}

function runExec(cmd, args) {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { maxBuffer: 10 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(`${cmd} failed: ${err.message}\n${stderr || stdout}`));
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}

async function convertBatch(jobs, batchSize = 10) {
  const filter = 'silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_silence=0.04:start_threshold=-45dB,areverse';
  for (let i = 0; i < jobs.length; i += batchSize) {
    const slice = jobs.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (job) => {
        await runExec('ffmpeg', [
          '-y',
          '-hide_banner',
          '-loglevel', 'error',
          '-i', job.wavPath,
          '-af', filter,
          '-ar', '22050',
          '-ac', '1',
          '-b:a', '32k',
          job.mp3Path
        ]);
        const stat = fs.statSync(job.mp3Path);
        if (stat.size < 550) {
          await runExec('ffmpeg', [
            '-y',
            '-hide_banner',
            '-loglevel', 'error',
            '-i', job.wavPath,
            '-ar', '22050',
            '-ac', '1',
            '-b:a', '32k',
            job.mp3Path
          ]);
        }
      })
    );
  }
}

async function main() {
  const { D, A } = loadAppData();
  const jobs = collectPhrases(D, A);

  fs.mkdirSync(TMP_DIR, { recursive: true });
  for (const f of fs.readdirSync(AUDIO_DIR)) {
    if (f.endsWith('.mp3')) fs.unlinkSync(path.join(AUDIO_DIR, f));
  }

  fs.writeFileSync(
    JOBS_JSON_PATH,
    JSON.stringify(jobs.map((j) => ({ text: j.text, wavPath: j.wavPath })), null, 2),
    'utf8'
  );

  const psScript = `\uFEFF$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice = $synth.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Culture.Name -eq 'pt-BR' } | Select-Object -First 1
if (-not $voice) { throw 'No pt-BR voice installed' }
$synth.SelectVoice($voice.VoiceInfo.Name)
$synth.Rate = -1
$synth.Volume = 100
$jobs = Get-Content -LiteralPath '${JOBS_JSON_PATH.replace(/'/g, "''")}' -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($job in $jobs) {
  $synth.SetOutputToWaveFile($job.wavPath)
  $synth.Speak($job.text)
}
$synth.SetOutputToDefaultAudioDevice()
$synth.Dispose()
Write-Output ("SYNTH_DONE: " + $jobs.Count + " using " + $voice.VoiceInfo.Name)
`;
  fs.writeFileSync(PS_SCRIPT_PATH, psScript, 'utf8');

  console.log(`Synthesizing ${jobs.length} unique phrases with System.Speech (pt-BR)...`);
  const res = await runExec('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', PS_SCRIPT_PATH]);
  console.log(res.stdout.trim());

  console.log('Converting WAV clips to compact MP3 (32k)...');
  await convertBatch(jobs, 10);

  fs.rmSync(TMP_DIR, { recursive: true, force: true });

  const manifestObj = {};
  let totalBytes = 0;
  let minBytes = Infinity;
  let maxBytes = 0;
  jobs.forEach((j) => {
    const size = fs.statSync(j.mp3Path).size;
    totalBytes += size;
    if (size < minBytes) minBytes = size;
    if (size > maxBytes) maxBytes = size;
    manifestObj[j.key] = j.relMp3;
  });

  const manifestJs = `(function (global) {
  'use strict';

  function normalizeKey(text) {
    return String(text || '')
      .trim()
      .replace(/\\s+/g, ' ')
      .toLowerCase()
      .replace(/[.!?]+$/g, '');
  }

  global.LauraAudioNormalize = normalizeKey;
  global.LauraAudioManifest = ${JSON.stringify(manifestObj, null, 2)};
})(window);
`;
  fs.writeFileSync(MANIFEST_PATH, manifestJs, 'utf8');

  console.log(
    `AUDIO READY: ${jobs.length} clips | total ${(totalBytes / 1024 / 1024).toFixed(2)} MB | min ${minBytes} B | max ${maxBytes} B`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
