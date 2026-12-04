
let stream = null;
let facingMode = "environment";

const camera = document.getElementById("camera");
const capture = document.getElementById("capture");
const switchBtn = document.getElementById("switch");
const gallery = document.getElementById("gallery");
const photos = document.getElementById("photos");

async function startCamera() {
  try {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }

    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode },
      audio: false
    });

    camera.srcObject = stream;
  } catch (error) {
    alert("Kamera tidak bisa dibuka. Periksa izin kamera dan HTTPS.");
  }
}

switchBtn.addEventListener("click", () => {
  facingMode =
    facingMode === "environment"
      ? "user"
      : "environment";

  startCamera();
});

capture.addEventListener("click", () => {
  if (!stream) return;

  const canvas = document.createElement("canvas");
  canvas.width = camera.videoWidth;
  canvas.height = camera.videoHeight;

  canvas.getContext("2d").drawImage(
    camera, 0, 0, canvas.width, canvas.height
  );

  const link = document.createElement("a");
  link.download = "VEXORA-PRO.jpg";
  link.href = canvas.toDataURL("image/jpeg", 0.95);
  link.click();
});

gallery.addEventListener("click", () => {
  photos.click();
});

startCamera();
