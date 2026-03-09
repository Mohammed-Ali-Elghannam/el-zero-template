import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./Components/header/header";
import { Landing } from "./Components/landing/landing";
import { Articles } from "./Components/articles/articles";
import { Gallery } from "./Components/gallery/gallery";
import { Features } from "./Components/features/features";
import { Testmonials } from "./Components/testmonials/testmonials";
import { Team } from "./Components/team/team";
import { Services } from "./Components/services/services";
import { Skills } from "./Components/skills/skills";
import { WorkSteps } from "./Components/work-steps/work-steps";
import { Events } from "./Components/events/events";
import { Pricing } from "./Components/pricing/pricing";
import { Videos } from "./Components/videos/videos";
import { Stats } from "./Components/stats/stats";
import { Discount } from "./Components/discount/discount";
import { Footer } from "./Components/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Header, Landing, Articles, Gallery, Features, Testmonials, Team, Services, Skills, WorkSteps, Events, Pricing, Videos, Stats, Discount, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('El-ghannam');
  isVisible = false;
  sections = ['gallery', 'features', 'testmonials', 'team', 'services', 'skills', 'work-steps', 'events', 'pricing', 'videos', 'stats', 'discount'];
  private ticking = false;

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.ticking) return;

    this.ticking = true;
    requestAnimationFrame(() => {
      let activeSection = '';

      for (const id of this.sections) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (el.getBoundingClientRect().top <= 300) {
          activeSection = id;
        }
      }

      this.isVisible = !!activeSection;
      this.ticking = false;
    });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
