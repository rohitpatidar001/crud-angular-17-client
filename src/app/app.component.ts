import { Component, OnInit } from '@angular/core';
import { UserService } from './services/user.service';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  users: User[] = [];
  currentUser: User = { name: '', email: '', city: '' };
  isEditMode = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => this.users = data,
      error: (err) => console.error('Error loading users', err)
    });
  }

  saveUser(): void {
    console.log('Saving user:', this.currentUser);
    if (this.isEditMode && this.currentUser.id) {
      this.userService.updateUser(this.currentUser.id, this.currentUser).subscribe({
        next: () => { this.loadUsers(); this.resetForm(); },
        error: (err) => console.error('Update error', err)
      });
    } else {
      this.userService.createUser(this.currentUser).subscribe({
        next: () => { this.loadUsers(); this.resetForm(); },
        error: (err) => console.error('Create error', err)
      });
    }
  }

  editUser(user: User): void {
    this.isEditMode = true;
    this.currentUser = { ...user };
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: (err) => console.error('Delete error', err)
      });
    }
  }

  resetForm(): void {
    this.isEditMode = false;
    this.currentUser = { name: '', email: '', city: '' };
  }
}
