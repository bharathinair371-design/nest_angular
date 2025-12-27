import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit {

  ngAfterViewInit() {
    const wrapper = document.getElementById("featureWrapper") as HTMLElement;
    const track = document.getElementById("featureTrack") as HTMLElement;

    if (!wrapper || !track) return;

    track.innerHTML += track.innerHTML;
    let scrollSpeed = 0.5;

    function autoScroll() {
      wrapper.scrollLeft += scrollSpeed;
      if (wrapper.scrollLeft >= track.scrollWidth / 2) {
        wrapper.scrollLeft = 0;
      }
      requestAnimationFrame(autoScroll);
    }

    autoScroll();

    wrapper.addEventListener("mouseenter", () => scrollSpeed = 0);
    wrapper.addEventListener("mouseleave", () => scrollSpeed = 0.5);
  }

}
