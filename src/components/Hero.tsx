import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "lucide-react";
import heroImage from "@/assets/hero-bus.jpg";
import { useState } from "react";

interface HeroProps {
  onSearch: () => void;
}

const Hero = ({ onSearch }: HeroProps) => {
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    date: ""
  });

  const handleSearch = () => {
    console.log("Search initiated:", searchData);
    onSearch();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-tight">
            Busease
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Smart Bus Travel - Live Tracking, Easy Booking, Real-Time Seats
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-sm rounded-2xl shadow-strong p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                From
              </label>
              <Input
                placeholder="Enter departure city"
                value={searchData.from}
                onChange={(e) => setSearchData({ ...searchData, from: e.target.value })}
                className="h-12 text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                To
              </label>
              <Input
                placeholder="Enter destination city"
                value={searchData.to}
                onChange={(e) => setSearchData({ ...searchData, to: e.target.value })}
                className="h-12 text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">
                Journey Date
              </label>
              <div className="relative">
                <Input
                  type="date"
                  value={searchData.date}
                  onChange={(e) => setSearchData({ ...searchData, date: e.target.value })}
                  className="h-12 text-lg pr-10"
                />
                <Calendar className="absolute right-3 top-3 h-6 w-6 text-muted-foreground" />
              </div>
            </div>

            <Button 
              onClick={handleSearch}
              size="lg" 
              className="h-12 text-lg font-semibold bg-gradient-primary hover:opacity-90 transition-opacity shadow-medium"
            >
              Search Buses
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
          <div className="text-center text-primary-foreground">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚌</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Live Bus Tracking</h3>
            <p className="text-primary-foreground/80">Track your bus in real-time and know exactly when it arrives</p>
          </div>

          <div className="text-center text-primary-foreground">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💺</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Seat Selection</h3>
            <p className="text-primary-foreground/80">Choose your preferred seat with live availability updates</p>
          </div>

          <div className="text-center text-primary-foreground">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💳</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-primary-foreground/80">Book instantly with multiple payment options and e-tickets</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;