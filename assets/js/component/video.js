// Simple and robust video player
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('mainVideo');
    const playButton = document.getElementById('playButton');
    const container = document.querySelector('.video-container');

    if (!video || !playButton) {
        console.error('Video elements not found');
        return;
    }

    // Toggle play/pause function
    function togglePlay() {
        if (video.paused) {
            video.play().then(() => {
                console.log('Video playing');
                playButton.style.display = 'none';
                container.classList.add('playing');
            }).catch((error) => {
                console.error('Error playing video:', error);
                alert('Cannot play video. Please check the video file.');
            });
        } else {
            video.pause();
            console.log('Video paused');
            playButton.style.display = 'block';
            container.classList.remove('playing');
        }
    }

    // Event listeners
    playButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Play button clicked');
        togglePlay();
    });

    video.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Video clicked');
        togglePlay();
    });

    // Video event handlers
    video.addEventListener('play', function() {
        playButton.style.display = 'none';
        container.classList.add('playing');
    });

    video.addEventListener('pause', function() {
        playButton.style.display = 'block';
        container.classList.remove('playing');
    });

    video.addEventListener('ended', function() {
        playButton.style.display = 'block';
        container.classList.remove('playing');
        video.currentTime = 0;
    });

    // Error handling
    video.addEventListener('error', function(e) {
        console.error('Video error:', e);
        alert('Video file not found. Please check: assets/images/background/vedio.mp4');
    });

    console.log('Video player initialized');
});
