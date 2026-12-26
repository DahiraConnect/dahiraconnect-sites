import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlbumService } from '../../../core/data/album.service';
import { EventService } from '../../../core/data/event.service';
import { QuizService } from '../../../core/data/quiz.service';
import { albumCover } from '../../../core/models';
import { fmtDayMonth } from '../../../core/utils/dates';
import { Reveal } from '../../motion/reveal.directive';

interface Shortcut {
  path: string[];
  icon: string;
  title: string;
  text: string;
  photo?: string;
}

/**
 * Rubriques à visiter, pour ne jamais laisser une page vide sans suite (agenda sans rendez-vous,
 * galerie sans photo, page introuvable…). Seules les rubriques qui ont du contenu sont proposées.
 */
@Component({
  selector: 'app-shortcuts',
  imports: [RouterLink, NgOptimizedImage, Reveal],
  templateUrl: './shortcuts.html',
  styleUrl: './shortcuts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Shortcuts {
  readonly heading = input('');
  /** Rubrique où l'on est déjà : « /agenda » */
  readonly except = input('');

  private readonly next = inject(EventService).next;
  private readonly albums = inject(AlbumService).all;
  private readonly themes = inject(QuizService).themes;

  protected readonly items = computed(() => {
    const event = this.next();
    const album = this.albums()[0];
    const all: (Shortcut | false)[] = [
      !!event && {
        path: ['/agenda', event.slug],
        icon: 'ph-calendar-check',
        title: 'Prochain rendez-vous',
        text: `${event.title} — ${fmtDayMonth(event.startsAt)}`,
      },
      this.themes().length > 0 && {
        path: ['/apprendre'],
        icon: 'ph-book-open-text',
        title: 'Apprendre',
        text: 'Des leçons courtes à écouter',
      },
      !!album && {
        path: ['/galerie'],
        icon: 'ph-images',
        title: 'Galerie',
        text: 'Photos et vidéos de nos moments',
        photo: albumCover(album),
      },
      { path: ['/prieres'], icon: 'ph-clock', title: 'Heures de prière', text: 'À voir, télécharger ou partager' },
      { path: ['/le-dahira'], icon: 'ph-users-three', title: 'Le dahira', text: 'Notre histoire, notre guide, le bureau' },
    ];
    return all.filter((s): s is Shortcut => !!s && s.path[0] !== this.except());
  });
}
