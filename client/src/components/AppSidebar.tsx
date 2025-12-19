import { useLocation, Link } from 'wouter';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  GraduationCap,
  Settings,
  LogOut,
} from 'lucide-react';

const menuItems = [
  { 
    key: 'dashboard', 
    icon: LayoutDashboard, 
    path: '/dashboard',
    translationKey: 'nav.dashboard' 
  },
  { 
    key: 'cvBuilder', 
    icon: FileText, 
    path: '/cv-builder',
    translationKey: 'nav.cvBuilder' 
  },
  { 
    key: 'interview', 
    icon: MessageSquare, 
    path: '/interview',
    translationKey: 'nav.interview' 
  },
  { 
    key: 'skills', 
    icon: GraduationCap, 
    path: '/skills',
    translationKey: 'nav.skills' 
  },
];

export function AppSidebar() {
  const { t } = useTranslation();
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 text-primary-foreground font-bold text-sm shadow-md group-hover:shadow-lg transition-all">
            1K
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">firsthousand</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.path;
                return (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      data-testid={`nav-${item.key}`}
                    >
                      <Link href={item.path}>
                        <item.icon className="w-4 h-4" />
                        <span>{t(item.translationKey)}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild data-testid="nav-settings">
              <Link href="/settings">
                <Settings className="w-4 h-4" />
                <span>{t('nav.settings')}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
