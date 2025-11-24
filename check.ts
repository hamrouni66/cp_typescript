// check.ts
// Exemple simple en TypeScript montrant :
// - une interface `Vehicule` décrivant le contrat attendu
// - une classe `Car` qui implémente l'interface
// - création d'instances et appel d'une méthode

// Définition de l'interface Vehicule
// - make : marque du véhicule
// - model: modèle
// - year : année de fabrication
// - start(): méthode qui démarre le véhicule (effet : log)
interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Implémentation de l'interface dans la classe Car
// La classe expose les mêmes propriétés que l'interface et fournit
// une implémentation concrète de la méthode `start`.
class Car implements Vehicule {
  make: string;
  model: string;
  year: number;

  // Le constructeur initialise les propriétés du véhicule.
  // Paramètres :
  // - make: string -> marque (ex: "BMW")
  // - model: string -> modèle (ex: "Z8")
  // - year: number -> année (ex: 2025)
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Démarre le véhicule. Ici on se contente d'afficher un message
  // dans la console. En pratique cette méthode pourrait lancer des
  // routines d'initialisation, vérifier l'état du moteur, etc.
  start(): void {
    console.log(`Le moteur de la ${this.make} ${this.model} (${this.year}) a démarré.`);
  }
}

// Création de quelques instances de Car et appel de la méthode start
// Ceci illustre l'utilisation basique de la classe.
let car1 = new Car("BMW", "Z8", 2025);
let car2 = new Car("Volkswagen", "Golf", 2025);
let car3 = new Car("Audi", "A3", 2025);
let car4 = new Car("Peugeot", "508", 2025);

car1.start();
