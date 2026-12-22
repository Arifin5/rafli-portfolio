export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  functions: string[];
  images: string[];
}

export const projects: Project[] = [
  {
    number: "01",
    title: "DCOperation",
    category: "Mobile Application",
    description:
      "A Data Center Operations Monitoring application designed to manage operational findings, shift handovers, reminders, and daily activities through a centralized mobile platform.",
    technologies: ["React Native", "Expo", "TypeScript", "Supabase"],
    status: "In Development",
    functions: [
      "Monitoring dan pencatatan temuan operasional Data Center.",
      "Pengelolaan serah terima shift antar tim.",
      "Pengingat aktivitas dan pekerjaan operasional.",
      "Manajemen akun berdasarkan role pengguna.",
      "Dashboard untuk memantau aktivitas operasional.",
    ],
    images: ["/images/projects/dcoperation/01.jpeg"],
  },
  {
    number: "02",
    title: "Automatic Lighting System",
    category: "Electrical Engineering & Automation",
    description:
      "A walkway lighting prototype featuring an Automatic Transfer Switch (ATS) system that automatically switches the power source between battery supply and PLN to maintain lighting availability.",
    technologies: [
      "Electrical System",
      "Automatic Transfer Switch",
      "Battery",
      "PLN Power Supply",
    ],
    status: "Prototype",
    functions: [
      "Mengontrol sistem penerangan pada area selasar.",
      "Memindahkan sumber daya listrik secara otomatis.",
      "Menggunakan baterai sebagai sumber daya cadangan.",
      "Memanfaatkan PLN sebagai sumber daya utama.",
      "Menjaga kontinuitas suplai listrik untuk penerangan.",
    ],
    images: ["/images/projects/automatic-lighting/02.jpeg"],
  },
  {
    number: "03",
    title: "IoT Smart Safe – Double Protection",
    category: "Internet of Things",
    description:
      "An IoT-based safe box prototype using Raspberry Pi and a double-protection security concept to improve access control and secure storage.",
    technologies: [
      "Raspberry Pi",
      "Python",
      "IoT",
      "Electronic Lock",
      "Embedded System",
    ],
    status: "Prototype",
    functions: [
      "Mengimplementasikan sistem keamanan berlapis.",
      "Mengontrol akses pembukaan brankas.",
      "Menggunakan Raspberry Pi sebagai pusat kendali.",
      "Mengintegrasikan sistem elektronik dan IoT.",
    ],
    images: ["/images/projects/smart-safe/03.jpeg"],
  },
  {
    number: "04",
    title: "IoT Smart Cabinet – PIN & Fingerprint",
    category: "IoT & Embedded Systems",
    description:
      "A smart cabinet prototype based on ESP32, implementing dual-layer authentication through PIN and fingerprint verification, integrated with MQTT communication.",
    technologies: [
      "ESP32",
      "MQTT",
      "PIN Authentication",
      "Fingerprint Sensor",
      "IoT",
    ],
    status: "Prototype",
    functions: [
      "Menerapkan autentikasi menggunakan PIN.",
      "Menggunakan fingerprint sebagai lapisan keamanan tambahan.",
      "Mengontrol sistem kunci kabinet secara elektronik.",
      "Menggunakan ESP32 sebagai pengendali utama.",
      "Mengintegrasikan komunikasi MQTT untuk sistem IoT.",
    ],
    images: ["/images/projects/smart-cabinet/04.jpeg"],
  },

  {
    number: "05",
    title: "Truck Passenger Intercom System",
    category: "Electrical & Communication System",
    description:
      "An intercom communication system designed for mining transportation trucks. The system enables direct voice communication between the driver and passenger inside the cabin, overcoming the physical separation between their seating areas.",
    technologies: [
      "Intercom System",
      "Audio Communication",
      "Microphone",
      "Speaker",
      "Electrical Installation",
    ],
    status: "Project",
    functions: [
      "Memungkinkan komunikasi suara antara pengemudi dan penumpang.",
      "Mengatasi keterbatasan komunikasi akibat adanya sekat kabin.",
      "Mempermudah koordinasi selama operasional kendaraan tambang.",
      "Menggunakan perangkat intercom yang terpasang pada area pengemudi dan penumpang.",
      "Mendukung komunikasi yang lebih efektif di dalam kabin truck.",
    ],
    images: ["/images/projects/truck-intercom/05.jpeg"],
  },
  {
    number: "06",
    title: "Smart Panel Monitoring & Control",
    category: "Electrical Engineering & IoT",
    description:
      "An IoT-based electrical panel monitoring and control system designed to monitor electrical parameters and remotely control multiple electrical loads through a connected interface.",
    technologies: [
      "ESP32-S3",
      "IoT",
      "Wi-Fi",
      "PZEM Energy Meter",
      "Current Transformer",
      "Contactor",
      "Mobile Monitoring",
    ],
    status: "Prototype",
    functions: [
      "Monitoring parameter kelistrikan pada panel.",
      "Pemantauan konsumsi energi listrik.",
      "Kontrol ON/OFF beberapa jalur beban secara remote.",
      "Menggunakan ESP32-S3 sebagai pengendali utama.",
      "Menggunakan contactor untuk pengendalian beban listrik.",
      "Mengakses monitoring dan kontrol melalui jaringan Wi-Fi lokal.",
    ],
    images: ["/images/projects/smart-panel/06.jpeg"],
  },
];
