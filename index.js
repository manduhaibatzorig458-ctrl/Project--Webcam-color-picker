const video = document.getElementById("camera");
const error = document.getElementById("error");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const swatch = document.getElementById("swatch");
const hexText = document.getElementById("hex");
const rgbText = document.getElementById("rgb");

navigator.mediaDevices
  .getUserMedia({ media: true })
  .then((stream) => {
    video.srcObject = stream;
    video.onloadedmetadata = () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      console.log("Video:", video.videoWidth, videoHeight);

      console.log("Canvas", canvas.width, canvas.height);
    };
  })
  .catch(() => {
    error.textContent = "camera permission denied";
  });

video.addEventListener("click", (event) => {
  const clickX = event.offsetX;
  const clickY = event.offsetY;
  const canvasX = Math.floor(clickX * (canvas.width / video.clientWidth));

  const canvasY = Math.floor(clickY * (canvas.height / video.clientHeight));
  console.log("Video", clickX, clickY);
  console.log("Canvas", clickX, clickY);

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const pixel = ctx.getImageData(canvasX, canvasY, 1, 1);
  console.log(pixel);

  const data = pixel.data;
  const r = data[0];
  const g = data[1];
  const b = data[2];
  const hex = rgbToHex(r, g, b);
  console.log("hex", hex);
  swatch.style.backgroundColor = hex
  hexText.textContent = hex
  rgbText.textContent = `RGB(${r}, ${g}' ${b})`
});

function rgbToHex(r, g, b) {
  return (
    "#" +
    r.toString(16).padStart(2, "0") +
    g.toString(16).padStart(2, "0") +
    b.toString(16).padStart(2, "0")
  ).toUpperCase;
}
