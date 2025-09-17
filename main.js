const inputfeild = document.getElementById("field");
const form = document.querySelector(".input-data");
const downloadButton = document.getElementById("button");
const ImgContainer = document.querySelector(".image-container");

let inputValue = "";
let imgPattern = /\.(jpg|jpeg|png|gif|bmp)$/i;

inputfeild.addEventListener('input', () => {
  inputValue = inputfeild.value;
  RerenderIconText(inputValue);
  
  if(imgPattern.test(inputValue)){
    IconTextRemove();
    cancelIconCreate(inputValue);
    downloadButton.classList.add("active");
    ImgContainer.style.border = "none";
  } else {
    downloadButton.classList.remove("active");
  }

});

const imgIcon = document.querySelector(".img-icon"); 
const text = document.querySelector(".text");

function IconTextRemove(inputVal){
  if(inputVal){
    imgIcon.remove();
    text.remove();
  }
}

function RerenderIconText(inputVal){
  if (inputVal === "") {
    const imgIcon = document.querySelector(".img-icon"); 
    const text = document.querySelector(".text");
    const cancelIcon = document.querySelector(".cancel-icon");
    const cancelImg = document.querySelector(".prev-img");
    
    if(cancelIcon) cancelIcon.remove();
    if(cancelImg) cancelImg.remove();
    
    if(imgIcon) imgIcon.remove();
    if(text) text.remove();

    const imgIconDiv = document.createElement("div");
    imgIconDiv.classList.add("img-icon");
    imgIconDiv.innerHTML = '<i class="fa-regular fa-image"></i>';
    
    const textDiv = document.createElement("div");
    textDiv.classList.add("text");
    textDiv.innerHTML = "Paste the image url below, <br> to see the preview or download"
    
    const imgContent = document.querySelector(".img-content");
    imgContent.appendChild(imgIconDiv);
    imgContent.appendChild(textDiv);
    downloadButton.classList.remove("active");
    ImgContainer.style.border = "2px dotted #000";
  }
}

function cancelIconCreate (imgSrc) {
  const cancelIcon = document.querySelector(".cancel-icon");
  const cancelImg = document.querySelector(".prev-img");
  const imgIcon = document.querySelector(".img-icon"); 
  const text = document.querySelector(".text");

  if(imgSrc){
    if(imgIcon) imgIcon.remove();
    if(text) text.remove();

    const cancelIconDiv = document.createElement("div");
    cancelIconDiv.classList.add("cancel-icon");
    cancelIconDiv.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  
    const ImgCreateDiv = document.createElement("div");
    ImgCreateDiv.classList.add('prev-img');
  
    const ImgCreate = document.createElement("img");
    ImgCreate.src = imgSrc;
  
    ImgCreateDiv.appendChild(ImgCreate);
  
    const imgContent = document.querySelector(".img-content");
    imgContent.appendChild(cancelIconDiv);
    imgContent.appendChild(ImgCreateDiv);

    cancelIconDiv.addEventListener('click', function () {
      inputfeild.value = "";
      RerenderIconText(inputfeild.value);
    })
  } else{   
    if(cancelIcon) cancelIcon.remove();
    if(cancelImg) cancelImg.remove();
  }

}


// form.addEventListener('submit', (e) => {
//   e.preventDefault();
// })