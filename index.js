// Get the necessary elements from the HTML
let progress = document.getElementById("progress"); // Progress bar element
let song = document.getElementById("song"); // Audio element
let ctrlicon = document.getElementById("ctrlicon"); // Control icon element

// When the metadata of the audio is loaded (duration, etc.)
song.onloadedmetadata = function() {
    // Set the maximum value of the progress bar to the duration of the song
    progress.max = song.duration;
    // Set the initial value of the progress bar to the current time of the song
    progress.value = song.currentTime;
}

// Function to play or pause the song
function playpause() {
    // If the control icon has the "fa-pause" class, it means the song is playing
    if (ctrlicon.classList.contains("fa-pause")) {
        // Pause the song
        song.pause();
        // Change the icon to play
        ctrlicon.classList.remove("fa-pause");
        ctrlicon.classList.add("fa-play");
    } else {
        // If the control icon does not have "fa-pause" class, it means the song is paused
        // Play the song
        song.play();
        // Change the icon to pause
        ctrlicon.classList.add("fa-pause");
        ctrlicon.classList.remove("fa-play");
    }
}

// Check if the song is playing
if (song.play()) {
    // If the song is playing, update the progress bar every 500 milliseconds
    setInterval(() => {
        progress.value = song.currentTime;
    }, 500);
}

// When the value of the progress bar changes (user interaction)
progress.onchange = function() {
    // Play the song
    song.play();
    // Set the current time of the song to the value of the progress bar
    song.currentTime = progress.value;
    // Change the icon to pause
    ctrlicon.classList.add("fa-pause");
    ctrlicon.classList.remove("fa-play");
}
