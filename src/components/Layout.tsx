import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Rocket, Shield, HelpCircle, FileText } from "lucide-react";
import { useState, useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/", label: "首页", icon: Rocket },
    { href: "/guide", label: "工作原理", icon: FileText },
    { href: "/faq", label: "常见问题", icon: HelpCircle },
    { href: "/compliance", label: "合规声明", icon: Shield },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground bg-background">
      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
          scrolled
            ? "bg-white/80 backdrop-blur-md border-border py-3 shadow-sm"
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-xl transition-transform group-hover:scale-105 shadow-sm">
                M
              </div>
              <span className="font-sans font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors">
                麦当劳优惠券<span className="font-normal text-muted-foreground ml-1">代领服务</span>
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={cn(
                    "text-sm font-medium cursor-pointer transition-colors hover:text-primary flex items-center gap-1.5",
                    location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ))}
            <Link href="/get-started">
              <Button size="sm" className="bg-primary text-white hover:bg-primary/90 font-bold shadow-sm px-6 rounded-full transition-all hover:shadow-md hover:-translate-y-0.5">
                立即开始使用
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border p-4 flex flex-col gap-4 animate-in slide-in-from-top-5 shadow-lg">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={cn(
                    "block p-3 rounded-lg text-sm font-medium cursor-pointer transition-colors hover:bg-muted flex items-center gap-3",
                    location === item.href ? "bg-primary/5 text-primary" : "text-foreground"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </span>
              </Link>
            ))}
            <Link href="/get-started">
              <Button className="w-full font-bold bg-primary text-white rounded-full">立即开始使用</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-16 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 relative z-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-white font-bold text-sm">
                  M
                </div>
                <span className="font-bold text-base">麦当劳优惠券代领服务</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                基于官方 MCP 协议构建的智能代领服务，安全、合规、高效。为您省下每一分钱。
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4 text-foreground">产品</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/#features"><span className="hover:text-primary cursor-pointer">功能特性</span></Link></li>
                <li><Link href="/#pricing"><span className="hover:text-primary cursor-pointer">价格方案</span></Link></li>
                <li><Link href="/guide"><span className="hover:text-primary cursor-pointer">工作原理</span></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-foreground">支持</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/guide"><span className="hover:text-primary cursor-pointer">使用教程</span></Link></li>
                <li><Link href="/faq"><span className="hover:text-primary cursor-pointer">常见问题</span></Link></li>
                <li><Link href="/contact"><span className="hover:text-primary cursor-pointer">联系客服</span></Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-foreground">法律</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/compliance"><span className="hover:text-primary cursor-pointer">合规声明</span></Link></li>
                <li><Link href="/privacy"><span className="hover:text-primary cursor-pointer">隐私政策</span></Link></li>
                <li><Link href="/terms"><span className="hover:text-primary cursor-pointer">服务条款</span></Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>&copy; 2026 McCoupon SaaS. All rights reserved.</p>
            <div className="flex gap-6">
              <span>Made by AnyGen</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
