import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "DoorKnob — Digital Agency",
  description:
    "DoorKnob builds websites, mobile apps, and custom software that unlock your business's digital potential.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /*
     * IMPORTANT: Do NOT add class="dark" here.
     * style attribute forces white background as a last resort against
     * OS-level dark mode overriding our CSS.
     */
    <html lang="en" style={{ backgroundColor: "#ffffff", colorScheme: "light" }}>
      <head>
        {/* Force light color-scheme so browser chrome (scrollbars, inputs) stays light */}
        <meta name="color-scheme" content="light" />
        {/*
         * Inline script runs BEFORE paint — removes any dark class injected by
         * browser extensions, OS, or any other mechanism.
         */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                document.documentElement.classList.remove('dark');
                document.documentElement.style.colorScheme = 'light';
                document.documentElement.style.backgroundColor = '#ffffff';
              } catch(e){}
            })();`,
          }}
        />
      </head>
      <body style={{ backgroundColor: "#f9fafb", color: "#111827" }}>
        <AuthProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </AuthProvider>
      </body>
    </html>
  );
}
