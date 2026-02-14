const defaultProducts = [
    {
        id: 1,
        name: "NVIDIA RTX 4090",
        price: 650000,
        category: "component",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=2574&auto=format&fit=crop",
        description: "The ultimate GeForce GPU. A huge leap in performance, efficiency, and AI-powered graphics.",
        new: true
    },
    {
        id: 2,
        name: "ASUS ROG Strix Laptop",
        price: 450000,
        category: "laptop",
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=2642&auto=format&fit=crop",
        description: "Dominate the game with the latest AMD Ryzen™ 9 CPU and NVIDIA® GeForce RTX™ 40-Series GPU.",
        new: false
    },
    {
        id: 3,
        name: "LG UltraGear 27GN950",
        price: 220000,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=2670&auto=format&fit=crop",
        description: "World's First 4K IPS 1ms (GtG) Gaming Monitor with 144Hz Refresh Rate.",
        new: false
    },
    {
        id: 4,
        name: "Logitech G Pro X Superlight",
        price: 48000,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=2670&auto=format&fit=crop",
        description: "Meticulously designed in collaboration with many of the world's leading esports pros.",
        new: false
    },
    {
        id: 5,
        name: "Samsung 990 PRO 2TB SSD",
        price: 65000,
        category: "component",
        image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?q=80&w=2574&auto=format&fit=crop",
        description: "Reach max performance of PCIe® 4.0. Experience longer-lasting, opponent-blasting speed.",
        new: true
    },
    {
        id: 6,
        name: "Razer BlackWidow V4",
        price: 85000,
        category: "accessory",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=2671&auto=format&fit=crop",
        description: "Mechanical Gaming Keyboard with Razer Chroma RGB and Green Clicky Switches.",
        new: false
    }
];

const defaultSiteConfig = {
    heroTitle: "Power Up Your <br> <span class='text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple'>Digital Life</span>",
    heroSubtitle: "Expert computer repairs, premium electronics, and custom builds. Hashan Computers delivers the 'Supiri' experience you deserve.",
    heroImage: "https://images.unsplash.com/photo-1597872252123-018f3d4d0f9f?q=80&w=2070&auto=format&fit=crop",
    contactAddress: "123 Main Street, Colombo, Sri Lanka",
    contactPhone: "+94 77 123 4567",
    contactEmail: "info@hashancomputers.com",
    socialFacebook: "#",
    socialInstagram: "#",
    contactPhone: "+94 77 123 4567",
    contactEmail: "info@hashancomputers.com",
    socialFacebook: "#",
    socialInstagram: "#",
    socialTiktok: "#",
    footerText: "Your one-stop shop for all computer repairs and electronic needs. We provide the best service in town with genuine parts and expert technicians.",
    siteBackground: "bg-dark-bg", // Default dark background
    reviewsEnabled: true,
    watermarkImage: "", // URL for watermark
    watermarkOpacity: "0.1", // Default opacity
    watermarkSize: "50" // Default size percentage
};

function getProducts() {
    const stored = localStorage.getItem('shopProducts');
    return stored ? JSON.parse(stored) : defaultProducts;
}

function saveProducts(products) {
    localStorage.setItem('shopProducts', JSON.stringify(products));
}

function getSiteConfig() {
    const stored = localStorage.getItem('siteConfig');
    return stored ? JSON.parse(stored) : defaultSiteConfig;
}

function saveSiteConfig(config) {
    localStorage.setItem('siteConfig', JSON.stringify(config));
}

function getAppointments() {
    const stored = localStorage.getItem('appointments');
    return stored ? JSON.parse(stored) : [];
}

function saveAppointments(appointments) {
    localStorage.setItem('appointments', JSON.stringify(appointments));
}

function addAppointment(appointment) {
    const appointments = getAppointments();
    appointments.unshift({
        id: Date.now(),
        date: new Date().toISOString(),
        status: 'pending',
        ...appointment
    });
    saveAppointments(appointments);
}
