export const CATEGORIES = ["All", "Seeds", "Fertilizers", "Pesticides", "Farming Tools", "Tractors", "Machinery", "Irrigation", "Organic", "Animal Feed"];

export const marketplaceData = [
  // SEEDS
  { id: 's1', name: 'Hybrid Tomato Seeds (Arka Rakshak)', category: 'Seeds', price: 150, originalPrice: 200, rating: 4.9, reviews: 320, sellerName: 'Kisan Agro Store', image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400', discount: 25 },
  { id: 's2', name: 'Basmati Rice Seeds (Pusa 1121)', category: 'Seeds', price: 600, originalPrice: 750, rating: 4.7, reviews: 150, sellerName: 'Punjab Seed Co.', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400', discount: 20 },
  { id: 's3', name: 'Groundnut Seeds (TMV-7)', category: 'Seeds', price: 350, originalPrice: 480, rating: 4.5, reviews: 89, sellerName: 'Deccan Seeds', image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=400', discount: 27 },
  { id: 's4', name: 'Premium Cotton Seeds BT-II', category: 'Seeds', price: 800, originalPrice: 1000, rating: 4.8, reviews: 412, sellerName: 'Mahyco', image: 'https://images.unsplash.com/photo-1601323380020-f50f242fc4aa?auto=format&fit=crop&q=80&w=400', discount: 20 },
  { id: 's5', name: 'Hybrid Wheat Seeds (HD 2967)', category: 'Seeds', price: 400, originalPrice: 500, rating: 4.6, reviews: 230, sellerName: 'Kisan Agro Store', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400', discount: 20 },

  // FERTILIZERS
  { id: 'f1', name: 'Premium NPK 19-19-19', category: 'Fertilizers', price: 450, originalPrice: 550, rating: 4.8, reviews: 120, sellerName: 'IFFCO', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400', discount: 18 },
  { id: 'f2', name: 'Urea (50kg Bag)', category: 'Fertilizers', price: 266, originalPrice: 300, rating: 4.5, reviews: 85, sellerName: 'NFL', image: 'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&q=80&w=400', discount: 11 },
  { id: 'f3', name: 'DAP (Diammonium Phosphate)', category: 'Fertilizers', price: 1350, originalPrice: 1500, rating: 4.9, reviews: 540, sellerName: 'Coromandel', image: 'https://images.unsplash.com/photo-1586771107445-d3af242d59ad?auto=format&fit=crop&q=80&w=400', discount: 10 },
  { id: 'f4', name: 'Muriate of Potash (MOP)', category: 'Fertilizers', price: 850, originalPrice: 1000, rating: 4.6, reviews: 210, sellerName: 'IPL', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400', discount: 15 },

  // ORGANIC
  { id: 'o1', name: 'Organic Neem Cake (5kg)', category: 'Organic', price: 250, originalPrice: 350, rating: 4.5, reviews: 85, sellerName: 'Green Earth Organics', image: 'https://images.unsplash.com/photo-1588636734568-d6a9e88ea9c1?auto=format&fit=crop&q=80&w=400', discount: 28 },
  { id: 'o2', name: 'Vermicompost Organic (25kg)', category: 'Organic', price: 350, originalPrice: 450, rating: 4.7, reviews: 1409, sellerName: 'AgroTech Supplies', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=400', discount: 22 },
  { id: 'o3', name: 'Panchagavya Liquid (1L)', category: 'Organic', price: 180, originalPrice: 220, rating: 4.6, reviews: 310, sellerName: 'Desi Farms', image: 'https://images.unsplash.com/photo-1558583082-409143c794ca?auto=format&fit=crop&q=80&w=400', discount: 18 },
  { id: 'o4', name: 'Jivamrutham Organic Culture', category: 'Organic', price: 150, originalPrice: 200, rating: 4.8, reviews: 540, sellerName: 'Natural Farms', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=400', discount: 25 },

  // PESTICIDES
  { id: 'p1', name: 'Organic Neem Oil Spray', category: 'Pesticides', price: 280, originalPrice: 350, rating: 4.6, reviews: 90, sellerName: 'Green Earth Organics', image: 'https://images.unsplash.com/photo-1611078713591-62772591147e?auto=format&fit=crop&q=80&w=400', discount: 20 },
  { id: 'p2', name: 'Imidacloprid 17.8% SL', category: 'Pesticides', price: 450, originalPrice: 600, rating: 4.3, reviews: 210, sellerName: 'Bayer', image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&q=80&w=400', discount: 25 },
  { id: 'p3', name: 'Chlorpyrifos 20% EC', category: 'Pesticides', price: 320, originalPrice: 400, rating: 4.4, reviews: 150, sellerName: 'Syngenta', image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&q=80&w=400', discount: 20 },

  // FARMING TOOLS
  { id: 't1', name: 'Heavy Duty Pruning Shears', category: 'Farming Tools', price: 850, originalPrice: 1000, rating: 4.7, reviews: 310, sellerName: 'FarmTech Solutions', image: 'https://images.unsplash.com/photo-1416879598555-220bf9bbdd4b?auto=format&fit=crop&q=80&w=400', discount: 15 },
  { id: 't2', name: 'Battery Sprayer 16L', category: 'Farming Tools', price: 2400, originalPrice: 3000, rating: 4.8, reviews: 542, sellerName: 'Kisan Kraft', image: 'https://images.unsplash.com/photo-1589050017124-749e798d1a1d?auto=format&fit=crop&q=80&w=400', discount: 20 },
  { id: 't3', name: 'Manual Seed Drill', category: 'Farming Tools', price: 1800, originalPrice: 2200, rating: 4.4, reviews: 125, sellerName: 'Agro Implements', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400', discount: 18 },
  { id: 't4', name: 'Steel Hand Spade', category: 'Farming Tools', price: 350, originalPrice: 450, rating: 4.5, reviews: 400, sellerName: 'Local Smith', image: 'https://images.unsplash.com/photo-1416879598555-220bf9bbdd4b?auto=format&fit=crop&q=80&w=400', discount: 22 },

  // MACHINERY & TRACTORS (HEAVILY EXPANDED)
  { id: 'tr1', name: 'Mahindra 575 DI Tractor (Rental/Day)', category: 'Tractors', price: 1500, originalPrice: 2000, rating: 4.9, reviews: 890, sellerName: 'Rao Rentals', image: 'https://images.unsplash.com/photo-1589923158776-cb4485d99fd6?auto=format&fit=crop&q=80&w=400', discount: 25 },
  { id: 'tr2', name: 'Swaraj 744 FE Tractor (Rental/Day)', category: 'Tractors', price: 1400, originalPrice: 1800, rating: 4.8, reviews: 650, sellerName: 'Singh Tractor Services', image: 'https://images.unsplash.com/photo-1628154562477-8d5fbbcfb4ce?auto=format&fit=crop&q=80&w=400', discount: 22 },
  { id: 'tr3', name: 'Class Combine Harvester (Rental/Acre)', category: 'Machinery', price: 2500, originalPrice: 3000, rating: 4.7, reviews: 340, sellerName: 'AgriTech Rentals', image: 'https://images.unsplash.com/photo-1598284693427-463d12fc49de?auto=format&fit=crop&q=80&w=400', discount: 16 },
  { id: 'm1', name: 'Heavy Duty Rotavator 7 Feet', category: 'Machinery', price: 95000, originalPrice: 110000, rating: 4.9, reviews: 150, sellerName: 'FarmTech Solutions', image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400', discount: 13 },
  { id: 'm2', name: 'Hydraulic Reversible MB Plough', category: 'Machinery', price: 45000, originalPrice: 55000, rating: 4.6, reviews: 112, sellerName: 'Agri Implements Hub', image: 'https://images.unsplash.com/photo-1589923158776-cb4485d99fd6?auto=format&fit=crop&q=80&w=400', discount: 18 },
  { id: 'm3', name: 'Multi-Crop Seed Drill Machine', category: 'Machinery', price: 65000, originalPrice: 75000, rating: 4.8, reviews: 89, sellerName: 'Kisan Mechanix', image: 'https://images.unsplash.com/photo-1628154562477-8d5fbbcfb4ce?auto=format&fit=crop&q=80&w=400', discount: 13 },
  { id: 'm4', name: 'Diesel Power Tiller 12HP', category: 'Machinery', price: 125000, originalPrice: 150000, rating: 4.7, reviews: 210, sellerName: 'PowerAgri Motors', image: 'https://images.unsplash.com/photo-1589923158776-cb4485d99fd6?auto=format&fit=crop&q=80&w=400', discount: 16 },

  // IRRIGATION
  { id: 'i1', name: 'Drip Irrigation Kit (1 Acre)', category: 'Irrigation', price: 12500, originalPrice: 15000, rating: 4.6, reviews: 145, sellerName: 'Jain Irrigation', image: 'https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=400', discount: 16 },
  { id: 'i2', name: 'Submersible Pump 1HP', category: 'Irrigation', price: 8500, originalPrice: 10500, rating: 4.7, reviews: 320, sellerName: 'CRI Pumps', image: 'https://images.unsplash.com/photo-1584813539806-2538b8d918c6?auto=format&fit=crop&q=80&w=400', discount: 19 },


  // ANIMAL FEED
  { id: 'a1', name: 'Poultry Starter Feed', category: 'Animal Feed', price: 1100, originalPrice: 1400, rating: 3.7, reviews: 1789, sellerName: 'GreenGrow Pvt Ltd', image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=400', discount: 21 },
  { id: 'a2', name: 'Dairy Cattle Feed (50kg)', category: 'Animal Feed', price: 1350, originalPrice: 1600, rating: 4.8, reviews: 450, sellerName: 'Godrej Agrovet', image: 'https://images.unsplash.com/photo-1596733430284-f743727520f9?auto=format&fit=crop&q=80&w=400', discount: 15 },
];
