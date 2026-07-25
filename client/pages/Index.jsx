import { Link } from "react-router-dom";
import { MapPin, Fuel, AlertCircle, Zap, TrendingUp, Navigation } from "lucide-react";
import Header from "../components/Header";

export default function Index() {
  const features = [
    {
      icon: Zap,
      title: "Accurate Range Calculation",
      description:
        "Get precise estimates of your vehicle's total travel distance based on mileage and fuel tank capacity",
    },
    {
      icon: AlertCircle,
      title: "Real-time Fuel Alerts",
      description:
        "Receive automatic notifications when your fuel is running low, helping prevent unexpected breakdowns",
    },
    {
      icon: MapPin,
      title: "Nearby Fuel Stations",
      description:
        "Discover nearby and upcoming fuel stations along your route with integrated map technology",
    },
    {
      icon: Fuel,
      title: "Smart Predictions",
      description:
        "Advanced algorithms analyze your consumption patterns for more accurate future predictions",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/3 to-background/80">
      <Header />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-28">
        <div className="text-center mb-24">
          <h1 className="text-5xl sm:text-7xl font-light text-foreground mb-6 leading-tight tracking-tight">
            Journey with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary/80 via-primary to-primary/60 font-semibold mt-2">
              Confidence
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Experience seamless fuel management with <span className="font-medium text-primary/80">Tripxy</span>. Predict your range, receive smart alerts, and discover nearby stations—all designed for worry-free travels.
          </p>
          <Link to="/predictor" className="btn-primary inline-block text-lg">
            Start Your Journey
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group card-default p-8 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 border border-primary/10 bg-gradient-to-br from-white/60 to-primary/5 hover:from-white/80 hover:to-primary/10 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/30 to-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-primary/40 group-hover:to-primary/15 transition-all">
                    <Icon className="w-6 h-6 text-primary/70 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-br from-white/40 via-primary/5 to-background rounded-3xl border border-primary/15 p-12 md:p-16 mb-24 backdrop-blur-sm">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-foreground mb-3">
              How <span className="font-semibold text-primary/80">Tripxy</span> Works
            </h2>
            <p className="text-muted-foreground font-light">Simple, elegant steps to master your fuel management</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {[
              {
                step: "1",
                title: "Enter Vehicle Data",
                desc: "Tell us your vehicle's fuel efficiency, tank capacity, and current fuel level",
              },
              {
                step: "2",
                title: "Instant Predictions",
                desc: "Get precise range calculations and real-time fuel status analysis",
              },
              {
                step: "3",
                title: "Smart Alerts & Navigation",
                desc: "Receive fuel alerts and discover nearby stations for worry-free trips",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center text-center group">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 text-primary font-semibold flex items-center justify-center text-xl mb-5 group-hover:from-primary/50 group-hover:to-primary/30 transition-all shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-7 -right-5 w-8 h-0.5 bg-gradient-to-r from-primary/40 via-primary/20 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-16 md:py-20 bg-gradient-to-br from-white/50 via-primary/8 to-background rounded-3xl border border-primary/15 backdrop-blur-sm">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4">
            Ready to Travel Smart?
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Join drivers who trust <span className="font-semibold text-primary/80">Tripxy</span> for intelligent range predictions, real-time fuel alerts, and discovering nearby stations with ease.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/predictor" className="btn-primary inline-block">
              Open Predictor
            </Link>
            <p className="text-muted-foreground text-sm font-light">No sign-up required • Always free</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-primary/10 bg-gradient-to-b from-white/30 to-primary/5 backdrop-blur py-12 md:py-16 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="font-semibold text-foreground mb-3">About Tripxy</h4>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">
                Elegant fuel management and range prediction designed for every driver's peace of mind.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Features</h4>
              <ul className="text-muted-foreground text-sm font-light space-y-2">
                <li className="hover:text-primary/70 transition-colors">Range Predictions</li>
                <li className="hover:text-primary/70 transition-colors">Fuel Alerts</li>
                <li className="hover:text-primary/70 transition-colors">Station Finder</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Philosophy</h4>
              <p className="text-muted-foreground text-sm font-light leading-relaxed">
                Thoughtfully designed for smart travelers everywhere
              </p>
            </div>
          </div>
          <div className="border-t border-primary/10 pt-10 text-center">
            <p className="text-muted-foreground text-sm font-light">
              &copy; 2024 <span className="font-semibold text-primary/80">Tripxy</span> • Travel Smarter, Drive Safer
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
