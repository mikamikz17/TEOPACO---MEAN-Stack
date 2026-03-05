import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";

  constructor(private http: HttpClient) {}

  books: any[] = [];

  // Update mode variables
  editingBookId: string | null = null;
  editingTitle: string = "";
  editingDesc: string = "";
  editingPrice: string = "";

  ngOnInit() {
    this.refreshBooks();
  }

  // =========================
  // CRUD METHODS
  // =========================

  refreshBooks() {
    this.http.get<any[]>(this.APIUrl + 'GetBooks')
      .subscribe(data => {
        this.books = data;
      });
  }

  addBook() {
    const newBook = (document.getElementById("newBook") as HTMLInputElement).value;
    const newDesc = (document.getElementById("newDesc") as HTMLInputElement).value;
    const newPrice = (document.getElementById("newPrice") as HTMLInputElement).value;

    const formData = new FormData();
    formData.append("title", newBook);
    formData.append("description", newDesc);
    formData.append("price", newPrice);

    this.http.post(this.APIUrl + 'AddBook', formData)
      .subscribe(data => {
        alert(data);
        this.refreshBooks();
      });
  }

  deleteBook(id: string) {
    this.http.delete(this.APIUrl + 'DeleteBook?id=' + id)
      .subscribe(data => {
        alert(data);
        this.refreshBooks();
      });
  }

  startEdit(book: any) {
    this.editingBookId = book.id;
    this.editingTitle = book.title;
    this.editingDesc = book.desc;
    this.editingPrice = book.price;
  }

  updateBook() {
    if (!this.editingBookId) return;

    this.http.put(this.APIUrl + 'UpdateBook', {
      id: this.editingBookId,
      title: this.editingTitle,
      description: this.editingDesc,
      price: this.editingPrice
    })
    .subscribe(data => {
      alert(data);
      this.editingBookId = null;
      this.refreshBooks();
    });
  }

  cancelEdit() {
    this.editingBookId = null;
  }

  // =========================
  // DARK / LIGHT MODE TOGGLE
  // =========================
  toggleTheme() {
    document.body.classList.toggle('light-mode');
  }

}
