import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Users, Zap } from "lucide-react";

interface Bus {
  id: string;
  operator: string;
  busType: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  seatsAvailable: number;
  totalSeats: number;
  rating: number;
  amenities: string[];
}

const mockBuses: Bus[] = [
  {
    id: "1",
    operator: "Express Travels",
    busType: "AC Sleeper",
    departure: "22:30",
    arrival: "06:00+1",
    duration: "7h 30m",
    price: 1200,
    seatsAvailable: 15,
    totalSeats: 40,
    rating: 4.2,
    amenities: ["WiFi", "Charging Point", "Entertainment"]
  },
  {
    id: "2", 
    operator: "Comfort Lines",
    busType: "AC Semi Sleeper",
    departure: "23:15",
    arrival: "07:30+1",
    duration: "8h 15m",
    price: 950,
    seatsAvailable: 8,
    totalSeats: 36,
    rating: 4.0,
    amenities: ["WiFi", "Charging Point"]
  },
  {
    id: "3",
    operator: "Royal Coaches",
    busType: "Non-AC Sleeper",
    departure: "21:00",
    arrival: "05:30+1",
    duration: "8h 30m",
    price: 750,
    seatsAvailable: 22,
    totalSeats: 45,
    rating: 3.8,
    amenities: ["Charging Point"]
  }
];

interface BusResultsProps {
  onSelectBus: (busId: string) => void;
}

const BusResults = ({ onSelectBus }: BusResultsProps) => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Available Buses</h2>
          <p className="text-muted-foreground">Mumbai to Pune • Tomorrow, Dec 6, 2024</p>
        </div>

        <div className="space-y-4">
          {mockBuses.map((bus) => (
            <Card key={bus.id} className="shadow-soft hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  {/* Bus Info */}
                  <div className="lg:col-span-3">
                    <h3 className="font-semibold text-lg text-card-foreground">{bus.operator}</h3>
                    <p className="text-sm text-muted-foreground">{bus.busType}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-warning text-sm">★</span>
                      <span className="text-sm font-medium">{bus.rating}</span>
                    </div>
                  </div>

                  {/* Timing */}
                  <div className="lg:col-span-3 text-center lg:text-left">
                    <div className="flex items-center justify-center lg:justify-start gap-4">
                      <div>
                        <div className="text-xl font-bold text-card-foreground">{bus.departure}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Mumbai
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="text-sm text-muted-foreground">{bus.duration}</div>
                        <div className="w-16 h-px bg-border my-1"></div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-card-foreground">{bus.arrival}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Pune
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Seats */}
                  <div className="lg:col-span-2 text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-card-foreground">{bus.seatsAvailable}</span>
                      <span className="text-muted-foreground">seats left</span>
                    </div>
                    <Badge variant={bus.seatsAvailable < 10 ? "destructive" : "secondary"}>
                      {bus.seatsAvailable < 10 ? "Filling Fast" : "Available"}
                    </Badge>
                  </div>

                  {/* Amenities */}
                  <div className="lg:col-span-2">
                    <div className="flex flex-wrap gap-1 justify-center lg:justify-start">
                      {bus.amenities.map((amenity) => (
                        <Badge key={amenity} variant="outline" className="text-xs">
                          {amenity === "WiFi" && <Zap className="h-3 w-3 mr-1" />}
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="lg:col-span-2 text-center">
                    <div className="text-2xl font-bold text-primary mb-2">
                      ₹{bus.price}
                    </div>
                    <Button 
                      onClick={() => onSelectBus(bus.id)}
                      className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                    >
                      Select Seats
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusResults;