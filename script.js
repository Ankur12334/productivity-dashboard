function openFeatures() {
    let allElem = document.querySelectorAll(".elem");
    var allfullelem = document.querySelectorAll(".fullElem");
    var allfullelemBackBtn = document.querySelectorAll(".fullElem .back");

    allElem.forEach(function (elem) {
        elem.addEventListener("click", function () {
            allfullelem[elem.id].style.display = "block"
        })

    })
    allfullelemBackBtn.forEach(function (back) {
        back.addEventListener("click", function () {
            allfullelem[back.id].style.display = "none"
        })
    })
}
openFeatures();

function todoList() {

    let form = document.querySelector('.addtask form');
    let taskInput = document.querySelector('.addtask form #task-input')
    let textAreaInput = document.querySelector('.addtask form textarea')
    let taskCheckbox = document.querySelector('.addtask form #check')

    let currentTask = []


    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    } else {
        console.log("task list is empty ")

    }


    function renderTask() {
        let allTask = document.querySelector(".alltask");

        let sum = '';
        currentTask.forEach(function (elem, idx) {
            sum += ` <div class="task">
            <h5>${elem.task} <span class="${elem.imp}" >imp</span></h5>
            <button id=${idx} >Mark as compleated</button>
          </div>`

        })
        allTask.innerHTML = sum;

        localStorage.setItem("currentTask", JSON.stringify(currentTask));
        var markCompletedBtn = document.querySelectorAll(".task button")

        markCompletedBtn.forEach(function (btn) {
            btn.addEventListener("click", function () {
                currentTask.splice(btn.id, 1);
                renderTask();
            });
        });

    }
    renderTask();



    form.addEventListener('submit', function (e) {
        e.preventDefault()
        currentTask.push({
            task: taskInput.value,
            Details: textAreaInput.value,
            imp: taskCheckbox.checked
        });

        renderTask()
        taskInput.value = '';
        textAreaInput.value = '';
        taskCheckbox.checked = false

    })


}
todoList()

function dailyPlanner() {
    var dayPlannerData = JSON.parse(localStorage.getItem("dayPlannerData")) || {};

    var dayPlanner = document.querySelector(".day-planner")




    var hours = Array.from({ length: 18 }, (elem, idx) => `${6 + idx}:00-${7 + idx}:00`)

    var wholeDaySum = ''
    hours.forEach(function (elem, idx) {
        var savedData = dayPlannerData[idx] || '';
        wholeDaySum += `  <div class="day-planner-time">
          <p>${elem}</p>
          <input id="${idx}" type="text" placeholder="..." value = "${savedData}">
        </div>`

    })


    dayPlanner.innerHTML = wholeDaySum
    var dayPlannerInput = document.querySelectorAll(".day-planner input");

    dayPlannerInput.forEach(function (elem) {
        elem.addEventListener('input', function () {
            console.log("heoow")
            dayPlannerData[elem.id] = elem.value;

            localStorage.setItem("dayPlannerData", JSON.stringify(dayPlannerData))
        })
    })
}
dailyPlanner()

function motivationalQuote() {
    var motivationQuote = document.querySelector('.motivation-2 h1')
    var motivationAuthor = document.querySelector('.motivation-3 h2')
    async function fetchQuote() {
        let response = await fetch("https://motivational-spark-api.vercel.app/api/quotes/random")
        let data = await response.json();
        motivationQuote.innerHTML = data.quote;
        motivationAuthor.innerHTML = data.author;

    }
    fetchQuote()

}
motivationalQuote()

function pomodoroTimer() {
    let timer = document.querySelector(".pomo-timer h1");
    var startBtn = document.querySelector('.pomo-timer .start-timer')
    var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
    var resetBtn = document.querySelector('.pomo-timer .reset-timer')
    var session = document.querySelector(".pomodore-fullpage .session")
    let isWorkSession = true;

    let timerInterval = null
    let totalSecond = 25 * 60;

    function updatTime() {
        let minutes = Math.floor(totalSecond / 60)
        let second = totalSecond % 60

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(second).padStart('2', '0')}`

    }
    function startTimer() {
        clearInterval(timerInterval)
        if (isWorkSession) {
            timerInterval = setInterval(function () {

                if (totalSecond > 0) {
                    totalSecond--
                    updatTime()
                } else {
                    isWorkSession = false;
                    clearInterval(timerInterval)
                    timer.innerHTML = `05:00`
                    session.innerHTML = 'take a break'
                    session.style.backgroundColor = `var(--blue)`
                    totalSecond = 5 * 60;

                }
            }, 1000)
        } else {
            session.innerHTML = 'take a break'
            session.style.backgroundColor = `var(--blue)`
            timerInterval = setInterval(function () {

                if (totalSecond > 0) {
                    totalSecond--
                    updatTime()
                } else {
                    isWorkSession = true;
                    clearInterval(timerInterval)
                    timer.innerHTML = `25:00`
                    session.innerHTML = 'Work session'
                    session.style.backgroundColor = `var(--green)`
                    totalSecond = 25 * 60
                }
            }, 1000)
        }

    }
    function pauseTimer() {
        clearInterval(timerInterval)
    }
    function resetTimer() {
        clearInterval(timerInterval)
        totalSecond = 25 * 60;
        updatTime()
    }
    pauseBtn.addEventListener("click", pauseTimer)
    startBtn.addEventListener('click', startTimer)
    resetBtn.addEventListener("click", resetTimer)

}
pomodoroTimer()

function weatherFunctinality(){


var header1Time = document.querySelector('.header1 h1')
var header1Date = document.querySelector('.header1 h2')
var header2Temp = document.querySelector('.header2 h2')
var header2condition = document.querySelector('.header2 h4')
var header2weathercode = document.querySelector('.header2 .weathercode')
var header2winddirection = document.querySelector('.header2 .winddirection')
var header2Wind = document.querySelector('.header2 .Wind')

var weatherdata = null
// Enter the coty name here 
let city = "rusia";
async function weatherApicall() {
    

    var exactLocation = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    var cityData = await exactLocation.json()
    var latitude = (cityData.results[0].latitude);
    var longitude = (cityData.results[0].longitude);

    var response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
        weatherdata = await response.json();
    let windspeed = weatherdata.current_weather.windspeed
    const weatherTypes = [
        "Sunny",
        "Cloudy",
        "Rainy",
        "Windy",
        "Stormy",
        "Snowy",
        "Foggy"
    ];
    var condition = null

    function checkWindSpeed(speed) {
        if (speed >= 0 && speed <= 7) {
             condition =(weatherTypes[6]); // Foggy
        }
        else if (speed > 7 && speed <= 10) {
             condition =(weatherTypes[0]); // Sunny
        }
        else if (speed > 10 && speed <= 20) {
             condition =(weatherTypes[1]); // Cloudy
        }
        else if (speed > 20 && speed <= 30) {
             condition =(weatherTypes[2]); // Rainy
        }
        else if (speed > 30 && speed <= 50) {
             condition =(weatherTypes[3]); // Windy
        }
        else if (speed > 50 && speed <= 75) {
             condition =(weatherTypes[4]); // Stormy
        }
        else if (speed > 75) {
             condition =(weatherTypes[4]); // Extreme Stormy
        }
        else {
             condition =("Invalid wind speed");
        }
    }
    checkWindSpeed(windspeed)
    // console.log(weatherdata.current_weather.windspeed)
    header2weathercode.innerHTML = `weathercode: ${weatherdata.current_weather.weathercode}`
    header2winddirection.innerHTML = `winddirection: ${weatherdata.current_weather.winddirection}`
    header2Wind.innerHTML = `Wind:  ${weatherdata.current_weather.windspeed} km/h`
    header2Temp.innerHTML = `${weatherdata.current_weather.temperature} °C`
    document.querySelector('.header1 h4').innerHTML = `${city} (${cityData.results[0].admin1})`
    header2condition.innerHTML = `${condition}`
    // console.log(cityData)

}
weatherApicall()



const totalDaysOfWeak = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec"
];



function timeDate() {
    var date = new Date()
    var daysOfWeak = totalDaysOfWeak[date.getDay()]
    var hours = date.getHours()
    var minutes = date.getMinutes()
    var seconds = date.getSeconds()
    var mainDate = date.getDate()
    var month = monthNames[date.getMonth()]
    var year = date.getFullYear()
    header1Date.innerHTML = `${mainDate} ${month}, ${year}`


    if (hours > 12) {
         header1Time.innerHTML = ` ${daysOfWeak}, ${String(hours-12).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart('2','0')} PM`;
    } else {
        header1Time.innerHTML = ` ${daysOfWeak}, ${hours}:${minutes}:${String(seconds).padStart('2','0')} AM`;
    }

}
setInterval(() => {
    timeDate()
}, 1000);
}
weatherFunctinality()


