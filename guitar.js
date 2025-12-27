// =====================
// Class Guitar
// =====================
class Guitar {
  constructor(serialNumber, price, builder, model, type, backWood, topWood) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  setPrice(newPrice) {
    this.price = newPrice;
  }

  getBuilder() {
    return this.builder;
  }

  getModel() {
    return this.model;
  }

  getType() {
    return this.type;
  }

  getBackWood() {
    return this.backWood;
  }

  getTopWood() {
    return this.topWood;
  }
}


// =====================
// Class Inventory
// =====================
class Inventory {
  constructor() {
    this.guitars = [];  // List untuk menyimpan data gitar
  }

  addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
    const guitar = new Guitar(serialNumber, price, builder, model, type, backWood, topWood);
    this.guitars.push(guitar);
  }

  // Mengembalikan satu Guitar berdasarkan serial number
  getGuitar(serialNumber) {
    return this.guitars.find(guitar => guitar.getSerialNumber() === serialNumber);
  }

  // Mencari guitar berdasarkan kriteria (contoh sederhana)
  search(searchGuitar) {
    return this.guitars.filter(guitar => 
      guitar.builder === searchGuitar.builder &&
      guitar.model === searchGuitar.model &&
      guitar.type === searchGuitar.type &&
      guitar.backWood === searchGuitar.backWood &&
      guitar.topWood === searchGuitar.topWood
    );
  }
}


// =====================
// Contoh Penggunaan
// =====================
const inventory = new Inventory();

// Tambah gitar
inventory.addGuitar("A123", 1500, "Fender", "Stratocaster", "Electric", "Mahogany", "Maple");
inventory.addGuitar("B456", 2000, "Gibson", "Les Paul", "Electric", "Rosewood", "Spruce");

// Cari gitar berdasarkan spesifikasi
const guitarSpec = new Guitar(null, null, "Fender", "Stratocaster", "Electric", "Mahogany", "Maple");
console.log(inventory.search(guitarSpec));
