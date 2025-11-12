import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, CreditCard, Package, UserCheck, Store, Clock, CheckCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const HowItWorks: React.FC = () => {
  const customerSteps = [
    {
      icon: Search,
      title: 'Browse & Discover',
      description: 'Explore surplus food bags from local restaurants and stores near you using our interactive map or search.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: ShoppingBag,
      title: 'Choose Your Bag',
      description: 'Select a surprise bag that fits your budget and preferences. See pickup times, contents, and savings.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: CreditCard,
      title: 'Reserve & Pay',
      description: 'Reserve your bag with a few clicks. Pay securely online and get instant confirmation with a pickup code.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Package,
      title: 'Pick Up & Enjoy',
      description: 'Visit the store during the pickup window, show your code, and collect your delicious surplus food!',
      color: 'bg-orange-100 text-orange-600',
    },
  ];

  const businessSteps = [
    {
      icon: UserCheck,
      title: 'Sign Up',
      description: 'Create a free business account in minutes. No setup fees or hidden charges.',
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      icon: Store,
      title: 'List Your Surplus',
      description: 'Create surprise bags with your surplus food. Set your price, contents, and pickup times.',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: Clock,
      title: 'Customers Reserve',
      description: 'Customers discover and reserve your bags. You get instant notifications for new orders.',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: CheckCircle,
      title: 'Reduce Waste & Earn',
      description: 'Hand over bags during pickup time. Reduce waste, recover costs, and help the environment!',
      color: 'bg-teal-100 text-teal-600',
    },
  ];

  const benefits = [
    {
      icon: '💰',
      title: 'Save Money',
      description: 'Get quality food at up to 70% off original prices',
    },
    {
      icon: '🌍',
      title: 'Help the Planet',
      description: 'Reduce food waste and carbon emissions',
    },
    {
      icon: '🍽️',
      title: 'Try New Food',
      description: 'Discover new restaurants and cuisines',
    },
    {
      icon: '⚡',
      title: 'Quick & Easy',
      description: 'Reserve in seconds, pick up nearby',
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
              How ThriftPantry Works
            </h1>
            <p className="text-xl text-primary-100">
              Save food, money, and the planet in just 4 simple steps
            </p>
          </motion.div>
        </div>
      </div>

      {/* For Customers Section */}
      <div className="container-custom py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">For Customers</h2>
          <p className="text-xl text-gray-600">Save money while fighting food waste</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {customerSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" padding="lg" className="h-full relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                </div>
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4 mt-2`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose ThriftPantry?</h2>
            <p className="text-xl text-gray-600">Benefits for everyone involved</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card variant="outlined" padding="lg" className="text-center h-full">
                  <div className="text-5xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* For Businesses Section */}
      <div className="container-custom py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">For Businesses</h2>
          <p className="text-xl text-gray-600">Turn surplus into revenue while reducing waste</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {businessSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card variant="elevated" padding="lg" className="h-full relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                </div>
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4 mt-2`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video/Demo Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">See It In Action</h2>
            <p className="text-xl text-primary-100 mb-8">
              Watch how easy it is to save food and money with ThriftPantry
            </p>
            <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">▶️</div>
                <p className="text-gray-400">Video demo coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Preview */}
      <div className="container-custom py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Check out our FAQ or get in touch with our support team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => window.location.href = '/faq'}>
              View FAQ
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.location.href = '/contact'}>
              Contact Support
            </Button>
          </div>
        </motion.div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of users saving food and money every day
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => window.location.href = '/register'}
              >
                Sign Up Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900"
                onClick={() => window.location.href = '/'}
              >
                Browse Stores
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;

