import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Clock, MapPin, GraduationCap, Mail, Send, HandHeart } from "lucide-react";

const Volunteer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    availability: "",
    experience: "",
    motivation: ""
  });

  const volunteerOpportunities = [
    {
      icon: GraduationCap,
      title: "Education Support",
      description: "Help teach literacy, numeracy, and life skills to children and adults",
      timeCommitment: "10-20 hours/week",
      location: "Field locations or remote",
      requirements: ["Teaching experience preferred", "Fluency in Somali/English", "Patience with learners"],
      color: "cmme-blue"
    },
    {
      icon: Heart,
      title: "Community Health",
      description: "Support health education and basic healthcare service delivery",
      timeCommitment: "15-25 hours/week",
      location: "Health centers and communities",
      requirements: ["Health background preferred", "Community engagement skills", "Cultural sensitivity"],
      color: "green-600"
    },
    {
      icon: Users,
      title: "Program Management",
      description: "Assist with project coordination, monitoring, and evaluation",
      timeCommitment: "20-30 hours/week",
      location: "Office-based or field",
      requirements: ["Project management skills", "Data analysis ability", "Computer literacy"],
      color: "cmme-orange"
    },
    {
      icon: HandHeart,
      title: "Community Outreach",
      description: "Engage with communities to identify needs and build relationships",
      timeCommitment: "12-18 hours/week",
      location: "Various communities",
      requirements: ["Strong communication skills", "Cultural understanding", "Advocacy experience"],
      color: "purple-600"
    }
  ];

  const volunteerBenefits = [
    "Professional development and skill building",
    "Certificate of completion and references",
    "Networking with development professionals",
    "Transportation and meal allowances",
    "Training and capacity building opportunities",
    "Making a real difference in communities"
  ];

  const currentVolunteers = [
    { name: "Amina Hassan", role: "Education Coordinator", duration: "2 years", impact: "Trained 50+ teachers" },
    { name: "Mohamed Ali", role: "Health Promoter", duration: "1.5 years", impact: "Reached 2,000+ people" },
    { name: "Fatima Omar", role: "Community Mobilizer", duration: "3 years", impact: "Established 15 groups" },
    { name: "Ahmed Said", role: "Program Assistant", duration: "1 year", impact: "Supported 5 projects" }
  ];

  const handleInputChange = (e<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Volunteer application submitted:", formData);
    alert("Thank you for your interest! We'll review your application and contact you soon.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-cmme-blue/10 to-cmme-orange/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-primary mb-6">
              Volunteer With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join our dedicated team of volunteers and make a lasting impact in the lives 
              of marginalized communities across Somalia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-primary mb-6">Why Volunteer with CMME?</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Volunteering with CMME offers you the opportunity to contribute your skills 
                and passion to meaningful work that transforms communities and lives.
              </p>
              <div className="space-y-4">
                {volunteerBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-cmme-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-cmme-light-blue to-cmme-light-orange p-8 rounded-xl"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-10 h-10 text-cmme-orange" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">Join Our Mission</h3>
                <p className="text-muted-foreground mb-6">
                  "Volunteering with CMME has been the most rewarding experience of my life. 
                  Every day brings new opportunities to make a difference."
                </p>
                <cite className="text-sm font-medium text-cmme-blue">- Amina Hassan, Volunteer Coordinator</cite>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Volunteer Opportunities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find the perfect way to contribute your skills and passion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {volunteerOpportunities.map((opportunity, index) => (
              <motion.div
                key={opportunity.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-8 rounded-xl shadow-[var(--shadow-medium)] border border-border"
              >
                <div className={`w-16 h-16 bg-${opportunity.color} rounded-xl flex items-center justify-center mb-6`}>
                  <opportunity.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{opportunity.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {opportunity.description}
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-cmme-blue" />
                    <span className="text-sm font-medium text-primary">{opportunity.timeCommitment}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-cmme-blue" />
                    <span className="text-sm font-medium text-primary">{opportunity.location}</span>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h4 className="font-semibold text-primary mb-3">Requirements:</h4>
                  <ul className="space-y-2">
                    {opportunity.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-2 h-2 bg-cmme-orange rounded-full mr-3"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Volunteers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Meet Our Volunteers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dedicated individuals making a difference every day
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentVolunteers.map((volunteer, index) => (
              <motion.div
                key={volunteer.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl shadow-[var(--shadow-medium)] border border-border text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-cmme-blue to-cmme-orange rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{volunteer.name}</h3>
                <div className="text-sm text-cmme-blue font-medium mb-2">{volunteer.role}</div>
                <div className="text-xs text-muted-foreground mb-3">{volunteer.duration} of service</div>
                <div className="bg-cmme-light-blue p-2 rounded-lg">
                  <span className="text-xs font-medium text-cmme-blue">{volunteer.impact}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-primary mb-4">Apply to Volunteer</h2>
            <p className="text-lg text-muted-foreground">
              Ready to make a difference? Fill out our volunteer application form
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card p-8 rounded-xl shadow-[var(--shadow-medium)] border border-border"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-primary mb-2">
                    Current Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="availability" className="block text-sm font-medium text-primary mb-2">
                  Availability *
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  required
                >
                  <option value="">Select your availability</option>
                  <option value="part-time">Part-time (10-20 hours/week)</option>
                  <option value="full-time">Full-time (30-40 hours/week)</option>
                  <option value="weekend">Weekends only</option>
                  <option value="flexible">Flexible schedule</option>
                </select>
              </div>

              <div>
                <label htmlFor="skills" className="block text-sm font-medium text-primary mb-2">
                  Skills & Qualifications *
                </label>
                <textarea
                  id="skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  placeholder="Describe your relevant skills, education, and experience..."
                  required
                ></textarea>
              </div>

              <div>
                <label htmlFor="motivation" className="block text-sm font-medium text-primary mb-2">
                  Why do you want to volunteer with CMME? *
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-cmme-blue focus:border-cmme-blue transition-colors"
                  placeholder="Tell us about your motivation and what you hope to achieve..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-cmme-blue text-white py-4 px-6 rounded-lg font-semibold hover:bg-cmme-blue/90 transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Submit Application
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gradient-to-r from-cmme-blue to-cmme-orange">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">
              Ready to Start Your Volunteer Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Questions about volunteering? Contact our volunteer coordinator
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <div className="flex items-center gap-3 text-white">
                <Mail className="w-5 h-5" />
                <span>volunteer@cmme.org</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <Users className="w-5 h-5" />
                <span>Volunteer Coordinator</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;