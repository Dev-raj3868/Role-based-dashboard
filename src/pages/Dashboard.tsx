import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LogOut, Plus } from "lucide-react";
import { toast } from "sonner";
import { ItemsTable } from "@/components/ItemsTable";
import { CreateItemDialog } from "@/components/CreateItemDialog";
import { User } from "@supabase/supabase-js";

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

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error: any) {
      toast.error("Failed to logout");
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

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">
                Welcome, {profile?.full_name || "User"}
              </h1>
              <Badge 
                style={{ 
                  backgroundColor: roleColor,
                  color: "white"
                }}
              >
                {userRole.toUpperCase()}
              </Badge>
            </div>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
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
      </main>

      <CreateItemDialog 
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onItemCreated={handleItemCreated}
        userId={user?.id || ""}
      />
    </div>
  );
}
