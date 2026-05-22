"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <header className="border-b border-border bg-background">
      <div className="kugua-container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-primary">
          苦瓜
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/articles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            文章
          </Link>
          <Link href="/videos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            视频
          </Link>
          <Link href="/materials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            资料
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 outline-none cursor-pointer">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                    {user.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm">{user.name}</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {isAdmin && (
                  <DropdownMenuItem>
                    <Link href="/admin" className="block w-full">管理后台</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => signOut()}>
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                登录
              </Link>
              <Link href="/register" className={buttonVariants({ size: "sm" })}>
                注册
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="菜单"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 space-y-3">
          <Link
            href="/articles"
            className="block text-sm text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            文章
          </Link>
          <Link
            href="/videos"
            className="block text-sm text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            视频
          </Link>
          <Link
            href="/materials"
            className="block text-sm text-muted-foreground hover:text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            资料
          </Link>
          <div className="pt-2 border-t border-border">
            {user ? (
              <>
                <p className="text-sm text-muted-foreground mb-2">{user.name}</p>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" size="sm" className="w-full mb-2">
                      管理后台
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => signOut()}
                >
                  退出登录
                </Button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" onClick={() => setMobileOpen(false)} className={buttonVariants({ variant: "outline", size: "sm", className: "flex-1" })}>
                  登录
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)} className={buttonVariants({ size: "sm", className: "flex-1" })}>
                  注册
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
