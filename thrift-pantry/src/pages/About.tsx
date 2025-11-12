import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Leaf, TrendingUp, Target, Award } from 'lucide-react';
import Card from '../components/Card';

const About: React.FC = () => {
  const stats = [
    { icon: Users, label: 'Active Users', value: '50,000+', color: 'text-blue-600' },
    { icon: Leaf, label: 'Meals Saved', value: '1M+', color: 'text-green-600' },
    { icon: Heart, label: 'Partner Stores', value: '2,500+', color: 'text-red-600' },
    { icon: TrendingUp, label: 'CO₂ Saved', value: '500 tons', color: 'text-purple-600' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To eliminate food waste by connecting conscious consumers with local businesses, making surplus food accessible and affordable for everyone.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Every meal saved is a step towards a greener planet. We\'re committed to reducing environmental impact through innovative technology.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a community of businesses and consumers who care about sustainability, affordability, and reducing waste together.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Co-Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      bio: 'Former sustainability consultant passionate about food waste reduction',
    },
    {
      name: 'Michael Chen',
      role: 'Co-Founder & CTO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      bio: 'Tech entrepreneur with 10+ years in building impactful platforms',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      bio: 'Restaurant industry veteran committed to sustainable food systems',
    },
    {
      name: 'David Park',
      role: 'Head of Partnerships',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      bio: 'Expert in building relationships with local businesses',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-custom py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About ThriftPantry
            </h1>
            <p className="text-xl text-primary-100">
              We're on a mission to reduce food waste and make quality food accessible to everyone,
              one meal at a time.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container-custom -mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="elevated" padding="lg" className="text-center">
                <stat.icon className={`h-10 w-10 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Story Section */}
      <div className="container-custom py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                ThriftPantry was born from a simple observation: Every day, restaurants and stores discard perfectly good food,
                while millions of people struggle to afford nutritious meals. We knew there had to be a better way.
              </p>
              <p className="mb-4">
                In 2023, our founders Sarah and Michael started ThriftPantry with a vision to create a platform that benefits
                everyone—businesses reduce waste and recover costs, customers get amazing deals on quality food, and our planet
                benefits from reduced environmental impact.
              </p>
              <p>
                Today, we're proud to have saved over 1 million meals, partnered with 2,500+ businesses, and built a community
                of 50,000+ conscious consumers. But we're just getting started. Join us in creating a more sustainable future,
                one meal at a time.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-20">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card variant="outlined" padding="lg" className="h-full">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <value.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container-custom py-20">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Meet Our Team</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          We're a diverse team of passionate individuals united by a common goal: making the world more sustainable.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" padding="none" className="overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-primary-600 text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Impact Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <Award className="h-16 w-16 mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-6">Making a Real Impact</h2>
            <p className="text-xl text-primary-100 mb-8">
              Together with our community, we've prevented 500 tons of CO₂ emissions,
              saved 1 million meals from going to waste, and helped thousands of families
              access affordable, quality food.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Join Us Today
              </a>
              <a
                href="/how-it-works"
                className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

