import { useTranslation } from 'react-i18next';
import { AppSidebar } from '@/components/AppSidebar';
import { TopNavbar } from '@/components/TopNavbar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle, Info, AlertCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    title: 'Welcome to firsthousand!',
    message: 'Start your journey to financial independence today.',
    type: 'success',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    title: 'Complete your CV',
    message: 'Add your work experience to improve your profile.',
    type: 'info',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    title: 'Interview Practice Available',
    message: 'Try our AI-powered interview simulator.',
    type: 'info',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    title: 'Skill Assessment Ready',
    message: 'Take your skill assessment to track your progress.',
    type: 'warning',
    time: '2 days ago',
    read: true,
  },
];

export default function Notifications() {
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <TopNavbar />
          <main className="flex-1 p-6 bg-background overflow-y-auto">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                    <Bell className="w-8 h-8" />
                    Notifications
                  </h1>
                  <p className="text-muted-foreground mt-2">
                    Stay updated with your progress and activities
                  </p>
                </div>
                {unreadCount > 0 && (
                  <Badge variant="default" className="h-6">
                    {unreadCount} New
                  </Badge>
                )}
              </div>

              {unreadCount > 0 && (
                <div className="flex justify-end">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={markAllAsRead}
                    className="gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Mark All as Read
                  </Button>
                </div>
              )}

              {notifications.length === 0 ? (
                <Card>
                  <CardContent className="py-12">
                    <div className="text-center">
                      <Bell className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No notifications</h3>
                      <p className="text-muted-foreground">
                        You're all caught up! Check back later for updates.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <Card 
                      key={notification.id}
                      className={`transition-all hover:shadow-md ${
                        !notification.read ? 'border-primary/50 bg-accent/5' : ''
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="mt-1">{getIcon(notification.type)}</div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold">
                                {notification.title}
                                {!notification.read && (
                                  <span className="ml-2 inline-block w-2 h-2 bg-primary rounded-full"></span>
                                )}
                              </h3>
                              <span className="text-xs text-muted-foreground">
                                {notification.time}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 pt-2">
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                  className="h-8 text-xs"
                                >
                                  Mark as read
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteNotification(notification.id)}
                                className="h-8 text-xs text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
