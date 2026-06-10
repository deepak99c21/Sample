import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService, Note } from './data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container">
      <h1>Angular + Node + SQLite</h1>

      <form (ngSubmit)="saveNote()">
        <label>
          Title
          <input type="text" [(ngModel)]="noteTitle" name="title" required />
        </label>

        <label>
          Body
          <textarea rows="5" [(ngModel)]="noteBody" name="body" required></textarea>
        </label>

        <button type="submit">Save Note</button>
      </form>

      <section *ngIf="notes.length; else noNotes">
        <div class="note" *ngFor="let note of notes">
          <div class="note-header">
            <h2 class="note-title">{{ note.title }}</h2>
            <button type="button" (click)="delete(note.id)">Delete</button>
          </div>
          <p class="note-body">{{ note.body }}</p>
        </div>
      </section>

      <ng-template #noNotes>
        <p>No notes available yet. Add one above.</p>
      </ng-template>
    </div>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  notes: Note[] = [];
  noteTitle = '';
  noteBody = '';
  loading = false;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.loading = true;
    this.dataService.getNotes().subscribe({
      next: notes => {
        this.notes = notes;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  saveNote(): void {
    if (!this.noteTitle.trim() || !this.noteBody.trim()) {
      return;
    }

    const note: Note = {
      title: this.noteTitle.trim(),
      body: this.noteBody.trim()
    };

    this.dataService.addNote(note).subscribe({
      next: () => {
        this.noteTitle = '';
        this.noteBody = '';
        this.loadNotes();
      }
    });
  }

  delete(id?: number): void {
    if (!id) {
      return;
    }

    this.dataService.deleteNote(id).subscribe({
      next: () => this.loadNotes()
    });
  }
}
