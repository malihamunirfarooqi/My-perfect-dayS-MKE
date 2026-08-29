/* just tell them u used ai for javascript
it's too obvious, plus it's not 9th grade level*/

const questions = [
 {
 category: "YOUR MORNING",
 question: "Would your perfect morning start...",
 hint: "Your day begins before the world gets loud.",
 answers: [
 {
 title: "Before sunrise",
 description: "Quiet streets. First light.",
 scores: { creativity: 8, nature: 10, adventure: 7, relaxation: 5, social: 2 }
 },
 {
 title: "Whenever I wake up",
 description: "No alarm. No rush.",
 scores: { creativity: 5, nature: 4, adventure: 3, relaxation: 10, social: 3 }
 }
 ]
 },
 {
 category: "YOUR PEOPLE",
 question: "The perfect day is best spent...",
 hint: "Think about who you would want beside you.",
 answers: [
 {
 title: "With my favourite people",
 description: "Stories are better together.",
 scores: { social: 10, adventure: 7, creativity: 5, relaxation: 4, nature: 5 }
 },
 {
 title: "Mostly by myself",
 description: "A little space to breathe.",
 scores: { social: 2, adventure: 4, creativity: 10, relaxation: 9, nature: 7 }
 }
 ]
 },
 {
 category: "YOUR ENERGY",
 question: "Your afternoon calls for...",
 hint: "Where would you rather put your energy?",
 answers: [
 {
 title: "An adventure",
 description: "Let's see where this goes.",
 scores: { adventure: 10, social: 7, nature: 8, creativity: 6, relaxation: 2 }
 },
 {
 title: "Absolute relaxation",
  description: "Nothing urgent. Nothing planned.",
 scores: { adventure: 2, social: 4, nature: 6, creativity: 6, relaxation: 10 }
 }
 ]
 },
 {
 category: "YOUR WORLD",
 question: "If you could escape right now...",
 hint: "Choose the place that pulls you in.",
 answers: [
 {
 title: "A glowing city",
 description: "Lights. People. Possibilities.",
 scores: { adventure: 8, social: 10, creativity: 8, relaxation: 3, nature: 2 }
 },
 {
 title: "Somewhere surrounded by nature",
 description: "Trees. Water. Silence.",
 scores: { adventure: 7, social: 2, creativity: 8, relaxation: 9, nature: 10 }
 }
 ]
 },
 {
 category: "YOUR SKY",
 question: "Which moment would you rather watch?",
 hint: "One is a beginning. One is an ending.",
 answers: [
 {
 title: "Sunrise",
 description: "The world beginning again.",
 scores: { creativity: 9, nature: 10, adventure: 7, relaxation: 5, social: 3 }
 },
 {
 title: "Sunset",
 description: "The day slowing down.",
 scores: { creativity: 8, nature: 9, adventure: 4, relaxation: 10, social: 7 }
 }
 ]
 },
 {
 category: "YOUR ESCAPE",
 question: "A free evening means...",
 hint: "Where does your imagination go?",
 answers: [
 {
 title: "A book",
 description: "One chapter becomes five.",
 scores: { creativity: 10, relaxation: 8, social: 2, adventure: 6, nature: 4 }
 },
 {
 title: "A movie",
 description: "Lights down. Story begins.",
 scores: { creativity: 8, relaxation: 9, social: 5, adventure: 6, nature: 3 }
 }
 ]
 },
 {
 category: "YOUR RHYTHM",
 question: "Your perfect day should feel...",
 hint: "Choose the rhythm, not the activity.",
 answers: [
 {
 title: "Spontaneous",
 description: "Let's figure it out as we go.",
 scores: { adventure: 10, creativity: 9, social: 7, relaxation: 3, nature: 6 }
 },
 {
 title: "Beautifully planned",
 description: "Every moment has its place.",
 scores: { adventure: 4, creativity: 7, social: 6, relaxation: 8, nature: 6 }
 }
 ]
 },
 {
 category: "THE FINAL CHOICE",
 question: "At the end of the day, what matters most?",
 hint: "This one determines the final note.",
 answers: [
 {
 title: "A memory worth keeping",
 description: "Something you'll talk about later.",
 scores: { adventure: 9, creativity: 8, social: 10, relaxation: 5, nature: 7 }
 },
 {
 title: "Feeling completely at peace",
 description: "Nothing left to chase.",
 scores: { adventure: 3, creativity: 7, social: 4, relaxation: 10, nature: 9 }
 }
 ]
 }
];





let currentQuestion = 0;
let scores = {
 adventure: 0,
 relaxation: 0,
 social: 0,
 creativity: 0,
 nature: 0
};


/* initialising constants, do not edit any of these even by mistake */ 

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const calculating = document.getElementById("calculating");
const result = document.getElementById("result");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");
const questionCategory = document.getElementById("questionCategory");
const question = document.getElementById("question");
const questionHint = document.getElementById("questionHint");
const answers = document.getElementById("answers");
const scoresContainer = document.getElementById("scores");
const timeline = document.getElementById("timeline");
const resultDescription = document.getElementById("resultDescription");
const finalQuote = document.getElementById("finalQuote");

function showScreen(screen) {
 document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
 screen.classList.add("active");
}
startBtn.addEventListener("click", () => {
 currentQuestion = 0;
 scores = { adventure: 0, relaxation: 0, social: 0, creativity: 0, nature: 0 };
 showScreen(quiz);
 loadQuestion();
});
function loadQuestion() {
 const q = questions[currentQuestion];
 questionNumber.textContent =
 `${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
 progressBar.style.width =
 `${((currentQuestion + 1) / questions.length) * 100}%`;
 questionCategory.textContent = q.category;
 question.textContent = q.question;
 questionHint.textContent = q.hint;
 answers.innerHTML = "";
 q.answers.forEach(answer => {
 const button = document.createElement("button");
 button.className = "answer";
 button.innerHTML = `
 <div class="answer-title">${answer.title}</div>
 <div class="answer-description">${answer.description}</div>
 `;
 button.addEventListener("click", () => chooseAnswer(answer));
 answers.appendChild(button);
 });
}

function chooseAnswer(answer) {
 Object.keys(answer.scores).forEach(category => {
 scores[category] += answer.scores[category];
 });
 currentQuestion++;
 if (currentQuestion < questions.length) {
 answers.style.opacity = "0";
 setTimeout(() => {
 loadQuestion();
 answers.style.opacity = "1";
 }, 250);
 } else {
 startCalculation();
 }
}

function startCalculation() {
 showScreen(calculating);
 const loadingBar = document.getElementById("loadingBar");
 loadingBar.style.width = "0%";
 setTimeout(() => {
 loadingBar.style.width = "100%";
 }, 100);
 setTimeout(() => {
 generateResults();
 }, 3200);
}

function getPercentages() {
 const values = Object.values(scores);
 const max = Math.max(...values);
 const percentages = {};
 Object.keys(scores).forEach(category => {
 percentages[category] =
 Math.round((scores[category] / max) * 100);
 });
 return percentages;
}

function generateResults() {
 showScreen(result);
 const percentages = getPercentages();
 displayScores(percentages);
 generateDescription(percentages);
 generateTimeline(percentages);
}

function displayScores(percentages) {
 scoresContainer.innerHTML = "";
 const order = [
 ["adventure", "Adventure"],
 ["relaxation", "Relaxation"],
 ["social", "Social"],
 ["creativity", "Creativity"],
 ["nature", "Nature"]
 ];
 order.forEach(([key, name]) => {
 const card = document.createElement("div");
 card.className = "score-card";
 card.innerHTML = `
 <div class="score-name">${name}</div>
 <div class="score-number">${percentages[key]}%</div>
 <div class="score-fill" data-value="${percentages[key]}"></div>
 </div>
 `;
 scoresContainer.appendChild(card);
 });


 setTimeout(() => {
 document.querySelectorAll(".score-fill").forEach(bar => {
 bar.style.width = bar.dataset.value + "%";
 });
 }, 200);
 }


 /* edit dialogues from here ONLY, the light blue lines */ 

 function generateDescription(p) {
 const strongest =
 Object.keys(p).sort((a, b) => p[b] - p[a])[0];
 const descriptions = {
 adventure:
 "You thrive when the day has a little uncertainty. Your perfect day needs movement, discovery and at least one moment where you think: I didn't expect that.",
 relaxation:
 "Your perfect day isn't about doing everything. It's about having enough space to actually enjoy what you're doing.",
 social:
 "For you, the best moments become better when shared. Your perfect day is full of conversations,laughter and people who make ordinary moments memorable.",
 creativity:
 "Your ideal day leaves room for imagination. You need moments where you can create, explore ideas and disappear into your own world.",
 nature:
 "You seem happiest when the world slows down. Open skies, fresh air and somewhere away from the noise belong in your perfect day."
 };
 resultDescription.textContent = descriptions[strongest];
 }
 function generateTimeline(p) {
 timeline.innerHTML = "";
 const highest =
 Object.keys(p).sort((a, b) => p[b] - p[a]);
 const primary = highest[0];
 const secondary = highest[1];
 const days = {
 adventure: {
 morning: ["7:00 AM", "Chase the first adventure", "  Start the morning somewhere you've never been before. No strict plan — just a direction."],
 afternoon: ["1:00 PM", "Follow the interesting road", "  Try something spontaneous. Your perfect day needs a story worth telling."],
 evening: ["6:30 PM", "Golden-hour exploration", "  Find the best view around and let the day slow down naturally."],
 night: ["10:30 PM", "One last unexpected moment", "  End the day with something completely unplanned."]
 },
 relaxation: {
 morning: ["9:00 AM", "  Wake without an alarm", "  Take your time. A slow breakfast and absolutely no rushing."],
 afternoon: ["2:00 PM", "  Do absolutely enough", "  Read, watch something, listen to music or simply exist for a while."],
 evening: ["6:30 PM", "  Watch the world slow down", "  Find somewhere peaceful and watch the sunset."],
 night: ["10:00 PM", "A quiet ending", "  Dim the lights, put your phone away and let the day settle."]
 },
 social: {
 morning: ["9:00 AM", "  Breakfast with your people", "  Start the day with conversation, laughter and absolutely no awkward small talk."],
 afternoon: ["2:00 PM", "  The group adventure", "  Do something everyone will still be talking about next week."],
 evening: ["7:00 PM", "  Golden-hour gathering", "  Find somewhere beautiful and stay until the sky changes."],
 night: ["10:30 PM", "  One more conversation", "  The best conversations usually happen when nobody is watching the clock."]
 },
 creativity: {
 morning: ["8:00 AM", "  Create before consuming", "  Write, draw, photograph, design or make something before checking the world."],
 afternoon: ["1:30 PM", "  Disappear into a project", "  Give yourself a few uninterrupted hours to follow an idea wherever it goes."],
 evening: ["6:30 PM", "  Find something beautiful", "  Visit somewhere inspiring and collect ideas without trying to."],
 night: ["10:00 PM", " . Capture the day", "  Write down one thought from today that you don't want to forget."]
 },
 nature: {
 morning: ["6:30 AM", "  Meet the morning outside", "  Watch the sunrise somewhere surrounded by trees, water or open sky."],
 afternoon: ["1:00 PM", "  Disappear into nature", "  Walk somewhere green. No destination required."],
 evening: ["6:00 PM", "  Golden hour outdoors", "  Find the quietest beautiful place nearby and stay there."],
 night: ["9:30 PM", " . Look up", "  End the day somewhere you can actually see the sky."]
 }
 };

 let schedule;
 if (primary === "social") {
 schedule = [
 days.social.morning,
 days[secondary].afternoon,
 days.social.evening,
 days[secondary].night
 ];
 } else {
 schedule = [
 days[primary].morning,
 days[primary].afternoon,
 days[secondary].evening,
 days[primary].night
 ];
 }
 schedule.forEach(item => {
 const card = document.createElement("div");
 card.className = "time-card";
 card.innerHTML = `
 <div class="time">${item[0]}</div>
 <div class="time-title">${item[1]}</div>
 <div class="time-description">${item[2]}</div>
 `;
 timeline.appendChild(card);
 });
 generateQuote(primary);
}

/* can edit dialogues here too, the light blue lines */
function generateQuote(primary) {
 const quotes = {
 adventure:
 "Maybe the best days aren't the ones we plan. They're the ones we remember.",
 relaxation:
 "You don't have to fill every moment to make a day meaningful.",
 social:
 "A perfect day becomes a memory when someone else remembers it with you.",
 creativity:
 "The best days leave something behind — an idea, a page, a picture or a thought.",
 nature:
 "Sometimes the perfect day is simply the one where the world feels a little quieter."
 };
 finalQuote.textContent = quotes[primary];
}


restartBtn.addEventListener("click", () => {
 scores = {
 adventure: 0,
 relaxation: 0,
 social: 0,
 creativity: 0,
 nature: 0
 };
 currentQuestion = 0;
 showScreen(intro);
});
function createParticles() {
 const container = document.querySelector(".particles");
 for (let i = 0; i < 45; i++) {
 const particle = document.createElement("div");
 particle.className = "particle";
 particle.style.left = Math.random() * 100 + "%";
 particle.style.animationDuration =
 (8 + Math.random() * 15) + "s";
 particle.style.animationDelay =
 Math.random() * 10 + "s";
 particle.style.opacity = Math.random();
 container.appendChild(particle);
 }
}
createParticles();