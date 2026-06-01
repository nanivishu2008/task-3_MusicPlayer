

const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');

const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');

const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const playlist = document.getElementById('playlist');

let songIndex = 0;
let isPlaying = false;
const songs = [

{
    title: "Faded",
    artist: "Alan Walker",
    src: "./songs/fadded.mp3",
    cover: "https://picsum.photos/id/1015/300"
},

{
    title: "Anjanadri Theme",
    artist: "Movie Theme",
    src: "./songs/anjanadri.mp3",
    cover: "https://i.pinimg.com/474x/53/e9/3d/53e93dfac7cdc851f32fb0866a344ab4.jpg?nii=t"
},

{
    title: "Unstoppable",
    artist: "Sia",
    src: "./songs/unstopable.mp3",
    cover: "https://picsum.photos/id/237/300"
}

];

// Load Song
function loadSong(song){

    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;

}

loadSong(songs[songIndex]);

// Play Song
function playSong(){

    isPlaying = true;

    audio.play();

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    cover.classList.add('playing');

}

// Pause Song
function pauseSong(){

    isPlaying = false;

    audio.pause();

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    cover.classList.remove('playing');

}

// Toggle
playBtn.addEventListener('click', () => {

    if(isPlaying){
        pauseSong();
    }
    else{
        playSong();
    }

});

// Next Song
function nextSong(){

    songIndex++;

    if(songIndex > songs.length - 1){
        songIndex = 0;
    }

    loadSong(songs[songIndex]);
    playSong();

    updatePlaylist();

}

// Prev Song
function prevSong(){

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songs[songIndex]);
    playSong();

    updatePlaylist();

}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Progress Bar
audio.addEventListener('timeupdate', (e) => {

    const { duration, currentTime } = e.srcElement;

    const progressPercent =
    (currentTime / duration) * 100;

    progress.style.width = `${progressPercent}%`;

    // Time
    const durationMinutes =
    Math.floor(duration / 60);

    let durationSeconds =
    Math.floor(duration % 60);

    if(durationSeconds < 10){
        durationSeconds = `0${durationSeconds}`;
    }

    if(durationSeconds){
        durationEl.textContent =
        `${durationMinutes}:${durationSeconds}`; 
    }

    const currentMinutes =
    Math.floor(currentTime / 60);

    let currentSeconds =
    Math.floor(currentTime % 60);

    if(currentSeconds < 10){
        currentSeconds = `0${currentSeconds}`;
    }

    currentTimeEl.textContent =
    `${currentMinutes}:${currentSeconds}`;

});

// Set Progress
progressContainer.addEventListener('click', (e) => {

    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;

    const duration = audio.duration;

    audio.currentTime =
    (clickX / width) * duration;

});

// Auto Next
audio.addEventListener('ended', nextSong);

// Playlist
function createPlaylist(){

    songs.forEach((song, index) => {

        const songDiv =
        document.createElement('div');

        songDiv.classList.add('song');

        songDiv.innerHTML = `
            <strong>${song.title}</strong>
            <br>
            <small>${song.artist}</small>
        `;

        songDiv.addEventListener('click', () => {

            songIndex = index;

            loadSong(songs[songIndex]);

            playSong();

            updatePlaylist();

        });

        playlist.appendChild(songDiv);

    });

}

createPlaylist();

// Active Playlist
function updatePlaylist(){

    const songItems =
    document.querySelectorAll('.song');

    songItems.forEach((item, index) => {

        item.classList.remove('active');

        if(index === songIndex){
            item.classList.add('active');
        }

    });

}

updatePlaylist();