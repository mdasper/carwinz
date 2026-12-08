/**
 * ============================================================================
 * CAR WINZ CAR CARE — CENTRAL CONTENT & CONFIGURATION FILE
 * ============================================================================
 * Edit ANY business detail, price, service, stat, or review here.
 * Changes automatically update across all pages of the website.
 */

import logoImg from "./assets/logo.webp";
import waterWashImg from "./assets/water-wash.jpg";
import foamWashImg from "./assets/foam-wash.jpg";
import signatureWashImg from "./assets/signature-wash.jpg";
import detailingImg from "./assets/detailing-polish.jpg";
import wheelAlignImg from "./assets/wheel-alignment.jpg";
import interiorCleanImg from "./assets/interior-clean.jpg";
import pickAndDropImg from "./assets/pick-and-drop.jpg";
import baExteriorBeforeImg from "./assets/ba-exterior-before.jpg";
import baExteriorAfterImg from "./assets/ba-exterior-after.jpg";
import baInteriorBeforeImg from "./assets/ba-interior-before.jpg";
import baInteriorAfterImg from "./assets/ba-interior-after.webp";
import baWheelsBeforeImg from "./assets/ba-wheels-before.jpg";
import baWheelsAfterImg from "./assets/ba-wheels-after.webp";
import gallery1Img from "./assets/gallery-1.webp";
import gallery2Img from "./assets/gallery-2.webp";
import gallery3Img from "./assets/gallery-3.webp";
import gallery4Img from "./assets/gallery-4.webp";

export const BUSINESS_INFO = {
  name: "Car Winz Car Care",
  tagline: "Redefining Luxury",
  subtitle: "Car Wash • Detailing • Wheel Alignment",
  city: "Natham, Dindigul",
  studioLabel: "Luxury Auto Care Studio",
  address: "Near JPM Lodge, Natham, Dindigul, Tamil Nadu, India",
  phoneDisplay: "+91 93454 22565",
  phoneRaw: "919345422565",
  whatsappBase: "https://wa.me/919345422565",
  timings: "9:30 AM – 7:30 PM",
  sundayTiming: "9:30 AM – 2:00 PM (Confirm Sunday timing)",
  rating: 4.7,
  reviewCount: 13,
  ratingSource: "Justdial",
  instagramUrl: "https://www.instagram.com/carwinzcarcare/",
  instagramHandle: "@carwinzcarcare",
  // Paste your exact Google Maps share/embed URL below when ready:
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=JPM+Lodge+Natham+Dindigul+Tamil+Nadu",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=JPM+Lodge,+Natham,+Dindigul,+Tamil+Nadu&output=embed",
  logo: logoImg,
};

export function buildWhatsAppUrl(customMessage) {
  const defaultMsg =
    "Hello Car Winz Car Care! I would like to book a car care service.";
  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}

export function isStudioOpenNow() {
  try {
    const now = new Date();
    const ist = new Date(
      now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const day = ist.getDay(); // 0 = Sun
    const minutes = ist.getHours() * 60 + ist.getMinutes();
    if (day === 0) return false;
    return minutes >= 9 * 60 + 30 && minutes < 19 * 60 + 30;
  } catch {
    return true;
  }
}

export const STATS = [
  {
    id: "rating",
    label: "Justdial Rating",
    value: 4.7,
    decimals: 1,
    suffix: "★",
    note: "Customer Rated Studio",
  },
  {
    id: "services",
    label: "Specialized Services",
    value: 7,
    decimals: 0,
    suffix: "",
    note: "Wash, Detailing & Alignment",
  },
  {
    id: "precision",
    label: "Alignment Accuracy",
    value: 3,
    decimals: 0,
    suffix: "D",
    note: "Computerized Laser Bay",
  },
  {
    id: "steps",
    label: "Quality Check Steps",
    value: 6,
    decimals: 0,
    suffix: "",
    note: "Inspection to Delivery",
  },
];

export const SERVICES = [
  {
    id: "normal-water-wash",
    title: "Normal Water Wash",
    tag: "Essential Care",
    icon: "Droplets",
    image: waterWashImg,
    description:
      "High-pressure underbody & exterior rinse, gentle shampoo wash, wheel arch flush, and spotless microfiber dry.",
    duration: "30–40 mins",
    recommendedFor: "Weekly maintenance & dusty highway drives",
    productsUsed: "pH-neutral car shampoo, 1200 GSM microfiber drying towels",
    highlights: [
      "High-pressure underbody mud & salt flush",
      "Wheel arch & alloy rim degreasing rinse",
      "Two-bucket scratch-safe exterior wash",
      "Streak-free exterior glass & mirror wipe",
    ],
  },
  {
    id: "full-cleaning",
    title: "Full Cleaning + Water Wash",
    tag: "Most Popular",
    icon: "Sparkles",
    image: interiorCleanImg,
    description:
      "Complete interior vacuuming, dashboard & trim conditioning, seat & mat deep clean, plus full exterior water wash.",
    duration: "60–90 mins",
    recommendedFor: "Family cars, daily commuters & post-trip refresh",
    productsUsed: "Anti-static matte dash dresser, antibacterial fabric cleaner",
    highlights: [
      "Deep vacuuming of seats, carpets, crevices & boot",
      "Dashboard, AC vents & door panel sanitization",
      "Floor mat scrub wash & UV-protectant trim dressing",
      "Complete exterior + underbody high-pressure wash",
    ],
  },
  {
    id: "foam-wash",
    title: "Snow Foam Wash",
    tag: "Swirl-Free Shine",
    icon: "CloudRain",
    image: foamWashImg,
    description:
      "Thick pH-neutral snow foam blanket that lifts stubborn road grime safely without micro-scratches.",
    duration: "45 mins",
    recommendedFor: "Dark-colored cars & clear-coat protection",
    productsUsed: "High-lubricity pH-7.0 snow foam cannon formula",
    highlights: [
      "Dense snow foam pre-soak encapsulates grit & dust",
      "Zero-contact dwell time prevents swirl marks",
      "Soft detailing brush agitation around emblems & grilles",
      "Satin tyre dressing & spotless blow-dry",
    ],
  },
  {
    id: "signature-wash",
    title: "Signature Wash",
    tag: "Showroom Finish",
    icon: "Crown",
    image: signatureWashImg,
    description:
      "Multi-stage snow foam, clay-bar decontamination, gloss-enhancing wax seal, tyre dressing & crystal glass polish.",
    duration: "90 mins",
    recommendedFor: "Showroom gloss lovers & special occasions",
    productsUsed: "Carnauba-polymer hybrid wax, fine-grade clay bar",
    highlights: [
      "Snow foam bath + iron & tar spot decontamination",
      "Clay bar treatment for glass-smooth paint surface",
      "Hydrophobic wax glaze for deep wet-look shine",
      "Full interior vacuum, fragrance & crystal glass polish",
    ],
  },
  {
    id: "full-detailing",
    title: "Full Car Detailing",
    tag: "Luxury Restoration",
    icon: "ShieldCheck",
    image: detailingImg,
    description:
      "Machine paint correction, swirl & oxidation removal, gloss sealant protection, and deep cabin restoration.",
    duration: "4–6 hours",
    recommendedFor: "Restoring dull paint or refreshing older cars",
    productsUsed: "Dual-action & rotary polishers, gloss paint sealant",
    highlights: [
      "Multi-stage machine compounding & swirl removal",
      "Headlight restoration & chrome trim polishing",
      "Deep leather conditioning & roof-liner stain care",
      "Long-lasting UV & water-beading wax sealant",
    ],
  },
  {
    id: "wheel-alignment",
    title: "Computerized Wheel Alignment",
    tag: "Precision 3D",
    icon: "Gauge",
    image: wheelAlignImg,
    description:
      "Laser-guided camber, caster & toe calibration for razor-sharp steering, longer tyre life, and better mileage.",
    duration: "45 mins",
    recommendedFor: "Every 5,000–7,000 km or after pothole impacts",
    productsUsed: "3D optical target cameras & hydraulic scissor lift",
    highlights: [
      "Digital 4-wheel camber, caster & toe measurement",
      "Before & after printed geometry diagnostic report",
      "Steering wheel centering & suspension inspection",
      "Tyre pressure & tread-depth health check",
    ],
  },
  {
    id: "pick-and-drop",
    title: "Pick-and-Drop Service",
    tag: "Doorstep Convenience",
    icon: "Car",
    image: pickAndDropImg,
    highlight: true,
    description:
      "Too busy to visit? Our insured driver picks up your car from home or office in Natham and returns it sparkling clean.",
    duration: "Scheduled Slot",
    recommendedFor: "Working professionals & busy households in Natham",
    productsUsed: "Trained uniformed drivers & digital check-in inspection",
    highlights: [
      "Doorstep pickup from home, office, or lodge in Natham",
      "Photo/checklist walkaround at pickup & delivery",
      "Live WhatsApp updates when your car enters & exits bay",
      "Zero extra hassle — pay via UPI/cash on delivery",
    ],
  },
];

export const ALIGNMENT_CALLOUTS = [
  {
    id: "mileage",
    title: "Better Mileage",
    description: "Reduced rolling resistance saves fuel on every highway & city drive.",
    angle: "0.02° Toe Precision",
  },
  {
    id: "tyre-wear",
    title: "Even Tyre Wear",
    description: "Eliminates premature inner/outer edge wear, extending tyre lifespan.",
    angle: "Camber Balanced",
  },
  {
    id: "steering",
    title: "Smooth Steering",
    description: "Zero pulling to one side — effortless, centered steering wheel control.",
    angle: "Caster Calibrated",
  },
  {
    id: "safety",
    title: "Safer Driving",
    description: "Confident cornering stability and shorter braking response in rain or dry.",
    angle: "3D Laser Verified",
  },
];

export const ALIGNMENT_TECH_SPECS = [
  {
    title: "Camber Calibration",
    metric: "Vertical Wheel Tilt",
    detail:
      "Controls how much the top of the tyre leans inward or outward. Proper camber keeps maximum rubber flat on the road during straight-line driving and cornering.",
  },
  {
    title: "Caster Angle",
    metric: "Steering Axis Stability",
    detail:
      "Adjusts the forward or backward tilt of the steering pivot. Correct caster ensures your steering wheel naturally returns to center after every turn.",
  },
  {
    title: "Toe-In / Toe-Out",
    metric: "Parallel Tracking",
    detail:
      "Aligns both front and rear tyres so they point straight ahead together. Even a 2mm toe error drags tyres sideways, wasting fuel and shredding tread.",
  },
];

export const ALIGNMENT_SYMPTOMS = [
  "Car pulls left or right on a straight, flat road",
  "Steering wheel sits crooked even when driving straight",
  "Uneven or feathered wear on tyre shoulders",
  "Squealing tyres during gentle low-speed turns",
  "Steering feels loose, heavy, or vibrates at 80+ km/h",
  "Recently hit a deep pothole, curb, or changed suspension parts",
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: "exterior",
    title: "Exterior Paint & Snow Foam",
    subtitle: "Road mud & water spots → Mirror-gloss showroom finish",
    beforeLabel: "Before Wash",
    afterLabel: "After Signature Wash",
    beforeImage: baExteriorBeforeImg,
    afterImage: baExteriorAfterImg,
    beforeFilter: "none",
    afterFilter: "none",
    caseStudy: {
      challenge:
        "Heavy red-soil mud splatter, hard-water mineral spots, and fine swirl haze from dry-cloth wiping.",
      solution:
        "2-stage pH-neutral snow foam soak, clay-bar decontamination, and high-gloss carnauba polymer seal.",
      result: "Deep mirror reflection with hydrophobic water beading.",
    },
  },
  {
    id: "interior",
    title: "Cabin & Leather Interior",
    subtitle: "Dust, stains & dull trims → Fresh, conditioned luxury cabin",
    beforeLabel: "Before Deep Clean",
    afterLabel: "After Interior Care",
    beforeImage: baInteriorBeforeImg,
    afterImage: baInteriorAfterImg,
    beforeFilter: "none",
    afterFilter: "none",
    caseStudy: {
      challenge:
        "Embedded dust in seat perforations, sticky cup holders, and faded UV-exposed dashboard plastics.",
      solution:
        "Compressed air crevice purge, steam-assisted upholstery extraction, and matte UV leather conditioning.",
      result: "Allergen-free, non-greasy OEM matte luxury cabin.",
    },
  },
  {
    id: "wheels",
    title: "Alloys & Wheel Alignment",
    subtitle: "Brake dust & misaligned tracking → Gleaming alloys & 3D precision",
    beforeLabel: "Before Service",
    afterLabel: "After Alignment & Wash",
    beforeImage: baWheelsBeforeImg,
    afterImage: baWheelsAfterImg,
    beforeFilter: "none",
    afterFilter: "none",
    caseStudy: {
      challenge:
        "Baked-on brake dust on alloy barrels and 0.45° toe-out causing right-side steering pull.",
      solution:
        "Acid-free alloy wheel degreasing, satin tyre dressing, and 3D laser camber/toe recalibration.",
      result: "Zero steering drift and showroom-bright wheels.",
    },
  },
];

export const PRICING_PLANS = [
  {
    id: "normal-wash",
    name: "Normal Water Wash",
    description: "Quick, thorough exterior & underbody refresh for daily drivers.",
    sedanPrice: 500,
    suvPrice: 800,
    popular: false,
    isQuote: false,
    features: [
      "High-pressure underbody & wheel arch wash",
      "Gentle exterior shampoo & hand mitt wash",
      "Microfiber streak-free drying",
      "Basic exterior glass & tyre wipe",
    ],
  },
  {
    id: "full-cleaning",
    name: "Full Cleaning + Water Wash",
    description: "Complete inside-out transformation for families & executives.",
    sedanPrice: 1800,
    suvPrice: 2300,
    popular: true,
    badge: "Most Popular",
    isQuote: false,
    features: [
      "Everything in Normal Water Wash",
      "Full cabin & boot deep vacuuming",
      "Dashboard, door pad & console dressing",
      "Floor mat scrub & interior glass polish",
      "Tyre & trim luxury satin finish",
    ],
  },
  {
    id: "custom-quote",
    name: "Foam / Signature / Detailing / Alignment",
    description:
      "Tailored packages for Foam Wash, Signature Wash, Full Detailing & 3D Wheel Alignment.",
    sedanPrice: null,
    suvPrice: null,
    popular: false,
    isQuote: true,
    badge: "Custom Quote",
    features: [
      "pH-neutral Snow Foam & Signature Wax",
      "Multi-stage Machine Polishing & Detailing",
      "Computerized 3D Laser Wheel Alignment",
      "Optional Doorstep Pick-and-Drop",
    ],
  },
];

export const PRICING_COMPARISON = [
  {
    feature: "High-Pressure Underbody Rinse",
    normal: true,
    full: true,
    signature: true,
  },
  {
    feature: "pH-Neutral Snow Foam Bath",
    normal: false,
    full: "Optional",
    signature: true,
  },
  {
    feature: "Full Cabin & Boot Deep Vacuum",
    normal: false,
    full: true,
    signature: true,
  },
  {
    feature: "Dashboard & Trim UV Conditioning",
    normal: false,
    full: true,
    signature: true,
  },
  {
    feature: "Clay Bar Paint Decontamination",
    normal: false,
    full: false,
    signature: true,
  },
  {
    feature: "Hydrophobic Gloss Wax Seal",
    normal: false,
    full: false,
    signature: true,
  },
  {
    feature: "Pick & Drop Eligibility (Natham)",
    normal: true,
    full: true,
    signature: true,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Inspection",
    description: "360° paint, interior & tyre check before touching your car.",
  },
  {
    step: "02",
    title: "Foam Wash",
    description: "Thick snow foam soak loosens grime without scratching paint.",
  },
  {
    step: "03",
    title: "Deep Clean",
    description: "Interior vacuum, crevices, vents, underbody & alloy degreasing.",
  },
  {
    step: "04",
    title: "Polish",
    description: "Swirl-free wax, sealant, or machine polish for liquid gloss.",
  },
  {
    step: "05",
    title: "Quality Check",
    description: "Supervisor inspection under studio lights for zero missed spots.",
  },
  {
    step: "06",
    title: "Delivery",
    description: "Ready at our bay or delivered to your doorstep sparkling clean.",
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: "UserCheck",
    title: "Trained Technicians",
    description: "Dedicated car-care specialists trained in safe wash & detailing techniques.",
  },
  {
    icon: "Sparkles",
    title: "Premium Products",
    description: "pH-neutral foams, microfiber towels & top-grade interior conditioners.",
  },
  {
    icon: "Cpu",
    title: "Modern Equipment",
    description: "High-pressure washers, rotary polishers & computerized 3D alignment.",
  },
  {
    icon: "BadgeIndianRupee",
    title: "Transparent Pricing",
    description: "Clear upfront Sedan/SUV rates with zero hidden charges.",
  },
  {
    icon: "Clock",
    title: "Quick Turnaround",
    description: "Respecting your schedule with fast, methodical bay workflows.",
  },
  {
    icon: "CarFront",
    title: "Pick & Drop Service",
    description: "Convenient doorstep pickup and drop across Natham.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    src: gallery1Img,
    title: "Snow Foam Bay",
    category: "Foam Wash",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: gallery2Img,
    title: "Mirror Paint Correction",
    category: "Detailing",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    src: gallery3Img,
    title: "Engine Bay Precision Care",
    category: "Wheel Alignment",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    src: gallery4Img,
    title: "Showroom Studio Fleet",
    category: "Interior Care",
    span: "md:col-span-2 md:row-span-1",
  },
];

// [PASTE 5–6 REAL REVIEWS HERE] — Placeholder reviews ready to replace
export const testimonials = [
  {
    id: 1,
    name: "Karthik Raja",
    car: "Hyundai Creta",
    service: "Snow Foam + Interior Clean",
    rating: 5,
    text: "Best car wash near JPM Lodge in Natham! The snow foam wash and interior cleaning made my Creta look brand new.",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
  {
    id: 2,
    name: "Senthil Kumar",
    car: "Maruti Swift",
    service: "3D Wheel Alignment + Wash",
    rating: 5,
    text: "Got my wheel alignment and full cleaning done here. Steering feels super smooth now and the staff is very polite.",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
  {
    id: 3,
    name: "Aravindhan M",
    car: "Toyota Innova Crysta",
    service: "Pick-and-Drop Service",
    rating: 5,
    text: "Their pick-and-drop service is a lifesaver. Picked up from home in the morning and delivered spotless before evening.",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
  {
    id: 4,
    name: "Praveen Kumar",
    car: "Honda City",
    service: "Full Car Detailing",
    rating: 5,
    text: "Very neat studio setup and genuine products. No swirl marks on my black Honda City — truly redefining luxury!",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
  {
    id: 5,
    name: "Vigneshwaran S",
    car: "Tata Nexon",
    service: "Normal Water Wash",
    rating: 5,
    text: "Transparent pricing and quick turnaround. Easily the most reliable car care center in Natham, Dindigul.",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
  {
    id: 6,
    name: "Deepak Raj",
    car: "Mahindra XUV700",
    service: "Signature Wash",
    rating: 5,
    text: "Signature wash gave an insane gloss finish. Worth every rupee for SUV owners who care about their paint.",
    avatar: "",
    bg: "/images/testimonial-bg.jpg",
  },
];

export const REVIEWS = testimonials;

export const FAQS = [
  {
    question: "How long does a normal wash or full cleaning take?",
    answer:
      "A Normal Water Wash or Snow Foam Wash typically takes 30–45 minutes. Full Cleaning + Water Wash takes 60–90 minutes depending on your car's condition. Full Detailing takes 4–6 hours.",
  },
  {
    question: "How often should I get computerized wheel alignment done?",
    answer:
      "We recommend checking your wheel alignment every 5,000–7,000 km, or immediately if you notice uneven tyre wear, steering pull, or after hitting a deep pothole.",
  },
  {
    question: "How does your Pick-and-Drop service work?",
    answer:
      "Simply call or WhatsApp us at +91 93454 22565 with your location in Natham and preferred time slot. Our trained driver will pick up your car, complete the service, and drop it back safely.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI (GPay, PhonePe, Paytm), cash, and all major debit/credit cards.",
  },
  {
    question: "Which vehicles do you service?",
    answer:
      "We service all four-wheelers — Hatchbacks, Sedans, SUVs, MPVs, and Luxury Cars — with specialized bay equipment tailored for each body style.",
  },
  {
    question: "Is your snow foam safe for waxed or glossy car paint?",
    answer:
      "Yes! We use pH-neutral (pH 7.0) snow foam and dedicated 1200 GSM microfiber towels that safely lift dirt without stripping wax or dulling your clear coat.",
  },
];
