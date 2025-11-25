import { motion } from "framer-motion";
import { Calendar, Tag, ArrowRight, Quote } from "lucide-react";
import { useEffect } from "react";
import youthTrainingImage from "@/assets/youth-training.jpg";
import gedoReliefImage from "@/assets/gedo-relief.jpg";
import workshopImage from "@/assets/workshop.jpg";
import womenBusinessImage from "@/assets/women-business.jpg";
import successStoryImage from "@/assets/success-story.jpg";

const News = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const featuredArticle = {
    title: "CMME Launches Youth Skills Training in Lower Juba",
    date: "July 10, 2025",
    excerpt: "Over 300 youth in Kismayo have completed technical training programs in partnership with local vocational centers.",
    image: youthTrainingImage,
    cta: "Read Full Report"
  };

  const updates = [
    {
      title: "Emergency Response in Gedo Region",
      date: "June 28, 2025",
      excerpt: "Distributed food packages to 500 displaced families.",
      category: "Humanitarian Response",
      image: gedoReliefImage
    },
    {
      title: "Minority Rights Workshop",
      date: "June 15, 2025", 
      excerpt: "Trained 40 community leaders on advocacy strategies.",
      category: "Advocacy",
      image: workshopImage
    },
    {
      title: "Women's Entrepreneurship Launch",
      date: "May 30, 2025",
      excerpt: "20 women received business startup kits in Baidoa.",
      category: "Livelihoods",
      image: womenBusinessImage
    }
  ];

  const successStory = {
    quote: "The sewing machine from CMME changed my life. I now earn $200 monthly to support my family.",
    author: "Fadumo, Kismayo",
    image: successStoryImage
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-primary mb-6">News & Updates</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay informed about our latest activities, achievements, and community impact stories.
            </p>
          </motion.div>

          {/* Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-border rounded-3xl overflow-hidden shadow-[var(--shadow-large)] mb-16"
          >
            <div className="lg:flex">
              <div className="lg:w-1/2">
                <img
                  src={featuredArticle.image}
                  alt="Somali youth receiving vocational certificates"
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  {featuredArticle.date}
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center gap-2"
                >
                  {featuredArticle.cta}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Updates Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Recent Updates</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {updates.map((update, index) => (
                <motion.div
                  key={update.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300"
                >
                  <img
                    src={update.image}
                    alt={`${update.category} activity`}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-cmme-orange" />
                      <span className="text-sm font-medium text-cmme-orange">{update.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="w-4 h-4" />
                      {update.date}
                    </div>
                    <h3 className="text-lg font-semibold text-primary mb-3">{update.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{update.excerpt}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Success Story */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gradient-to-r from-cmme-light-blue to-cmme-light-orange rounded-3xl p-8 lg:p-12"
          >
            <div className="lg:flex items-center gap-12">
              <div className="lg:w-2/3">
                <Quote className="w-12 h-12 text-cmme-orange mb-6" />
                <blockquote className="text-2xl lg:text-3xl font-medium text-primary mb-6 leading-relaxed">
                  "{successStory.quote}"
                </blockquote>
                <cite className="text-lg font-semibold text-cmme-orange">
                  — {successStory.author}
                </cite>
              </div>
              <div className="lg:w-1/3 mt-8 lg:mt-0">
                <img
                  src={successStory.image}
                  alt="Success story - Fadumo working at her sewing machine"
                  className="w-full rounded-2xl shadow-[var(--shadow-large)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
  );
};

export default News;