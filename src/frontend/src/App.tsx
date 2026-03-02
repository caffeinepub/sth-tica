import { AdminPanel } from "@/components/shop/AdminPanel";
import { CartSidebar } from "@/components/shop/CartSidebar";
import { HeroSection } from "@/components/shop/HeroSection";
import { Navbar } from "@/components/shop/Navbar";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ProductModal } from "@/components/shop/ProductModal";
import { ProfileSetupModal } from "@/components/shop/ProfileSetupModal";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/CartContext";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useCallerProfile, useIsAdmin, useProducts } from "@/hooks/useQueries";
import type { Category, Product } from "@/types/shop";
import { useQueryClient } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [profileName, setProfileName] = useState<string | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const { identity, clear: clearIdentity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;

  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: isAdmin = false } = useIsAdmin();
  const { data: callerProfile, isLoading: profileLoading } = useCallerProfile();

  // After login, check if profile exists — if not, show setup modal
  useEffect(() => {
    if (!isAuthenticated) {
      setShowProfileSetup(false);
      setProfileName(null);
      return;
    }
    if (profileLoading) return;
    if (callerProfile === null) {
      // No profile yet — show setup
      setShowProfileSetup(true);
    } else if (callerProfile) {
      setProfileName(callerProfile.name);
      setShowProfileSetup(false);
    }
  }, [isAuthenticated, callerProfile, profileLoading]);

  // Clear identity and query cache on sign out
  function handleSignOut() {
    clearIdentity();
    queryClient.clear();
  }

  function handleProfileComplete(name: string) {
    setProfileName(name);
    setShowProfileSetup(false);
  }

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  function scrollToProducts() {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          isAdmin={isAdmin}
          onAdminClick={() => setAdminOpen(true)}
          onSignOut={handleSignOut}
          userName={profileName}
        />

        <main>
          <HeroSection onShopNow={scrollToProducts} />

          <div ref={productsRef}>
            <ProductGrid
              products={filteredProducts}
              isLoading={productsLoading}
              onViewDetail={setSelectedProduct}
            />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border mt-8 py-12 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-semibold text-foreground">
                Æsthética
              </span>
              <span className="font-body text-sm text-muted-foreground">
                — Objects that matter
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground flex items-center gap-1.5">
              © {new Date().getFullYear()}. Built with{" "}
              <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>

      <CartSidebar />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />

      <ProfileSetupModal
        open={showProfileSetup}
        onComplete={handleProfileComplete}
      />

      <Toaster position="bottom-right" richColors />
    </CartProvider>
  );
}
