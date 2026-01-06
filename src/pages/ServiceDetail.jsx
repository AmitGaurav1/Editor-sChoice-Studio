import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// 3D Component for floating elements
function FloatingBox({ position, color }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

// Service configurations with themed colors
const SERVICE_CONFIGS = {
  wedding: {
    title: "Wedding Photography",
    description: "Capturing your big day with creativity, love, and timeless memories. Every moment, every emotion, beautifully preserved.",
    color: "#F5DEB3", // Wheat color
    bgColor: "#FFF8E7",
    textColor: "#8B4513",
    images: [
      "/images/weddings.jpg",
      "/images/EE5A5988.jpg",
      "/images/EE5A6005.jpg",
      "/images/EE5A6403.jpg",
      "/images/EE5A6411.jpg",
      "/images/EE5A6415.jpg",
      "/images/EE5A6416.jpg",
      "/images/EE5A6740.jpg",
      "/images/EE5A6747.jpg",
      "/images/EE5A6760.jpg",
      "/images/EE5A6767.jpg",
      "/images/EE5A6779.jpg",
    ],
  },
  "pre-wedding": {
    title: "Pre-Wedding Shoots",
    description: "Fun, candid & romantic shoots to celebrate your journey. Create beautiful memories before the big day.",
    color: "#FFB6C1", // Light pink
    bgColor: "#FFF0F5",
    textColor: "#8B008B",
    images: [
      "/images/preweddings.jpg",
      "/images/portraits.jpg",
      "/images/pre2.jpg",
      "/images/A22.jpg",
      "/images/Ann1.jpg",
    ],
  },
  cinematic: {
    title: "Cinematic Films",
    description: "Beautifully crafted films that tell your unique story. Every frame tells a story, every moment is cinematic.",
    color: "#9370DB", // Medium purple
    bgColor: "#F0E6FF",
    textColor: "#4B0082",
    images: [
      "/images/portraits.jpg",
      "/images/p1.jpg",
      "/images/p2.jpg",
      "/images/p3.jpg",
    ],
  },
  corporate: {
    title: "Corporate Shoots",
    description: "Professional photography to showcase your brand and events. Black and white elegance meets corporate excellence.",
    color: "#000000", // Black
    bgColor: "#FFFFFF",
    textColor: "#000000",
    images: [
      "/images/c1.jpg",
      "/images/p4.jpg",
      "/images/A11.jpg",
      "/images/A13.jpg",
      "/images/A31.jpg",
    ],
  },
  product: {
    title: "Product Photography",
    description: "Professional photography to showcase your products in the best light. Make your products shine.",
    color: "#FFD700", // Gold
    bgColor: "#FFFACD",
    textColor: "#B8860B",
    images: [
      "/images/p1.jpg",
      "/images/p2.jpg",
      "/images/p3.jpg",
      "/images/p4.jpg",
    ],
  },
  fashion: {
    title: "Fashion Photography",
    description: "Professional photography to showcase your brand and events. Style meets sophistication.",
    color: "#C0C0C0", // Silver
    bgColor: "#F5F5F5",
    textColor: "#696969",
    images: [
      "/images/fas1.jpg",
      "/images/fas2.jpg",
      "/images/A22.jpg",
    ],
  },
};

export default function ServiceDetail() {
  const { serviceType } = useParams();
  const navigate = useNavigate();
  const config = SERVICE_CONFIGS[serviceType] || SERVICE_CONFIGS.wedding;
  const isCorporate = serviceType === "corporate";

  return (
    <div 
      className="min-h-screen"
      style={{ 
        backgroundColor: isCorporate ? "#000000" : config.bgColor,
        color: isCorporate ? "#FFFFFF" : config.textColor,
      }}
    >
      <Navbar />
      
      {/* 3D Background Section */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <FloatingBox position={[-2, 1, 0]} color={config.color} />
          <FloatingBox position={[2, -1, 0]} color={config.color} />
          <FloatingBox position={[0, 2, -1]} color={config.color} />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          <Environment preset="sunset" />
        </Canvas>
        
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center px-4"
          >
            <h1 
              className="text-4xl md:text-6xl font-bold mb-4"
              style={{ 
                color: isCorporate ? "#FFFFFF" : config.textColor,
                fontFamily: "'Playfair Display', serif"
              }}
            >
              {config.title}
            </h1>
            <p 
              className="text-lg md:text-xl max-w-2xl mx-auto"
              style={{ color: isCorporate ? "#CCCCCC" : config.textColor }}
            >
              {config.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Gallery Section */}
      <section className="py-16 px-4" style={{ backgroundColor: isCorporate ? "#000000" : config.bgColor }}>
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
            style={{ 
              color: isCorporate ? "#FFFFFF" : config.textColor,
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Our Work
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {config.images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group overflow-hidden rounded-lg shadow-lg"
              >
                <img
                  src={img}
                  alt={`${config.title} ${idx + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{
                    filter: isCorporate ? "grayscale(100%)" : "none",
                  }}
                />
                <div 
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-16 px-4"
        style={{ backgroundColor: isCorporate ? "#1a1a1a" : config.color + "40" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ color: isCorporate ? "#FFFFFF" : config.textColor }}
          >
            Ready to Create Something Beautiful?
          </h2>
          <p 
            className="text-lg mb-8"
            style={{ color: isCorporate ? "#CCCCCC" : config.textColor }}
          >
            Let's discuss your project and bring your vision to life.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/#contact")}
            className="px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg"
            style={{ backgroundColor: isCorporate ? "#FFFFFF" : config.textColor, color: isCorporate ? "#000000" : "#FFFFFF" }}
          >
            Get In Touch
          </motion.button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

