export interface Bike {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  km: number;
  image: string;
  status: 'new' | 'used' | 'sold';
  featured: boolean;
  specifications: {
    engine: string;
    mileage: string;
    color: string;
    owners: number;
    registration: string;
  };
  financeAvailable: boolean;
  description: string;
}

export const bikes: Bike[] = [
  {
    id: '1',
    name: 'Royal Enfield Classic 350',
    brand: 'Royal Enfield',
    price: 165000,
    year: 2022,
    km: 8500,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800',
    status: 'used',
    featured: true,
    specifications: {
      engine: '349cc Single Cylinder',
      mileage: '35-40 kmpl',
      color: 'Black',
      owners: 1,
      registration: 'TN 09'
    },
    financeAvailable: true,
    description: 'Well maintained Royal Enfield Classic 350 in excellent condition. Single owner, complete service history.'
  },
  {
    id: '2',
    name: 'Honda CB350',
    brand: 'Honda',
    price: 189000,
    year: 2023,
    km: 3200,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
    status: 'used',
    featured: true,
    specifications: {
      engine: '348.36cc Single Cylinder',
      mileage: '40-45 kmpl',
      color: 'Red',
      owners: 1,
      registration: 'TN 01'
    },
    financeAvailable: true,
    description: 'Almost new Honda CB350 with minimal usage. All original parts and accessories included.'
  },
  {
    id: '3',
    name: 'Yamaha R15 V4',
    brand: 'Yamaha',
    price: 145000,
    year: 2021,
    km: 12000,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
    status: 'used',
    featured: true,
    specifications: {
      engine: '155cc Liquid Cooled',
      mileage: '40-45 kmpl',
      color: 'Blue',
      owners: 1,
      registration: 'TN 20'
    },
    financeAvailable: true,
    description: 'Sporty Yamaha R15 V4 in perfect running condition. Ideal for enthusiasts.'
  },
  {
    id: '4',
    name: 'KTM Duke 390',
    brand: 'KTM',
    price: 245000,
    year: 2023,
    km: 5000,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800',
    status: 'used',
    featured: true,
    specifications: {
      engine: '373cc Single Cylinder',
      mileage: '25-30 kmpl',
      color: 'Orange',
      owners: 1,
      registration: 'TN 09'
    },
    financeAvailable: true,
    description: 'Powerful KTM Duke 390 with premium features. Low mileage and excellent condition.'
  },
  {
    id: '5',
    name: 'TVS Apache RTR 160',
    brand: 'TVS',
    price: 95000,
    year: 2022,
    km: 15000,
    image: 'https://images.unsplash.com/photo-1591640842261-d8f1e2c5e4b8?w=800',
    status: 'used',
    featured: false,
    specifications: {
      engine: '159.7cc Air Cooled',
      mileage: '45-50 kmpl',
      color: 'White',
      owners: 1,
      registration: 'TN 01'
    },
    financeAvailable: true,
    description: 'Reliable TVS Apache RTR 160. Great for daily commute with excellent fuel efficiency.'
  },
  {
    id: '6',
    name: 'Bajaj Pulsar NS200',
    brand: 'Bajaj',
    price: 118000,
    year: 2021,
    km: 18000,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
    status: 'used',
    featured: false,
    specifications: {
      engine: '199.5cc Liquid Cooled',
      mileage: '35-40 kmpl',
      color: 'Black',
      owners: 1,
      registration: 'TN 20'
    },
    financeAvailable: true,
    description: 'Popular Bajaj Pulsar NS200 with strong performance. Well maintained with regular service.'
  },
  {
    id: '7',
    name: 'Hero Splendor Plus',
    brand: 'Hero',
    price: 58000,
    year: 2023,
    km: 5000,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800',
    status: 'used',
    featured: false,
    specifications: {
      engine: '97.2cc Air Cooled',
      mileage: '60-65 kmpl',
      color: 'Red',
      owners: 1,
      registration: 'TN 09'
    },
    financeAvailable: true,
    description: 'Economical Hero Splendor Plus. Perfect for daily use with amazing mileage.'
  },
  {
    id: '8',
    name: 'Suzuki Gixxer SF',
    brand: 'Suzuki',
    price: 125000,
    year: 2022,
    km: 10000,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
    status: 'used',
    featured: false,
    specifications: {
      engine: '155cc Air Cooled',
      mileage: '45-50 kmpl',
      color: 'Blue',
      owners: 1,
      registration: 'TN 01'
    },
    financeAvailable: true,
    description: 'Stylish Suzuki Gixxer SF with full fairing. Great combination of style and performance.'
  },
  {
    id: 'n1',
    name: 'Royal Enfield Hunter 350',
    brand: 'Royal Enfield',
    price: 185000,
    year: 2024,
    km: 0,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800',
    status: 'new',
    featured: true,
    specifications: {
      engine: '349cc Single Cylinder',
      mileage: '35-40 kmpl',
      color: 'Multiple',
      owners: 0,
      registration: 'New'
    },
    financeAvailable: true,
    description: 'Brand new Royal Enfield Hunter 350. Modern retro styling with comfortable ergonomics.'
  },
  {
    id: 'n2',
    name: 'Yamaha FZ-X',
    brand: 'Yamaha',
    price: 135000,
    year: 2024,
    km: 0,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
    status: 'new',
    featured: true,
    specifications: {
      engine: '149cc Air Cooled',
      mileage: '45-50 kmpl',
      color: 'Multiple',
      owners: 0,
      registration: 'New'
    },
    financeAvailable: true,
    description: 'Brand new Yamaha FZ-X. Neo-retro design with modern features and technology.'
  },
  {
    id: 'n3',
    name: 'Honda Shine 125',
    brand: 'Honda',
    price: 82000,
    year: 2024,
    km: 0,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800',
    status: 'new',
    featured: true,
    specifications: {
      engine: '124cc Air Cooled',
      mileage: '55-60 kmpl',
      color: 'Multiple',
      owners: 0,
      registration: 'New'
    },
    financeAvailable: true,
    description: 'Brand new Honda Shine 125. Reliable commuter with excellent fuel efficiency.'
  },
  {
    id: 'n4',
    name: 'TVS Raider 125',
    brand: 'TVS',
    price: 95000,
    year: 2024,
    km: 0,
    image: 'https://images.unsplash.com/photo-1591640842261-d8f1e2c5e4b8?w=800',
    status: 'new',
    featured: true,
    specifications: {
      engine: '124.8cc Air Cooled',
      mileage: '60-67 kmpl',
      color: 'Multiple',
      owners: 0,
      registration: 'New'
    },
    financeAvailable: true,
    description: 'Brand new TVS Raider 125. Sporty design with segment-leading features and connectivity.'
  }
];

export const getUsedBikes = () => bikes.filter(b => b.status === 'used');
export const getNewBikes = () => bikes.filter(b => b.status === 'new');
export const getFeaturedBikes = () => bikes.filter(b => b.featured).slice(0, 4);
export const getBikeById = (id: string) => bikes.find(b => b.id === id);
