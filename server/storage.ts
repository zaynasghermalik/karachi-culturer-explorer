import { type Place, type InsertPlace } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllPlaces(): Promise<Place[]>;
  getPlaceById(id: string): Promise<Place | undefined>;
  createPlace(place: InsertPlace): Promise<Place>;
  searchPlaces(query: string): Promise<Place[]>;
}

export class MemStorage implements IStorage {
  private places: Map<string, Place>;

  constructor() {
    this.places = new Map();
    this.seedData();
  }

  private seedData() {
    // Curated Karachi cultural locations
    const karachiPlaces: InsertPlace[] = [
      {
        nameEn: "Burns Road Food Street",
        nameUr: "برنس روڈ فوڈ سٹریٹ",
        descriptionEn: "Iconic food street in Saddar offering traditional Karachi cuisine, from nihari to seekh kebabs. A must-visit for authentic local flavors.",
        descriptionUr: "صدر میں روایتی کراچی کھانوں کی مشہور گلی، نہاری سے لے کر سیخ کباب تک۔ مقامی ذائقوں کے لیے ضروری مقام۔",
        category: "food",
        latitude: 24.8551,
        longitude: 67.0082,
        neighborhood: "Saddar",
        images: ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop"],
        hours: "6:00 PM - 2:00 AM",
        contact: "+92 300 1234567",
        address: "Burns Road, Saddar Town, Karachi",
        priceRange: "₨₨",
        featured: "true",
      },
      {
        nameEn: "Pakistan Maritime Museum",
        nameUr: "پاکستان میری ٹائم میوزیم",
        descriptionEn: "Discover Pakistan's naval history with submarines, aircraft, and maritime artifacts. Great for families and history enthusiasts.",
        descriptionUr: "آبدوزوں، طیاروں اور سمندری نوادرات کے ساتھ پاکستان کی بحری تاریخ دریافت کریں۔ خاندانوں اور تاریخ کے شوقین افراد کے لیے بہترین۔",
        category: "art",
        latitude: 24.8265,
        longitude: 66.9755,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1566127444979-b3d2b3dcd1f7?w=800&h=600&fit=crop"],
        hours: "9:00 AM - 9:00 PM",
        contact: "+92 21 35873350",
        address: "Habib Ibrahim Rahimtoola Road, Karachi",
        priceRange: "₨",
        featured: "false",
      },
      {
        nameEn: "Mohatta Palace Museum",
        nameUr: "موہٹہ پیلس میوزیم",
        descriptionEn: "Stunning heritage building showcasing Pakistani art, culture, and history. Beautiful architecture and rotating exhibitions.",
        descriptionUr: "پاکستانی فن، ثقافت اور تاریخ کی نمائش کرنے والی شاندار ورثہ عمارت۔ خوبصورت فن تعمیر اور گھومتی نمائشیں۔",
        category: "art",
        latitude: 24.8088,
        longitude: 67.0338,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=600&fit=crop"],
        hours: "10:00 AM - 6:00 PM (Closed Mondays)",
        contact: "+92 21 35831003",
        address: "Hatim Alvi Road, Block 7 & 8, Clifton, Karachi",
        priceRange: "₨",
        featured: "true",
      },
      {
        nameEn: "Kolachi Restaurant",
        nameUr: "کولاچی ریسٹورنٹ",
        descriptionEn: "Seaside dining with panoramic ocean views. Serves continental, Chinese, and Pakistani cuisine in a relaxed atmosphere.",
        descriptionUr: "سمندر کے کنارے کھانا، پینورامک سمندری مناظر کے ساتھ۔ آرام دہ ماحول میں کانٹینینٹل، چینی اور پاکستانی کھانا پیش کرتا ہے۔",
        category: "food",
        latitude: 24.8103,
        longitude: 66.9851,
        neighborhood: "DHA",
        images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop"],
        hours: "12:00 PM - 12:00 AM",
        contact: "+92 21 35309999",
        address: "Beach Avenue, DHA Phase 8, Karachi",
        priceRange: "₨₨₨",
        featured: "false",
      },
      {
        nameEn: "Frere Hall",
        nameUr: "فریئر ہال",
        descriptionEn: "Historic Victorian-era building surrounded by beautiful gardens. Hosts art exhibitions, book fairs, and cultural events.",
        descriptionUr: "خوبصورت باغات سے گھری ہوئی تاریخی وکٹورین دور کی عمارت۔ آرٹ نمائشوں، کتاب میلوں اور ثقافتی تقریبات کی میزبانی کرتا ہے۔",
        category: "art",
        latitude: 24.8484,
        longitude: 67.0295,
        neighborhood: "Saddar",
        images: ["https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800&h=600&fit=crop"],
        hours: "9:00 AM - 6:00 PM",
        contact: "+92 21 99213283",
        address: "Abdullah Haroon Road, Saddar, Karachi",
        priceRange: "Free",
        featured: "true",
      },
      {
        nameEn: "Karachi Eat Food Festival",
        nameUr: "کراچی ایٹ فوڈ فیسٹیول",
        descriptionEn: "Annual food festival bringing together Karachi's best restaurants, chefs, and food vendors. Usually held in January-February.",
        descriptionUr: "سالانہ کھانے کا تہوار جو کراچی کے بہترین ریستورانوں، شیفز اور کھانے کے فروخت کنندگان کو اکٹھا کرتا ہے۔ عام طور پر جنوری-فروری میں منعقد ہوتا ہے۔",
        category: "events",
        latitude: 24.8256,
        longitude: 67.0331,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop"],
        hours: "Seasonal Event (Jan-Feb)",
        contact: "+92 300 8270000",
        address: "Frere Hall & Other Venues, Karachi",
        priceRange: "₨₨",
        featured: "false",
      },
      {
        nameEn: "Port Grand",
        nameUr: "پورٹ گرینڈ",
        descriptionEn: "Waterfront food and entertainment complex with diverse restaurants, cafes, and live music. Perfect for evening outings.",
        descriptionUr: "متنوع ریستورانوں، کیفے اور لائیو موسیقی کے ساتھ واٹر فرنٹ فوڈ اور تفریحی کمپلیکس۔ شام کی سیر کے لیے بہترین۔",
        category: "food",
        latitude: 24.8257,
        longitude: 66.9821,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"],
        hours: "5:00 PM - 1:00 AM",
        contact: "+92 21 111 738 738",
        address: "Native Jetty Bridge, Clifton, Karachi",
        priceRange: "₨₨",
        featured: "false",
      },
      {
        nameEn: "National Museum of Pakistan",
        nameUr: "قومی عجائب گھر پاکستان",
        descriptionEn: "Premier museum showcasing Pakistan's rich heritage, from ancient Indus Valley artifacts to contemporary art and Islamic calligraphy.",
        descriptionUr: "قدیم وادی سندھ کی نوادرات سے لے کر عصری فن اور اسلامی خطاطی تک، پاکستان کے بھرپور ورثے کی نمائش کرنے والا اہم عجائب گھر۔",
        category: "art",
        latitude: 24.8138,
        longitude: 67.0379,
        neighborhood: "Gulshan-e-Iqbal",
        images: ["https://images.unsplash.com/photo-1566127444979-b3d2b3dcd1f7?w=800&h=600&fit=crop"],
        hours: "9:00 AM - 5:00 PM (Closed Mondays)",
        contact: "+92 21 99213174",
        address: "Burns Garden, Dr. Ziauddin Ahmed Road, Karachi",
        priceRange: "₨",
        featured: "false",
      },
      {
        nameEn: "Boat Basin Food Street",
        nameUr: "بوٹ بیسن فوڈ سٹریٹ",
        descriptionEn: "Popular late-night food destination with numerous restaurants serving Pakistani, Chinese, and fast food. Always bustling with energy.",
        descriptionUr: "پاکستانی، چینی اور فاسٹ فوڈ پیش کرنے والے متعدد ریستورانوں کے ساتھ مقبول رات کے کھانے کی منزل۔ ہمیشہ توانائی سے بھرپور۔",
        category: "food",
        latitude: 24.8116,
        longitude: 67.0289,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop"],
        hours: "6:00 PM - 3:00 AM",
        contact: "+92 300 2345678",
        address: "Boat Basin, Block 4, Clifton, Karachi",
        priceRange: "₨₨",
        featured: "false",
      },
      {
        nameEn: "Karachi Literature Festival",
        nameUr: "کراچی لٹریچر فیسٹیول",
        descriptionEn: "Annual literary festival featuring renowned authors, poets, and intellectuals. Panel discussions, book launches, and cultural performances.",
        descriptionUr: "مشہور مصنفین، شاعروں اور دانشوروں کی نمائش کرنے والا سالانہ ادبی تہوار۔ پینل مباحثے، کتابوں کی لانچنگ اور ثقافتی پرفارمنس۔",
        category: "events",
        latitude: 24.8256,
        longitude: 67.0331,
        neighborhood: "Clifton",
        images: ["https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop"],
        hours: "Seasonal Event (Usually February)",
        contact: "+92 21 35821826",
        address: "Beach Luxury Hotel & Various Venues, Karachi",
        priceRange: "Free-₨",
        featured: "false",
      },
      {
        nameEn: "Chaudhry Chowk",
        nameUr: "چوہدری چوک",
        descriptionEn: "Late-night street food paradise known for spicy karahi, tikkas, and traditional Pakistani BBQ. A favorite among locals.",
        descriptionUr: "مسالہ دار کڑاہی، ٹکے اور روایتی پاکستانی باربی کیو کے لیے مشہور رات کے کھانے کی جنت۔ مقامی لوگوں میں پسندیدہ۔",
        category: "food",
        latitude: 24.8615,
        longitude: 67.0099,
        neighborhood: "Saddar",
        images: ["https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop"],
        hours: "7:00 PM - 3:00 AM",
        contact: "+92 300 3456789",
        address: "Saddar, Karachi",
        priceRange: "₨",
        featured: "false",
      },
      {
        nameEn: "VM Art Gallery",
        nameUr: "وی ایم آرٹ گیلری",
        descriptionEn: "Contemporary art gallery showcasing Pakistani and international artists. Regular exhibitions and art talks.",
        descriptionUr: "پاکستانی اور بین الاقوامی فنکاروں کی نمائش کرنے والی عصری آرٹ گیلری۔ باقاعدہ نمائشیں اور آرٹ ٹاکس۔",
        category: "art",
        latitude: 24.8652,
        longitude: 67.0672,
        neighborhood: "PECHS",
        images: ["https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800&h=600&fit=crop"],
        hours: "11:00 AM - 7:00 PM (Closed Sundays)",
        contact: "+92 21 34536871",
        address: "Plot 28, Block 6, PECHS, Karachi",
        priceRange: "Free",
        featured: "false",
      },
      {
        nameEn: "Hawksbay Beach",
        nameUr: "ہاکس بے بیچ",
        descriptionEn: "Pristine beach destination perfect for picnics, camel rides, and watching sunset. Popular weekend getaway spot.",
        descriptionUr: "پکنک، اونٹ کی سواری اور غروب آفتاب دیکھنے کے لیے بہترین صاف ستھری ساحلی منزل۔ مقبول ویک اینڈ کی سیر گاہ۔",
        category: "events",
        latitude: 24.7833,
        longitude: 66.8167,
        neighborhood: "Hawksbay",
        images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop"],
        hours: "All Day",
        contact: "+92 300 4567890",
        address: "Hawksbay Road, Karachi",
        priceRange: "Free",
        featured: "false",
      },
      {
        nameEn: "The Second Floor (T2F)",
        nameUr: "دی سیکنڈ فلور",
        descriptionEn: "Cultural hub and café hosting poetry readings, film screenings, workshops, and community gatherings. Progressive and inclusive space.",
        descriptionUr: "شاعری کی تلاوتوں، فلموں کی نمائش، ورکشاپس اور کمیونٹی اجتماعات کی میزبانی کرنے والا ثقافتی مرکز اور کیفے۔ ترقی پسند اور جامع جگہ۔",
        category: "events",
        latitude: 24.8637,
        longitude: 67.0641,
        neighborhood: "PECHS",
        images: ["https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&h=600&fit=crop"],
        hours: "12:00 PM - 10:00 PM (Closed Sundays)",
        contact: "+92 21 34311995",
        address: "17-C, Sunset Lane 2, Phase 2 Ext, DHA, Karachi",
        priceRange: "₨",
        featured: "false",
      },
      {
        nameEn: "Empress Market",
        nameUr: "ایمپریس مارکیٹ",
        descriptionEn: "Historic Victorian-era marketplace offering fresh produce, spices, traditional crafts, and local street food. Architectural landmark.",
        descriptionUr: "تازہ پھل، مصالحہ جات، روایتی دستکاری اور مقامی سٹریٹ فوڈ پیش کرنے والی تاریخی وکٹورین دور کی مارکیٹ۔ تعمیراتی نشان۔",
        category: "food",
        latitude: 24.8632,
        longitude: 67.0148,
        neighborhood: "Saddar",
        images: ["https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800&h=600&fit=crop"],
        hours: "9:00 AM - 9:00 PM",
        contact: "+92 21 32633434",
        address: "M.A. Jinnah Road, Saddar, Karachi",
        priceRange: "₨",
        featured: "false",
      },
      {
        nameEn: "Karachi Biennale",
        nameUr: "کراچی بینالے",
        descriptionEn: "International art festival held every two years, featuring installations, performances, and exhibitions across the city. Celebrates contemporary art.",
        descriptionUr: "ہر دو سال بعد منعقد ہونے والا بین الاقوامی آرٹ فیسٹیول، پورے شہر میں تنصیبات، پرفارمنس اور نمائشوں کی نمائش۔ عصری فن کا جشن مناتا ہے۔",
        category: "events",
        latitude: 24.8607,
        longitude: 67.0011,
        neighborhood: "Various Locations",
        images: ["https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=600&fit=crop"],
        hours: "Biennial Event (Check schedule)",
        contact: "+92 21 35309999",
        address: "Multiple venues across Karachi",
        priceRange: "Free-₨₨",
        featured: "false",
      },
    ];

    // Add places to storage
    karachiPlaces.forEach(placeData => {
      const id = randomUUID();
      const place: Place = {
        ...placeData,
        id,
      };
      this.places.set(id, place);
    });
  }

  async getAllPlaces(): Promise<Place[]> {
    return Array.from(this.places.values());
  }

  async getPlaceById(id: string): Promise<Place | undefined> {
    return this.places.get(id);
  }

  async createPlace(insertPlace: InsertPlace): Promise<Place> {
    const id = randomUUID();
    const place: Place = { ...insertPlace, id };
    this.places.set(id, place);
    return place;
  }

  async searchPlaces(query: string): Promise<Place[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.places.values()).filter(place =>
      place.nameEn.toLowerCase().includes(lowerQuery) ||
      place.nameUr.includes(query) ||
      place.descriptionEn.toLowerCase().includes(lowerQuery) ||
      place.descriptionUr.includes(query) ||
      place.neighborhood.toLowerCase().includes(lowerQuery) ||
      place.category.toLowerCase().includes(lowerQuery)
    );
  }
}

export const storage = new MemStorage();
