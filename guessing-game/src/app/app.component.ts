import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Guess The Number';
  maxNumber = 100
  targetNumber = this.generateRandomNumber();
  userGuess = null;
  attempts = 0;
  gameOver = false;
  message = '';
  maxAttempts = 10;
  messageColor = '';
  attemptsLeft = this.maxAttempts - this.attempts;
  attemptColor = 'red';
  attemptLeftColor = 'green';
  readonly SUCCESS = 'green';
  readonly ERROR = 'red';
  readonly WARNING_UP = 'blue';
  readonly WARNING_DOWN = 'orange';
  checkGuess() {
    if(this.attempts >= this.maxAttempts){
      this.messageColor = this.ERROR;
      this.message = `Game Over! Number was ${this.targetNumber}`;
      this.gameOver = true;
      return;
    }
    if (this.gameOver) {
      return;
    }
    if(this.userGuess == null){
      this.message = "Enter a number";
      return;
    }
    if (this.userGuess! < 1 || this.userGuess! > this.maxNumber) {
      this.messageColor = 'black';
      this.message = `Please enter a number between 1 and ${this.maxNumber}.`;
      return;
    }
    this.attempts++;
    this.attemptsLeft--;
    if(this.userGuess == this.targetNumber) {
      this.messageColor = this.SUCCESS;
      this.message = 'Congratulations! You guessed the correct number!';
      this.gameOver = true;
      return;
    } if(this.userGuess! < this.targetNumber) {
      this.messageColor = this.WARNING_DOWN;
      this.message = 'Your guess is too low. Try again!';
      return;
    }
    this.messageColor = this.WARNING_UP;
    this.message = 'Your guess is too high. Try again!';
  }

  resetGame() {
    this.attempts = 0;
    this.targetNumber = this.generateRandomNumber();
    this.message = '';
    this.userGuess = null;
    this.gameOver = false;
    this.attemptsLeft = this.maxAttempts - this.attempts;
  }

  generateRandomNumber() {
    return Math.floor(Math.random() * this.maxNumber) + 1;
  }
}
