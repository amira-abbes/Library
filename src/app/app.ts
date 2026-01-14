import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeadBarComponent } from './components/head-bar/head-bar.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { BookListComponent } from './components/book-list/book-list.component';
import { BookDetailsComponent } from './components/book-details/book-details.component';
import { BookService } from './services/book-service';
import { Book } from './interfaces/book';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    HeadBarComponent,
    SearchBarComponent,
    BookListComponent,
    BookDetailsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  booksList: Book[] = [];
  selectedBook: any = null;

  constructor(private bookService: BookService) { }

  ngOnInit() {
    // Charge automatiquement la liste des livres d'informatique au démarrage
    this.loadComputerBooks();
  }

  loadComputerBooks() {
    this.bookService.getBooksList().subscribe({
      next: (data) => {
        this.booksList = data.works || [];
        this.selectedBook = null;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des livres:', err);
        this.booksList = [];
      }
    });
  }

  onSearchByTitle(title: string) {
    this.bookService.searchByTitle(title).subscribe({
      next: (data) => {
        this.booksList = data.docs?.map((doc: any) => ({
          key: doc.key,
          title: doc.title,
          edition_count: doc.edition_count,
          cover_id: doc.cover_i,
          first_publish_year: doc.first_publish_year,
          subtitle: doc.subtitle,
          description: doc.first_sentence
        })) || [];
        this.selectedBook = null;
      },
      error: (err) => {
        console.error('Erreur lors de la recherche:', err);
        this.booksList = [];
      }
    });
  }

  /**
   * Recherche combinée par titre ET année, déclenchée par le bouton "Search"
   * de la barre de recherche.
   */
  onSearch(criteria: { title: string; year: number }) {
    this.bookService.searchByTitleAndYear(criteria.title, criteria.year).subscribe({
      next: (data) => {
        this.booksList = data.docs?.map((doc: any) => ({
          key: doc.key,
          title: doc.title,
          edition_count: doc.edition_count,
          cover_id: doc.cover_i,
          first_publish_year: doc.first_publish_year,
          subtitle: doc.subtitle,
          description: doc.first_sentence
        })) || [];
        this.selectedBook = null;
      },
      error: (err) => {
        console.error('Erreur lors de la recherche par année:', err);
        this.booksList = [];
      }
    });
  }

  onBookSelected(bookKey: string) {
    console.log('📖 Livre sélectionné, clé:', bookKey);

    // La clé vient de l'API sous forme "/works/OL12345W"
    // On doit garder le format complet pour getBookById
    this.bookService.getBookById(bookKey).subscribe({
      next: (data) => {
        console.log('✅ Détails du livre reçus:', data);
        this.selectedBook = data;

        // Scroll vers les détails du livre après un court délai
        setTimeout(() => {
          const detailsElement = document.querySelector('.book-details');
          if (detailsElement) {
            detailsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            console.log('📜 Scroll vers les détails effectué');
          }
        }, 100);
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des détails:', err);
        alert('Impossible de charger les détails de ce livre. Veuillez réessayer.');
        this.selectedBook = null;
      }
    });
  }
}
