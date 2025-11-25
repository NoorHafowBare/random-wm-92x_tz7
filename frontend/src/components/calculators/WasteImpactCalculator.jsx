import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Recycle, TreePine, Zap, Car, Home } from "lucide-react";

const WasteImpactCalculator = () => {
  const [wasteData, setWasteData] = useState({
    plastic: 0,
    paper: 0,
    organic: 0,
    metal: 0,
    glass: 0
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Impact factors (simplified for demo)
  const impactFactors = {
    plastic: { co2: 2.1, water: 15, energy: 3.2, trees: 0.02 },
    paper: { co2: 1.3, water: 8, energy: 2.1, trees: 0.05 },
    organic: { co2: 0.5, water: 2, energy: 0.8, trees: 0.01 },
    metal: { co2: 3.5, water: 25, energy: 5.2, trees: 0.03 },
    glass: { co2: 0.8, water: 3, energy: 1.5, trees: 0.015 }
  };

  const wasteTypes = [
    { key: 'plastic', name: 'Plastic', icon: Recycle, color: 'bg-blue-500', unit: 'kg' },
    { key: 'paper', name: 'Paper', icon: TreePine, color: 'bg-brown-500', unit: 'kg' },
    { key: 'organic', name: 'Organic', icon: Leaf, color: 'bg-green-500', unit: 'kg' },
    { key: 'metal', name: 'Metal', icon: Zap, color: 'bg-gray-500', unit: 'kg' },
    { key: 'glass', name: 'Glass', icon: Home, color: 'bg-cyan-500', unit: 'kg' }
  ];

  const calculateImpact = () => {
    let totalCO2 = 0;
    let totalWater = 0;
    let totalEnergy = 0;
    let totalTrees = 0;

    Object.entries(wasteData).forEach(([type, amount]) => {
      if (amount > 0) {
        totalCO2 += amount * impactFactors[type].co2;
        totalWater += amount * impactFactors[type].water;
        totalEnergy += amount * impactFactors[type].energy;
        totalTrees += amount * impactFactors[type].trees;
      }
    });

    const newResults = {
      co2Saved: totalCO2,
      waterSaved: totalWater,
      energySaved: totalEnergy,
      treesEquivalent: totalTrees,
      carMilesSaved: totalCO2 * 2.4, // Approximate conversion
      homesPowered: totalEnergy / 10 // Approximate conversion
    };

    setResults(newResults);
    setShowResults(true);
  };

  const resetCalculator = () => {
    setWasteData({
      plastic: 0,
      paper: 0,
      organic: 0,
      metal: 0,
      glass: 0
    });
    setShowResults(false);
    setResults(null);
  };

  const ImpactCard = ({ icon: Icon, value, unit, label, color, delay }) => (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
        className="space-y-2"
      >
        <motion.div
          className="text-2xl font-bold text-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.5 }}
        >
          {typeof value === 'number' ? value.toFixed(1) : value}
          <span className="text-sm font-medium text-muted-foreground ml-1">{unit}</span>
        </motion.div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">
          Waste Impact Calculator
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover the environmental impact of your waste management choices
        </p>
      </motion.div>

      {/* Calculator Input */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="bg-white rounded-3xl p-8 shadow-xl mb-8"
      >
        <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
          Enter Your Monthly Waste (kg)
        </h3>
        
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {wasteTypes.map((type, index) => (
            <motion.div
              key={type.key}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className={`w-16 h-16 ${type.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <type.icon className="w-8 h-8 text-white" />
              </div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {type.name}
              </label>
              <input
                type="number"
                min="0"
                max="1000"
                value={wasteData[type.key]}
                onChange={(e) => setWasteData(prev => ({
                  ...prev,
                  [type.key]: parseFloat(e.target.value) || 0
                }))}
                className="w-full px-3 py-2 border border-muted rounded-lg text-center focus:ring-2 focus:ring-recycle-green focus:border-transparent"
                placeholder="0"
              />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center space-x-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={calculateImpact}
            className="bg-recycle-green text-white px-8 py-3 rounded-full font-semibold hover:bg-recycle-dark-green transition-colors duration-300 shadow-lg"
          >
            Calculate Impact
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetCalculator}
            className="border-2 border-recycle-green text-recycle-green px-8 py-3 rounded-full font-semibold hover:bg-recycle-green hover:text-white transition-all duration-300"
          >
            Reset
          </motion.button>
        </div>
      </motion.div>

      {/* Results Display */}
      <AnimatePresence>
        {showResults && results && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Environmental Impact */}
            <div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-foreground mb-6 text-center"
              >
                Your Environmental Impact
              </motion.h3>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <ImpactCard
                  icon={Leaf}
                  value={results.co2Saved}
                  unit="kg CO₂"
                  label="Carbon Footprint Reduced"
                  color="bg-green-500"
                  delay={0.1}
                />
                <ImpactCard
                  icon={TreePine}
                  value={results.treesEquivalent}
                  unit="trees"
                  label="Trees Saved Equivalent"
                  color="bg-emerald-500"
                  delay={0.2}
                />
                <ImpactCard
                  icon={Zap}
                  value={results.energySaved}
                  unit="kWh"
                  label="Energy Saved"
                  color="bg-yellow-500"
                  delay={0.3}
                />
                <ImpactCard
                  icon={Home}
                  value={results.waterSaved}
                  unit="liters"
                  label="Water Saved"
                  color="bg-blue-500"
                  delay={0.4}
                />
              </div>
            </div>

            {/* Comparison Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-recycle-light-green/20 to-recycle-light-green/10 rounded-3xl p-8"
            >
              <h4 className="text-2xl font-bold text-foreground mb-6 text-center">
                Put It in Perspective
              </h4>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                    className="w-16 h-16 bg-recycle-green rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Car className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="text-3xl font-bold text-recycle-green">
                    {results.carMilesSaved.toFixed(0)}
                  </div>
                  <div className="text-muted-foreground">
                    Miles of car driving avoided
                  </div>
                </div>
                
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, type: "spring" }}
                    className="w-16 h-16 bg-recycle-green rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Home className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="text-3xl font-bold text-recycle-green">
                    {results.homesPowered.toFixed(1)}
                  </div>
                  <div className="text-muted-foreground">
                    Days of average home power
                  </div>
                </div>
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-8 p-4 bg-white/50 rounded-2xl text-center"
              >
                <p className="text-muted-foreground">
                  🌟 <strong>Great job!</strong> Your conscious waste management choices make a real difference for our planet.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WasteImpactCalculator;
