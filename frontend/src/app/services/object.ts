import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ObjectItem, ObjectListItem } from '../models/object.model';

@Injectable({
  providedIn: 'root'
})
export class ObjectService {
  private apiUrl = 'http://localhost:5039/api/Objects';

  constructor(private http: HttpClient) { }

  getAllObjects(): Observable<ObjectListItem[]> {
    return this.http.get<ObjectListItem[]>(this.apiUrl);
  }

  getObjectById(id: string): Observable<ObjectItem> {
    return this.http.get<ObjectItem>(`${this.apiUrl}/${id}`);
  }

  createObject(formData: FormData): Observable<ObjectItem> {
    return this.http.post<ObjectItem>(this.apiUrl, formData);
  }

updateObject(id: string, formData: FormData): Observable<ObjectItem> {
  return this.http.put<ObjectItem>(`${this.apiUrl}/${id}`, formData);
}

  deleteObject(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}