const data = [
  {
    bg: "darksalmon",
    img: "watch-gray.png"
  },
  {
    bg: "green",
    img: "watch-green.png"
  },
  {
    bg: "red",
    img: "watch-red.png"
  }
];

let index = 0;

const watch = document.getElementById("watch");
const body = document.body;

document.getElementById("next").onclick = () => {
  index = (index + 1) % data.length;
  update();
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + data.length) % data.length;
  update();
};

function update() {
  body.style.backgroundColor = data[index].bg;
  watch.src = data[index].img;
}
