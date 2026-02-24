import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ObjectService } from '../services/object';
import { ObjectItem } from '../models/object.model';

@Component({
  selector: 'app-object-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './object-view.html',
  styleUrls: ['./object-view.css']
})
export class ObjectView implements OnInit {
  object: ObjectItem | null = null;
  loading = false;
  imageUrl: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private objectService: ObjectService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('View component initialized with id:', id);
    if (id) {
      this.loadObject(id);
    } else {
      this.router.navigate(['/']);
    }
  }

  loadObject(id: string): void {
    this.loading = true;
    console.log('Loading object with id:', id);
    
    this.objectService.getObjectById(id).subscribe({
      next: (data) => {
        console.log('Object loaded:', data);
        console.log('Image data present:', !!data.image_data);
        console.log('Image data length:', data.image_data?.length);
        console.log('Created at:', data.created_at);
        
        this.object = data;
        
        if (data.image_data) {
          // Check if image_data is already a complete data URL
          if (data.image_data.startsWith('data:image')) {
            this.imageUrl = data.image_data;
          } else {
            // Assume it's base64 and create data URL
            this.imageUrl = `data:image/jpeg;base64,${data.image_data}`;
          }
          console.log('Image URL created:', this.imageUrl.substring(0, 50) + '...');
        } else {
          console.log('No image data in response');
        }
        
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false, view should update');
      },
      error: (error) => {
        console.error('Error loading object', error);
        this.loading = false;
        this.cdr.detectChanges();
        this.router.navigate(['/']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  editObject(): void {
    if (this.object?.id) {
      this.router.navigate(['/object-form', this.object.id]);
    }
  }
}