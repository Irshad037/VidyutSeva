
import React, { useMemo, useState } from "react";
import {
  MapPin,
  Search,
  Filter,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Activity,
  ArrowUpRight,
  ChevronDown,
  X,
  Eye,
  Map,
  Building2,
} from "lucide-react";

const cityData = [
  {
    id: 1,
    city: "Mumbai",
    region: "Maharashtra",
    total: 1250,
    resolved: 890,
    pending: 210,
    progress: 150,
    areas: 24,
    priority: "High",
    percentage: 71,
  },
  {
    id: 2,
    city: "Pune",
    region: "Maharashtra",
    total: 840,
    resolved: 680,
    pending: 90,
    progress: 70,
    areas: 18,
    priority: "Medium",
    percentage: 81,
  },
  {
    id: 3,
    city: "Thane",
    region: "Maharashtra",
    total: 620,
    resolved: 450,
    pending: 100,
    progress: 70,
    areas: 15,
    priority: "Medium",
    percentage: 73,
  },
  {
    id: 4,
    city: "Navi Mumbai",
    region: "Maharashtra",
    total: 570,
    resolved: 470,
    pending: 60,
    progress: 40,
    areas: 12,
    priority: "Low",
    percentage: 82,
  },
  {
    id: 5,
    city: "Nagpur",
    region: "Maharashtra",
    total: 460,
    resolved: 310,
    pending: 100,
    progress: 50,
    areas: 10,
    priority: "High",
    percentage: 67,
  },
];

const areaData = [
  {
    id: "AR001",
    area: "Andheri East",
    city: "Mumbai",
    complaints: 185,
    resolved: 120,
    pending: 45,
    progress: 20,
    priority: "High",
  },
  {
    id: "AR002",
    area: "Borivali",
    city: "Mumbai",
    complaints: 140,
    resolved: 115,
    pending: 15,
    progress: 10,
    priority: "Low",
  },
  {
    id: "AR003",
    area: "Kurla",
    city: "Mumbai",
    complaints: 165,
    resolved: 100,
    pending: 40,
    progress: 25,
    priority: "High",
  },
  {
    id: "AR004",
    area: "Hinjewadi",
    city: "Pune",
    complaints: 110,
    resolved: 90,
    pending: 10,
    progress: 10,
    priority: "Low",
  },
  {
    id: "AR005",
    area: "Kothrud",
    city: "Pune",
    complaints: 95,
    resolved: 70,
    pending: 15,
    progress: 10,
    priority: "Medium",
  },
  {
    id: "AR006",
    area: "Ghodbunder Road",
    city: "Thane",
    complaints: 125,
    resolved: 80,
    pending: 30,
    progress: 15,
    priority: "High",
  },
  {
    id: "AR007",
    area: "Vashi",
    city: "Navi Mumbai",
    complaints: 90,
    resolved: 75,
    pending: 10,
    progress: 5,
    priority: "Low",
  },
  {
    id: "AR008",
    area: "Sitabuldi",
    city: "Nagpur",
    complaints: 105,
    resolved: 65,
    pending: 25,
    progress: 15,
    priority: "High",
  },
];

const CityWiseMonitoring = () => {
  const [selectedCity, setSelectedCity] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedArea, setSelectedArea] = useState(null);

  const total = cityData.reduce((sum, city) => sum + city.total, 0);
  const resolved = cityData.reduce((sum, city) => sum + city.resolved, 0);
  const pending = cityData.reduce((sum, city) => sum + city.pending, 0);
  const progress = cityData.reduce((sum, city) => sum + city.progress, 0);

  const filteredCities = useMemo(() => {
    return cityData.filter((city) => {
      const matchesCity =
        selectedCity === "All" || city.city === selectedCity;

      const matchesSearch = city.city
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCity && matchesSearch;
    });
  }, [selectedCity, search]);

  const filteredAreas = areaData.filter((area) => {
    const matchesCity =
      selectedCity === "All" || area.city === selectedCity;

    const matchesSearch =
      area.area.toLowerCase().includes(search.toLowerCase()) ||
      area.city.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" ||
      (selectedStatus === "Pending" && area.pending > 0) ||
      (selectedStatus === "Resolved" && area.pending === 0) ||
      (selectedStatus === "In Progress" && area.progress > 0);

    return matchesCity && matchesSearch && matchesStatus;
  });

  const priorityStyle = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="bg-white rounded-2xl border border-[#eadfed] p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="text-3xl font-bold text-[#30163C] mt-2">
            {value.toLocaleString("en-IN")}
          </h2>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={23} />
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-3">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF7ED] p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#30163C]">
            City-wise Monitoring
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Monitor electricity complaints and resolution performance
            across different cities.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm bg-white border border-[#eadfed] rounded-xl px-4 py-3 text-gray-600">
          <Activity size={18} className="text-[#61197B]" />
          Regional Overview
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        <StatCard
          title="Total Complaints"
          value={total}
          icon={Zap}
          color="bg-purple-100 text-[#61197B]"
          description="Across all monitored cities"
        />
        <StatCard
          title="Resolved Complaints"
          value={resolved}
          icon={CheckCircle2}
          color="bg-green-100 text-green-700"
          description="Successfully resolved"
        />
        <StatCard
          title="Pending Complaints"
          value={pending}
          icon={AlertTriangle}
          color="bg-red-100 text-red-600"
          description="Require immediate attention"
        />
        <StatCard
          title="In Progress"
          value={progress}
          icon={Clock}
          color="bg-yellow-100 text-yellow-700"
          description="Currently being addressed"
        />
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eadfed] rounded-2xl p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search city or area..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
            />
          </div>

          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
          >
            <option value="All">All Cities</option>
            {cityData.map((city) => (
              <option key={city.id} value={city.city}>
                {city.city}
              </option>
            ))}
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* City overview and complaint distribution */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-7">

        {/* City cards */}
        <div className="xl:col-span-2 bg-white border border-[#eadfed] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-lg text-[#30163C]">
                City Performance
              </h2>
              <p className="text-sm text-gray-500">
                Complaint resolution by city
              </p>
            </div>
            <Building2 className="text-[#61197B]" size={22} />
          </div>

          <div className="space-y-5">
            {filteredCities.map((city) => (
              <div key={city.id}>
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-semibold text-[#30163C]">
                      {city.city}
                    </p>
                    <p className="text-xs text-gray-500">
                      {city.areas} monitored areas
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-[#61197B]">
                      {city.total.toLocaleString("en-IN")}
                    </p>
                    <p className="text-xs text-gray-500">Complaints</p>
                  </div>
                </div>

                <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
                  <div
                    className="bg-green-500"
                    style={{
                      width: `${(city.resolved / city.total) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-yellow-400"
                    style={{
                      width: `${(city.progress / city.total) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-red-400"
                    style={{
                      width: `${(city.pending / city.total) * 100}%`,
                    }}
                  />
                </div>

                <div className="flex flex-wrap justify-between gap-2 mt-2 text-xs text-gray-500">
                  <span>Resolved: {city.resolved}</span>
                  <span>In Progress: {city.progress}</span>
                  <span>Pending: {city.pending}</span>
                  <span className="font-semibold text-green-700">
                    {city.percentage}% resolved
                  </span>
                </div>
              </div>
            ))}

            {filteredCities.length === 0 && (
              <p className="text-center py-8 text-gray-500">
                No city found.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t text-xs text-gray-600">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-500 rounded-full" />
              Resolved
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-yellow-400 rounded-full" />
              In Progress
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-400 rounded-full" />
              Pending
            </span>
          </div>
        </div>

        {/* Priority alerts */}
        <div className="bg-white border border-[#eadfed] rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="text-red-500" size={21} />
            <h2 className="font-bold text-lg text-[#30163C]">
              Priority Alerts
            </h2>
          </div>

          <div className="space-y-4">
            {cityData
              .filter((city) => city.priority === "High")
              .map((city) => (
                <div
                  key={city.id}
                  className="p-4 bg-red-50 border border-red-100 rounded-xl"
                >
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-[#30163C]">
                      {city.city}
                    </p>
                    <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">
                      High
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    {city.pending} pending complaints need attention.
                  </p>
                </div>
              ))}

            <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
              <p className="text-sm font-semibold text-[#61197B]">
                Monitoring insight
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Focus on areas with high pending complaints to improve
                resolution performance.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Area-wise table */}
      <div className="bg-white border border-[#eadfed] rounded-2xl shadow-sm">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <h2 className="font-bold text-lg text-[#30163C]">
              Area-wise Monitoring
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Monitor complaints at local area level.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {filteredAreas.length} areas found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#FBF7ED] text-gray-600 text-sm">
              <tr>
                <th className="px-5 py-4">Area</th>
                <th className="px-5 py-4">City</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Resolved</th>
                <th className="px-5 py-4">Pending</th>
                <th className="px-5 py-4">Priority</th>
                <th className="px-5 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredAreas.map((area) => (
                <tr key={area.id} className="hover:bg-purple-50/40">
                  <td className="px-5 py-4 font-semibold text-[#30163C]">
                    {area.area}
                    <p className="text-xs text-gray-400 font-normal">
                      {area.id}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {area.city}
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold">
                    {area.complaints}
                  </td>
                  <td className="px-5 py-4 text-sm text-green-700">
                    {area.resolved}
                  </td>
                  <td className="px-5 py-4 text-sm text-red-600">
                    {area.pending}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${priorityStyle[area.priority]}`}>
                      {area.priority}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedArea(area)}
                      className="p-2 text-[#61197B] hover:bg-purple-100 rounded-lg"
                      title="View area details"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAreas.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-gray-500">
                    No areas found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Area detail modal */}
      {selectedArea && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-[#30163C]">
                Area Details
              </h2>
              <button
                onClick={() => setSelectedArea(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-purple-100 rounded-xl text-[#61197B]">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[#30163C]">
                  {selectedArea.area}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedArea.city}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-purple-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500">Total Complaints</p>
                <h3 className="text-2xl font-bold text-[#61197B]">
                  {selectedArea.complaints}
                </h3>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500">Resolved</p>
                <h3 className="text-2xl font-bold text-green-700">
                  {selectedArea.resolved}
                </h3>
              </div>
              <div className="bg-red-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500">Pending</p>
                <h3 className="text-2xl font-bold text-red-600">
                  {selectedArea.pending}
                </h3>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500">In Progress</p>
                <h3 className="text-2xl font-bold text-yellow-700">
                  {selectedArea.progress}
                </h3>
              </div>
            </div>

            <button
              onClick={() => setSelectedArea(null)}
              className="w-full mt-6 bg-[#61197B] hover:bg-[#4E1263] text-white py-3 rounded-xl font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default CityWiseMonitoring;
