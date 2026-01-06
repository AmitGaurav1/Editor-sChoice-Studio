import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BLOG_POSTS = {
  "10-tips-pre-wedding": {
    title: "10 Tips for a Flawless Pre-Wedding Shoot Experience",
    author: "Luminous Frame Studio",
    category: "Pre-Wedding Tips",
    date: "January 2024",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTThXxTS9elgeWTdzNhU6p6aAqLV51zJ6H2jA&s",
    content: `
      <p class="mb-4">Pre-wedding shoots are a beautiful way to capture your love story before the big day. Here are our top 10 tips to ensure your pre-wedding photography session is nothing short of perfect.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">1. Choose the Right Location</h3>
      <p class="mb-4">Select a location that reflects your personality as a couple. Whether it's a beach, garden, urban setting, or a place with special meaning, the location sets the tone for your photos.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">2. Plan Your Outfits</h3>
      <p class="mb-4">Coordinate your outfits but avoid matching too much. Choose complementary colors and styles that work well together. Bring 2-3 outfit changes for variety.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">3. Timing is Everything</h3>
      <p class="mb-4">Golden hour (just after sunrise or before sunset) provides the most flattering natural light. Plan your shoot during these times for the best results.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">4. Get Your Hair and Makeup Done</h3>
      <p class="mb-4">Professional hair and makeup will make you look and feel your best. Consider hiring a professional makeup artist who specializes in photography makeup.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">5. Be Natural and Relaxed</h3>
      <p class="mb-4">The best photos come when you're being yourselves. Don't be afraid to laugh, be playful, and show your genuine emotions. Trust your photographer to guide you.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">6. Bring Props</h3>
      <p class="mb-4">Props can add personality to your photos. Consider bringing items that are meaningful to you as a couple - a favorite book, a picnic setup, or something that represents your shared interests.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">7. Stay Hydrated and Well-Rested</h3>
      <p class="mb-4">A photo shoot can be tiring. Make sure you're well-rested, hydrated, and have eaten before the shoot. This will help you maintain energy and look fresh throughout.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">8. Trust Your Photographer</h3>
      <p class="mb-4">Your photographer is experienced in creating beautiful images. Trust their guidance on poses, angles, and locations. They know what works best for the camera.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">9. Have Fun!</h3>
      <p class="mb-4">Remember, this is about celebrating your love. Don't stress about perfection. The most beautiful photos often come from genuine moments of joy and connection.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">10. Plan for Weather</h3>
      <p class="mb-4">Have a backup plan in case of bad weather. Indoor locations or covered areas can work just as beautifully as outdoor settings.</p>
    `,
  },
  "top-10-wedding-venues": {
    title: "Top 10 Wedding Venues in New Delhi",
    author: "Luminous Frame Studio",
    category: "Wedding Venues",
    date: "February 2024",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    content: `
      <p class="mb-4">New Delhi offers some of the most stunning wedding venues in India. From historic palaces to modern luxury hotels, here are our top 10 picks for your special day.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">1. The Leela Palace</h3>
      <p class="mb-4">A luxury hotel that combines modern elegance with traditional Indian architecture. Perfect for grand celebrations.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">2. ITC Maurya</h3>
      <p class="mb-4">Known for its opulent interiors and world-class service, this venue is ideal for sophisticated weddings.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">3. The Oberoi</h3>
      <p class="mb-4">A timeless venue with beautiful gardens and elegant ballrooms, perfect for intimate and grand celebrations alike.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">4. Taj Palace</h3>
      <p class="mb-4">A heritage property that offers a perfect blend of tradition and luxury for your wedding celebration.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">5. The Ashok</h3>
      <p class="mb-4">A spacious venue with multiple halls and beautiful outdoor spaces, ideal for large gatherings.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">6. Hyatt Regency</h3>
      <p class="mb-4">Modern facilities with excellent catering options and professional event management services.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">7. The Imperial</h3>
      <p class="mb-4">A colonial-era hotel that provides a unique and elegant backdrop for your wedding celebrations.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">8. The Claridges</h3>
      <p class="mb-4">A classic venue with beautiful architecture and lush gardens, perfect for outdoor ceremonies.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">9. The Lalit</h3>
      <p class="mb-4">A contemporary venue with state-of-the-art facilities and excellent service for modern weddings.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">10. The Suryaa</h3>
      <p class="mb-4">A luxury hotel with beautiful event spaces and excellent hospitality, ideal for memorable celebrations.</p>
    `,
  },
  "choose-wedding-photographer": {
    title: "How to Choose a Wedding Photographer",
    author: "Luminous Frame Studio",
    category: "Photography Tips",
    date: "August 2024",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    content: `
      <p class="mb-4">Your wedding photographer will capture memories that last a lifetime. Here's how to choose the perfect photographer for your special day.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">1. Review Their Portfolio</h3>
      <p class="mb-4">Look through their previous work to see if their style matches your vision. Pay attention to their editing style, composition, and ability to capture emotions.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">2. Check Reviews and Testimonials</h3>
      <p class="mb-4">Read reviews from previous clients to understand their experience. Look for feedback about professionalism, punctuality, and the final product.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">3. Meet in Person or Video Call</h3>
      <p class="mb-4">It's important to connect with your photographer. You'll be spending a lot of time together on your wedding day, so make sure you're comfortable with them.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">4. Understand Their Packages</h3>
      <p class="mb-4">Know what's included in their packages - hours of coverage, number of photographers, edited photos, albums, etc. Make sure it aligns with your needs and budget.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">5. Ask About Backup Plans</h3>
      <p class="mb-4">Inquire about what happens if the photographer is unavailable due to an emergency. Professional photographers should have backup plans.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">6. Discuss Timeline and Delivery</h3>
      <p class="mb-4">Understand when you'll receive your photos. Ask about the editing process and how long it typically takes to deliver the final gallery.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">7. Check Equipment and Backup Gear</h3>
      <p class="mb-4">Professional photographers should have high-quality equipment and backup gear to ensure nothing goes wrong on your special day.</p>
      
      <h3 class="text-2xl font-bold mt-6 mb-3">8. Trust Your Instincts</h3>
      <p class="mb-4">Ultimately, choose a photographer you feel comfortable with and whose work you love. Your wedding day should be stress-free and enjoyable.</p>
    `,
  },
};

export default function BlogDetail() {
  const { blogId } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS[blogId] || BLOG_POSTS["10-tips-pre-wedding"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100">
      <Navbar />
      
      <article className="max-w-4xl mx-auto px-4 py-16">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate("/#blog")}
          className="flex items-center gap-2 text-neutral-600 hover:text-neutral-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Blog
        </motion.button>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {post.date}
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            {post.title}
          </h1>
        </motion.header>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-[400px] object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 p-8 bg-gradient-to-r from-purple-900 to-pink-900 rounded-2xl text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Create Beautiful Memories?</h2>
          <p className="text-lg mb-6 opacity-90">
            Let's discuss your photography needs and bring your vision to life.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/#contact")}
            className="px-8 py-4 bg-white text-purple-900 rounded-full font-semibold text-lg shadow-lg hover:bg-yellow-400 transition-colors"
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </article>

      <Footer />
    </div>
  );
}

