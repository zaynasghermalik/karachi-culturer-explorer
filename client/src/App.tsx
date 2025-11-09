import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import Discover from "@/pages/Discover";
import MapPage from "@/pages/MapPage";
import PlaceDetail from "@/pages/PlaceDetail";
import Bookmarks from "@/pages/Bookmarks";
import SearchPage from "@/pages/SearchPage";
import Settings from "@/pages/Settings";
import Offline from "@/pages/Offline";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <main className="pt-14">
        <Switch>
          <Route path="/" component={Discover} />
          <Route path="/map" component={MapPage} />
          <Route path="/place/:id" component={PlaceDetail} />
          <Route path="/bookmarks" component={Bookmarks} />
          <Route path="/search" component={SearchPage} />
          <Route path="/settings" component={Settings} />
          <Route path="/offline" component={Offline} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <I18nProvider>
          <Router />
          <Toaster />
        </I18nProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
