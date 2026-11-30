import type { Metadata } from "next";
import { ThemeRegistry } from "@/src/shared/theme/ThemeRegistry";
import { Typography, Container, Box } from "@mui/material";
import { Navbar } from "@/src/shared/components/Navbar";

export const metadata: Metadata = {
  title: "pixel & bohne | Next.js App Router Edition",
  description: "Die Kaffeerösterei & Schreibtisch-Spezialitäten aus Modul 06/07 – jetzt serverseitig gerendert mit Next.js.",
  openGraph: {
    title: "pixel & bohne | Dev-Goodies & Kaffee",
    description: "Spezialitätenkaffee und Nerd-Zubehör mit Next.js App Router.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <ThemeRegistry>
          <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
            <Navbar />

            {/* Hauptinhalt */}
            <Box component="main" sx={{ flexGrow: 1 }}>
              {children}
            </Box>

            {/* Footer */}
            <Box component="footer" sx={{ py: 4, bgcolor: "background.paper", borderTop: "1px solid", borderColor: "divider", mt: 6 }}>
              <Container maxWidth="xl">
                <Typography variant="body2" color="text.secondary" align="center">
                  pixel &amp; bohne · Modul 08 (SSR, SSG &amp; Next.js) · React Mini-Training
                </Typography>
              </Container>
            </Box>
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
