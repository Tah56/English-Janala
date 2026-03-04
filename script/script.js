
const loadData = async () =>{
    const response = await fetch("https://openapi.programming-hero.com/api/levels/all");
    const data=  await response.json();
    displayLoad(data.data);
    
}

const displayLoad = (lessons)=>{
    const leson = document.getElementById("Lessons");
    leson.innerHTML="";
    for (const lesson of lessons) {
        const div = document.createElement("div")
        div.innerHTML=`
        <button onclick=showData(${lesson.level_no}) id="btn-${lesson.level_no}" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i>Lessons-${lesson.level_no}</button>`
    leson.append(div)
    
}

}


const colorAdd =()=>{
    const lessonBtn = document.querySelectorAll(".lesson-btn");
    for (const btn of lessonBtn) {

        btn.classList.remove("active")
     
    }

}
const emptyData = ()=>{
    const btn = document.getElementById("data")
    if(btn.children.length===0){
       
        
        btn.innerHTML=`
          <h1 class="col-span-3 text-[#79716B]">আপনি এখনো কোন Lesson Select করেন নি</h1>
            <p class="col-span-3 bangla-font font-medium text-4xl">একটি Lesson Select করুন।</p>
        `
    }
    
}

const showData = async (id) => {
const url = `https://openapi.programming-hero.com/api/level/${id}`
    const response = await fetch(url)
    const data = await response.json()
     colorAdd()
    const clickBtn = document.getElementById(`btn-${id}`);
    clickBtn.classList.add("active")
    loadDisplayData(data.data);
   
}



const loadShowData = async(id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const response = await fetch(url);
    const data = await response.json();
    displayShowData(data.data)
    
}
const displayShowData= (data)=>{
    const words = document.getElementById("words");
    words.innerHTML=`
    <h3 class="text-lg font-bold">${data.word}(<i class="fa-solid fa-microphone">:${data.pronunciation})</i></h3>
    <h2>Meaning</h2>
    <p class="py-4">${data.meaning}</p>
    
    <h3 class="text-lg font-bold">Example</i></h3>
    <h2>${data.sentence}</h2>
    <p class="py-4">সমার্থক শব্দ গুলো</p>
    <button class="btn">${data.synonyms
}</button>
    


    <div class="modal-action">
     <form method="dialog">
        <!-- if there is a button in form, it will close the modal -->
        <button class="btn">Close</button>
      </form>
      </div>`
    document.getElementById("my_modal_5").showModal()
}
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadDisplayData = (datas)=>{
    const dataCard = document.getElementById("data");
    dataCard.innerHTML=""
    for (const data of datas) {

        const div = document.createElement("div");
        div.classList.add("card","card-border","bg-base-100", "w-full")
        div.innerHTML=`
                <div class="card-body space-y-5">
                     <h2 class="font-bold text-3xl text-center">${data.word ? data.word :"শব্দ খুজে পাওয়া যাইনি"}</h2>
                    <p class="font-medium text-xl">Meaning /Pronounciation</p>
                    <h2 class="bangla-font font-semibold text-2xl">${data.meaning ? data.meaning:"অর্থ খুজে পাওয়া যাইনি"} / ${data.pronunciation}</h2>
                 <div class="flex justify-between py-5">

                 <button onclick=loadShowData(${data.id}) class="btn  bg-[#1A91FF20]">
                    <i class="fa-solid fa-circle-info"></i>
                    </button>
                        <div onclick= "pronounceWord('${data.word}')" class="btn bg-[#1A91FF20]">
                            <i class="fa-solid fa-volume-high"></i>
                        </div>
             </div>
            </div>`
        dataCard.append(div)
    
        
    }
    emptyData()
    
}



loadData()