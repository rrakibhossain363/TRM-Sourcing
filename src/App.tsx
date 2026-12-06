import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ApplicationsPage } from "./pages/ApplicationsPage";
import { CompanyPage } from "./pages/CompanyPage";
import { OwnerPage } from "./pages/OwnerPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectBlackSoldierFlyPage } from "./pages/ProjectBlackSoldierFlyPage";
import { ProjectTradeGoalsBdPage } from "./pages/ProjectTradeGoalsBdPage";
import { SustainabilityPage } from "./pages/SustainabilityPage";
import { DownloadsPage } from "./pages/DownloadsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { ContactPage } from "./pages/ContactPage";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/owner" element={<OwnerPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route
              path="/projects/black-soldier-fly"
              element={<ProjectBlackSoldierFlyPage />}
            />
            <Route
              path="/projects/trade-goalsbd"
              element={<ProjectTradeGoalsBdPage />}
            />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}
