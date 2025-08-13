const quizData = [
  {
      question: "How many games are presented on Gamely?",
      a: "4",
      b: "6",
      c: "8",
      d: "10",
      correct: "b",
      type: "choice"
  },
  {
      question: "Is the Gamely site free?",
      correct: "true",
      type: "true-false"
  },
  {
      question: "Which game is based on memory?",
      a: "Legilimens",
      b: "Memory Cards",
      c: "SpeedyVerse",
      d: "AI Chess",
      correct: "b",
      type: "choice"
  },
  {
      question: "What is the concept of SpeedyVerse?",
      keywords: ["race", "car"],
      type: "text",
      placeholder: "****** of ******"
  },
  {
      question: "Which game is played with a chessboard?",
      keywords: ["chess", "chessai", "chess-ai", "chess ai", "aichess", "ai chess", "ai-chess"],
      type: "text",
      placeholder: "*******"
  }
];

/**
 * Checks if the text answer contains the expected keywords.
 * Ignores capital letters and extra spaces.
 * @param {string} userAnswer - The answer given by the user.
 * @param {string[]} keywords - The expected keywords.
 * @returns {boolean} - Returns true if at least one keyword is found, otherwise false.
 */
function checkTextAnswer(userAnswer, keywords) {
  const answer = userAnswer.toLowerCase().trim(); // Convert the answer to lowercase and remove extra spaces
  return keywords.some(keyword => answer.includes(keyword.toLowerCase())); // Compare without worrying about capitalization
}

const quiz = document.getElementById('quiz');
const answerEls = document.querySelectorAll('.answer');
const questionEl = document.getElementById('question');
const a_text = document.getElementById('a_text');
const b_text = document.getElementById('b_text');
const c_text = document.getElementById('c_text');
const d_text = document.getElementById('d_text');
const submitBtn = document.getElementById('submit');
const textInput = document.getElementById("text-input");

// ✅ Allows submitting with the "Enter" key
textInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        submitBtn.click();
    }
});

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  
  // GSAP animation for question appearance
  gsap.fromTo(quiz, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
  
  const currentQuizData = quizData[currentQuiz];
  const textInput = document.getElementById("text-input");
  const trueFalseOptions = document.getElementById("true-false-options");
  const choicesContainer = document.getElementById("choices");

  // Hide all question types by default
  textInput.style.display = "none";
  trueFalseOptions.style.display = "none";
  choicesContainer.style.display = "none";

  questionEl.innerText = currentQuizData.question;

  if (currentQuizData.type === "choice") {
      choicesContainer.style.display = "block";
      a_text.innerText = currentQuizData.a;
      b_text.innerText = currentQuizData.b;
      c_text.innerText = currentQuizData.c;
      d_text.innerText = currentQuizData.d;
  } else if (currentQuizData.type === "text") {
      textInput.value = "";
      textInput.style.display = "block";
      textInput.placeholder = currentQuizData.placeholder || "Your answer here...";
  } else if (currentQuizData.type === "true-false") {
      trueFalseOptions.style.display = "block";
  }
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
  const currentQuizData = quizData[currentQuiz];
  
  if (currentQuizData.type === "choice") {
      let answer;
      answerEls.forEach(answerEl => {
          if (answerEl.checked) {
              answer = answerEl.id;
          }
      });
      return answer;
  } 
  
  else if (currentQuizData.type === "text") {
      const textInput = document.getElementById("text-input");
      const userAnswer = textInput.value.trim();

      // Check if the answer contains at least one of the keywords
      if (userAnswer.length > 0 && checkTextAnswer(userAnswer, currentQuizData.keywords)) {
          return "correct";
      } else if (userAnswer.length > 0) {
          return "incorrect";
      }
  } 
  
  else if (currentQuizData.type === "true-false") {
      const selectedBtn = document.querySelector(".true-false-btn.selected");
      return selectedBtn ? selectedBtn.getAttribute("data-value") : undefined;
  }
}

submitBtn.addEventListener('click', () => {
  const answer = getSelected();
  if (answer) {
    if (
      answer === "correct" ||
      answer === quizData[currentQuiz].correct
  ) {
      score++;
  }    
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      gsap.to(quiz, { opacity: 0, y: -20, duration: 0.5, onComplete: showResult });
    }
  }
});

// 🌟 Handle true or false buttons
const trueFalseButtons = document.querySelectorAll(".true-false-btn");
trueFalseButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
        trueFalseButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
    });
});

function showResult() {
  quiz.innerHTML = `
    <h2 style="text-align: center; color: #ff4081; text-shadow: 0 0 5px #ff4081, 0 0 10px #ff4081;">
      You answered correctly ${score}/${quizData.length} questions.
    </h2>
    <button class="submit-btn" onclick="location.reload()">Restart</button>
  `;
  gsap.fromTo(quiz, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
}

// Intro animation
document.addEventListener("DOMContentLoaded", function () {
  const logoIntro = document.querySelector(".intro-screen .quiz-logo");
  const logoFixed = document.querySelector(".quiz-logo-hidden");
  const startBtn = document.querySelector(".start-btn");
  const introScreen = document.querySelector(".intro-screen");
  const quizContainer = document.getElementById("quiz");

  // 🟢 Step 1: Fade-in effect for the intro logo
  gsap.to(logoIntro, { opacity: 1, duration: 1 });

  // 🟢 Step 2: Slide-up of the logo
  gsap.to(logoIntro, { y: -30, duration: 0.7, delay: 1, ease: "power2.out" });

  // 🟢 Step 3: Appearance of the button with a fade-up effect
  gsap.fromTo(startBtn, 
      { opacity: 0, y: 20 },  
      { opacity: 1, y: 0, duration: 1.0, delay: 2.7, ease: "power2.out" }
  );

  // 🎯 When clicking "Start the Quiz"
  startBtn.addEventListener("click", function () {
    gsap.to(logoIntro, {
        opacity: 0,
        y: -50,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: function () {
            const logoContainer = document.querySelector(".quiz-logo-container");
            const logoFixed = document.querySelector(".quiz-logo-fixed");

            logoContainer.classList.remove("hidden");
            logoFixed.classList.add("quiz-logo-visible");
            gsap.to(logoContainer, { opacity: 1, visibility: "visible", duration: 0.8 });

            // ✅ Gradual size reduction of the logo after the intro
            gsap.to(logoFixed, { width: "250px", duration: 0.8 });

            // ✅ Adjusts spacing (reduces) between logo and quiz
            gsap.to(quizContainer, { marginTop: "-20px", duration: 0.5 });
        }
    });

    gsap.to(introScreen, {
        opacity: 0,
        duration: 0.8,
        onComplete: function () {
            introScreen.style.display = "none";
            quizContainer.classList.remove("hidden");
            gsap.from(quizContainer, { opacity: 0, y: 30, duration: 0.5 });
          }
    });
  });    
});
