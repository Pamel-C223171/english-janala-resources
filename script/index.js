// console.log("connected")
function getElement(id){
    return document.getElementById(id)

}
//--------------lesson btn------------------------------

const loadLesson = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((res) => res.json())
    .then((data) => displayLessonBtn(data.data))
}

const displayLessonBtn = (lessons) => {
    const lessonContainer = getElement('lesson-container')

    
    for(let lesson of lessons)
        {
            // console.log(lesson.level_no)
            const lessonBtn = document.createElement('div')
            lessonBtn.innerHTML = `
            <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary"><img src="./assets/fa-book-open.png" alt="">Lesson-${lesson.level_no}</button>
            `
            lessonContainer.appendChild(lessonBtn)
        }
    
}

loadLesson();


//---------------lesson detail------------------------------

const loadLevelWord = (id) => {
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((data) => displayLessonDetails(data.data))
}

//  "id": 4,
//       "level": 5,
//       "word": "Diligent",
//       "meaning": "পরিশ্রমী",
//       "pronunciation": "ডিলিজেন্ট"

const displayLessonDetails = (words) => {
    // console.log(words)
    const wordContaainer = getElement('word-container')
    wordContaainer.innerHTML = ''
    
    if(words.length == 0){
        wordContaainer.innerHTML = `
            <div class="col-span-full text-center text-gray-400 space-y-5">
                <img class="mx-auto" src="./assets/alert-error.png"
                <p>এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-4xl font-bold">নেক্সট Lesson এ যান</h2>
            </div>
        `
        
    }

    words.forEach(element => {
        // console.log(element.word)
        const wordCard = document.createElement('div')
        wordCard.innerHTML = `
        <div class="space-y-5 text-center bg-white h-full py-5 px-10 shadow-sm rounded-xl">
                <h3 class="font-bold text-2xl">${element.word}</h3>
                <p>Meaning /Pronounciation</p>
                <h3 class="font-semibold text-2xl">"${element.meaning} / ${element.pronunciation}"</h3>
                <div class="flex justify-between items-center">
                    <button class="btn bg-[#1A91FF10]"><i class="fa-solid fa-circle-info"></i></button>
                    <button class="btn bg-[#1A91FF10]"><i class="fa-solid fa-volume-high"></i></button>
                </div>
            </div>
        `

        wordContaainer.appendChild(wordCard)
    });
}

// loadLessonDetails()