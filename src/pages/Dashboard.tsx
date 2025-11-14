import { useEffect, useState } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { ItemsTable } from "@/components/ItemsTable";
import { CreateItemDialog } from "@/components/CreateItemDialog";
import { User } from "@supabase/supabase-js";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Profile from "./Profile";
import Settings from "./Settings";
import Notifications from "./Notifications";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [userRole, setUserRole] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/login");
        return;
      }

      setUser(user);

      // Fetch profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setProfile(profileData);

      // Fetch user role
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .single();

      setUserRole(roleData?.role || "");
    } catch (error: any) {
      toast.error("Failed to load user data");
    } finally {
      setLoading(false);
    }
  };

  const handleItemCreated = () => {
    setRefreshTrigger(prev => prev + 1);
    setCreateDialogOpen(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const isAdmin = userRole === "admin";
  const roleColor = isAdmin ? "hsl(var(--admin-accent))" : "hsl(var(--user-accent))";

  const DashboardHome = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Welcome, {profile?.full_name || "User"}
          </h2>
          <Badge 
            style={{ 
              backgroundColor: roleColor,
              color: "white"
            }}
          >
            {userRole.toUpperCase()}
          </Badge>
        </div>
      </div>

      <Card style={{ boxShadow: "var(--shadow-card)" }}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                {isAdmin ? "All Items (Admin View)" : "My Items"}
              </CardTitle>
              <CardDescription>
                {isAdmin 
                  ? "Manage all items across the system" 
                  : "Create and manage your personal items"}
              </CardDescription>
            </div>
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Item
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ItemsTable 
            userId={user?.id || ""} 
            isAdmin={isAdmin}
            refreshTrigger={refreshTrigger}
          />
        </CardContent>
      </Card>
    </div>
  );

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="border-b bg-card sticky top-0 z-10" style={{ boxShadow: "var(--shadow-card)" }}>
            <div className="flex items-center gap-2 px-4 py-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-foreground">MyApp Dashboard</h1>
            </div>
          </header>

          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notifications" element={<Notifications />} />
            </Routes>
          </main>
        </div>

        <CreateItemDialog 
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
          onItemCreated={handleItemCreated}
          userId={user?.id || ""}
        />
      </div>
    </SidebarProvider>
  );
}
