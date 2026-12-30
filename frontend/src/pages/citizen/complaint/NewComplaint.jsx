
import { useEffect, useRef, useState } from "react";
import {
  Globe,
  Mic,
  ImagePlus,
  MapPin,
  LocateFixed,
  Sparkles,
  ArrowRight,
  UserRound,
  Phone,
  Mail,
  MapPinned,
  ShieldCheck,
  Search,
  X,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

import Layout from "../../../layouts/Layout";
import { useRegisterComplaint } from "../../../hooks/complaints/citizen/useRegisterComplaint";

export default function NewComplaint() {
  const {
    mutate: submitComplaint,
    isPending,
  } = useRegisterComplaint();

  const [formData, setFormData] = useState({
    consumerNumber: "",
    name: "",
    address: "",
    pincode: "",
    email: "",
    mobile: "",
    description: "",
    category: "Power outage",
  });

  const [images, setImages] = useState([]);
  const [consumerFound, setConsumerFound] = useState(false);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceLanguage, setVoiceLanguage] = useState("en-IN");
  const recognitionRef = useRef(null);

  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
    address: "",
    city: "",
    area: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Voice-to-text complaint description using the browser Web Speech API.
  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error(
        "Voice input is not supported in this browser. Please use Chrome or Edge."
      );
      return;
    }

    // Clicking again stops the current recording.
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = voiceLanguage;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      toast.info("Listening... Speak your complaint.");
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript;
        }
      }

      if (transcript.trim()) {
        setFormData((prev) => ({
          ...prev,
          description: `${prev.description.trim()}${prev.description.trim() ? " " : ""}${transcript.trim()}`,
        }));
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        toast.error("Microphone permission was denied. Please allow microphone access.");
      } else if (event.error === "no-speech") {
        toast.error("No speech detected. Please try speaking again.");
      } else if (event.error !== "aborted") {
        toast.error("Voice recognition failed. Please try again.");
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (error) {
      recognitionRef.current = null;
      setIsListening(false);
      toast.error("Could not start voice input. Please try again.");
    }
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  // Demo consumer lookup
  const handleConsumerLookup = () => {
    if (!formData.consumerNumber.trim()) {
      toast.error("Please enter your consumer number.");
      return;
    }

    setConsumerFound(true);
    toast.info("Demo lookup: Consumer verification is not connected yet.");
  };

  // Image selection
  const handleImageChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (images.length + selectedFiles.length > 5) {
      toast.error("You can upload a maximum of 5 images.");
      e.target.value = "";
      return;
    }

    const validFiles = selectedFiles.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not a valid image.`);
        return false;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds the 5 MB limit.`);
        return false;
      }

      return true;
    });

    setImages((prev) => [...prev, ...validFiles]);
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Get current location
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setIsFetchingLocation(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));

        setIsFetchingLocation(false);
        toast.success("Location captured successfully.");
      },
      (error) => {
        setIsFetchingLocation(false);

        toast.error(
          error.code === error.PERMISSION_DENIED
            ? "Location permission denied. Please allow location access."
            : "Unable to get your location. Please try again."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Register complaint
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.consumerNumber.trim()) {
      toast.error("Please enter your consumer number.");
      return;
    }

    if (!formData.name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.description.trim()) {
      toast.error("Please describe your complaint.");
      return;
    }

    if (!location.city.trim() || !location.area.trim()) {
      toast.error("Please enter the city and area where the issue occurred.");
      return;
    }

    const payload = new FormData();

    const consumer = {
      consumerNumber: formData.consumerNumber.trim(),
      consumerName: formData.name.trim(),
      address: formData.address.trim(),
      pincode: formData.pincode,
      email: formData.email.trim(),
      mobileNumber: formData.mobile,
    };

    const issueLocation = {
      latitude: location.latitude,
      longitude: location.longitude,
      address: location.address.trim(),
      city: location.city.trim(),
      area: location.area.trim(),
    };

    payload.append("consumer", JSON.stringify(consumer));
    payload.append("location", JSON.stringify(issueLocation));
    payload.append("description", formData.description.trim());
    payload.append("category", formData.category);

    images.forEach((file) => {
      payload.append("images", file);
    });


    submitComplaint(payload, {
      onSuccess: (response) => {
        toast.success(
          `Complaint registered successfully! ID: ${response.data.complaintId}`
        );

        setFormData({
          consumerNumber: "",
          name: "",
          address: "",
          pincode: "",
          email: "",
          mobile: "",
          description: "",
          category: "Power outage",
        });

        setImages([]);
        setLocation({
          latitude: null,
          longitude: null,
          address: "",
          city: "",
          area: "",
        });

        setConsumerFound(false);
      },

      onError: (error) => {
        console.error("Complaint registration error:", error);

        toast.error(
          error.response?.data?.message ||
          "Failed to register complaint."
        );
      },
    });
  };

  const inputClass =
    "w-full rounded-xl border border-[#D8C6E4] bg-[#FCF6E9] px-4 py-3 text-sm text-primary outline-none transition focus:border-[#61197B] focus:ring-2 focus:ring-[#61197B]/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-primary";

  return (
    <Layout parentTitle="Complaint" currTitle="New-complaint">
      <div className="min-h-screen bg-background px-4 py-4 pb-10 md:px-6 lg:px-10 fontcorm">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="mt-2 text-3xl font-bold text-primary md:text-4xl">
              Tell us what happened
            </h1>

            <p className="mt-3 text-muted-foreground">
              Share your details and our team will route your complaint to the
              right department.
            </p>
          </div>


          <button
            type="button"
            className="hidden items-center gap-2 text-muted-foreground md:flex"
          >
            <Globe size={18} />
            English
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">

            {/* LEFT COLUMN */}
            <div className="space-y-6">

              {/* Consumer Information */}
              <section className="rounded-3xl border border-border bg-card p-5 md:p-6">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card-blur text-primary">
                    <UserRound size={21} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-primary">
                      Consumer information
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Enter your electricity connection details.
                    </p>
                  </div>
                </div>

                {/* Consumer Number */}
                <div className="mb-5">
                  <label htmlFor="consumerNumber" className={labelClass}>
                    Consumer number <span className="text-red-600">*</span>
                  </label>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="consumerNumber"
                      name="consumerNumber"
                      value={formData.consumerNumber}
                      onChange={handleChange}
                      onBlur={handleConsumerLookup}
                      placeholder="Enter consumer number"
                      className={inputClass}
                      required
                    />

                    <button
                      type="button"
                      onClick={handleConsumerLookup}
                      className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-background transition hover:bg-primary-hover"
                    >
                      <Search size={16} />
                      Verify
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-muted-foreground">
                    Enter the number printed on your electricity bill.
                  </p>

                  {consumerFound && (
                    <p className="mt-2 text-sm text-[#9A6500]">
                      Demo lookup only. Consumer verification is not connected.
                    </p>
                  )}
                </div>

                {/* Name */}
                <div className="mb-4">
                  <label htmlFor="name" className={labelClass}>
                    Consumer name <span className="text-red-600">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    autoComplete="name"
                    className={inputClass}
                    required
                  />
                </div>

                {/* Address */}
                <div className="mb-4">
                  <label htmlFor="address" className={labelClass}>
                    Consumer address
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your registered address"
                    rows={3}
                    autoComplete="street-address"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Pincode */}
                <div className="mb-4">
                  <label htmlFor="pincode" className={labelClass}>
                    Pincode
                  </label>

                  <div className="relative">
                    <MapPinned
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#786A7D]"
                    />

                    <input
                      id="pincode"
                      name="pincode"
                      value={formData.pincode}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6);

                        setFormData((prev) => ({
                          ...prev,
                          pincode: value,
                        }));
                      }}
                      placeholder="6-digit pincode"
                      inputMode="numeric"
                      maxLength={6}
                      autoComplete="postal-code"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label htmlFor="email" className={labelClass}>
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#786A7D]"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      autoComplete="email"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div className="mb-4">
                  <label htmlFor="mobile" className={labelClass}>
                    Mobile number <span className="text-red-600">*</span>
                  </label>

                  <div className="relative">
                    <Phone
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#786A7D]"
                    />

                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);

                        setFormData((prev) => ({
                          ...prev,
                          mobile: value,
                        }));
                      }}
                      placeholder="10-digit mobile number"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={10}
                      className={`${inputClass} pl-10`}
                      required
                    />
                  </div>
                </div>

                {/* Aadhaar Authentication */}
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-card-blur p-4">
                  <ShieldCheck
                    size={22}
                    className="shrink-0 text-primary"
                  />

                  <div>
                    <h3 className="font-semibold text-primary">
                      Aadhaar authentication
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Authentication status will be displayed after integration
                      with an authorized verification service.
                    </p>

                    <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs text-[#786A7D]">
                      Not verified
                    </span>
                  </div>
                </div>
              </section>

              {/* Complaint Details */}
              <section className="rounded-3xl border border-border bg-card p-5 md:p-6">
                <h2 className="text-xl font-bold text-primary">
                  Complaint details
                </h2>

                {/* Description */}
                <div className="mt-5">
                  <label htmlFor="description" className={labelClass}>
                    Describe your complaint{" "}
                    <span className="text-red-600">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    rows={6}
                    maxLength={500}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the electricity issue and when it started..."
                    className={`${inputClass} resize-none p-4`}
                    required
                  />

                  <div className="mt-2 flex justify-between gap-3 text-xs text-muted-foreground">
                    <span>Include details about the issue.</span>
                    <span>{formData.description.length}/500</span>
                  </div>
                </div>

                {/* Voice and Image Upload */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <select
                    value={voiceLanguage}
                    onChange={(e) => setVoiceLanguage(e.target.value)}
                    disabled={isListening}
                    aria-label="Voice input language"
                    className="rounded-xl border border-border bg-card px-3 py-3 text-sm text-primary outline-none focus:border-[#61197B] disabled:opacity-60"
                  >
                    <option value="en-IN">English</option>
                    <option value="hi-IN">हिन्दी</option>
                    <option value="mr-IN">मराठी</option>
                  </select>

                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm transition ${
                      isListening
                        ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                        : "border-[#D8C6E4] text-primary hover:bg-secondary"
                    }`}
                    aria-pressed={isListening}
                  >
                    <Mic size={18} className={isListening ? "animate-pulse" : ""} />
                    {isListening ? "Stop recording" : "Add voice complaint"}
                  </button>

                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm text-primary hover:bg-secondary">
                    <ImagePlus size={18} />
                    Upload images

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>

                {isListening && (
                  <p className="mt-2 flex items-center gap-2 text-sm text-red-700">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />
                    Listening... Speak clearly, then select Stop recording.
                  </p>
                )}

                <p className="mt-2 text-xs text-muted-foreground">
                  Voice input supports English, Hindi and Marathi in compatible browsers.
                </p>

                {/* Selected Images */}
                {images.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {images.map((file, index) => (
                      <div
                        key={`${file.name}-${index}`}
                        className="flex items-center justify-between gap-3 rounded-lg bg-card-blur p-3"
                      >
                        <p className="break-all text-sm text-primary">
                          {file.name}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="shrink-0 text-red-600 hover:text-red-800"
                          aria-label={`Remove ${file.name}`}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-2 text-xs text-muted-foreground">
                  Maximum 5 images, 5 MB each.
                </p>

                {/* Category */}
                <div className="mt-6">
                  <label htmlFor="category" className={labelClass}>
                    Complaint category
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Power outage">Power outage</option>
                    <option value="Transformer issue">Transformer issue</option>
                    <option value="Voltage fluctuation">Voltage fluctuation</option>
                    <option value="Streetlight issue">Streetlight issue</option>
                    <option value="Meter issue">Meter issue</option>
                    <option value="Electricity bill issue">
                      Electricity bill issue
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isPending}
                  className="mt-7 flex w-full items-center justify-center gap-2 cursor-pointer rounded-xl bg-primary px-6 py-3 font-medium text-background transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isPending ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Complaint
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">

              {/* Location */}
              <section className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-bold text-primary">
                      Issue location
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Where is the problem?
                    </p>
                  </div>


                  <button
                    type="button"
                    onClick={handleGetLocation}
                    disabled={isFetchingLocation}
                    className="flex items-center justify-center gap-2 cursor-pointer rounded-xl border border-border px-3 py-2 text-sm hover:bg-secondary disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isFetchingLocation ? (
                      <>
                        <LoaderCircle size={16} className="animate-spin" />
                        Fetching location...
                      </>
                    ) : (
                      <>
                        <LocateFixed size={16} />
                        {location.latitude !== null
                          ? "Update location"
                          : "Use my location"}
                      </>
                    )}
                  </button>
                </div>

                {/* Map placeholder */}
                <div className="relative h-64 bg-card-blur sm:h-72">
                  <div className="absolute inset-0 bg-[linear-gradient(#7DB7D6_1px,transparent_1px),linear-gradient(90deg,#7DB7D6_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />

                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">

                    {isFetchingLocation ? (
                      <>
                        <LoaderCircle
                          size={42}
                          className="mx-auto animate-spin text-primary"
                        />

                        <div className="mt-4 rounded-xl bg-white px-4 py-2 text-sm shadow">
                          Fetching your location...
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D6C2E8]">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-reverse-primary">
                            <MapPin size={24} className="text-foreground" />
                          </div>
                        </div>

                        <div className="mt-3 whitespace-nowrap rounded-xl bg-card px-4 py-2 text-sm shadow">
                          {location.latitude !== null
                            ? "Location captured"
                            : "Select your issue location"}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 px-5 pt-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="issueAddress" className={labelClass}>
                      Issue address
                    </label>
                    <textarea
                      id="issueAddress"
                      value={location.address}
                      onChange={(e) =>
                        setLocation((prev) => ({
                          ...prev,
                          address: e.target.value,
                        }))
                      }
                      placeholder="Enter the address where the electricity issue occurred"
                      rows={2}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div>
                    <label htmlFor="issueCity" className={labelClass}>
                      City <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="issueCity"
                      value={location.city}
                      onChange={(e) =>
                        setLocation((prev) => ({
                          ...prev,
                          city: e.target.value,
                        }))
                      }
                      placeholder="e.g. Navi Mumbai"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="issueArea" className={labelClass}>
                      Area / locality <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="issueArea"
                      value={location.area}
                      onChange={(e) =>
                        setLocation((prev) => ({
                          ...prev,
                          area: e.target.value,
                        }))
                      }
                      placeholder="e.g. Kharghar"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2 p-5 text-sm text-muted-foreground">
                  <MapPin size={18} className="shrink-0" />

                  <div>
                    {location.latitude !== null && location.longitude !== null ? (
                      <>
                        <p>Latitude: {location.latitude.toFixed(6)}</p>
                        <p>Longitude: {location.longitude.toFixed(6)}</p>
                      </>
                    ) : (
                      <span>
                        GPS coordinates are optional. Use your location to capture
                        them for nearby complaint detection.
                      </span>
                    )}
                    {location.city && <p>City: {location.city}</p>}
                    {location.area && <p>Area: {location.area}</p>}
                  </div>
                </div>
              </section>

              {/* Smart Routing */}
              <section className="rounded-3xl border border-border bg-card-blur p-6">
                <div className="flex items-center gap-3 text-primary">
                  <Sparkles size={21} />

                  <h3 className="font-bold">
                    Smart routing
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Our AI will identify the issue, set its priority, detect
                  similar complaints and route the request to the right team.
                </p>
              </section>

              {/* Help */}
              <section className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-primary">
                  Need assistance?
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  For electricity-related assistance, contact your electricity
                  provider through its official customer support channels.
                </p>
              </section>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}
