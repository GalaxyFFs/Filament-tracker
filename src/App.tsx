import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import AddFilament from "./pages/AddFilament";
import History from "./pages/History";
import LogPrint from "./pages/LogPrint";
import Settings from "./pages/Settings";

export type Page =
  | "dashboard"
  | "inventory"
  | "add-filament"
  | "history"
  | "log-print"
  | "settings";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  const renderAddFilamentKey = useState(0)[0];

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "inventory":
        return <Inventory onNavigate={setCurrentPage} />;
      case "add-filament":
        return <AddFilament onNavigate={setCurrentPage} />;
      case "history":
        return <History onNavigate={setCurrentPage} />;
      case "log-print":
        return <LogPrint onNavigate={setCurrentPage} />;
      case "settings":
        return <Settings onNavigate={setCurrentPage} />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-bg text-text-primary font-sans overflow-hidden">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 pt-[calc(0.75rem+env(safe-area-inset-top))] pb-[calc(4rem+env(safe-area-inset-bottom))] md:p-8 md:pt-8 md:pb-8">
          {renderPage()}
        </div>

        <div className="hidden md:flex h-10 shrink-0 items-center justify-between px-6 border-t border-surface-divider bg-surface">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4FB536]" />
            <span className="text-xs font-medium text-text-secondary">
              Filament Tracker
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-text-secondary">GalaxyFFs</span>
            <span className="text-xs text-text-secondary">© 2026</span>
          </div>
        </div>
      </main>
    </div>
  );
}