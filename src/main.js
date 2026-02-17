import "./style.css";

const text_inputEl = document.getElementById("text_input");
const conterEl = document.getElementById("conter");
const bro_broEl = document.getElementById("bro_bro");
text_inputEl.addEventListener("input", (e) => {
  const text_length=e.target.value.length;
  conterEl.innerText = text_length;
  bro_broEl.style.width=`${(text_length/280)*100}%` 


  if(text_length >= 1 && text_length <= 222){
    bro_broEl.style.background = `linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)`;
  }else if (text_length >= 223 && text_length <= 279) {
    bro_broEl.style.background = `linear-gradient(90deg, #fbbf24 0%, #fcd34d 100%)`;
  }else{
     bro_broEl.style.background = `linear-gradient(90deg, #ef4444 0%, #f87171 100%)`;
  }
});
