interface Véhicule {
  faire: string;
  modèle: string;
  année: number;
  start(): void;
}

class Voiture implements Véhicule {
  constructor(
    public readonly faire: string,
    public readonly modèle: string,
    public readonly année: number
  ) {}

  start(): void {
    const message = "Car engine wanted";
    console.log(message);

    if (typeof document !== "undefined") {
      const output = document.getElementById("output");
      if (output) {
        output.textContent = `La voiture ${this.faire} ${this.modèle} (${this.année}) : ${message}`;
      }
    }
  }
}

const maVoiture = new Voiture("Toyota", "Corolla", 2024);
maVoiture.start();
