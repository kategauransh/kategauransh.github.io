import "@/styles/globals.css";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${jakarta.variable} ${bricolage.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
