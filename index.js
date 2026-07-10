let box = document.querySelector(".box");
let btn = document.querySelector("button");

const speakFunc = (input) => {
    let speakInput = new SpeechSynthesisUtterance(input);
    speakInput.lang = 'en-GB';
    window.speechSynthesis.speak(speakInput);
};

window.onload = () => {
    speakFunc("Hello, I am your voice assistant ,developed by Group 11. Our goal is to bring smart technology closer to your everyday life");
    greetingFunc();
};

const greetingFunc = () => {
    let date = new Date();
    let hour = date.getHours();

    if (hour >= 0 && hour < 12) {
        speakFunc("Good Morning , How can I help you!");
    } else if (hour >= 12 && hour < 16) {
        speakFunc("Good Afternoon, How can I help you!");
    } else {
        speakFunc("Good Evening, How can I help you!");
    }
};

let recognition; // global
let micTimeout;
let isListening = false;

const startVoiceInput = () => {
    if ('webkitSpeechRecognition' in window) {
        recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.continuous = false;

        recognition.onresult = (e) => {
            let spokenText = e.results[0][0].transcript;
            handleCommands(spokenText.toLowerCase());
            stopVoiceInput(); // stop after getting result
        };

        recognition.onend = () => {
            stopVoiceInput(); // fallback
        };

        recognition.start();
        btn.innerHTML = `<i class="fa-solid fa-microphone-lines"></i>`;
        box.classList.add("btn-box");
        isListening = true;

        // Auto stop after 15 seconds
        micTimeout = setTimeout(() => {
            recognition.stop();
        }, 15000);
    } else {
        alert("Your browser does not support voice input!");
    }
};

const stopVoiceInput = () => {
    if (recognition) {
        recognition.stop();
    }
    clearTimeout(micTimeout);
    btn.innerHTML = `<i class="fa-solid fa-microphone-lines-slash"></i>`;
    box.classList.remove("btn-box");
    isListening = false;
};

btn.onclick = () => {
    if (!isListening) {
        startVoiceInput();
    } else {
        stopVoiceInput();
    }
};

const handleCommands = (command) => {
    console.log(command);

    if (command.includes("hello") || command.includes("hey") || command.includes("hi")) {
        speakFunc("Hello, how can I help you!");
    }
    else if (command.includes("who are you") || command.includes("developed") || command.includes("who")) {
        speakFunc("I am a virtual assistant. My name is Nova. created to prove that even simple code can do smart things");
    }
    else if (command.includes("how are you") || command.includes("how")) {
        speakFunc("I'm doing great, thanks for asking! How about you?");
    }
    else if (command.includes("how can you help me") || command.includes("what can you do")) {
        speakFunc("I can assist you with the time and date, crack jokes, share random facts, fetch the latest news, and open websites like YouTube, Google, and Wikipedia.");
    }
    else if (command.includes("i am absolutely fine") || command.includes("i am fine")) {
        speakFunc("Glad to hear that! What can I do for you?");
    }
    else if (
        command.includes("invented you") || 
        command.includes("creators and purpose of you")) {
        speakFunc("I was made by a team of four students as a college mini project using HTML, CSS, and JavaScript.");
    }
    else if (
        command.includes("open youtube") ||
        command.includes("play youtube") ||
        command.includes("on youtube")
    ) {
        speakFunc("Opening YouTube...");
        const topic = command.replace("play", "").replace("on youtube", "").trim();
        if (topic && topic !== "youtube") {
            window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`);
        } else {
            window.open("https://www.youtube.com");
        }
    }
    else if (command.includes("tell me a joke") || command.includes("joke")) {
        speakFunc("Sure.. here is your joke");
        fetch("https://official-joke-api.appspot.com/random_joke")
            .then(response => response.json())
            .then(data => {
                let joke = `${data.setup} ... ${data.punchline}`;
                speakFunc(joke);
            })
            .catch(error => {
                console.error("Error fetching joke:", error);
                speakFunc("Sorry, I couldn't find a joke right now.");
            });
    }
    else if (
    command.includes("open google map") || 
    command.includes("map") || 
    command.includes("tell me location")
   ) {
    let place = command.replace("open google map", "")
                      .replace("map", "")
                      .replace("tell me location", "")
                      .trim();

    if (place.length === 0) {
        speakFunc("Please tell me the place you want to search on Google Maps.");
    } else {
        speakFunc(`Searching Google Maps for ${place}...`);
        let mapUrl = `https://www.google.com/maps/search/${encodeURIComponent(place)}`;
        window.open(mapUrl);
    }
    } 
   else if (command.includes("open google") || command.includes(" on google")) {
        speakFunc("Opening Google...");
        window.open("https://www.google.com");
    }
    else if (command.includes("play song")) {
        const songName = command.replace("play song", "").trim();
        if (songName.length > 0) {
            speakFunc(`Searching for ${songName} on Spotify`);
            const searchUrl = `https://open.spotify.com/search/${encodeURIComponent(songName)}`;
            window.open(searchUrl, "_blank");
        } else {
            speakFunc("Please say the name of the song.");
        }
    }
    else if (command.includes("open calculator") || command.includes("calci")) {
        speakFunc("Opening Calculator...");
        window.open("calculator://");
    }
    else if (command.includes("tell me a fact") || command.includes("fact")) {
        speakFunc("Sure.. here is a random fact");
        fetch("https://uselessfacts.jsph.pl/random.json?language=en")
            .then(response => response.json())
            .then(data => {
                speakFunc(data.text);
            })
            .catch(error => {
                console.error("Error fetching fact:", error);
                speakFunc("Sorry, I couldn't find a fact right now.");
            });
    }
    else if (command.includes("tell me time") || command.includes("time")) {
        let time = new Date().toLocaleString(undefined, { hour: 'numeric', minute: 'numeric' });
        speakFunc(time);
    }
    else if (command.includes("tell me today's news") || command.includes("news")) {
        speakFunc("Getting the latest news for you.");
        fetch("https://newsapi.org/v2/top-headlines?country=us&apiKey=b9b153ed199e42ed8ba38b42d3625dc9")
            .then(response => response.json())
            .then(data => {
                if (data.articles && data.articles.length > 0) {
                    let headline = data.articles[0].title;
                    speakFunc("Here is the top headline: " + headline);
                } else {
                    speakFunc("Sorry, I couldn't find any news at the moment.");
                }
            })
            .catch(error => {
                console.error("Error fetching news:", error);
                speakFunc("There was an error getting the news.");
            });
    }
    else if (command.includes("tell me date") || command.includes("date")) {
        let date = new Date().toLocaleString(undefined, { day: 'numeric', month: 'long' });
        speakFunc(date);
    }
    else if (command.includes("open wikipedia") || command.includes("wikipedia")) {
        speakFunc("Opening Wikipedia...");
        window.open("https://www.wikipedia.org");
    }
    else {
        speakFunc(`This is what I found on the internet regarding ${command}`);
        window.open(`https://www.google.com/search?q=${command}`);
    }
    // ====== Optional: inactivity reminder ======
  clearTimeout(window.inactivityTimer);
  window.inactivityTimer = setTimeout(() => {
    speakFunc("Are you still there? How can I help you?");
    window.inactivityTimer = setTimeout(() => {
        speakFunc("Okay, I’ll be here if you need me.");
    }, 30000); // 30 seconds after first prompt
  }, 30000); // 30 seconds of inactivity after command processed


}