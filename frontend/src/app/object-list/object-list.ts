import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ObjectService } from '../services/object';
import { ObjectListItem } from '../models/object.model';

@Component({
  selector: 'app-object-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './object-list.html',
  styleUrls: ['./object-list.css']
})
export class ObjectList implements OnInit {
  objects: ObjectListItem[] = [];
  loading = false;

  constructor(
    private objectService: ObjectService,
    private router: Router,
    private cdr: ChangeDetectorRef  
  ) { }

  ngOnInit(): void {
    this.loadObjects();
  }

loadObjects(): void {
  console.log('Loading objects...');
  this.loading = true;
  this.objectService.getAllObjects().subscribe({
    next: (data) => {
      console.log('Data received:', data);
      this.objects = data;
      this.loading = false;
      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('Error:', error);
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

  addNewObject(): void {
    this.router.navigate(['/object-form']);
  }

  viewObject(id: string): void {
    this.router.navigate(['/object-view', id]);
  }

  editObject(id: string): void {
    this.router.navigate(['/object-form', id]);
  }

  deleteObject(id: string): void {
    if (confirm('Are you sure you want to delete this object?')) {
      this.objectService.deleteObject(id).subscribe({
        next: () => {
          this.objects = this.objects.filter(obj => obj.id !== id);
          this.cdr.detectChanges();  // Force change detection
        },
        error: (error) => {
          console.error('Error deleting object', error);
          this.loadObjects();
        }
      });
    }
  }
}