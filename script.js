const micButton = document.getElementById("micButton");

const statusText = document.getElementById("status");

const userText = document.getElementById("userText");

const assistantText = document.getElementById("assistantText");


const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


let recognition;


if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "gu-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function () {

        statusText.innerText = "Listening...";

        micButton.innerText = "🔴";

    };


    recognition.onresult = function (event) {

        const command =
            event.results[0][0].transcript.toLowerCase();

        userText.innerText = command;

        processCommand(command);

    };


    recognition.onerror = function () {

        statusText.innerText =
            "Could not understand";

        micButton.innerText = "🎙️";

    };


    recognition.onend = function () {

        statusText.innerText =
            "Ready to listen";

        micButton.innerText = "🎙️";

    };

}
else {

    statusText.innerText =
        "Voice recognition not supported";

}


micButton.addEventListener("click", function () {

    if (recognition) {

        recognition.start();

    }

});


function speak(text) {

    assistantText.innerText = text;

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "gu-IN";

    speech.rate = 1;

    window.speechSynthesis.speak(speech);

}


function processCommand(command) {


    if (
        command.includes("સમય") ||
        command.includes("time")
    ) {

        const now = new Date();

        const time =
            now.toLocaleTimeString(
                "en-IN",
                {
                    hour: "numeric",
                    minute: "2-digit"
                }
            );

        speak("હાલનો સમય " + time + " છે.");

    }


    else if (
        command.includes("તારીખ") ||
        command.includes("date")
    ) {

        const now = new Date();

        const date =
            now.toLocaleDateString(
                "en-IN"
            );

        speak("આજની તારીખ " + date + " છે.");

    }


    else if (
        command.includes("ગૂગલ") ||
        command.includes("google")
    ) {

        speak("ગૂગલ ખોલી રહ્યો છું.");

        setTimeout(function () {

            window.open(
                "https://www.google.com",
                "_blank"
            );

        }, 1000);

    }


    else if (
        command.includes("યૂટ્યુબ") ||
        command.includes("યુટ્યુબ") ||
        command.includes("youtube")
    ) {

        speak("યૂટ્યુબ ખોલી રહ્યો છું.");

        setTimeout(function () {

            window.open(
                "https://www.youtube.com",
                "_blank"
            );

        }, 1000);

    }


    else if (
        command.includes("હેલો") ||
        command.includes("hello") ||
        command.includes("hi")
    ) {

        speak("નમસ્તે! તમે કેમ છો?");

    }


    else {

        speak(
            "માફ કરશો, આ command હું હજી શીખ્યો નથી."
        );

    }

}


function runCommand(type) {


    if (type === "time") {

        processCommand("time");

    }


    else if (type === "date") {

        processCommand("date");

    }


    else if (type === "google") {

        processCommand("google");

    }


    else if (type === "youtube") {

        processCommand("youtube");

    }

}