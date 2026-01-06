import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ServiceDetail from "./pages/ServiceDetail";
import BlogDetail from "./pages/BlogDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/service/:serviceType" element={<ServiceDetail />} />
      <Route path="/blog/:blogId" element={<BlogDetail />} />
    </Routes>
  );
}
