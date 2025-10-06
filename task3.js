 const quizData = [
      {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System"],
        answer: "Cascading Style Sheets"
      },
      {
        question: "Which HTML tag is used for JavaScript?",
        options: ["<script>", "<javascript>", "<js>"],
        answer: "<script>"
      },
      {
        question: "Which company developed JavaScript?",
        options: ["Google", "Netscape", "Microsoft"],
        answer: "Netscape"
      }
    ];
    let currentQ = 0;
    let score = 0;

    function loadQuestion() {
      document.getElementById("question").textContent = quizData[currentQ].question;
      const optionsDiv = document.getElementById("options");
      optionsDiv.innerHTML = "";
      quizData[currentQ].options.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsDiv.appendChild(btn);
      });
    }

    function checkAnswer(selected) {
      if (selected === quizData[currentQ].answer) {
        score++;
      }
      currentQ++;
      if (currentQ < quizData.length) {
        loadQuestion();
      } else {
        document.getElementById("quiz").innerHTML = 
          `<h3>Your Score: ${score} / ${quizData.length}</h3>`;
      }
    }
    loadQuestion();

    const images = document.querySelectorAll(".carousel img");
    let currentImg = 0;

    function showImage(index) {
      images.forEach(img => img.classList.remove("active"));
      images[index].classList.add("active");
    }

    document.getElementById("prev").addEventListener("click", () => {
      currentImg = (currentImg - 1 + images.length) % images.length;
      showImage(currentImg);
    });

    document.getElementById("next").addEventListener("click", () => {
      currentImg = (currentImg + 1) % images.length;
      showImage(currentImg);
    });

    async function fetchJoke() {
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await response.json();
      document.getElementById("joke").textContent = data.setup + " - " + data.punchline;
    }
    document.getElementById("getJoke").addEventListener("click", fetchJoke);