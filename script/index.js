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
    // console.log(id)
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((details) => displayLessonDetails(details.data))
}

const displayLessonDetails = (words) => {
    // console.log(word)
    const wordContaainer = getElement('word-container')

    words.forEach(element => {
        console.log(element)
    });
}

