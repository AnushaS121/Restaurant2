const images=["462860.jpg","3692949.jpg","il_fullxfull.4963807650_6qvt.webp"];
let index =0;
function next(){
    index++;

     if (index >= images.length) {
    index = 0;
  }

  slider.src = images[index];
}
setInterval(next,2000)