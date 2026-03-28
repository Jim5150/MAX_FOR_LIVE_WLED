const max = require("max-api");
const http = require("http");

const WLED_HOST = "192.168.1.110"; //WLED host IP here 

function sendToWLED(path) {
  const url = `http://${WLED_HOST}${path}`;
  max.post(`Trying URL: ${url}`);

  http.get(url, (res) => {
    max.post(`WLED HTTP ${res.statusCode} -> ${url}`);
    res.resume();
  }).on("error", (err) => {
    max.post(`WLED HTTP ERROR: ${err.message}`);
  });
}

function mapNoteToPreset(note) {
  const baseNote = 36;   // first MIDI note
  const maxPreset = 16;  // number of presets you want
  const preset = note - baseNote + 1; // 36→1, 37→2, etc.

  if (preset < 1 || preset > maxPreset) return null;
  return preset;
}

// Max sends [note velocity] as a list:
max.addHandler("list", (note, velocity) => {
  max.post(`Got note=${note} vel=${velocity}`);

  // ignore note-off
  //if (!velocity || velocity === 0) {
  //  return;
  //}

  const presetNum = mapNoteToPreset(note);
  if (presetNum === null) {
    max.post("Note not mapped to preset, ignoring.");
    return;
  }

  const path = `/win&PL=${presetNum}`;
  sendToWLED(path);
});
