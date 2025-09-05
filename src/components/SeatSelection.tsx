import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Users, MapPin } from "lucide-react";

interface Seat {
  id: string;
  number: string;
  isBooked: boolean;
  isSelected: boolean;
  type: "window" | "aisle" | "middle";
  price: number;
}

const generateSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const bookedSeats = ["A1", "A3", "B2", "C1", "D4", "E2", "F3"];
  
  for (let row = 1; row <= 10; row++) {
    const rowLetter = String.fromCharCode(64 + Math.ceil(row / 2));
    for (let col = 1; col <= 4; col++) {
      const seatNumber = `${rowLetter}${col}`;
      const type = col === 1 || col === 4 ? "window" : col === 2 || col === 3 ? "aisle" : "middle";
      
      seats.push({
        id: `${row}-${col}`,
        number: seatNumber,
        isBooked: bookedSeats.includes(seatNumber),
        isSelected: false,
        type,
        price: type === "window" ? 1200 : 1150
      });
    }
  }
  
  return seats;
};

interface SeatSelectionProps {
  onBack: () => void;
  onProceed: (selectedSeats: Seat[]) => void;
}

const SeatSelection = ({ onBack, onProceed }: SeatSelectionProps) => {
  const [seats, setSeats] = useState<Seat[]>(generateSeats());

  const toggleSeat = (seatId: string) => {
    setSeats(prev => prev.map(seat => 
      seat.id === seatId && !seat.isBooked
        ? { ...seat, isSelected: !seat.isSelected }
        : seat
    ));
  };

  const selectedSeats = seats.filter(seat => seat.isSelected);
  const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const getSeatColor = (seat: Seat) => {
    if (seat.isBooked) return "bg-destructive";
    if (seat.isSelected) return "bg-warning";
    return "bg-success hover:bg-success/80";
  };

  const getSeatIcon = (seat: Seat) => {
    if (seat.isBooked) return "✕";
    if (seat.isSelected) return "✓";
    return seat.number;
  };

  return (
    <section className="py-8 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Select Your Seats</h2>
            <p className="text-muted-foreground">Express Travels • AC Sleeper</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Seat Layout
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Legend */}
                <div className="flex flex-wrap gap-4 mb-6 p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-success rounded flex items-center justify-center text-success-foreground text-xs">
                      A1
                    </div>
                    <span className="text-sm">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-warning rounded flex items-center justify-center text-warning-foreground text-xs">
                      ✓
                    </div>
                    <span className="text-sm">Selected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-destructive rounded flex items-center justify-center text-destructive-foreground text-xs">
                      ✕
                    </div>
                    <span className="text-sm">Booked</span>
                  </div>
                </div>

                {/* Bus Layout */}
                <div className="bg-gradient-card rounded-xl p-6">
                  {/* Driver Area */}
                  <div className="text-center mb-4">
                    <div className="w-16 h-8 bg-muted rounded-lg mx-auto flex items-center justify-center">
                      <span className="text-sm font-medium">Driver</span>
                    </div>
                  </div>

                  {/* Seats Grid */}
                  <div className="grid grid-cols-5 gap-2 max-w-md mx-auto">
                    {Array.from({ length: 10 }).map((_, rowIndex) => (
                      <div key={rowIndex} className="contents">
                        {/* Left Side - 2 seats */}
                        {seats.slice(rowIndex * 4, rowIndex * 4 + 2).map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => toggleSeat(seat.id)}
                            disabled={seat.isBooked}
                            className={`w-10 h-10 rounded text-xs font-medium transition-colors ${getSeatColor(seat)} ${
                              seat.isBooked ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                            }`}
                          >
                            {getSeatIcon(seat)}
                          </button>
                        ))}

                        {/* Aisle */}
                        <div className="w-6"></div>

                        {/* Right Side - 2 seats */}
                        {seats.slice(rowIndex * 4 + 2, rowIndex * 4 + 4).map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => toggleSeat(seat.id)}
                            disabled={seat.isBooked}
                            className={`w-10 h-10 rounded text-xs font-medium transition-colors ${getSeatColor(seat)} ${
                              seat.isBooked ? "cursor-not-allowed opacity-60" : "cursor-pointer"
                            }`}
                          >
                            {getSeatIcon(seat)}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="shadow-medium sticky top-4">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Trip Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Mumbai → Pune</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Tomorrow, Dec 6 • 22:30 - 06:00+1
                  </div>
                </div>

                {/* Selected Seats */}
                <div>
                  <h4 className="font-medium mb-2">Selected Seats ({selectedSeats.length})</h4>
                  {selectedSeats.length > 0 ? (
                    <div className="space-y-2">
                      {selectedSeats.map((seat) => (
                        <div key={seat.id} className="flex justify-between items-center text-sm">
                          <span>Seat {seat.number}</span>
                          <span className="font-medium">₹{seat.price}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No seats selected</p>
                  )}
                </div>

                {/* Total */}
                {selectedSeats.length > 0 && (
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total Amount</span>
                      <span className="text-primary text-lg">₹{totalAmount}</span>
                    </div>
                  </div>
                )}

                {/* Proceed Button */}
                <Button
                  className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                  disabled={selectedSeats.length === 0}
                  onClick={() => onProceed(selectedSeats)}
                >
                  {selectedSeats.length > 0 ? "Proceed to Payment" : "Select Seats First"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeatSelection;