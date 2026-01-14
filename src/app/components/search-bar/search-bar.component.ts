import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-search-bar',
    standalone: true,
    imports: [FormsModule, CommonModule],
    templateUrl: './search-bar.component.html',
    styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
    searchTitle: string = '';
    searchYear: number | null = null;


    @Output() titleInput = new EventEmitter<string>();

    
    @Output() search = new EventEmitter<{ title: string; year: number }>();

    
    onTitleInput() {
        const title = this.searchTitle.trim();
        if (title.length >= 2) {
            console.log('🔍 Recherche temps réel par titre:', title);
            this.titleInput.emit(title);
        }
    }

    onSearchClick() {
        const title = this.searchTitle.trim();
        if (!title || !this.searchYear) {
            console.log('❌ Titre ou année manquants, recherche annulée');
            return;
        }

        console.log('🖱️ Clic sur bouton Search, titre et année:', title, this.searchYear);
        this.search.emit({ title, year: this.searchYear });
    }

  
    incrementYear() {
        if (this.searchYear == null) {
            this.searchYear = 1900;
        } else {
            this.searchYear++;
        }
        console.log('⬆️ Année incrémentée:', this.searchYear);
    }

  
    decrementYear() {
        if (this.searchYear == null) {
            this.searchYear = 1900;
        } else if (this.searchYear > 1900) {
            this.searchYear--;
        }
        console.log('⬇️ Année décrémentée:', this.searchYear);
    }
}
