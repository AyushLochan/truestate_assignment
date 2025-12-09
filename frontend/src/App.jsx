// src/App.jsx
import React, { useEffect, useState } from "react";
import Layout from "./components/Layout";
import FiltersBar from "./components/FiltersBar";
import StatsCards from "./components/StatsCards";
import SalesTable from "./components/SalesTable";
import Pagination from "./components/Pagination";
import { fetchSales } from "./services/api";
import "./styles/styles.css";

const App = () => {
  const [activePage, setActivePage] = useState("Pre-active");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [query, setQuery] = useState({
    region: "",
    gender: "",
    ageRange: "",
    productCategory: "",
    tags: "",
    dateRange: "",
    paymentMethod: "",
    sortField: "customerName",
    search: "",
    page: 1,
  });

  const [data, setData] = useState({
    items: [],
    stats: {},
    total: 0,
    totalPages: 1,
    page: 1,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.setAttribute("data-theme", "dark");
    } else {
      document.body.removeAttribute("data-theme");
    }
  }, [isDarkMode]);

  const load = async () => {
    if (activePage !== "Pre-active") return;

    setLoading(true);

    const params = {
      page: query.page,
      limit: 10,
      sortField: query.sortField,
      sortOrder: query.sortField === "customerName" ? "asc" : "desc",
    };

    if (query.search) params.search = query.search;
    if (query.region) params.region = query.region;
    if (query.gender) params.gender = query.gender;
    if (query.productCategory) params.category = query.productCategory;
    if (query.paymentMethod) params.paymentMethod = query.paymentMethod;
    if (query.tags) params.tags = query.tags;

    if (query.ageRange) {
      const parts = query.ageRange.split("-");
      if (parts.length === 2) {
        params.minAge = parts[0];
        params.maxAge = parts[1];
      } else if (query.ageRange === "50+") {
        params.minAge = "50";
      }
    }

    if (query.dateRange) {
      const now = new Date();
      let startDate = new Date();
      
      if (query.dateRange === 'today') {
         startDate = now;
      } else if (query.dateRange === 'last_7_days') {
         startDate.setDate(now.getDate() - 7);
      } else if (query.dateRange === 'last_30_days') {
         startDate.setDate(now.getDate() - 30);
      } else if (query.dateRange === 'this_month') {
         startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      } else if (query.dateRange === 'last_month') {
         startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
         const endDate = new Date(now.getFullYear(), now.getMonth(), 0);
         params.endDate = endDate.toISOString();
      }
      
      params.startDate = startDate.toISOString();
      if (!params.endDate) params.endDate = now.toISOString();
    }

    try {
      const res = await fetchSales(params);
      setData(res || { items: [], stats: {}, total: 0, totalPages: 1 });
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    query,       // Reload whenever ANY query param changes (including tags/date)
    activePage,
  ]);

  const handleNavigate = (page) => setActivePage(page);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Reset includes clearing tags and dateRange
  const handleResetFilters = () => {
    setQuery({
      region: "",
      gender: "",
      ageRange: "",
      productCategory: "",
      tags: "",
      dateRange: "",
      paymentMethod: "",
      sortField: "customerName",
      search: "",
      page: 1,
    });
  };

  const renderContent = () => {
    if (activePage === "Pre-active") {
      return (
        <>
          <FiltersBar
            state={query}
            onChange={setQuery}
            onReset={handleResetFilters}
          />
          <StatsCards stats={data.stats || {}} total={data.total || 0} />
          <SalesTable items={data.items || []} loading={loading} />
          <Pagination
            page={data.page || query.page}
            totalPages={data.totalPages || 1}
            onChange={(p) => setQuery({ ...query, page: p })}
          />
        </>
      );
    }
    return (
      <div className="placeholder-content">
        <h2>{activePage}</h2>
        <p>This section is a placeholder.</p>
      </div>
    );
  };

  return (
    <Layout
      search={query.search}
      onSearchChange={(val) => setQuery({ ...query, search: val, page: 1 })}
      activePage={activePage}
      onNavigate={handleNavigate}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;