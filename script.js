const startBtn=document.getElementById('start-btn')
const prevBtn=document.getElementById('prev-btn')
const nextBtn=document.getElementById('next-btn')
const restartBtn=document.getElementById('restart-btn')
const homeScreen=document.getElementById('home-screen')
const quizScreen=document.getElementById('quiz-screen')
const resultScreen=document.getElementById('result-screen')
const timerEl=document.getElementById('timer')
const progressBar=document.getElementById('progress-bar')
const questionBox=document.getElementById('question-box')
const scoreEl=document.getElementById('score')
const detailsEl=document.getElementById('details')
let questions=[
  {q:'What does HTML stand for?',opts:['Hyper Text Markup Language','Home Tool Markup Language','Hyperlinks Text Makeup Language','High Text Markup Language'],ans:0},
  {q:'Which CSS property controls layout direction?',opts:['flex-direction','align-items','justify-content','display'],ans:0},
  {q:'What is the output of typeof NaN in JS?',opts:['"number"','"NaN"','"undefined"','"object"'],ans:0},
  {q:'Which CSS selector targets all <p> inside .content?',opts:['.content p','p .content','.content>p','content p'],ans:0},
  {q:'What does === do in JS?',opts:['Strict equality','Assignment','Type conversion','Inequality'],ans:0},
  {q:'Which method adds an element at end of array?',opts:['push()','pop()','shift()','unshift()'],ans:0},
  {q:'How to center a block with CSS?',opts:['margin:0 auto','text-align:center','align:center','center-block'],ans:0},
  {q:'What is closure in JS?',opts:['Function with preserved data','CSS positioning','HTML tag','CSS animation'],ans:0},
  {q:'Which property hides overflow?',opts:['overflow','visibility','display','opacity'],ans:0},
  {q:'How to convert string to number in JS?',opts:['Number()','String()','parseString()','toNumber()'],ans:0}
]
let current=0,userAnswers=[],time=60,interval
function showHome(){
  homeScreen.classList.remove('hidden')
  quizScreen.classList.add('hidden')
  resultScreen.classList.add('hidden')
}
function startQuiz(){
  homeScreen.classList.add('hidden')
  quizScreen.classList.remove('hidden')
  current=0
  userAnswers=Array(questions.length).fill(null)
  time=60
  timerEl.textContent=time
  interval=setInterval(()=>{
    time--
    timerEl.textContent=time
    if(time<=0) endQuiz()
  },1000)
  render()
}
function render(){
  let obj=questions[current]
  questionBox.innerHTML=`<h3>${obj.q}</h3>`+obj.opts.map((o,i)=>
    `<div class="option${userAnswers[current]===i?' selected':''}" data-index="${i}">${o}</div>`
  ).join('')
  document.querySelectorAll('.option').forEach(el=>{
    el.addEventListener('click',()=>{
      document.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'))
      el.classList.add('selected')
      userAnswers[current]=+el.dataset.index
      updateProgress()
    })
  })
  prevBtn.disabled=current===0
  nextBtn.textContent=current<questions.length-1?'Next':'Submit'
  progressBar.style.width=(userAnswers.filter(a=>a!==null).length/questions.length*100)+'%'
}
function next(){
  if(userAnswers[current]===null) return
  if(current<questions.length-1){
    current++
    render()
  } else endQuiz()
}
function prev(){
  if(current>0){
    current--
    render()
  }
}
function endQuiz(){
  clearInterval(interval)
  quizScreen.classList.add('hidden')
  resultScreen.classList.remove('hidden')
  let score=userAnswers.reduce((s,a,i)=>a===questions[i].ans?s+1:s,0)
  scoreEl.textContent=`${score} / ${questions.length}`
  detailsEl.innerHTML=questions.map((q,i)=>{
    let correct=userAnswers[i]===q.ans
    return `<div class="detail-item ${correct?'correct':'incorrect'}">
      <div class="marker"></div>
      <div><strong>Q${i+1}:</strong> ${q.q}<br><strong>Your:</strong> ${q.opts[userAnswers[i]] || 'No answer'}<br><strong>Ans:</strong> ${q.opts[q.ans]}</div>
    </div>`
  }).join('')
}
startBtn.addEventListener('click',startQuiz)
nextBtn.addEventListener('click',next)
prevBtn.addEventListener('click',prev)
restartBtn.addEventListener('click',showHome)
showHome()
