import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private subjectUrl = 'https://openlibrary.org/subjects/computers.json';
  // Point d'entrée général de l'API OpenLibrary
  private apiBaseUrl = 'https://openlibrary.org';

  constructor(private http: HttpClient) {}

  
  getBooksList(): Observable<any> {
    return this.http.get<any>(this.subjectUrl);
  }


  /**
   * Récupère les détails d'un livre par son "key"
   * Exemple de key : "/works/OL12345W"
   * On doit conserver le format complet de la clé.
   */
  getBookById(id: string): Observable<any> {
    // Si l'id ne commence pas par "/", on l'ajoute pour être robuste
    const normalizedId = id.startsWith('/') ? id : `/${id}`;
    return this.http.get<any>(`${this.apiBaseUrl}${normalizedId}.json`);
  }

  
  searchByTitle(title: string): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?title=${title}`
    );
  }

  // Recherche par année
  searchByYear(year: number): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?first_publish_year=${year}`
    );
  }

  // Recherche combinée par titre ET année de première édition
  searchByTitleAndYear(title: string, year: number): Observable<any> {
    return this.http.get<any>(
      `https://openlibrary.org/search.json?title=${title}&first_publish_year=${year}`
    );
  }
}
