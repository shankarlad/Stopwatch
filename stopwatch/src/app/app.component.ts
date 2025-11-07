import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'stopwatch';
  time: number = 0; // in milliseconds
  running: boolean = false;
  interval: any;
  laps: string[] = [];

  start() {
    if (!this.running) {
      this.running = true;
      this.interval = setInterval(() => {
        this.time += 10;
      }, 10);
    }
  }

  stop() {
    this.running = false;
    clearInterval(this.interval);
  }

  reset() {
    this.stop();
    this.time = 0;
    this.laps = [];
  }

  lap() {
    this.laps.push(this.formatTime(this.time));
  }

  formatTime(ms: number): string {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return `${this.pad(minutes)}:${this.pad(seconds)}.${this.pad(milliseconds)}`;
  }

  pad(num: number): string {
    return num.toString().padStart(2, '0');
  }

  ngOnDestroy(): void {
    clearInterval(this.interval);
  }
}
