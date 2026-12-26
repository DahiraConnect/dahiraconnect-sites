import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlbumService } from '../../core/data/album.service';
import { ContentService } from '../../core/data/content.service';
import { EventService } from '../../core/data/event.service';
import { TenantService } from '../../core/tenant/tenant.service';
import { homeBlocks, siteStyle } from '../../core/tenant/site-style';
import { homeHero } from '../../core/tenant/home-hero';
import { heroSlides } from '../../core/tenant/hero-slides';
import { DEFAULT_LOGO } from '../../core/tenant/complete-bundle';
import { AlbumCard } from '../../shared/ui/album-card/album-card';
import { AnnouncementBanner } from '../../shared/ui/announcement/announcement';
import { CopyNumber } from '../../shared/ui/copy-number/copy-number';
import { DarkHero } from '../../shared/ui/dark-hero/dark-hero';
import { EventTicket } from '../../shared/ui/event-ticket/event-ticket';
import { HeroSlides } from '../../shared/ui/hero-slides/hero-slides';
import { Medallion } from '../../shared/ui/medallion/medallion';
import { NextPrayer } from '../../shared/ui/next-prayer/next-prayer';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';
import { WaButton } from '../../shared/ui/wa-button/wa-button';
import { groupPayments } from '../../core/utils/payments';
import { QuizService } from '../../core/data/quiz.service';
import { Reveal } from '../../shared/motion/reveal.directive';

@Component({
  selector: 'app-home-page',
  imports: [
    RouterLink,
    NgOptimizedImage,
    NgTemplateOutlet,
    DarkHero,
    HeroSlides,
    Medallion,
    WaButton,
    SectionHeading,
    EventTicket,
    AlbumCard,
    CopyNumber,
    Reveal,
    AnnouncementBanner,
    NextPrayer,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class HomePage {
  protected readonly dahira = inject(TenantService).dahira;
  protected readonly content = inject(ContentService).home;
  private readonly upcoming = inject(EventService).upcoming;
  protected readonly nextEvent = inject(EventService).next;
  protected readonly style = computed(() => siteStyle(this.dahira()));
  protected readonly blocks = computed(() => homeBlocks(this.dahira()));
  private readonly albums = inject(AlbumService);
  protected readonly moments = computed(() => this.albums.all().slice(0, 3));
  /** Un seul numéro à copier quand Wave et Orange Money partagent le même */
  protected readonly payments = computed(() => groupPayments(this.dahira().support));
  protected readonly hasSupport = computed(
    () => !!this.dahira().support?.text?.trim() || this.payments().length > 0,
  );
  protected readonly quizThemes = inject(QuizService).themes;
  protected readonly hasLogo = computed(
    () => !!this.dahira().logoUrl && this.dahira().logoUrl !== DEFAULT_LOGO,
  );
  /** Haut de page choisi, avec ses replis (pas de photo, pas de rendez-vous…). */
  protected readonly hero = computed(() =>
    homeHero(this.dahira(), {
      hasNextEvent: !!this.nextEvent(),
      hasSupport: this.hasSupport(),
      hasQuiz: this.quizThemes().length > 0,
      hasPhotos: heroSlides({}, this.albums.all()).length > 0,
    }),
  );
  protected readonly slides = computed(() =>
    heroSlides(this.hero(), this.albums.all(), this.upcoming(), {
      name: this.dahira().guideName,
      photoUrl: this.dahira().guidePhotoUrl,
    }),
  );
  /** Modèle « Prochain rendez-vous » : l'événement prend la place du médaillon. */
  protected readonly heroEvent = computed(() =>
    this.hero().model === 'rdv' ? this.nextEvent() : undefined,
  );
  /** Le seul bouton « Nous rejoindre » : l'accueil d'origine, inchangé. */
  protected readonly onlyJoin = computed(
    () => this.hero().actions.length === 1 && this.hero().actions[0].id === 'rejoindre',
  );
}
