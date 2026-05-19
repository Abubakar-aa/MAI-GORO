 let slideIndex = 1;
        let slideTimer;

        function initSlider() {
            showSlides(slideIndex);
            slideTimer = setInterval(function() {
                plusSlides(1);
            }, 5000);
        }

        function plusSlides(n) {
            clearInterval(slideTimer);
            showSlides(slideIndex += n);
            slideTimer = setInterval(function() {
                plusSlides(1);
            }, 5000);
        }

        function currentSlide(n) {
            clearInterval(slideTimer);
            showSlides(slideIndex = n);
            slideTimer = setInterval(function() {
                plusSlides(1);
            }, 5000);
        }

        function showSlides(n) {
            let i;
            const slides = document.getElementsByClassName("mySlides");
            const dots = document.getElementsByClassName("dot");
            if (slides.length === 0) return;
            if (n > slides.length) {slideIndex = 1;}
            if (n < 1) {slideIndex = slides.length;}
            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            for (i = 0; i < dots.length; i++) {
                dots[i].className = dots[i].className.replace(" active", "");
            }
            slides[slideIndex-1].style.display = "block";
            if (dots[slideIndex-1]) {
                dots[slideIndex-1].className += " active";
            }
        }

        initSlider();