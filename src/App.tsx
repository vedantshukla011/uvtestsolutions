import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QuoteCartProvider } from "@/contexts/QuoteCartContext";
import ScrollToTop from "./components/ScrollToTop";
import QuoteCartFloat from "./components/QuoteCartFloat";
import WhatsAppButton from "./components/WhatsAppButton";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import ProductsAtGeM from "./pages/ProductsAtGeM";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import JartulJT6311A from "./pages/JartulJT6311A";
import MetrelMI3108 from "./pages/MetrelMI3108";
import MetrelMI3132 from "./pages/MetrelMI3132";
import OrionPhaseSync from "./pages/OrionPhaseSync";
import WellerWE1010 from "./pages/WellerWE1010";
import WellerWT1012 from "./pages/WellerWT1012";
import HantekAPE11L1000 from "./pages/HantekAPE11L1000";
import UnitUTR2830E from "./pages/UnitUTR2830E";
import UnitUAP1000A from "./pages/UnitUAP1000A";
import UnitUTL8211Plus from "./pages/UnitUTL8211Plus";
import EmcsosinSurgeGenerators from "./pages/EmcsosinSurgeGenerators";
import MicsigDifferentialProbes from "./pages/MicsigDifferentialProbes";
import MicsigCurrentProbes from "./pages/MicsigCurrentProbes";
import Brands from "./pages/Brands";
import BrandDetail from "./pages/BrandDetail";
import BrandProductDetail from "./pages/BrandProductDetail";



import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <QuoteCartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <WhatsAppButton />
          <QuoteCartFloat />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products-at-gem" element={<ProductsAtGeM />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/products/jartul-jt6311a" element={<JartulJT6311A />} />
            <Route path="/products/metrel-mi3108-eurotestpv" element={<MetrelMI3108 />} />
            <Route path="/products/metrel-mi3132-evtester" element={<MetrelMI3132 />} />
            <Route path="/products/orion-phase-sync" element={<OrionPhaseSync />} />
            <Route path="/products/weller-we1010" element={<WellerWE1010 />} />
            <Route path="/products/weller-wt1012-soldering-station" element={<WellerWT1012 />} />
            <Route path="/products/hantek-ape11l1000-ac-power-source" element={<HantekAPE11L1000 />} />
            <Route path="/products/unit-utr2830e-lcr-meter" element={<UnitUTR2830E />} />
            <Route path="/products/unit-uap1000a-ac-power-source" element={<UnitUAP1000A />} />
            <Route path="/products/unit-utl8211plus-dc-electronic-load" element={<UnitUTL8211Plus />} />
            <Route path="/products/emcsosin-surge-generators" element={<EmcsosinSurgeGenerators />} />
            <Route path="/products/micsig-high-voltage-differential-probe" element={<MicsigDifferentialProbes />} />
            <Route path="/products/micsig-acdc-current-probe" element={<MicsigCurrentProbes />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/brands/:brandSlug/products/:productSlug" element={<BrandProductDetail />} />
            <Route path="/brands/:slug" element={<BrandDetail />} />
            
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </QuoteCartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
