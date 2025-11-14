import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Shield, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1 items-center justify-center p-4" style={{ background: "var(--gradient-subtle)" }}>
        <div className="text-center max-w-3xl mx-auto space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Role-Based Dashboard System
            </h1>
            <p className="text-xl text-muted-foreground">
              Secure, efficient, and tailored experiences for every user role
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="p-6 bg-card rounded-lg border" style={{ boxShadow: "var(--shadow-card)" }}>
              <Users className="h-12 w-12 mx-auto mb-4" style={{ color: "hsl(var(--user-accent))" }} />
              <h3 className="font-semibold text-lg mb-2">User Dashboard</h3>
              <p className="text-sm text-muted-foreground">
                Manage your personal items with full CRUD capabilities
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg border" style={{ boxShadow: "var(--shadow-card)" }}>
              <Shield className="h-12 w-12 mx-auto mb-4" style={{ color: "hsl(var(--admin-accent))" }} />
              <h3 className="font-semibold text-lg mb-2">Admin Dashboard</h3>
              <p className="text-sm text-muted-foreground">
                Oversee all system items with advanced management tools
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate("/signup")}
              className="group"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          </div>

          <div className="pt-8 border-t">
            <p className="text-sm text-muted-foreground">
              Features: Role-based authentication • CRUD operations • Search & filter • Pagination
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Index;
