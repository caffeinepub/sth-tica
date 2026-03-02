import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { CATEGORIES, type Category } from "@/types/shop";
import {
  Loader2,
  LogIn,
  LogOut,
  Settings2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

type Props = {
  selectedCategory: Category;
  onCategoryChange: (cat: Category) => void;
  isAdmin: boolean;
  onAdminClick: () => void;
  onSignOut: () => void;
  userName: string | null;
};

export function Navbar({
  selectedCategory,
  onCategoryChange,
  isAdmin,
  onAdminClick,
  onSignOut,
  userName,
}: Props) {
  const { totalItems, openCart } = useCart();
  const { login, isLoggingIn, identity, isInitializing } =
    useInternetIdentity();

  const isAuthenticated = !!identity;

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <Sparkles className="w-4 h-4 text-primary" strokeWidth={1.5} />
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">
              Æsthética
            </span>
          </div>

          {/* Category filters — hidden on small screens, shown as scroll on md */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto no-scrollbar flex-1 justify-center">
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat}
                type="button"
                data-ocid={`nav.tab.${i + 1}`}
                onClick={() => onCategoryChange(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-body font-medium transition-all duration-200 whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Admin link */}
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                data-ocid="navbar.admin_link"
                onClick={onAdminClick}
                className="hidden sm:flex items-center gap-1.5 rounded-full font-body text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted px-3"
              >
                <Settings2 className="w-4 h-4" strokeWidth={1.75} />
                <span>Admin</span>
              </Button>
            )}

            {/* Auth button */}
            {isInitializing ? (
              <div className="w-8 h-8 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
              </div>
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2">
                {userName && (
                  <span className="hidden sm:block font-body text-sm font-medium text-foreground truncate max-w-[120px]">
                    {userName}
                  </span>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  data-ocid="navbar.signout_button"
                  onClick={onSignOut}
                  className="rounded-full font-body text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted px-3 gap-1.5"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" strokeWidth={1.75} />
                  <span className="hidden sm:block">Sign Out</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                data-ocid="navbar.signin_button"
                onClick={login}
                disabled={isLoggingIn}
                className="rounded-full font-body text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted px-3 gap-1.5"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" strokeWidth={1.75} />
                )}
                <span className="hidden sm:block">
                  {isLoggingIn ? "Signing in…" : "Sign In"}
                </span>
              </Button>
            )}

            {/* Cart button */}
            <Button
              variant="ghost"
              size="icon"
              data-ocid="nav.cart_button"
              onClick={openCart}
              className="relative shrink-0 rounded-full hover:bg-muted"
              aria-label={`Open cart, ${totalItems} items`}
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center px-1"
                >
                  {totalItems}
                </motion.span>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile category scroll */}
        <div className="md:hidden flex gap-1 overflow-x-auto pb-3 no-scrollbar">
          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              type="button"
              data-ocid={`nav.tab.${i + 1}`}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 whitespace-nowrap ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
          {/* Mobile admin */}
          {isAdmin && (
            <button
              type="button"
              data-ocid="navbar.admin_link"
              onClick={onAdminClick}
              className="px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 whitespace-nowrap text-primary bg-primary/10 hover:bg-primary/20 flex items-center gap-1"
            >
              <Settings2 className="w-3 h-3" strokeWidth={2} />
              Admin
            </button>
          )}
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </header>
  );
}
