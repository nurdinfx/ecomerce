import { Product, Coupon, Review } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Aero X15 Pro Titanium',
    category: 'Smartphones',
    brand: 'Aero',
    price: 1199,
    rating: 4.9,
    reviewCount: 312,
    stock: 24,
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'Aero Fusion X-1 Gen 3',
      RAM: '16GB LPDDR5X',
      Storage: '512GB NVMe UFS 4.0',
      Screen: '6.7" Dynamic LTPO OLED 120Hz',
      Battery: '5000mAh with 90W SuperCharge',
      Camera: 'Triple 200MP Main + 50MP Ultra-Wide + 50MP Periscope 5x'
    },
    features: [
      'AeroGlow Liquid Vapor-Chamber cooling system',
      'Titanium alloy Grade 5 premium chassis',
      'Satellite AI connection for global rescue service',
      'Neural Core 2 AI processing Unit'
    ],
    description: 'An engineering masterpiece crafted in ultra-durable Titanium Grade 5. Houses the breakthrough Aero Fusion X-1 processor with localized machine learning and a professional-grade 200MP camera system.',
    isBestSeller: true,
    isNew: true
  },
  {
    id: '2',
    name: 'AeroBook Carbon 16',
    category: 'Laptops',
    brand: 'Aero',
    price: 2499,
    rating: 4.8,
    reviewCount: 145,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'Intel Core Ultra 9 185H',
      RAM: '32GB LPDDR5X Dual Channel',
      Storage: '2TB PCIe Gen 4 SSD',
      Screen: '16.0" Liquid Retina Mini-LED 3.2K 165Hz',
      Battery: '99.5Wh (Up to 22 Hours Life)',
      GPU: 'NVIDIA GeForce RTX 4070 Laptop (8GB GDDR6)'
    },
    features: [
      'Forged carbon-fiber aerospace case weighing only 1.4kg',
      'Interactive micro-LED TouchBar with contextual actions',
      'Spatial Audio quad-tweeter array with Dolby Atmos certification',
      'Adaptive AI thermal fan management'
    ],
    description: 'Ultra-thin, ultra-powerful performance notebook built with a premium carbon fiber casing. Featuring a brilliant 3.2K Mini-LED display, dedicated high-performance AI engines, and exceptional day-long battery longevity.',
    isNew: true
  },
  {
    id: '3',
    name: 'Zenith Apex Core PC',
    category: 'Gaming PCs',
    brand: 'Zenith',
    price: 3899,
    rating: 5.0,
    reviewCount: 42,
    stock: 6,
    images: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'AMD Ryzen 9 7950X3D',
      RAM: '64GB DDR5 6000MHz EXPO',
      Storage: '4TB (2x 2TB RAID 0 Gen5 PCIe)',
      Screen: 'N/A (Desktop Tower)',
      Battery: '1200W Titanium Certified Modular PSU',
      GPU: 'NVIDIA GeForce RTX 4090 24GB Liquid Cooled'
    },
    features: [
      'Full custom loop soft-tubing liquid cooling in luxury gold finish',
      'Acoustic-dampened double tempered glass chassis panels',
      'Integrated live OLED status dashboard for real-time telemetry',
      'One-click factory guaranteed overclock state'
    ],
    description: 'The ultimate pinnacle of PC gaming systems. Designed for professionals and enthusiasts who demand zero compromises. Outfitted with the liquid-cooled NVIDIA 4090 GPU and maximum thermal performance.',
    isBestSeller: true
  },
  {
    id: '4',
    name: 'X-Console Prime Pro',
    category: 'Gaming Consoles',
    brand: 'Omega',
    price: 699,
    rating: 4.7,
    reviewCount: 560,
    stock: 50,
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'Omega Octa-Core RDNA 4 Compute Unit',
      RAM: '16GB GDDR6 Unified',
      Storage: '1TB Ultra-Fast SSD (7.5GB/s throughput)',
      Screen: 'Supports up to 8K Ultra HD resolution',
      Battery: 'Direct AC Power',
      GPU: 'Custom 24 TFLOP RDNA 4 Core'
    },
    features: [
      'Next-generation ultra-realistic hardware Raytracing',
      'Quiet-Flow turbine architecture keeping decibels below 15dB',
      'Seamless multi-game Quick Resume states',
      'AI-upscaled 4K 120 FPS high-fidelity gaming'
    ],
    description: 'Enter a new realm of virtual immersion. The X-Console Prime Pro delivers high-fidelity gaming at 120 frames per second, supercharged with raytracing hardware and deep neural AI upscaling.',
    isFlashDeal: true,
    flashDiscount: 15
  },
  {
    id: '5',
    name: 'Chronos Horizon Edition',
    category: 'Smart Watches',
    brand: 'Chronos',
    price: 450,
    rating: 4.8,
    reviewCount: 189,
    stock: 35,
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'Chronos S2 AI chip',
      RAM: '2GB Ultra-Low Power Wearable RAM',
      Storage: '32GB Flash for offline high-fidelity audio',
      Screen: '1.96" Micro-OLED Always-On 2000 nits Peak',
      Battery: 'Up to 5 Days (Full smartwatch mode)',
      Sensor: 'EKG, SpO2, Heart-Rate Variability, Skin Temp, GPS L1+L5'
    },
    features: [
      'Full aerospace Grade 5 polished Titanium case',
      'Luxury customizable mechanical haptic dial controls',
      'Water resistant down to 100 meters (ISO Dive certified)',
      'Offline localized maps with AI route recalculation'
    ],
    description: 'Where traditional swiss watch craftsmanship meets modern quantum computing. Built to withstand extreme exploration conditions with premium titanium hardware, military-grade ruggedness, and full health monitoring metrics.',
    isNew: true
  },
  {
    id: '6',
    name: 'OmniTab Ultra 13',
    category: 'Tablets',
    brand: 'Omni',
    price: 999,
    rating: 4.7,
    reviewCount: 94,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Processor: 'Aero M3 Ultra Core',
      RAM: '12GB LPDDR5X',
      Storage: '256GB Dual-Stream Flash',
      Screen: '13.1" Tandem Double-OLED Touch Screen 120Hz',
      Battery: '11000mAh with 45W FastCharge',
      Camera: 'Dual 48MP Rear + 12MP Ultra-wide TrueDepth'
    },
    features: [
      'Tandem dual-layer OLED panel delivering unmatched brightness',
      'Supports active precision haptic pen styles',
      'Magnetic direct interface for luxury desktop stands',
      'Paper-feel matte glass surface'
    ],
    description: 'An expansive creative studio in a wafer-thin 5.1mm chassis. A double tandem-OLED display yields high peak brightness and deep contrasts. Fully optimized for high-end graphic design, editing, and professional writing workflows.',
    isFlashDeal: true,
    flashDiscount: 10
  },
  {
    id: '7',
    name: 'Acoustic Elite Studio WH-5',
    category: 'Headphones',
    brand: 'Acoustic',
    price: 349,
    rating: 4.9,
    reviewCount: 412,
    stock: 40,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Drivers: '40mm Custom Multi-Layer Composite Dome',
      Frequency: '4Hz - 45,000Hz Ultra-Wide',
      Connectivity: 'Bluetooth 5.4 LE Audio & Custom 2.4GHz Lossless Dongle',
      Battery: 'Up to 60 Hours (ANC On)',
      Weight: '220 grams ultra light'
    },
    features: [
      'Next-generation Neural ANC isolating 99.8% ambient noise',
      'Full premium memory-foam lambskin leather ear cups',
      'Custom lossless wireless transmission protocol',
      'Smart sensor auto-pause on collar detection'
    ],
    description: 'The absolute gold standard in over-ear ambient sound reproduction. Boasting custom-engineered audio drivers, an advanced active noise-canceling neural processor, and a light-as-air ergonomic posture.',
    isBestSeller: true
  },
  {
    id: '8',
    name: 'Vision OLED Cinema 77',
    category: 'TVs',
    brand: 'Vision',
    price: 2999,
    rating: 4.9,
    reviewCount: 78,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Display: '77" Micro-Lens Array (MLA) OLED',
      Processor: 'Vision Neural Alpha 10 Gen 4',
      HDR: 'Dolby Vision IQ, HDR10+, IMAX Enhanced',
      Audio: '9.2.4 Channel Acoustic Surface Audio+ 120W',
      OS: 'VisionOS TV Elite'
    },
    features: [
      'Sound emanates directly from the screen surface vibration',
      'MLA technology increases OLED peak brightness by 70%',
      'Fully flush zero-gap premium wall-mount design',
      'Dedicated gaming dashboard with G-Sync and FreeSync'
    ],
    description: 'Transform your main living space into a luxurious, cinema-level environment. Built on a proprietary MLA OLED panel, it displays hyper-realistic colors alongside deep, perfect obsidian contrast values.',
    isNew: true
  },
  {
    id: '9',
    name: 'Leica Lux Vintage Q3',
    category: 'Cameras',
    brand: 'Leica',
    price: 4999,
    rating: 5.0,
    reviewCount: 23,
    stock: 4,
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&q=80&w=1000'
    ],
    specs: {
      Sensor: '60.3MP Full-Frame BSI-CMOS',
      Lens: 'Leica Summilux 28mm f/1.7 ASPH.',
      ISO: '50 - 100,000 dynamic range',
      Video: '8K ProRes HQ Internal Recording',
      Focus: 'Hybrid Phase-Detection Autofocus with 432-points'
    },
    features: [
      'Meticulously hand-crafted and assembled in Germany',
      'Genuine full-grain luxury leather wrapping',
      'Triple-Resolution technology (60MP, 36MP, or 18MP raw file choices)',
      'Full weather-sealed solid brass and aluminum top plate'
    ],
    description: 'An elite collectible instrument for photography purists. Merging a robust full-frame sensor, a high-speed lens, and a timeless vintage-inspired physical dials layout. Beautiful luxury build quality.',
    isBestSeller: true
  }
];

export const coupons: Coupon[] = [
  { code: 'ENTERPRISE100', discountPercentage: 10, description: 'Save $100 on orders over $1000', minAmount: 1000 },
  { code: 'LUXURY20', discountPercentage: 20, description: '20% off accessories and premium headphones', minAmount: 100 },
  { code: 'WELCOME50', discountPercentage: 5, description: '5% Welcome Coupon for new accounts', minAmount: 0 }
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    author: 'Sarah Jenkins',
    rating: 5,
    comment: 'The craftsmanship on the Titanium Aero X15 is beyond anything I have touched. The screen is gorgeous and battery easily lasts 2 days of heavy work. Shipping took only 12 hours!',
    date: '2026-06-28',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'r2',
    author: 'Marcus Vance',
    rating: 5,
    comment: 'Exceptional build. As a software architect, I run virtualization and full compile loads. The AeroBook Carbon handles it quietly with absolutely zero thermal throttling.',
    date: '2026-06-25',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'r3',
    author: 'Elena Rostova',
    rating: 5,
    comment: 'Best camera on any compact system. The 60MP resolution of the Q3 is mindblowing, lens quality is sharp end to end, retro design is incredibly beautiful. 10/10.',
    date: '2026-06-20',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];
