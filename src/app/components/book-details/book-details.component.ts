import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../interfaces/book';

@Component({
    selector: 'app-book-details',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './book-details.component.html',
    styleUrl: './book-details.component.css'
})
export class BookDetailsComponent implements OnChanges {
    @Input() book: any = null;

    ngOnChanges(changes: SimpleChanges) {
        if (changes['book'] && this.book) {
            console.log('Book details:', this.book);
        }
    }

    getCoverUrl(coverId: number): string {
        if (coverId) {
            return `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`;
        }
        return 'https://via.placeholder.com/300x450?text=No+Cover';
    }

    getDescription(): string {
        if (!this.book?.description) return 'Aucune description disponible.';

        if (typeof this.book.description === 'string') {
            return this.book.description;
        } else if (this.book.description?.value) {
            return this.book.description.value;
        }
        return 'Aucune description disponible.';
    }

    formatAuthors(authors: any[]): string {
        if (!authors || authors.length === 0) return 'Auteur inconnu';
        return authors.map((a: any) => a.author?.key || a.name || 'Inconnu').join(', ');
    }
}
