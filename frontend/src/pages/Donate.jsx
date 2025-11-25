import { motion } from "framer-motion";
import { Phone, CreditCard, ArrowRight, CheckCircle, Clock } from "lucide-react";

const Donate = () => {
  const donationMethods = [
    {
      method: "EVC Plus",
      phone: "+252614844488",
      description: "Mobile money transfer via EVC Plus",
      icon: Phone,
      available: true
    },
    {
      method: "Bank Account",
      account: "Account details coming soon...",
      description: "Direct bank transfer",
      icon: CreditCard,
      available: false
    }
  ];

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
          <h1 className="text-5xl font-bold text-primary mb-6">Support Our Mission</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your donation helps us empower marginalized communities across Somalia through sustainable programs and advocacy.
          </p>
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="bg-card border border-border rounded-3xl p-8 text-center shadow-[var(--shadow-medium)]">
            <div className="text-4xl font-bold text-cmme-orange mb-2">500+</div>
            <div className="text-muted-foreground">Families Supported</div>
          </div>
          <div className="bg-card border border-border rounded-3xl p-8 text-center shadow-[var(--shadow-medium)]">
            <div className="text-4xl font-bold text-cmme-orange mb-2">300+</div>
            <div className="text-muted-foreground">Youth Trained</div>
          </div>
          <div className="bg-card border border-border rounded-3xl p-8 text-center shadow-[var(--shadow-medium)]">
            <div className="text-4xl font-bold text-cmme-orange mb-2">6</div>
            <div className="text-muted-foreground">Regional Offices</div>
          </div>
        </motion.div>

        {/* Donation Methods */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Donation Methods</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {donationMethods.map((method, index) => (
              <motion.div
                key={method.method}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                className={`bg-card border border-border rounded-3xl p-8 shadow-[var(--shadow-medium)] ${
                  method.available ? 'hover:shadow-[var(--shadow-large)]' : 'opacity-75'
                } transition-all duration-300`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                    method.available ? 'bg-cmme-light-orange' : 'bg-muted'
                  }`}>
                    <method.icon className={`w-8 h-8 ${
                      method.available ? 'text-cmme-orange' : 'text-muted-foreground'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary">{method.method}</h3>
                    <p className="text-muted-foreground">{method.description}</p>
                  </div>
                </div>

                {method.available ? (
                  <div className="space-y-4">
                    <div className="bg-cmme-light-blue rounded-2xl p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-5 h-5 text-cmme-orange" />
                        <span className="font-semibold text-primary">Phone Number</span>
                      </div>
                      <div className="text-3xl font-bold text-cmme-orange font-mono">
                        {method.phone}
                      </div>
                    </div>
                    
                    <motion.a
                      href={`tel:${method.phone}`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      <span>Call to Donate</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.a>

                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm">Available 24/7</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-muted rounded-2xl p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-muted-foreground" />
                        <span className="font-semibold text-muted-foreground">Coming Soon</span>
                      </div>
                      <div className="text-lg text-muted-foreground">
                        {method.account}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How Your Donation Helps */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-cmme-light-blue to-cmme-light-orange rounded-3xl p-8 lg:p-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">How Your Donation Helps</h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-cmme-orange mb-3">$25</div>
              <div className="text-primary font-semibold mb-2">Emergency Relief</div>
              <div className="text-sm text-muted-foreground">Provides food packages for one family during crisis</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cmme-orange mb-3">$50</div>
              <div className="text-primary font-semibold mb-2">Skills Training</div>
              <div className="text-sm text-muted-foreground">Funds vocational training for one youth</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-cmme-orange mb-3">$100</div>
              <div className="text-primary font-semibold mb-2">Business Kit</div>
              <div className="text-sm text-muted-foreground">Provides startup equipment for women entrepreneurs</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Donate;