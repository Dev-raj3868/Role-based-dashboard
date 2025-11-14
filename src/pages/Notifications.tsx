import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle, AlertCircle, Info } from "lucide-react";

const mockNotifications = [
  {
    id: 1,
    title: "Welcome to MyApp!",
    message: "Thank you for signing up. Get started by creating your first item.",
    type: "info",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    title: "Item Created",
    message: "Your item 'Project Alpha' has been successfully created.",
    type: "success",
    time: "1 day ago",
    read: false,
  },
  {
    id: 3,
    title: "Profile Updated",
    message: "Your profile information has been updated successfully.",
    type: "success",
    time: "2 days ago",
    read: true,
  },
  {
    id: 4,
    title: "System Maintenance",
    message: "Scheduled maintenance will occur this weekend.",
    type: "warning",
    time: "3 days ago",
    read: true,
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "success":
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case "warning":
      return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    case "info":
    default:
      return <Info className="h-5 w-5 text-blue-500" />;
  }
};

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Notifications</h2>
          <p className="text-muted-foreground">
            Stay updated with your latest activities
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <Bell className="h-3 w-3" />
          {mockNotifications.filter(n => !n.read).length} new
        </Badge>
      </div>

      <div className="space-y-4">
        {mockNotifications.map((notification) => (
          <Card 
            key={notification.id} 
            className={notification.read ? "opacity-60" : ""}
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <CardHeader>
              <div className="flex items-start gap-4">
                {getIcon(notification.type)}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{notification.title}</CardTitle>
                    {!notification.read && (
                      <Badge variant="default" className="text-xs">New</Badge>
                    )}
                  </div>
                  <CardDescription className="text-sm">
                    {notification.message}
                  </CardDescription>
                  <p className="text-xs text-muted-foreground pt-1">
                    {notification.time}
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
