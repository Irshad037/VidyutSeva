
import React, { useEffect, useMemo, useState } from "react";

import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

import {
  MapPinned,
  MapPin,
  Search,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Navigation,
  Filter,
  ArrowUpRight,
  LocateFixed,
  RadioTower,
  CalendarDays,
  X,
  Activity,
  ShieldCheck,
  LoaderCircle,
  Clock,
  RefreshCw,
} from "lucide-react";

import Layout from "../../../layouts/Layout";
import { useNearbyComplaints } from "../../../hooks/complaints/citizen/useNearbyComplaints";

// Approximate coordinates for popular areas
const popularAreas = {
  "Navi Mumbai": { latitude: 19.033, longitude: 73.029 },
  Vashi: { latitude: 19.077, longitude: 72.998 },
  Nerul: { latitude: 19.033, longitude: 73.019 },
  Sanpada: { latitude: 19.061, longitude: 73.012 },
  Turbhe: { latitude: 19.076, longitude: 73.017 },
};

const categories = [
  { value: "All Categories", label: "All Categories" },
  { value: "Power outage", label: "Power Outage" },
  { value: "Transformer issue", label: "Transformer Issue" },
  { value: "Streetlight issue", label: "Streetlight Issue" },
  { value: "Meter issue", label: "Meter Issue" },
  { value: "Electricity bill issue", label: "Electricity Bill Issue" },
  { value: "Voltage fluctuation", label: "Voltage Fluctuation" },
  { value: "Other", label: "Other" },
];

const complaintStatuses = [
  "All Statuses",
  "Pending",
  "Under Review",
  "Assigned",
  "In Progress",
  "Resolved",
  "Rejected",
];

const statusStyles = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 border-blue-200",
  Assigned: "bg-purple-50 text-[#61197B] border-purple-200",
  "In Progress": "bg-purple-50 text-[#61197B] border-purple-200",
  Resolved: "bg-green-50 text-green-700 border-green-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

const getComplaintIcon = (category) => {
  const value = category?.toLowerCase() || "";

  if (value.includes("transformer")) return RadioTower;
  if (value.includes("streetlight")) return RadioTower;
  if (value.includes("voltage")) return Activity;
  if (value.includes("meter")) return Activity;

  return Zap;
};

const getReportedTime = (date) => {
  if (!date) return "Date unavailable";

  const timestamp = new Date(date).getTime();

  if (Number.isNaN(timestamp)) return "Date unavailable";

  const elapsed = Math.max(0, Date.now() - timestamp);
  const minutes = Math.floor(elapsed / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);

  return `${days} days ago`;
};

const getMarkerColor = (complaint) => {
  if (complaint.priority === "Critical") return "#EF4444";
  if (complaint.status === "Resolved") return "#16A34A";
  if (complaint.status === "Rejected") return "#6B7280";

  return "#61197B";
};

// Recenter map whenever the selected location changes
const MapController = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    if (
      !Number.isFinite(center?.latitude) ||
      !Number.isFinite(center?.longitude)
    ) {
      return;
    }

    map.flyTo(
      [center.latitude, center.longitude],
      13,
      {
        animate: true,
        duration: 0.8,
      }
    );
  }, [map, center?.latitude, center?.longitude]);

  return null;
};

// Reusable statistic card
const StatCard = ({
  icon: Icon,
  label,
  value,
  description,
  iconClass,
}) => (
  <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <h3 className="mt-3 text-3xl font-bold text-primary  ">
          {value}
        </h3>
      </div>

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
      >
        <Icon size={23} />
      </div>
    </div>

    <p className="mt-2 text-xs text-muted-foreground">{description}</p>
  </div>
);

// Reusable filter select
const FilterSelect = ({
  label,
  value,
  onChange,
  options,
}) => (
  <div>
    <label className="mb-2 block text-xs font-semibold text-gray-600">
      {label}
    </label>

    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-xl border border-[#E8DDEC] bg-[#FFFEFA] px-3 py-3 text-sm text-primary    outline-none focus:border-[#61197B]"
    >
      {options.map((option) => {
        const item =
          typeof option === "string"
            ? { value: option, label: option }
            : option;

        return (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        );
      })}
    </select>
  </div>
);

// Reusable map legend
const Legend = ({ color, label }) => (
  <div className="mt-1.5 flex items-center gap-2">
    <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
    <span className="text-xs text-gray-600">{label}</span>
  </div>
);

// Reusable complaint detail item
const DetailItem = ({ label, value, icon: Icon }) => (
  <div className="rounded-xl border border-[#E8DDEC] bg-[#FFFEFA] p-3">
    <div className="flex items-center gap-2 text-muted-foreground">
      <Icon size={14} />
      <span className="text-xs">{label}</span>
    </div>

    <p className="mt-2 break-words text-sm font-semibold text-primary  ">
      {value || "Not available"}
    </p>
  </div>
);

const NearbyComplaints = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Statuses");
  const [distance, setDistance] = useState("5");

  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const [location, setLocation] = useState("Current location");
  const [locationInput, setLocationInput] = useState("");
  const [locationMessage, setLocationMessage] = useState("");

  const [coordinates, setCoordinates] = useState({
    latitude: null,
    longitude: null,
  });

  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // API parameters
  const queryParams = useMemo(
    () => ({
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      radius: Number(distance),
      category:
        category === "All Categories" ? undefined : category,
      status:
        status === "All Statuses" ? undefined : status,
      search: search.trim() || undefined,
      page: 1,
      limit: 50,
    }),
    [coordinates, distance, category, status, search]
  );

  // Fetch nearby complaints
  const {
    data: nearbyResponse,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useNearbyComplaints(queryParams);

  const nearbyData = nearbyResponse?.data;

  // Transform backend data
  const complaints = useMemo(
    () =>
      (nearbyData?.complaints || []).map((item) => ({
        ...item,
        id: item.complaintId,
        title: item.category,
        location:
          item.location?.address || "Location unavailable",
        latitude: item.location?.latitude,
        longitude: item.location?.longitude,
        distance: item.distanceKm,
        reported: getReportedTime(item.createdAt),
        icon: getComplaintIcon(item.category),
        updates: `Current complaint status: ${item.status}.`,
      })),
    [nearbyData?.complaints]
  );

  const stats = nearbyData?.stats || {
    totalNearby: 0,
    activeIssues: 0,
    criticalIssues: 0,
    resolvedIssues: 0,
  };

  const pagination = nearbyData?.pagination;

  // Group complaints sharing the same coordinates
  const mapMarkers = useMemo(() => {
    const groups = new Map();

    complaints.forEach((complaint) => {
      const latitude = Number(complaint.latitude);
      const longitude = Number(complaint.longitude);

      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        return;
      }

      const key = `${latitude.toFixed(6)}-${longitude.toFixed(6)}`;

      if (!groups.has(key)) {
        groups.set(key, {
          latitude,
          longitude,
          complaints: [],
        });
      }

      groups.get(key).complaints.push(complaint);
    });

    return Array.from(groups.values());
  }, [complaints]);

  // Current location
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessage(
        "Geolocation is not supported by your browser."
      );
      return;
    }

    setIsFetchingLocation(true);
    setLocationMessage("Fetching your current location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setCoordinates({ latitude, longitude });
        setLocation("Current location");
        setLocationInput("");

        setLocationMessage(
          `Location received (${latitude.toFixed(4)}, ${longitude.toFixed(4)}).`
        );

        setIsFetchingLocation(false);
      },
      (geoError) => {
        setIsFetchingLocation(false);

        setLocationMessage(
          geoError.code === geoError.PERMISSION_DENIED
            ? "Location permission denied. Please allow location access."
            : "Unable to access your location. Please try again."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Search popular area
  const handleLocationSearch = (event) => {
    event.preventDefault();

    const nextLocation = locationInput.trim();

    if (!nextLocation) {
      setLocationMessage("Please enter an area.");
      return;
    }

    const matchedArea = Object.keys(popularAreas).find(
      (area) =>
        area.toLowerCase() === nextLocation.toLowerCase()
    );

    if (!matchedArea) {
      setLocationMessage(
        "Area not found. Try Navi Mumbai, Vashi, Nerul, Sanpada, or Turbhe."
      );
      return;
    }

    setCoordinates(popularAreas[matchedArea]);
    setLocation(matchedArea);

    setLocationMessage(
      `Searching complaints around ${matchedArea}.`
    );
  };

  // Select popular area
  const handlePopularArea = (area) => {
    setLocationInput(area);
    setLocation(area);
    setCoordinates(popularAreas[area]);

    setLocationMessage(`Searching complaints around ${area}.`);
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setStatus("All Statuses");
    setDistance("5");
  };

  return (
    <Layout parentTitle="Complaint" currTitle="Nearby-Complaint">
      <div className="min-h-screen bg-background px-4 py-5 pb-10 fontcorm md:px-6 lg:px-10">
        <div className="mx-auto max-w-[1500px] space-y-6">

          {/* Page heading */}
          <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card-blur px-3 py-1.5 text-xs font-semibold text-primary">
                <MapPinned size={15} />
                COMMUNITY POWER WATCH
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-primary   sm:text-3xl">
                Nearby Complaints
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Stay informed about electricity issues in your surrounding
                areas. Check reported faults, active outages, and resolution
                updates.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCurrentLocation}
              disabled={isFetchingLocation}
              className="cursor-pointer inline-flex items-center justify-center gap-2 self-start rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 lg:self-auto"
            >
              {isFetchingLocation ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <LocateFixed size={17} />
              )}

              {isFetchingLocation
                ? "Fetching Location..."
                : "Use My Location"}
            </button>
          </section>

          {/* Location search */}
          <section className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <form
              onSubmit={handleLocationSearch}
              className="flex flex-col gap-3 md:flex-row"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border  border-[#E1D3E8] bg-background px-3.5 focus-within:border-border">
                <MapPin size={19} className="shrink-0 text-primary" />

                <input
                  value={locationInput}
                  onChange={(event) =>
                    setLocationInput(event.target.value)
                  }
                  placeholder="Enter your city or area..."
                  aria-label="Search city or area"
                  className="w-full bg-transparent py-3 text-sm text-primary    outline-none placeholder:text-gray-400"
                />

                {locationInput && (
                  <button
                    type="button"
                    onClick={() => setLocationInput("")}
                    aria-label="Clear location"
                    className="cursor-pointer text-gray-400 hover:text-gray-700"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-background    transition hover:bg-primary-hover"
              >
                <Search size={17} />
                Find Issues
              </button>
            </form>

            {locationMessage && (
              <p className="mt-3 text-xs leading-5 text-gray-600" role="status">
                {locationMessage}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>Popular areas:</span>

              {["Vashi", "Nerul", "Sanpada", "Turbhe"].map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => handlePopularArea(area)}
                  className="cursor-pointer rounded-full border border-border bg-card-blur px-3 py-1.5 transition hover:border-border hover:text-primary  "
                >
                  {area}
                </button>
              ))}
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={MapPinned}
              label="Total Nearby Issues"
              value={stats.totalNearby}
              description="Across selected area"
              iconClass="bg-purple-100 text-[#61197B]"
            />

            <StatCard
              icon={Activity}
              label="Active Issues"
              value={stats.activeIssues}
              description="Reported or in progress"
              iconClass="bg-amber-100 text-amber-700"
            />

            <StatCard
              icon={AlertTriangle}
              label="Critical Issues"
              value={stats.criticalIssues}
              description="Require urgent attention"
              iconClass="bg-red-100 text-red-600"
            />

            <StatCard
              icon={CheckCircle2}
              label="Resolved"
              value={stats.resolvedIssues}
              description="Marked as completed"
              iconClass="bg-green-100 text-green-700"
            />
          </section>

          {/* Map and complaint listing */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">

            {/* Interactive map */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E7F3] px-5 py-4">
                <div>
                  <h2 className="font-bold text-primary  ">
                    Area Overview
                  </h2>

                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin size={13} className="text-[#61197B]" />
                    {location}
                  </p>
                </div>

                <span className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-primary">
                  {pagination?.total || 0} matching issues
                </span>
              </div>

              <div className="relative h-105 bg-card-blur">
                {coordinates.latitude === null ||
                coordinates.longitude === null ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <MapPin size={40} className="text-[#61197B]" />

                    <h3 className="mt-3 font-bold text-primary   ">
                      Select your location
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Use your current location to view nearby complaints.
                    </p>
                  </div>
                ) : (
                  <MapContainer
                    key="nearby-complaints-map"
                    center={[
                      coordinates.latitude,
                      coordinates.longitude,
                    ]}
                    zoom={13}
                    scrollWheelZoom={true}
                    zoomControl={true}
                    className="h-full w-full"
                    style={{ height: "100%", width: "100%" }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    <MapController center={coordinates} />

                    {/* Citizen location */}
                    <CircleMarker
                      center={[
                        coordinates.latitude,
                        coordinates.longitude,
                      ]}
                      radius={7}
                      pathOptions={{
                        color: "#FFFFFF",
                        weight: 2,
                        fillColor: "#2563EB",
                        fillOpacity: 1,
                      }}
                    >
                      <Popup>
                        <strong>Your selected location</strong>
                      </Popup>
                    </CircleMarker>

                    {/* Complaint markers */}
                    {mapMarkers.map((group) => {
                      const firstComplaint = group.complaints[0];

                      const markerColor =
                        group.complaints.some(
                          (item) => item.priority === "Critical"
                        )
                          ? "#EF4444"
                          : group.complaints.every(
                              (item) => item.status === "Resolved"
                            )
                          ? "#16A34A"
                          : "#61197B";

                      return (
                        <CircleMarker
                          key={`${group.latitude}-${group.longitude}`}
                          center={[
                            group.latitude,
                            group.longitude,
                          ]}
                          radius={
                            group.complaints.length > 1 ? 12 : 9
                          }
                          pathOptions={{
                            color: "#FFFFFF",
                            weight: 3,
                            fillColor: markerColor,
                            fillOpacity: 1,
                          }}
                        >
                          <Popup>
                            <div className="min-w-[220px]">
                              <h3 className="mb-2 font-bold text-primary   ">
                                {group.complaints.length} Complaint
                                {group.complaints.length > 1 ? "s" : ""}
                                {" "}at this location
                              </h3>

                              <p className="mb-3 text-xs text-muted-foreground">
                                {firstComplaint.location}
                              </p>

                              <div className="space-y-3">
                                {group.complaints.map((complaint) => (
                                  <div
                                    key={complaint._id}
                                    className="border-t border-gray-200 pt-2"
                                  >
                                    <p className="text-sm font-semibold text-[#61197B]">
                                      {complaint.complaintId}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-700">
                                      {complaint.category}
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                      Status: {complaint.status}
                                    </p>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSelectedComplaint(complaint)
                                      }
                                      className=" mt-2 text-xs font-semibold text-[#61197B] hover:underline cursor-pointer"
                                    >
                                      View complaint details
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </Popup>
                        </CircleMarker>
                      );
                    })}
                  </MapContainer>
                )}

                {/* Map legend */}
                {coordinates.latitude !== null && (
                  <div className="pointer-events-none absolute bottom-4 left-4 z-1000 rounded-xl bg-white/95 p-3 shadow-md">
                    <p className="mb-2 text-xs font-bold text-primary  ">
                      Map legend
                    </p>

                    <Legend color="bg-red-500" label="Critical" />
                    <Legend color="bg-[#61197B]" label="Active" />
                    <Legend color="bg-green-600" label="Resolved" />
                    <Legend color="bg-blue-600" label="Your location" />
                  </div>
                )}

                <div className="pointer-events-none absolute right-4 top-4 z-1000 rounded-lg bg-background px-3 py-2 text-[11px] font-medium text-muted-foreground shadow">
                  Interactive map
                </div>
              </div>

              <div className="flex items-start gap-2 border-t border-border bg-card px-5 py-3">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-primary"
                />

                <p className="text-xs leading-5 text-muted-foreground">
                  Complaint markers show the reported locations. Select
                  a marker to view complaint information. Map data
                  provided by OpenStreetMap.
                </p>
              </div>
            </div>

            {/* Complaint list and filters */}
            <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-primary  ">
                    Reported Around You
                  </h2>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Browse issues by distance and status.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFilters((prev) => !prev)}
                  className={`cursor-pointer inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    showFilters
                      ? "border-[#61197B] bg-[#F3E8F8] text-[#61197B]"
                      : "border-[#E8DDEC] text-gray-600 hover:bg-[#FBF7ED]"
                  }`}
                >
                  <Filter size={15} />
                  Filters
                </button>
              </div>

              {/* Search */}
              <div className="relative mt-4">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search issue, ID, or location..."
                  aria-label="Search complaints"
                  className="w-full rounded-xl border border-[#E8DDEC] bg-[#FFFEFA] py-3 pl-10 pr-3 text-sm outline-none transition focus:border-[#61197B]"
                />
              </div>

              {/* Filters */}
              {showFilters && (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                  <FilterSelect
                    label="Issue category"
                    value={category}
                    onChange={setCategory}
                    options={categories}
                  />

                  <FilterSelect
                    label="Complaint status"
                    value={status}
                    onChange={setStatus}
                    options={complaintStatuses}
                  />

                  <FilterSelect
                    label="Within distance"
                    value={distance}
                    onChange={setDistance}
                    options={[
                      { value: "1", label: "Within 1 km" },
                      { value: "3", label: "Within 3 km" },
                      { value: "5", label: "Within 5 km" },
                      { value: "10", label: "Within 10 km" },
                    ]}
                  />

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="cursor-pointer self-end rounded-lg border border-[#E8DDEC] px-3 py-2 text-xs font-semibold text-[#61197B] transition hover:bg-[#F3E8F8]"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Results heading */}
              <div className="mt-5 flex items-center justify-between border-b border-[#F0E7F3] pb-3">
                <span className="text-sm font-semibold text-primary  ">
                  Issues
                </span>

                <div className="flex items-center gap-2">
                  {isFetching && (
                    <LoaderCircle
                      size={13}
                      className="animate-spin text-[#61197B]"
                    />
                  )}

                  <span className="text-xs text-muted-foreground">
                    {isFetching
                      ? "Updating..."
                      : `${pagination?.total || 0} results`}
                  </span>

                  <button
                    type="button"
                    onClick={() => refetch()}
                    disabled={!coordinates.latitude || isFetching}
                    aria-label="Refresh complaints"
                    className="cursor-pointer rounded-md p-1 text-gray-400 transition hover:bg-[#F3E8F8] hover:text-[#61197B] disabled:opacity-40"
                  >
                    <RefreshCw size={14} />
                  </button>
                </div>
              </div>

              {/* Loading */}
              {isLoading && (
                <div className="py-12 text-center">
                  <LoaderCircle
                    className="mx-auto animate-spin text-[#61197B]"
                    size={30}
                  />

                  <p className="mt-3 text-sm text-muted-foreground">
                    Finding nearby complaints...
                  </p>
                </div>
              )}

              {/* Error */}
              {isError && (
                <div className="py-10 text-center">
                  <AlertTriangle
                    className="mx-auto text-red-500"
                    size={28}
                  />

                  <p className="mt-3 text-sm font-semibold text-primary  ">
                    Failed to load nearby complaints
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {error?.response?.data?.message ||
                      "Please try again."}
                  </p>

                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="cursor-pointer mt-4 rounded-lg bg-[#61197B] px-4 py-2 text-xs font-semibold text-white"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* No location */}
              {!coordinates.latitude &&
                !isLoading &&
                !isError && (
                  <div className="py-12 text-center">
                    <MapPin
                      className="mx-auto text-[#61197B]"
                      size={28}
                    />

                    <p className="mt-3 text-sm font-semibold text-primary  ">
                      Select your location
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Use your location or select a popular area to find
                      nearby complaints.
                    </p>
                  </div>
                )}

              {/* Complaint cards */}
              {!isLoading &&
                !isError &&
                complaints.slice(0, 5).map((complaint) => {
                  const Icon = complaint.icon;

                  return (
                    <button
                      type="button"
                      key={complaint._id}
                      onClick={() => setSelectedComplaint(complaint)}
                      className="cursor-pointer group flex w-full items-start gap-3 border-b border-[#F0E7F3] py-4 text-left transition hover:bg-[#FFFEFA]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3E8F8] text-[#61197B]">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-primary   group-hover:text-[#61197B]">
                            {complaint.title}
                          </h3>

                          <ArrowUpRight
                            size={15}
                            className="shrink-0 text-gray-400 group-hover:text-[#61197B]"
                          />
                        </div>

                        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin size={12} />
                          <span className="truncate">
                            {complaint.location}
                          </span>
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${
                              statusStyles[complaint.status] ||
                              "bg-gray-100 text-gray-600 border-gray-200"
                            }`}
                          >
                            {complaint.status}
                          </span>

                          <span className="text-[11px] text-muted-foreground">
                            {Number(complaint.distance || 0).toFixed(2)} km away
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}

              {/* Empty state */}
              {!isLoading &&
                !isError &&
                coordinates.latitude !== null &&
                complaints.length === 0 && (
                  <div className="py-12 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F3E8F8] text-[#61197B]">
                      <Search size={21} />
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-primary   ">
                      No complaints found
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Try another search or adjust your filters.
                    </p>

                    <button
                      type="button"
                      onClick={resetFilters}
                      className="cursor-pointer mt-4 text-sm font-semibold text-[#61197B] hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}

              {complaints.length > 5 && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Showing 5 of {pagination?.total || complaints.length}{" "}
                  matching complaints.
                </p>
              )}
            </div>
          </section>

          {/* Safety section */}
          <section className="flex flex-col gap-4 rounded-2xl bg-primary  p-5 text-background sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3 ">
              <div className="rounded-xl bg-white/15 p-3 border border-background">
                <ShieldCheck size={23} />
              </div>

              <div>
                <h2 className="font-bold">
                  See an electricity hazard?
                </h2>

                <p className="mt-1 max-w-xl text-sm leading-6 text-background">
                  Keep your distance from exposed wires and damaged
                  electrical equipment. Report dangerous conditions
                  through the official complaint channel.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-[#F6B317]">
              <AlertTriangle size={17} />
              Safety first
            </div>
          </section>
        </div>

        {/* Complaint details modal */}
        {selectedComplaint && (
          <div
            className="fixed inset-0 z-2000 flex items-center justify-center bg-[#201328]/55 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedComplaint(null);
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="complaint-modal-title"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#FFFEFA] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 bg-[#61197B] p-5 text-white">
                <div>
                  <p className="text-xs font-medium text-purple-200">
                    Complaint ID: {selectedComplaint.id}
                  </p>

                  <h2
                    id="complaint-modal-title"
                    className="mt-1 text-xl font-bold"
                  >
                    {selectedComplaint.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  aria-label="Close complaint details"
                  className="cursor-pointer rounded-lg p-2 transition hover:bg-white/15"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5 p-5">
                <p className="text-sm leading-6 text-gray-600">
                  {selectedComplaint.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <DetailItem
                    label="Location"
                    value={selectedComplaint.location}
                    icon={MapPin}
                  />

                  <DetailItem
                    label="Distance"
                    value={`${Number(selectedComplaint.distance || 0).toFixed(2)} km`}
                    icon={Navigation}
                  />

                  <DetailItem
                    label="Reported"
                    value={selectedComplaint.reported}
                    icon={CalendarDays}
                  />

                  <DetailItem
                    label="Priority"
                    value={selectedComplaint.priority}
                    icon={AlertTriangle}
                  />
                </div>

                {/* Complaint images */}
                {selectedComplaint.images?.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-primary   ">
                      Complaint Evidence
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      {selectedComplaint.images.map((image) => (
                        <a
                          key={image._id}
                          href={image.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={image.url}
                            alt="Complaint evidence"
                            className="h-32 w-full rounded-xl object-cover"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Status */}
                <div className="rounded-xl border border-[#E8DDEC] p-4">
                  <p className="text-xs font-semibold text-muted-foreground">
                    CURRENT STATUS
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${
                      statusStyles[selectedComplaint.status] ||
                      "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {selectedComplaint.status}
                  </span>

                  <p className="mt-3 text-sm leading-6 text-primary  ">
                    {selectedComplaint.updates}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedComplaint(null)}
                  className="cursor-pointer w-full rounded-xl bg-[#61197B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1263]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default NearbyComplaints;
