"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function HomePage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground relative">
      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6">
        {mounted && (
          <button
            aria-label="Toggle theme"
            className="rounded-full p-2 bg-card shadow hover:bg-accent transition-colors"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-blue-600" />
            )}
          </button>
        )}
      </div>
      <Card className="p-8 max-w-md w-full text-center shadow-lg">
        <h1 className="text-3xl font-bold mb-4">Hello, World! 👋</h1>
        <p className="mb-6 text-muted-foreground">
          Welcome to your Next.js + shadcn + custom theme starter.
        </p>
        <Button className="mb-4">Get Started</Button>
        <Badge variant="outline">shadcn</Badge>
      </Card>
    </main>
  );
}
