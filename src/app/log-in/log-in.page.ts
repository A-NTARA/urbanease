import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';

@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.page.html',
  styleUrls: ['./log-in.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class LogInPage implements OnInit {

  email: string = '';
  password: string = '';
  loading: boolean = false;

  constructor(
    private router: Router,
    private auth: Auth,
    private toastController: ToastController
  ) {}

  ngOnInit() {}

  async login() {
    if (this.loading) return;

    if (!this.email || !this.password) {
      this.showToast("Please enter both email and password");
      return;
    }

    this.loading = true;

    try {
      const userCredential = await signInWithEmailAndPassword(
        this.auth,
        this.email,
        this.password
      );

      console.log('Login successful:', userCredential.user);

      this.showToast("Login Successful ✅");

      this.router.navigate(['/tabs/tab1']);

    } catch (error: any) {
      console.error('Login error:', error);

      let message = "Login failed ❌";

      if (error.code === 'auth/user-not-found') {
        message = "User not found";
      } else if (error.code === 'auth/wrong-password') {
        message = "Incorrect password";
      } else if (error.code === 'auth/invalid-email') {
        message = "Invalid email format";
      } else if (error.code === 'auth/too-many-requests') {
        message = "Too many attempts. Try later";
      }

      this.showToast(message);
    } finally {
      this.loading = false;
    }
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'top',
      color: 'dark'
    });
    toast.present();
  }
}