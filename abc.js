


// // Get all sections that have an ID defined
// const sections = document.querySelectorAll("section[id]");

// // Add an event listener listening for scroll
// window.addEventListener("scroll", navHighlighter);

// function navHighlighter() {
  
//   // Get current scroll position
//   let scrollY = window.pageYOffset;
  
//   // Now we loop through sections to get height, top and ID values for each
//   sections.forEach(current => {
//     const sectionHeight = current.offsetHeight;
//     const sectionTop = current.offsetTop - 50;
//     sectionId = current.getAttribute("id");
    
//     /*
//     - If our current scroll position enters the space where current section on screen is, add .active class to corresponding navigation link, else remove it
//     - To know which link needs an active class, we use sectionId variable we are getting while looping through sections as an selector
//     */
//     if (
//       scrollY > sectionTop &&
//       scrollY <= sectionTop + sectionHeight
//     ){
//       document.querySelector(".navigation a[href*=" + sectionId + "]").classList.add("active");
//     } else {
//       document.querySelector(".navigation a[href*=" + sectionId + "]").classList.remove("active");
//     }
//   });
// }




// LoadCatagories

function loadCategories(){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((data)=>{
      displayCategories(data.data)
    })
}

function displayCategories(categories){
  const categoryContainer = document.getElementById("category_container");
  makeHide("selectWord");
  for(const cat of categories){
      //console.log(cat);

      const categoryDiv = document.createElement('div');
      categoryDiv.innerHTML = `
           <li>
                  <button id="btn-${cat.level_no}" onclick="loadWordsByLevels('${cat.level_no}')" class="btn bg-white text-blue-800 border-blue-800 text-xs p-3 h-7 hover:text-white hover:bg-[#hover:text-white hover:bg-[#3fdd3f]">
                      <img class="w-3" src="assets/fa-book-open.png" alt="">
                      lesson-${cat.level_no}
                    </button>
              </li>
      `
      categoryContainer.append(categoryDiv);
  }

}

function loadWordsByLevels(categoryName, btn) {
  show("spiner");

  fetch(`https://openapi.programming-hero.com/api/level/${categoryName}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.data) {
        displayWords(data.data);
        makeHide("spiner");
      }
    });

  // Remove active class from all buttons
  const allButtons = document.querySelectorAll("#category_container button");
  allButtons.forEach((button) => button.classList.remove("active"));

  // Add active class to the clicked button
  btn.classList.add("active");
}




const displayWords=(words)=>{
 console.log(words);
  

 const wordContainer = document.getElementById("word_container");
 wordContainer.innerHTML="";

  if(words.length<1){
     wordContainer.innerHTML=`
           <div id="status" class="bg-base-200 p-20 col-span-full flex flex-col justify-center items-center text-center">
          <img class="m-auto w-24 mb-2" src="assets/alert-error.png" alt="">
          <h4 class="bangla-font text-center text-xs">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h4><br>
          <h2 class="bangla-font text-center text-3xl">নেক্সট Lesson এ যান</h2>
        </div>
     `;
     return 0;
     
  }else{
    words.forEach((word)=>{
        
      
      const div = document.createElement("div");
      
      div.innerHTML = `
        <div class="bg-white p-4 shadow-md text-center text-black rounded-md" >
                <div>
                  <h3 class="mb-3 text-3xl font-bold">${word.word}</h3>
                  <h6 class="mb-3 text-xl">Meaning /Pronounciation</h6>
                  <h2 class="bangla-font text-3xl font-semibold">"${word.meaning}/ ${word.pronunciation}"</h2>
                </div>
                <div class="flex justify-between mt-8">
                  <button onclick="handleDetails('${word.id}')" class="bg-[#1A91FF20] px-3 py-2 rounded-sm details"><i class="fa-solid fa-circle-info"></i></button>
                  <a href="" class="bg-[#1A91FF20] px-3 py-2 rounded-sm"><i class="fa-solid fa-volume-high"></i></a>
                  
                </div>
            </div>
      `
    wordContainer.appendChild(div);
   

  });
  }
 
  

 
}






const makeHide=(id)=>{
    document.getElementById(id).style.display ="none"
}

const show =(id)=>{
  document.getElementById(id).style.display ="block"
}


const handleDetails =async(id)=>{
  const response = await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
  const data = await response.json();
  displayWordDetails(data.data);
}


const displayWordDetails =(data)=>{
  console.log(data)
  document.getElementById("word_details").showModal();

  const detailsContainer = document.getElementById("details_container");
  detailsContainer.innerHTML=`
    <div id="card_details" class="shadow-md p-4">
        <div class="card_title flex gap-2 font-bold text-2xl">
          <h3>${data.word}</h3>
          <p>(<i class="fa-solid fa-microphone-lines"></i> : ${data.pronunciation} )</p>
        </div> 
        <div class="meaning font-bold mb-4 mt-3">
            <h4>Meaning</h4>
            <p>${data.meaning}</p>
        </div>
        <div class="examle mb-4">
          <h3 class="font-bold">Example</h3>
          <P>${data.sentence}</P>
        </div>
        <div>
          <h2 class="font-bold mb-1">সমার্থক শব্দ গুলো</h2>
          <div>
            <button class="btn btn-active">${data.synonyms[0]?data.synonyms[0]: "NOT"}</button>
            <button class="btn btn-active">${data.synonyms[1]}</button>
            <button class="btn btn-active">${data.synonyms[2]}</button>
          </div>
        </div>
    </div>
  `
}





loadCategories();

