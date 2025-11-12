import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const categories = ['all', 'General', 'For Customers', 'For Businesses', 'Payments', 'Pickup'];

  const faqs: FAQItem[] = [
    {
      category: 'General',
      question: 'What is ThriftPantry?',
      answer: 'ThriftPantry is a platform that connects consumers with local restaurants and stores to purchase surplus food at discounted prices. We help reduce food waste while making quality food more affordable.',
    },
    {
      category: 'General',
      question: 'How does ThriftPantry help reduce food waste?',
      answer: 'We partner with businesses to offer their surplus food to consumers before it goes to waste. This means perfectly good food gets eaten instead of being thrown away, reducing environmental impact and helping businesses recover costs.',
    },
    {
      category: 'For Customers',
      question: 'How much can I save?',
      answer: 'You can typically save 50-70% off the original retail price. For example, food originally worth ₹15-20 might cost just ₹5-8. The exact savings vary by store and bag type.',
    },
    {
      category: 'For Customers',
      question: 'What\'s in a surprise bag?',
      answer: 'Each bag contains a selection of surplus items from that day. While we list the general contents, the exact items may vary based on what\'s available. This is part of the surprise! You\'re always getting the value stated or better.',
    },
    {
      category: 'For Customers',
      question: 'Is the food still fresh?',
      answer: 'Absolutely! The food is perfectly fresh and good quality. It\'s surplus because it wasn\'t sold during the day, not because there\'s anything wrong with it. All food meets safety and quality standards.',
    },
    {
      category: 'For Customers',
      question: 'Can I choose what\'s in my bag?',
      answer: 'Bags are "surprise" bags, meaning you can\'t pick specific items. However, you can see the general category (e.g., "bakery items", "vegetarian meals") and dietary information before purchasing.',
    },
    {
      category: 'For Customers',
      question: 'What if I have dietary restrictions?',
      answer: 'Many bags are labeled with dietary information like "vegetarian", "vegan", "gluten-free", etc. Always check the bag details before purchasing, and contact the store if you have specific allergy concerns.',
    },
    {
      category: 'For Customers',
      question: 'What if I can\'t make the pickup time?',
      answer: 'You can cancel your reservation up to 2 hours before the pickup window for a full refund. After that, cancellations may not be eligible for a refund as the food is being held specifically for you.',
    },
    {
      category: 'For Businesses',
      question: 'How much does it cost to join as a business?',
      answer: 'Creating a business account is completely free! We only charge a small commission (15-20%) on each bag sold through the platform. No monthly fees, no setup costs.',
    },
    {
      category: 'For Businesses',
      question: 'What types of businesses can join?',
      answer: 'Any food business can join! This includes restaurants, cafes, bakeries, grocery stores, delis, caterers, and more. If you have surplus food, we can help you sell it.',
    },
    {
      category: 'For Businesses',
      question: 'How do I decide what to put in bags?',
      answer: 'You control the contents and pricing. Most businesses offer a mix of items worth ₹15-25 for ₹5-10. The key is offering good value while recovering your costs. We provide guidance to help you succeed.',
    },
    {
      category: 'For Businesses',
      question: 'How do I get paid?',
      answer: 'Payments are processed automatically and deposited to your bank account weekly. You can track all your earnings in the business dashboard.',
    },
    {
      category: 'Payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit and debit cards (Visa, Mastercard, American Express), as well as digital wallets like Apple Pay and Google Pay.',
    },
    {
      category: 'Payments',
      question: 'When am I charged?',
      answer: 'You\'re charged immediately when you reserve a bag. This secures your spot and ensures the business holds the food for you.',
    },
    {
      category: 'Payments',
      question: 'Can I get a refund?',
      answer: 'Yes, if you cancel at least 2 hours before your pickup window, you\'ll receive a full refund. For cancellations within 2 hours or no-shows, refunds are at the business\'s discretion.',
    },
    {
      category: 'Pickup',
      question: 'How does pickup work?',
      answer: 'After reserving a bag, you\'ll receive a pickup code. Visit the store during the specified pickup window, show your code (in the app or email), and collect your bag. It\'s that simple!',
    },
    {
      category: 'Pickup',
      question: 'What if I\'m late for pickup?',
      answer: 'Try to arrive during your pickup window. If you\'re running late, contact the store directly. They may still have your bag available, but this isn\'t guaranteed if the pickup window has passed.',
    },
    {
      category: 'Pickup',
      question: 'Do I need to bring anything?',
      answer: 'Just bring your phone to show the pickup code! We recommend bringing a reusable bag for environmental friendliness, though most stores provide bags.',
    },
  ];

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const filteredFAQs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <HelpCircle className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Find answers to common questions about ThriftPantry
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <Input
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="h-5 w-5 text-gray-400" />}
                className="bg-white"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length > 0 ? (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card variant="elevated" padding="none" className="overflow-hidden">
                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <span className="text-xs font-medium text-primary-600 mb-1 block">
                          {faq.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-gray-500 transition-transform flex-shrink-0 ml-4 ${
                          openItems.includes(index) ? 'transform rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {openItems.includes(index) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-6 pb-4 text-gray-600 border-t border-gray-100 pt-4">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card variant="outlined" padding="lg">
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-6">
                  Try different keywords or browse all categories
                </p>
                <Button variant="primary" onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}>
                  Clear Search
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Contact Support Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <Card variant="elevated" padding="lg" className="max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Still need help?
              </h2>
              <p className="text-gray-600 mb-6">
                Can't find the answer you're looking for? Our support team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" onClick={() => window.location.href = '/contact'}>
                  Contact Support
                </Button>
                <Button variant="outline" onClick={() => window.location.href = '/how-it-works'}>
                  How It Works
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;

