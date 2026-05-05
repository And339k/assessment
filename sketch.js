console.log("PAGE LOAD", Date.now());let sounds = [];
let volume = 1;

let colors = [
  "#ff4f9a","#33d9ff","#ffbf66","#8cff8c",
  "#7a6cff","#ff7f7f","#5edbd4","#f7d9a1",
  "#5fd9ff","#ffb3f3","#2ed9a8","#ffd166"
];

function setup() {
  noCanvas();
  for (let i = 1; i <= 12; i++) {
    let ext = (i >= 4 && i <= 10) ? "wav" : "mp3";

    try {
      sounds[i-1] = loadSound(`sounds/sound${i}.${ext}`,
        () => console.log(`loaded sound${i}`),
        () => console.log(`FAILED sound${i}`)
      );
    } catch (e) {
      console.log(`ERROR loading sound${i}`);
    }
  }

  const pads = document.querySelectorAll('.pad');

  pads.forEach((pad, index) => {
    pad.addEventListener('click', () => {
      userStartAudio();
      playPad(index);
    });
  });

  document.getElementById('knob1').addEventListener('click', () => {
    volume += 0.2;
    if (volume > 1) volume = 0;
  });
}

function playPad(index) {
  const pads = document.querySelectorAll('.pad');

  if (sounds[index] && sounds[index].isLoaded()) {
    if (sounds[index].isPlaying()) {
      sounds[index].stop();
    }

    sounds[index].setVolume(volume);
    sounds[index].play();
  } else {
    console.log("sound not ready:", index);
  }
  pads[index].classList.add("active");
  setTimeout(() => pads[index].classList.remove("active"), 200);

  document.body.style.background =
    `radial-gradient(circle at center, ${colors[index]}, #000 90%)`;
}

function keyPressed() {
  let keys = ['q','w','e','r','t','y','a','s','d','f','g','h'];
  let index = keys.indexOf(key);

  if (index !== -1) {
    userStartAudio();
    playPad(index);
  }
}