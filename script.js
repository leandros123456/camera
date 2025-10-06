const video = document.getElementById("webcam");
const buttons = document.querySelectorAll(".filter-button");
const take = document.getElementById("take");
const type = document.getElementById("type");
const download = document.getElementById("download");
const canvas = document.getElementById("image");

let mediaRecorder = null;
let globalStream = null;
let chunks = [];
let urlContent = null;

if (navigator.mediaDevices.getUserMedia) {
  navigator.mediaDevices
    .getUserMedia({ video: true })
    .then(function (stream) {
      video.srcObject = stream;
      mediaRecorder = new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        urlContent = URL.createObjectURL(blob);
    
    
    
      };
      globalStream = stream;
    })
    .catch(function (error) {
      alert(`Não foi possível acessar a webcam: ${error}`);
    });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.id;
    if (filter === "none") {
      video.style.filter = "none";
    } else if (filter === "grayscale") {
      video.style.filter = "grayscale(100%)";
    } else if (filter === "sepia") {
      video.style.filter = "sepia(100%)";
    } else if (filter === "invert") {
      video.style.filter = "invert(100%)";
    } else if (filter === "blur") {
      video.style.filter = "blur(5px)";
    }
  });
});

type.addEventListener("change", function () {
  if (this.value === "recording") {
    take.innerHTML = "Gravar";
  } else if (this.value === "capture") {
    take.innerHTML = "Tirar";
  }
});

take.addEventListener("click", () => {
  if (type.value == "recording") {

    if (mediaRecorder.state === "recording") {
    
      mediaRecorder.stop();
      take.innerHTML = "Gravar";
    } else {
    
      chunks = [];
      if (urlContent) URL.revokeObjectURL(urlContent);
      mediaRecorder.start();
      take.innerHTML = "Parar";
    }
  } else {
    takePicture();
  }
});

download.addEventListener("click", () => {
  const a = document.createElement("a");

  if (type.value === "recording") {
    if (urlContent) {
      a.href = urlContent;
      a.download = "video.webm";
      a.click();
    }
  } else {
      a.href = canvas.toDataURL("image/png");
      a.download = "image.png";
      a.click();
  }
});

function takePicture() {
  const context = canvas.getContext("2d");
  const width = 480;
  const height = 360;

  if (width && height) {
    canvas.width = width;
    canvas.height = height;


    const videoStyles = window.getComputedStyle(video);
    const filterValue = videoStyles.getPropertyValue("filter");
    context.filter = filterValue !== "none" ? filterValue : "none";

    context.drawImage(video, 0, 0, width, height);
  }
}

document.getElementById('sticker').addEventListener('click', () => {
    alert('posto!');
    const ctx = canvas.getContext('2d');

    const stickerImg = document.getElementById('sticker');

    ctx.drawImage(stickerImg, 0, 0);
});