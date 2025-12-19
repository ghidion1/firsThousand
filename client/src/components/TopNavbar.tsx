import { SidebarTrigger } from '@/components/ui/sidebar';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { User, Settings, LogOut, LogIn, Sparkles, Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/badge';
import { useLocation } from 'wouter';

export function TopNavbar() {
  const { t } = useTranslation();
  const { user, login, logout, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  if (isLoading) {
    return (
      <header className="flex items-center justify-between gap-4 h-16 px-6 border-b bg-gradient-to-r from-background via-background to-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-4">
          <SidebarTrigger data-testid="button-sidebar-toggle" />
          <div className="h-6 w-32 bg-muted rounded animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-muted rounded-full animate-pulse" />
        </div>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between gap-4 h-16 px-6 border-b bg-gradient-to-r from-background via-background to-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" className="hover:bg-accent/50 transition-colors" />
        
        {/* Logo/Brand Section */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 shadow-lg">
            <span className="text-primary-foreground font-bold text-sm">1K</span>
          </div>
          <div className="hidden md:flex flex-col">
            <span className="font-bold text-xl leading-none bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              firsthousand
            </span>
            <span className="text-[10px] text-muted-foreground leading-none mt-0.5 font-medium">
              Career Builder
            </span>
          </div>
        </div>
      </div>

      {/* Center Section - Optional Navigation */}
      {user && (
        <div className="hidden lg:flex items-center gap-2">
          <Badge variant="secondary" className="gap-1.5 px-3 py-1 hover:bg-secondary/80 transition-colors cursor-pointer">
            <Sparkles className="w-3 h-3" />
            <span className="text-xs font-medium">Pro Tips Available</span>
          </Badge>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Notifications Bell */}
        {user && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover:bg-accent/50 transition-colors"
            data-testid="button-notifications"
            onClick={() => setLocation('/notifications')}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
          </Button>
        )}

        <LanguageSwitcher />
        <ThemeToggle />

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="ml-2 gap-2 hover:bg-accent/50 transition-all duration-200 group" 
                data-testid="button-user-menu"
              >
                <Avatar className="h-8 w-8 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-xs font-semibold bg-gradient-to-br from-primary/20 to-primary/10 text-primary">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:block font-medium text-sm">{user.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2">
              <div className="flex items-center gap-3 px-2 py-3 mb-2 rounded-lg bg-accent/50">
                <Avatar className="h-10 w-10 ring-2 ring-primary/20">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-sm font-semibold bg-gradient-to-br from-primary/20 to-primary/10 text-primary">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.email}</span>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="gap-2 cursor-pointer hover:bg-accent" 
                data-testid="menu-item-profile"
                onClick={() => setLocation('/dashboard')}
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="gap-2 cursor-pointer hover:bg-accent" 
                data-testid="menu-item-settings"
                onClick={() => setLocation('/settings')}
              >
                <Settings className="w-4 h-4" />
                <span>{t('nav.settings')}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2 text-destructive cursor-pointer hover:bg-destructive/10"
                data-testid="menu-item-logout"
                onClick={logout}
              >
                <LogOut className="w-4 h-4" />
                <span>{t('nav.logout')}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            variant="default"
            size="default"
            onClick={login}
            className="ml-2 gap-2 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-md hover:shadow-lg transition-all duration-200"
            data-testid="button-login"
          >
            <LogIn className="w-4 h-4" />
            <span className="font-medium">Login</span>
          </Button>
        )}
      </div>
    </header>
  );
}
