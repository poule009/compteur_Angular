import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  value = 0;

  // incrémenter
  increment() {
    this.value++;
    this.speak('elhadji malick dite de venir le client numero ' + this.value);
  }

  // décrémenter
  decrement() {
    if (this.value > 0) {
      this.value--;
      this.speak('' + this.value);
    }
  }

  // réinitialiser
  reset() {
    this.value = 0;
    this.speak('file d\'attente réinitialisée');
  }

  // génération de la voix
  speak(text: string) {
    // utiliser l'API Web Speech pour générer la voix
    const synth = window.speechSynthesis;
    // créer un nouvel utterance
    const msg = new SpeechSynthesisUtterance(text);
    // configurer les paramètres de la voix
    

    msg.lang = 'fr-FR';
    msg.rate = 0.8;
    msg.pitch = 0.9;
   // annuler toute voix en cours
    synth.cancel();  // coupe la voix précédente
    // parler le message
    synth.speak(msg);
  }

}
