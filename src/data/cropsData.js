export const cropsData = {
  rice: {
    name: "Rice",
    region: "South India • Kharif (Jun-Nov)",
    soilType: "Clay/Loamy",
    waterReq: "High (1200mm)",
    growthStages: ["Seedling", "Tillering", "Panicle Initiation", "Heading", "Maturity"],
    diseases: [
      { name: "Blast", severity: "High", cure: "Tricyclazole 75 WP" },
      { name: "Brown spot", severity: "Medium", cure: "Mancozeb" },
      { name: "Sheath blight", severity: "High", cure: "Hexaconazole" }
    ],
    recommendedFertilizers: ["Urea", "DAP", "MOP"],
    yield: "5-7 tons/hectare",
    duration: "120-150 days"
  },
  cotton: {
    name: "Cotton",
    region: "South India • Kharif (Jun-Oct)",
    soilType: "Black/Clay",
    waterReq: "Moderate",
    growthStages: ["Germination", "Squaring", "Flowering", "Boll development"],
    diseases: [
      { name: "Bollworm", severity: "Critical", cure: "Spinosad 45 SC" },
      { name: "Leaf Curl", severity: "High", cure: "Imidacloprid" }
    ],
    recommendedFertilizers: ["NPK", "Zinc"],
    yield: "2-3 tons/hectare",
    duration: "150-180 days"
  },
  sugarcane: {
    name: "Sugarcane",
    region: "South India • Year-round",
    soilType: "Loamy/Clay Loam",
    waterReq: "Very High",
    growthStages: ["Germination", "Tillering", "Grand Growth", "Maturity"],
    diseases: [
      { name: "Red Rot", severity: "Critical", cure: "Disease-free setts, crop rotation" },
      { name: "Smut", severity: "Medium", cure: "Hot water treatment" }
    ],
    recommendedFertilizers: ["NPK", "Sulphur", "Zinc"],
    yield: "70-100 tons/hectare",
    duration: "10-18 months"
  },
  redChilli: {
    name: "Red Chilli",
    region: "South India • Kharif/Rabi",
    soilType: "Well-drained Loamy",
    waterReq: "Moderate",
    growthStages: ["Seedling", "Vegetative", "Flowering", "Fruiting"],
    diseases: [
      { name: "Thrips", severity: "High", cure: "Spinosad" },
      { name: "Fruit Rot", severity: "High", cure: "Copper Oxychloride" }
    ],
    recommendedFertilizers: ["NPK 19:19:19", "Calcium"],
    yield: "2-3 tons/hectare (dry)",
    duration: "120-150 days"
  },
  wheat: {
    name: "Wheat",
    region: "North India • Rabi (Nov-Apr)",
    soilType: "Loamy",
    waterReq: "Moderate",
    growthStages: ["CRI", "Tillering", "Jointing", "Flowering", "Dough"],
    diseases: [
      { name: "Yellow Rust", severity: "High", cure: "Propiconazole" },
      { name: "Karnal Bunt", severity: "Medium", cure: "Seed treatment" }
    ],
    recommendedFertilizers: ["Urea", "DAP"],
    yield: "3-5 tons/hectare",
    duration: "120-140 days"
  }
};
