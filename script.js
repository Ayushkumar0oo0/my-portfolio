document.addEventListener("DOMContentLoaded", function () {
    const vid1 = document.getElementById('projectVideo1');
    const vid2 = document.getElementById('projectVideo2');
    const vid3 = document.getElementById('projectVideo3');
    const vid4 = document.getElementById('projectVideo4');
    const vid5 = document.getElementById('projectVideo5');

    const vlist = [vid1, vid2, vid3, vid4, vid5];
    const hoverSign = document.querySelector('.hover_sign');

    vlist.forEach(function(video) {
        if (video) {
            video.addEventListener('mouseover', function() {
                video.play();
                hoverSign.classList.add('active')
            });
            video.addEventListener('mouseout', function() {
                video.pause();
                hoverSign.classList.remove('active')
            });
        }
    });
});
