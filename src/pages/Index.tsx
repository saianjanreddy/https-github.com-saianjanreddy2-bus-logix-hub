import { useState } from "react";
import Hero from "@/components/Hero";
import BusResults from "@/components/BusResults";
import SeatSelection from "@/components/SeatSelection";

type ViewState = "hero" | "results" | "seats";

interface Seat {
  id: string;
  number: string;
  isBooked: boolean;
  isSelected: boolean;
  type: "window" | "aisle" | "middle";
  price: number;
}

const Index = () => {
  const [currentView, setCurrentView] = useState<ViewState>("hero");
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);

  const handleSearchBuses = () => {
    setCurrentView("results");
  };

  const handleBusSelect = (busId: string) => {
    setSelectedBusId(busId);
    setCurrentView("seats");
  };

  const handleBackToResults = () => {
    setCurrentView("results");
  };

  const handleBackToHero = () => {
    setCurrentView("hero");
  };

  const handleProceedToPayment = (selectedSeats: Seat[]) => {
    console.log("Proceeding to payment with seats:", selectedSeats);
    // TODO: Implement payment flow
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "hero":
        return <Hero onSearch={handleSearchBuses} />;
      case "results":
        return <BusResults onSelectBus={handleBusSelect} />;
      case "seats":
        return (
          <SeatSelection 
            onBack={handleBackToResults} 
            onProceed={handleProceedToPayment}
          />
        );
      default:
        return <Hero onSearch={handleSearchBuses} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      {currentView !== "hero" && (
        <nav className="bg-card shadow-soft border-b">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <button 
                onClick={handleBackToHero}
                className="text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
              >
                Busease
              </button>
              <div className="text-sm text-muted-foreground">
                {currentView === "results" ? "Search Results" : "Seat Selection"}
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      {renderCurrentView()}
      
      {/* Demo Navigation (Remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 right-4 bg-card shadow-strong rounded-lg p-4 space-x-2">
          <button 
            onClick={() => setCurrentView("hero")}
            className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded"
          >
            Hero
          </button>
          <button 
            onClick={() => setCurrentView("results")}
            className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded"
          >
            Results
          </button>
          <button 
            onClick={() => setCurrentView("seats")}
            className="px-3 py-1 text-sm bg-accent text-accent-foreground rounded"
          >
            Seats
          </button>
        </div>
      )}
    </div>
  );
};

export default Index;
