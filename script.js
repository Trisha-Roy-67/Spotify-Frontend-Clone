console.log("Welcome to Spotify");

// Initialize variables
let songIndex = 0;

let audioElement = new Audio();

let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');

let songItems = Array.from(document.getElementsByClassName('songItem'));

// Song list
let songs = [
    {
        songName: "Warriyo - Mortals [NCS Release]",
        filePath: "songs/1.mp3",
        coverPath: "covers/1.jpg"
    },
    {
        songName: "Cielo - Huma-Huma",
        filePath: "songs/2.mp3",
        coverPath: "covers/2.jpg"
    },
    {
        songName: "DEAF KEV - Invincible [NCS Release]",
        filePath: "songs/3.mp3",
        coverPath: "covers/3.jpg"
    },
    {
        songName: "Different Heaven & EH!DE - My Heart",
        filePath: "songs/4.mp3",
        coverPath: "covers/4.jpg"
    },
    {
        songName: "Janji - Heroes Tonight",
        filePath: "songs/5.mp3",
        coverPath: "covers/5.jpg"
    },
    {
        songName: "Rabba - Salam-e-Ishq",
        filePath: "songs/2.mp3",
        coverPath: "covers/6.jpg"
    },
    {
        songName: "Sakhiyaan - Salam-e-Ishq",
        filePath: "songs/2.mp3",
        coverPath: "covers/7.jpg"
    },
    {
        songName: "Bhula Dena - Salam-e-Ishq",
        filePath: "songs/2.mp3",
        coverPath: "covers/8.jpg"
    },
    {
        songName: "Tumhari Kasam - Salam-e-Ishq",
        filePath: "songs/2.mp3",
        coverPath: "covers/9.jpg"
    },
    {
        songName: "Na Jaana - Salam-e-Ishq",
        filePath: "songs/4.mp3",
        coverPath: "covers/10.jpg"
    }
];

// Set song names and cover images
songItems.forEach((element, i) => {

    element.getElementsByTagName("img")[0].src = songs[i].coverPath;

    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

});

// Load a song
function loadSong(index) {

    songIndex = index;

    audioElement.src = songs[songIndex].filePath;

    masterSongName.innerText = songs[songIndex].songName;

    audioElement.load();

}

// Play song
function playSong() {

    audioElement.play()
        .then(() => {

            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');

            gif.style.opacity = 1;

        })
        .catch((error) => {

            console.error("Audio playback failed:", error);

        });

}

// Pause song
function pauseSong() {

    audioElement.pause();

    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');

    gif.style.opacity = 0;

}

// Master play/pause button
masterPlay.addEventListener('click', () => {

    if (audioElement.paused) {

        if (!audioElement.src || audioElement.src === window.location.href) {
            loadSong(songIndex);
        }

        playSong();

    } else {

        pauseSong();

    }

});

// Update progress bar
audioElement.addEventListener('timeupdate', () => {

    if (audioElement.duration) {

        let progress = parseInt(
            (audioElement.currentTime / audioElement.duration) * 100
        );

        myProgressBar.value = progress;

    }

});

// Seek song
myProgressBar.addEventListener('input', () => {

    if (audioElement.duration) {

        audioElement.currentTime =
            myProgressBar.value * audioElement.duration / 100;

    }

});

// Reset all individual play buttons
function makeAllPlays() {

    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {

        element.classList.remove('fa-pause-circle');

        element.classList.add('fa-play-circle');

    });

}

// Individual song play buttons
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {

    element.addEventListener('click', (e) => {

        let clickedIndex = parseInt(e.currentTarget.id);

        if (clickedIndex === songIndex && !audioElement.paused) {

            pauseSong();

            makeAllPlays();

            return;

        }

        makeAllPlays();

        loadSong(clickedIndex);

        playSong();

        e.currentTarget.classList.remove('fa-play-circle');

        e.currentTarget.classList.add('fa-pause-circle');

    });

});

// Next button
document.getElementById('next').addEventListener('click', () => {

    songIndex = (songIndex + 1) % songs.length;

    makeAllPlays();

    loadSong(songIndex);

    playSong();

});

// Previous button
document.getElementById('previous').addEventListener('click', () => {

    songIndex = (songIndex - 1 + songs.length) % songs.length;

    makeAllPlays();

    loadSong(songIndex);

    playSong();

});

// When a song finishes, play the next song
audioElement.addEventListener('ended', () => {

    songIndex = (songIndex + 1) % songs.length;

    makeAllPlays();

    loadSong(songIndex);

    playSong();

});

// Handle audio errors
audioElement.addEventListener('error', () => {

    console.error("Unable to load audio file:", audioElement.src);

});

// Load first song initially
loadSong(songIndex);

gif.style.opacity = 0;