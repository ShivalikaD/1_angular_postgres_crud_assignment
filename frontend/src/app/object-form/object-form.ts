import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ObjectService } from '../services/object';

@Component({
  selector: 'app-object-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './object-form.html',
  styleUrls: ['./object-form.css']
})
export class ObjectForm implements OnInit {
  objectForm: FormGroup;
  isEditMode = false;
  objectId: string | null = null;
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private objectService: ObjectService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.objectForm = this.fb.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.objectId = this.route.snapshot.paramMap.get('id');
    if (this.objectId) {
      this.isEditMode = true;
      this.loadObject();
    }
  }

  loadObject(): void {
    if (!this.objectId) return;
    
    this.loading = true;
    this.objectService.getObjectById(this.objectId).subscribe({
      next: (object) => {
        this.objectForm.patchValue({
          name: object.name,
          category: object.category,
          description: object.description
        });
        
        if (object.image_data) {
          this.imagePreview = `data:image/jpeg;base64,${object.image_data}`;
        }
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading object', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      console.log('File selected:', file.name);
      
      // Create image preview immediately
      const reader = new FileReader();
      reader.onload = (e: any) => {
        console.log('Preview created');
        this.imagePreview = e.target.result;
        this.cdr.detectChanges(); // Force view update
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.objectForm.invalid) {
      return;
    }

    const formData = new FormData();
    formData.append('name', this.objectForm.get('name')?.value);
    formData.append('category', this.objectForm.get('category')?.value);
    formData.append('description', this.objectForm.get('description')?.value);
    
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.loading = true;

    if (this.isEditMode && this.objectId) {
      this.objectService.updateObject(this.objectId, formData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error updating object', error);
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    } else {
      this.objectService.createObject(formData).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error creating object', error);
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}