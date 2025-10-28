import React, { useState } from 'react';
import { Twitter, Instagram, Linkedin, Package, Headphones, DollarSign } from 'lucide-react';

export default function TeamShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  
  const team = [
    {
      name: 'Tom Cruise',
      role: 'Founder & Chairman',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      social: { twitter: '#', instagram: '#', linkedin: '#' }
    },
    {
      name: 'Emma Watson',
      role: 'Managing Director',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      social: { twitter: '#', instagram: '#', linkedin: '#' }
    },
    {
      name: 'Will Smith',
      role: 'Product Designer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      social: { twitter: '#', instagram: '#', linkedin: '#' }
    },
    {
      name: 'Will Smith',
      role: 'Product Designer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      social: { twitter: '#', instagram: '#', linkedin: '#' }
    }
  ];

  const features = [
    {
      icon: Package,
      title: 'FREE AND FAST DELIVERY',
      description: 'Free delivery for all orders over $140'
    },
    {
      icon: Headphones,
      title: '24/7 CUSTOMER SERVICE',
      description: 'Friendly 24/7 customer support'
    },
    {
      icon: DollarSign,
      title: 'MONEY BACK GUARANTEE',
      description: 'We return money within 30 days'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Team Section */}
      <div className="mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
              <div className="aspect-square bg-gray-200 flex items-end justify-center p-8">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover rounded-t-lg"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
                <p className="text-gray-600 mb-4">{member.role}</p>
                <div className="flex gap-4">
                  <a href={member.social.twitter} className="text-gray-800 hover:text-blue-500 transition">
                    <Twitter size={20} />
                  </a>
                  <a href={member.social.instagram} className="text-gray-800 hover:text-pink-500 transition">
                    <Instagram size={20} />
                  </a>
                  <a href={member.social.linkedin} className="text-gray-800 hover:text-blue-700 transition">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Carousel Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <button
              key={dot}
              onClick={() => setActiveSlide(dot)}
              className={`w-3 h-3 rounded-full transition ${
                activeSlide === dot ? 'bg-red-500' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${dot + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mb-6 relative">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center">
                <feature.icon className="text-white" size={32} />
              </div>
            </div>
            <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>


      
        <form action="">
          <input type="checkbox" name="gender" id="" /><span>Male</span>
          <input type="checkbox" name="gender" id="" /><span>Female</span>
          <input type="checkbox" name="gender" id="" /><span>Other</span>
        </form>
    </div>
  );
}