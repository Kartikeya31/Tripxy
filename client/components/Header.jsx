import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-background via-background to-primary/5 backdrop-blur border-b border-primary/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 hover:opacity-85 transition-opacity group"
          >
            {/* New Softer Logo - Map Pin with Route */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl blur-sm group-hover:blur transition-all opacity-0 group-hover:opacity-100" />
              <div className="relative bg-gradient-to-br from-primary/15 to-primary/5 backdrop-blur-sm p-2.5 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-all">

                {/* Custom SVG Logo */}
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                    
                  className="text-primary"
                >
                  {/* Map pin circle */}
                  <circle
                    cx="12"
                    cy="11"
                    r="4"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  {/* Route line */}
                  <path
                    d="M5 5Q12 8 12 11M12 11Q12 14 19 19"      
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.8"
                  />
                </svg>
              </div>
            </div>

            {/* Brand Name */}
            <div className="flex flex-col">
              <span className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
                Tripxy
              </span>
              <span className="text-xs md:text-sm text-muted-foreground font-normal">
                Journey Smart
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden sm:flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground/70 hover:text-foreground font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/predictor"
              className="px-6 py-2 bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/15 text-primary rounded-lg font-medium transition-all border border-primary/20 hover:border-primary/40"
            >
              Predictor
            </Link>
          </nav>

          {/* Mobile Navigation Toggle */}
          <Link
            to="/predictor"
            className="sm:hidden px-4 py-2 bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/15 text-primary text-sm rounded-lg font-medium transition-all border border-primary/20"
          >
            Predictor
          </Link>
        </div>
      </div>
    </header>
  );
}
