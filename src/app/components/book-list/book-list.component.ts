import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../interfaces/book';

@Component({
    selector: 'app-book-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './book-list.component.html',
    styleUrl: './book-list.component.css'
})
export class BookListComponent {
    @Input() booksList: Book[] = [];
    @Output() bookSelected = new EventEmitter<string>();

    getCoverUrl(coverId: number): string {
        if (coverId) {
            return `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
        }
        return 'https://via.placeholder.com/180x280?text=No+Cover';
    }

    onSelectBook(book: Book) {
        console.log('🖱️ Clic sur livre:', book.title, 'Clé:', book.key);
        this.bookSelected.emit(book.key);
    }
}
