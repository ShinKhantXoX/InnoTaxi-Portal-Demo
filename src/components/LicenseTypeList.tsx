import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import {
  Search, Filter, Download, Columns3, ChevronLeft, ChevronRight,
  ArrowUpDown, Plus, FileText, CheckCircle2, XCircle, Clock, Database, Code2,
} from "lucide-react";

type Status = "ACTIVE" | "INACTIVE" | "DRAFT";

interface LicenseType {
  id: string;
  code: string;
  label: string;
  purposeFor: string;
  ageRequirement: string;
  description: string;
  status: Status;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export type { LicenseType };
export type { Status as LicenseStatus };

export const licenseTypeData: LicenseType[] = [
  { id: "1", code: "MM-LT-001", label: "\u1000\u1001 (Ka Kha) \u2013 Light Vehicle", purposeFor: "Private car, jeep, pickup (up to 2 tons)", ageRequirement: "18+ years", description: "Standard license for operating light motor vehicles including sedans, SUVs, jeeps, and pickups under 2 tons. Most common license type in Myanmar.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Mar 10, 2026", deletedAt: null },
  { id: "2", code: "MM-LT-002", label: "\u1000\u1001(\u1001) (Ka Kha Kha) \u2013 Heavy Vehicle", purposeFor: "Trucks, buses, heavy transport (above 2 tons)", ageRequirement: "21+ years", description: "Required for operating heavy motor vehicles including trucks, trailers, and large buses exceeding 2 tons. Requires prior Ka Kha license.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Feb 28, 2026", deletedAt: null },
  { id: "3", code: "MM-LT-003", label: "\u101E (Tha) \u2013 Taxi / Public Hire", purposeFor: "Taxi, ride-hailing, public hire vehicles", ageRequirement: "21+ years", description: "License for operating taxi and public hire vehicles in Myanmar. Required for InnoTaxi drivers and all ride-hailing services.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Mar 5, 2026", deletedAt: null },
  { id: "4", code: "MM-LT-004", label: "\u1003 (Ga) \u2013 City Bus / Public Bus", purposeFor: "Public passenger bus services (YBS, intercity)", ageRequirement: "23+ years", description: "Required for operating public buses including Yangon Bus Service (YBS), intercity coaches, and other public passenger transport.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Jan 20, 2026", deletedAt: null },
  { id: "5", code: "MM-LT-005", label: "\u1005 (Sa) \u2013 Motorcycle (Above 50cc)", purposeFor: "Motorcycles and scooters above 50cc", ageRequirement: "16+ years", description: "License for operating motorcycles with engine capacity above 50cc. Most widely held license type across Myanmar's rural and urban areas.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Mar 8, 2026", deletedAt: null },
  { id: "6", code: "MM-LT-006", label: "\u1006 (Hsa) \u2013 Three-Wheeler / Light Motorcycle", purposeFor: "Three-wheelers, motorcycles under 50cc", ageRequirement: "16+ years", description: "License for three-wheeled vehicles (Tuk-Tuk) and light motorcycles with engine capacity under 50cc. Common in smaller towns.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Feb 15, 2026", deletedAt: null },
  { id: "7", code: "MM-LT-007", label: "\u100A (Nya) \u2013 Tractor / Agricultural", purposeFor: "Tractors, agricultural machinery, farm vehicles", ageRequirement: "18+ years", description: "License for operating tractors, combine harvesters, and other agricultural machinery on public roads. Essential for farming regions.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Dec 20, 2025", deletedAt: null },
  { id: "8", code: "MM-LT-008", label: "\u1000 (Ka) \u2013 Learner\u2019s Permit", purposeFor: "Supervised driving practice (all vehicle types)", ageRequirement: "16+ years", description: "Temporary learner\u2019s permit valid for 6 months. Must be accompanied by a licensed driver. Prerequisite for all permanent license types.", status: "ACTIVE", createdAt: "Jan 15, 2024", updatedAt: "Mar 1, 2026", deletedAt: null },
  { id: "9", code: "MM-LT-009", label: "IDP \u2013 International Driving Permit", purposeFor: "International driving (Convention countries)", ageRequirement: "18+ years", description: "International Driving Permit issued under the 1968 Vienna Convention. Valid for use in signatory countries alongside Myanmar license.", status: "ACTIVE", createdAt: "Feb 1, 2024", updatedAt: "Jan 10, 2026", deletedAt: null },
  { id: "10", code: "MM-LT-010", label: "D \u2013 Diplomatic License", purposeFor: "Diplomatic corps & international organizations", ageRequirement: "18+ years", description: "Special license issued to foreign diplomatic personnel and international organization staff stationed in Myanmar.", status: "ACTIVE", createdAt: "Feb 1, 2024", updatedAt: "Nov 15, 2025", deletedAt: null },
  { id: "11", code: "MM-LT-011", label: "\u1000\u1001-A (Ka Kha A) \u2013 Private Sedan", purposeFor: "Private sedans and saloon cars only", ageRequirement: "18+ years", description: "Sub-category of Ka Kha license restricted to private sedan/saloon cars. Entry-level license for new drivers in urban areas.", status: "ACTIVE", createdAt: "Mar 10, 2024", updatedAt: "Feb 20, 2026", deletedAt: null },
  { id: "12", code: "MM-LT-012", label: "\u1000\u1001-B (Ka Kha B) \u2013 SUV / Pickup", purposeFor: "SUVs, pickups, light utility vehicles", ageRequirement: "18+ years", description: "Sub-category of Ka Kha license for SUVs, pickups, and light utility vehicles. Popular for both personal and commercial light use.", status: "ACTIVE", createdAt: "Mar 10, 2024", updatedAt: "Feb 18, 2026", deletedAt: null },
  { id: "13", code: "MM-LT-013", label: "\u1000\u1001(\u1001)-A \u2013 Medium Truck", purposeFor: "Medium trucks (2\u20135 tons)", ageRequirement: "21+ years", description: "Heavy vehicle sub-category for medium trucks between 2 to 5 tons. Common for intra-city goods delivery and construction.", status: "ACTIVE", createdAt: "Apr 5, 2024", updatedAt: "Jan 30, 2026", deletedAt: null },
  { id: "14", code: "MM-LT-014", label: "\u1000\u1001(\u1001)-B \u2013 Heavy Truck / Trailer", purposeFor: "Heavy trucks, trailers (above 5 tons)", ageRequirement: "23+ years", description: "Heavy vehicle sub-category for large trucks and trailers exceeding 5 tons. Required for long-haul freight transport across Myanmar.", status: "ACTIVE", createdAt: "Apr 5, 2024", updatedAt: "Jan 25, 2026", deletedAt: null },
  { id: "15", code: "MM-LT-015", label: "\u101E-A (Tha A) \u2013 Standard Taxi", purposeFor: "Standard metered taxi service", ageRequirement: "21+ years", description: "Standard taxi license for metered cab operations in cities. Required for traditional taxi drivers operating within municipal limits.", status: "ACTIVE", createdAt: "May 1, 2024", updatedAt: "Mar 2, 2026", deletedAt: null },
  { id: "16", code: "MM-LT-016", label: "\u101E-B (Tha B) \u2013 Ride-Hailing", purposeFor: "App-based ride-hailing (InnoTaxi, Grab)", ageRequirement: "21+ years", description: "Specialized taxi license for app-based ride-hailing drivers. Mandatory for InnoTaxi, Grab, and other platform-registered drivers.", status: "ACTIVE", createdAt: "May 1, 2024", updatedAt: "Mar 9, 2026", deletedAt: null },
  { id: "17", code: "MM-LT-017", label: "\u101E-C (Tha C) \u2013 Premium Hire", purposeFor: "Premium & executive car hire service", ageRequirement: "23+ years", description: "Premium hire license for executive and luxury vehicle services. Higher standards for vehicle condition and driver conduct.", status: "ACTIVE", createdAt: "May 15, 2024", updatedAt: "Feb 10, 2026", deletedAt: null },
  { id: "18", code: "MM-LT-018", label: "\u1003-A (Ga A) \u2013 YBS City Bus", purposeFor: "Yangon Bus Service (YBS) operations", ageRequirement: "23+ years", description: "Specific license for Yangon Bus Service drivers. Includes mandatory safety training and route-specific certification.", status: "ACTIVE", createdAt: "Jun 1, 2024", updatedAt: "Jan 15, 2026", deletedAt: null },
  { id: "19", code: "MM-LT-019", label: "\u1003-B (Ga B) \u2013 Intercity Coach", purposeFor: "Long-distance intercity bus service", ageRequirement: "25+ years", description: "Intercity coach license for long-distance passenger routes. Drivers must pass endurance and night driving assessments.", status: "ACTIVE", createdAt: "Jun 1, 2024", updatedAt: "Dec 28, 2025", deletedAt: null },
  { id: "20", code: "MM-LT-020", label: "\u1003-C (Ga C) \u2013 Express Highway Bus", purposeFor: "Expressway & highway bus services", ageRequirement: "25+ years", description: "Highway express bus license for Yangon-Mandalay Expressway and other major highway routes. Highest bus license tier.", status: "ACTIVE", createdAt: "Jun 15, 2024", updatedAt: "Nov 30, 2025", deletedAt: null },
  { id: "21", code: "MM-LT-021", label: "\u1005-A (Sa A) \u2013 Standard Motorcycle", purposeFor: "Motorcycles 50cc\u2013150cc", ageRequirement: "16+ years", description: "Standard motorcycle license for bikes with 50cc to 150cc engine capacity. Most common two-wheeler license in Myanmar.", status: "ACTIVE", createdAt: "Jul 1, 2024", updatedAt: "Feb 25, 2026", deletedAt: null },
  { id: "22", code: "MM-LT-022", label: "\u1005-B (Sa B) \u2013 Heavy Motorcycle", purposeFor: "Motorcycles above 150cc", ageRequirement: "18+ years", description: "Heavy motorcycle license for bikes exceeding 150cc. Additional riding test required beyond standard motorcycle certification.", status: "ACTIVE", createdAt: "Jul 1, 2024", updatedAt: "Feb 22, 2026", deletedAt: null },
  { id: "23", code: "MM-LT-023", label: "\u1005-C (Sa C) \u2013 Commercial Motorcycle", purposeFor: "Motorcycle delivery & courier services", ageRequirement: "18+ years", description: "Commercial motorcycle license for delivery riders, couriers, and motorcycle-based goods transport services.", status: "DRAFT", createdAt: "Jul 15, 2024", updatedAt: "Jan 5, 2026", deletedAt: null },
  { id: "24", code: "MM-LT-024", label: "\u1006-A (Hsa A) \u2013 Auto Rickshaw", purposeFor: "Three-wheeled auto rickshaws", ageRequirement: "18+ years", description: "License for operating three-wheeled auto rickshaws. Common in Mandalay, Monywa, and other major cities outside Yangon.", status: "ACTIVE", createdAt: "Aug 1, 2024", updatedAt: "Dec 10, 2025", deletedAt: null },
  { id: "25", code: "MM-LT-025", label: "\u1006-B (Hsa B) \u2013 E-Bike / E-Scooter", purposeFor: "Electric bikes and scooters under 50cc equiv.", ageRequirement: "16+ years", description: "License for electric bicycles and scooters with equivalent power under 50cc. Growing category with EV adoption in Myanmar.", status: "DRAFT", createdAt: "Aug 1, 2024", updatedAt: "Mar 1, 2026", deletedAt: null },
  { id: "26", code: "MM-LT-026", label: "\u100A-A (Nya A) \u2013 Farm Tractor", purposeFor: "Agricultural tractors on public roads", ageRequirement: "18+ years", description: "License for operating farm tractors on public roads. Required when moving agricultural equipment between farmlands.", status: "ACTIVE", createdAt: "Sep 1, 2024", updatedAt: "Oct 15, 2025", deletedAt: null },
  { id: "27", code: "MM-LT-027", label: "\u100A-B (Nya B) \u2013 Heavy Machinery", purposeFor: "Combine harvesters, bulldozers on roads", ageRequirement: "21+ years", description: "License for operating heavy agricultural and construction machinery on public roads. Includes dozers, excavators, and harvesters.", status: "ACTIVE", createdAt: "Sep 1, 2024", updatedAt: "Sep 20, 2025", deletedAt: null },
  { id: "28", code: "MM-LT-028", label: "\u1000-A (Ka A) \u2013 Car Learner", purposeFor: "Supervised practice \u2013 light vehicles", ageRequirement: "17+ years", description: "Learner\u2019s permit specifically for car/light vehicle practice. Valid 6 months, must display L-plate, supervisor required.", status: "ACTIVE", createdAt: "Oct 1, 2024", updatedAt: "Feb 5, 2026", deletedAt: null },
  { id: "29", code: "MM-LT-029", label: "\u1000-B (Ka B) \u2013 Motorcycle Learner", purposeFor: "Supervised practice \u2013 motorcycles", ageRequirement: "16+ years", description: "Learner\u2019s permit specifically for motorcycle practice. Valid 6 months with restrictions on engine capacity and road types.", status: "ACTIVE", createdAt: "Oct 1, 2024", updatedAt: "Jan 28, 2026", deletedAt: null },
  { id: "30", code: "MM-LT-030", label: "RTAD-SP \u2013 Special Purpose Vehicle", purposeFor: "Ambulance, fire truck, government vehicles", ageRequirement: "21+ years", description: "Special purpose vehicle license for emergency and government vehicles including ambulances, fire engines, and military transport.", status: "ACTIVE", createdAt: "Nov 1, 2024", updatedAt: "Dec 15, 2025", deletedAt: null },
  { id: "31", code: "MM-LT-031", label: "\u101E-D (Tha D) \u2013 Airport Taxi", purposeFor: "Airport transfer & pickup services", ageRequirement: "23+ years", description: "Specialized taxi license for airport transfer operations at Yangon, Mandalay, and Nay Pyi Taw international airports.", status: "ACTIVE", createdAt: "Nov 15, 2024", updatedAt: "Jan 10, 2026", deletedAt: null },
  { id: "32", code: "MM-LT-032", label: "\u101E-E (Tha E) \u2013 Hotel Shuttle", purposeFor: "Hotel & resort shuttle services", ageRequirement: "21+ years", description: "License for hotel and resort shuttle drivers. Common in Bagan, Inle Lake, Ngapali Beach, and other tourist destinations.", status: "DRAFT", createdAt: "Dec 1, 2024", updatedAt: "Feb 12, 2026", deletedAt: null },
  { id: "33", code: "MM-LT-033", label: "\u1003-D (Ga D) \u2013 School Bus", purposeFor: "School & educational institution transport", ageRequirement: "25+ years", description: "School bus license with enhanced safety requirements. Mandatory child safety training and clean driving record required.", status: "ACTIVE", createdAt: "Dec 15, 2024", updatedAt: "Nov 25, 2025", deletedAt: null },
  { id: "34", code: "MM-LT-034", label: "\u1003-E (Ga E) \u2013 Tourist Bus", purposeFor: "Tourism & sightseeing bus services", ageRequirement: "23+ years", description: "Tourist bus license for sightseeing and tour group transportation. Requires basic English communication skills certification.", status: "ACTIVE", createdAt: "Jan 5, 2025", updatedAt: "Dec 20, 2025", deletedAt: null },
  { id: "35", code: "MM-LT-035", label: "\u1000\u1001-C (Ka Kha C) \u2013 Van / Minibus", purposeFor: "Passenger vans, minibuses (12\u201325 seats)", ageRequirement: "20+ years", description: "License for operating passenger vans and minibuses with 12 to 25 seats. Used for shared transportation and group travel.", status: "ACTIVE", createdAt: "Jan 20, 2025", updatedAt: "Feb 8, 2026", deletedAt: null },
  { id: "36", code: "MM-LT-036", label: "\u1000\u1001(\u1001)-C \u2013 Tanker Vehicle", purposeFor: "Fuel tankers, water tankers, liquid transport", ageRequirement: "25+ years", description: "Specialized heavy vehicle license for tanker operations. Includes hazardous material handling certification for fuel tankers.", status: "INACTIVE", createdAt: "Feb 1, 2025", updatedAt: "Mar 5, 2026", deletedAt: null },
  { id: "37", code: "MM-LT-037", label: "\u1000\u1001(\u1001)-D \u2013 Container Truck", purposeFor: "Container trucks & port logistics", ageRequirement: "25+ years", description: "Container truck license for port logistics and international freight. Required for Thilawa SEZ and major port operations.", status: "INACTIVE", createdAt: "Feb 15, 2025", updatedAt: "Feb 28, 2026", deletedAt: null },
  { id: "38", code: "MM-LT-038", label: "RTAD-EV \u2013 Electric Vehicle", purposeFor: "Electric cars, EV taxis, hybrid vehicles", ageRequirement: "18+ years", description: "New category for electric and hybrid vehicle operation. Covers EV-specific safety protocols and charging infrastructure knowledge.", status: "DRAFT", createdAt: "Mar 1, 2025", updatedAt: "Mar 8, 2026", deletedAt: null },
  { id: "39", code: "MM-LT-039", label: "\u101E-F (Tha F) \u2013 Delivery Vehicle", purposeFor: "Food & parcel delivery (car-based)", ageRequirement: "18+ years", description: "License for car-based delivery services including food delivery, parcel courier, and e-commerce last-mile delivery.", status: "DRAFT", createdAt: "Mar 15, 2025", updatedAt: "Mar 7, 2026", deletedAt: null },
  { id: "40", code: "MM-LT-040", label: "\u1000\u1001-D (Ka Kha D) \u2013 Rental Car", purposeFor: "Self-drive rental car operations", ageRequirement: "21+ years", description: "License endorsement for self-drive car rental operations. Additional to base Ka Kha license with rental company registration.", status: "INACTIVE", createdAt: "Apr 1, 2025", updatedAt: "Feb 15, 2026", deletedAt: null },
  { id: "41", code: "MM-LT-041", label: "\u1005-D (Sa D) \u2013 Trishaw (Saiq-Ka)", purposeFor: "Motorized trishaw / sidecar operations", ageRequirement: "18+ years", description: "License for motorized trishaw (Saiq-Ka) operations. Traditional transport mode still active in many Myanmar towns and cities.", status: "INACTIVE", createdAt: "Apr 15, 2025", updatedAt: "Jan 18, 2026", deletedAt: null },
  { id: "42", code: "MM-LT-042", label: "RTAD-MIL \u2013 Military Vehicle", purposeFor: "Military & Tatmadaw vehicle operations", ageRequirement: "18+ years", description: "Military vehicle operation license issued in coordination with Tatmadaw. Covers armored vehicles, military trucks, and escort vehicles.", status: "INACTIVE", createdAt: "May 1, 2025", updatedAt: "Nov 10, 2025", deletedAt: null },
  { id: "43", code: "MM-LT-043", label: "\u1003-F (Ga F) \u2013 Water Festival Bus", purposeFor: "Seasonal Thingyan festival transport", ageRequirement: "23+ years", description: "Temporary seasonal license for Thingyan (Water Festival) period bus services. Valid during festival period with enhanced safety rules.", status: "INACTIVE", createdAt: "May 10, 2025", updatedAt: "Oct 5, 2025", deletedAt: null },
  { id: "44", code: "MM-LT-044", label: "\u100A-C (Nya C) \u2013 Power Tiller", purposeFor: "Power tillers on rural roads", ageRequirement: "16+ years", description: "License for operating power tillers (two-wheel tractors) on public roads. Essential for rural Myanmar agricultural transport.", status: "ACTIVE", createdAt: "Jun 1, 2025", updatedAt: "Dec 2, 2025", deletedAt: null },
  { id: "45", code: "MM-LT-045", label: "RTAD-FRG \u2013 Foreign License Conversion", purposeFor: "Foreign license holders residing in Myanmar", ageRequirement: "18+ years", description: "Converted license for foreign nationals with valid overseas driving licenses. Requires RTAD verification and local driving test.", status: "ACTIVE", createdAt: "Jun 15, 2025", updatedAt: "Jan 22, 2026", deletedAt: null },
  { id: "46", code: "MM-LT-046", label: "\u101E-G (Tha G) \u2013 Water Taxi (Boat)", purposeFor: "River and lake water taxi services", ageRequirement: "21+ years", description: "License for water taxi operations on Inle Lake, Irrawaddy River, and other inland waterways used for passenger transport.", status: "DRAFT", createdAt: "Jul 1, 2025", updatedAt: "Feb 28, 2026", deletedAt: null },
  { id: "47", code: "MM-LT-047", label: "\u1000\u1001-E (Ka Kha E) \u2013 Ambulance", purposeFor: "Private ambulance & medical transport", ageRequirement: "21+ years", description: "License for private ambulance and non-emergency medical transport vehicle operation. Includes first-aid certification requirement.", status: "ACTIVE", createdAt: "Jul 15, 2025", updatedAt: "Mar 3, 2026", deletedAt: null },
  { id: "48", code: "MM-LT-048", label: "RTAD-TEST \u2013 Driving Instructor", purposeFor: "Certified driving school instructors", ageRequirement: "25+ years", description: "License for certified driving instructors at RTAD-registered driving schools. Requires 5+ years clean driving record.", status: "INACTIVE", createdAt: "Aug 1, 2025", updatedAt: "Dec 18, 2025", deletedAt: null },
  { id: "49", code: "MM-LT-049", label: "\u1000\u1001(\u1001)-E \u2013 Crane / Special Heavy", purposeFor: "Mobile cranes, special heavy equipment", ageRequirement: "25+ years", description: "License for operating mobile cranes and special heavy equipment on public roads. Requires additional heavy machinery certification.", status: "DRAFT", createdAt: "Aug 15, 2025", updatedAt: "Jan 30, 2026", deletedAt: null },
  { id: "50", code: "MM-LT-050", label: "RTAD-SNR \u2013 Senior Citizen Renewal", purposeFor: "License renewal for drivers aged 65+", ageRequirement: "65+ years", description: "Special renewal category for senior drivers above 65. Requires medical fitness certificate and abbreviated driving assessment.", status: "INACTIVE", createdAt: "Sep 1, 2025", updatedAt: "Feb 20, 2026", deletedAt: null },
];

const TOTAL = licenseTypeData.length;
const ACTIVE_COUNT = licenseTypeData.filter((l) => l.status === "ACTIVE").length;
const INACTIVE_COUNT = licenseTypeData.filter((l) => l.status === "INACTIVE").length;
const DRAFT_COUNT = licenseTypeData.filter((l) => l.status === "DRAFT").length;

const statusConfig: Record<Status, { bg: string; text: string; dot: string }> = {
  ACTIVE: { bg: "bg-[#ecfdf5]", text: "text-[#096]", dot: "bg-[#096]" },
  INACTIVE: { bg: "bg-[#fff1f2]", text: "text-[#e7000b]", dot: "bg-[#e7000b]" },
  DRAFT: { bg: "bg-[#fff7ed]", text: "text-[#e17100]", dot: "bg-[#e17100]" },
};

type SortKey = "label" | "purposeFor" | "ageRequirement" | "status" | "createdAt" | "updatedAt";
type SortDir = "asc" | "desc" | null;

const columns = [
  { key: "label" as SortKey, label: "Label", sortable: true },
  { key: "purposeFor" as SortKey, label: "Purpose For", sortable: true },
  { key: "ageRequirement" as SortKey, label: "Age Requirement", sortable: true },
  { key: "description" as const, label: "Description", sortable: false },
  { key: "status" as SortKey, label: "Status", sortable: true },
  { key: "createdAt" as SortKey, label: "Created At", sortable: true },
  { key: "updatedAt" as SortKey, label: "Updated At", sortable: true },
  { key: "deletedAt" as const, label: "Deleted At", sortable: false },
];

export function LicenseTypeList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Status>("ALL");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showRowsDropdown, setShowRowsDropdown] = useState(false);
  const [visibleColumns, setVisibleColumns] = useState(columns.map((c) => c.key));
  const [showColumnsDropdown, setShowColumnsDropdown] = useState(false);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : sortDir === "desc" ? null : "asc");
      if (sortDir === "desc") setSortKey(null);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const filteredData = useMemo(() => {
    let data = [...licenseTypeData];
    if (statusFilter !== "ALL") data = data.filter((d) => d.status === statusFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      data = data.filter(
        (d) =>
          d.label.toLowerCase().includes(q) ||
          d.purposeFor.toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      );
    }
    if (sortKey && sortDir) {
      data.sort((a, b) => {
        const av = a[sortKey] ?? "";
        const bv = b[sortKey] ?? "";
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      });
    }
    return data;
  }, [searchQuery, statusFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5);
      } else if (currentPage >= totalPages - 2) {
        pages.push(totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2);
      }
    }
    return pages;
  };

  const startIndex = (currentPage - 1) * rowsPerPage + 1;
  const endIndex = Math.min(currentPage * rowsPerPage, filteredData.length);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-5 space-y-5 font-['Inter',sans-serif]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-2">
          <div className="mt-[3px]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.5 12.5C17.5 13.163 17.2366 13.7989 16.7678 14.2678C16.2989 14.7366 15.663 15 15 15H6.66667L2.5 17.5V5C2.5 4.33696 2.76339 3.70107 3.23223 3.23223C3.70107 2.76339 4.33696 2.5 5 2.5H15C15.663 2.5 16.2989 2.76339 16.7678 3.23223C17.2366 3.70107 17.5 4.33696 17.5 5V12.5Z" stroke="#E53935" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7.5 7.5H12.5" stroke="#E53935" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7.5 10.8333H10.8333" stroke="#E53935" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="text-[20px] font-medium text-[#0a0a0a] tracking-[-0.45px]">Driver License Types</h2>
            <p className="text-[13px] text-[#717182] tracking-[-0.08px] mt-1">Manage and configure Myanmar driving license types issued by RTAD accepted on the platform</p>
          </div>
        </div>
        <button className="bg-[#e53935] hover:bg-[#d32f2f] text-white h-8 px-4 rounded-lg flex items-center gap-2 text-[14px] font-medium tracking-[-0.15px] cursor-pointer shrink-0 transition-colors">
          <Plus className="w-4 h-4" />
          Create License Type
        </button>
      </div>

      {/* Quick Nav */}
      <div className="flex items-center gap-2">
        <button onClick={() => navigate("/dashboard/license-types/database-diagram")} className="h-8 px-3 bg-white border border-black/10 rounded-lg flex items-center gap-2 text-[13px] font-medium text-[#717182] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] transition-colors cursor-pointer">
          <Database className="w-3.5 h-3.5" /> Database Diagram
        </button>
        <button onClick={() => navigate("/dashboard/license-types/query-statements")} className="h-8 px-3 bg-white border border-black/10 rounded-lg flex items-center gap-2 text-[13px] font-medium text-[#717182] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] transition-colors cursor-pointer">
          <Code2 className="w-3.5 h-3.5" /> Query Statements
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Types */}
        <div className="bg-white rounded-2xl border border-black/6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#2b7fff] opacity-80" />
          <div className="p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[14px] bg-[#dbeafe] flex items-center justify-center">
                <FileText className="w-4 h-4 text-[#155dfc]" />
              </div>
              <span className="text-[12px] text-[#717182] tracking-[0.3px]">Total Types</span>
            </div>
            <p className="text-[32px] text-[#155dfc] tracking-[-0.39px]">{TOTAL}</p>
          </div>
        </div>

        {/* Active */}
        <div className="bg-white rounded-2xl border border-black/6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#00bc7d] opacity-80" />
          <div className="p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[14px] bg-[#d0fae5] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#096]" />
              </div>
              <span className="text-[12px] text-[#717182] tracking-[0.3px]">Active</span>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-[32px] text-[#096] tracking-[-0.39px]">{ACTIVE_COUNT}</p>
              <span className="text-[11px] text-[#096] opacity-70 tracking-[0.06px] mb-2">{Math.round((ACTIVE_COUNT / TOTAL) * 100)}%</span>
            </div>
            <div className="mt-3 h-1 bg-[#ececf0]/60 rounded-full overflow-hidden">
              <div className="h-full bg-[#00bc7d] opacity-70 rounded-full" style={{ width: `${(ACTIVE_COUNT / TOTAL) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Inactive */}
        <div className="bg-white rounded-2xl border border-black/6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#fb2c36] opacity-80" />
          <div className="p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[14px] bg-[#ffe2e2] flex items-center justify-center">
                <XCircle className="w-4 h-4 text-[#e7000b]" />
              </div>
              <span className="text-[12px] text-[#717182] tracking-[0.3px]">Inactive</span>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-[32px] text-[#e7000b] tracking-[-0.39px]">{INACTIVE_COUNT}</p>
              <span className="text-[11px] text-[#e7000b] opacity-70 tracking-[0.06px] mb-2">{Math.round((INACTIVE_COUNT / TOTAL) * 100)}%</span>
            </div>
            <div className="mt-3 h-1 bg-[#ececf0]/60 rounded-full overflow-hidden">
              <div className="h-full bg-[#fb2c36] opacity-70 rounded-full" style={{ width: `${(INACTIVE_COUNT / TOTAL) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Draft */}
        <div className="bg-white rounded-2xl border border-black/6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#fe9a00] opacity-80" />
          <div className="p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[14px] bg-[#fef3c6] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#e17100]" />
              </div>
              <span className="text-[12px] text-[#717182] tracking-[0.3px]">Draft</span>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-[32px] text-[#e17100] tracking-[-0.39px]">{DRAFT_COUNT}</p>
              <span className="text-[11px] text-[#e17100] opacity-70 tracking-[0.06px] mb-2">{Math.round((DRAFT_COUNT / TOTAL) * 100)}%</span>
            </div>
            <div className="mt-3 h-1 bg-[#ececf0]/60 rounded-full overflow-hidden">
              <div className="h-full bg-[#fe9a00] opacity-70 rounded-full" style={{ width: `${(DRAFT_COUNT / TOTAL) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#717182]" />
          <input
            type="text"
            placeholder="Search by label, purpose, ID, or description..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="w-full h-9 pl-9 pr-3 text-[13px] text-[#0a0a0a] bg-white border border-black/10 rounded-lg placeholder:text-[#717182]/60 focus:outline-none focus:ring-1 focus:ring-[#e53935]/30"
          />
        </div>
        <div className="flex items-center gap-2">
          {/* Status Filter */}
          <div className="relative">
            <button
              onClick={() => { setShowStatusDropdown(!showStatusDropdown); setShowColumnsDropdown(false); }}
              className="h-9 px-3 bg-white border border-transparent rounded-lg flex items-center gap-2 text-[14px] font-medium text-[#0a0a0a] tracking-[-0.15px] cursor-pointer"
            >
              <Filter className="w-4 h-4 text-[#717182]" />
              {statusFilter === "ALL" ? "All Status" : statusFilter}
              <ChevronRight className="w-4 h-4 text-[#717182] opacity-50 rotate-90" />
            </button>
            {showStatusDropdown && (
              <div className="absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-black/10 py-1 z-20 min-w-[140px]">
                {(["ALL", "ACTIVE", "INACTIVE", "DRAFT"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => { setStatusFilter(s); setShowStatusDropdown(false); setCurrentPage(1); }}
                    className={`w-full text-left px-3 py-2 text-[13px] hover:bg-[#f5f5f5] cursor-pointer ${statusFilter === s ? "text-[#e53935] font-medium" : "text-[#0a0a0a]"}`}
                  >
                    {s === "ALL" ? "All Status" : s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export */}
          <button className="h-8 px-3 bg-white border border-black/10 rounded-lg flex items-center gap-2 text-[14px] font-medium text-[#0a0a0a] tracking-[-0.15px] cursor-pointer hover:bg-[#f5f5f5]">
            <Download className="w-4 h-4 text-[#0a0a0a]" />
            Export
          </button>

          {/* Columns */}
          <div className="relative">
            <button
              onClick={() => { setShowColumnsDropdown(!showColumnsDropdown); setShowStatusDropdown(false); }}
              className="h-8 px-3 bg-white border border-black/10 rounded-lg flex items-center gap-2 text-[14px] font-medium text-[#0a0a0a] tracking-[-0.15px] cursor-pointer hover:bg-[#f5f5f5]"
            >
              <Columns3 className="w-4 h-4 text-[#0a0a0a]" />
              Columns
              <span className="bg-[#eceef2] rounded-lg px-[7px] py-[3px] text-[11px] font-medium text-[#030213] tracking-[0.06px]">
                {visibleColumns.length}/{columns.length}
              </span>
            </button>
            {showColumnsDropdown && (
              <div className="absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-black/10 py-1 z-20 min-w-[180px]">
                {columns.map((col) => (
                  <label key={col.key} className="flex items-center gap-2 px-3 py-2 text-[13px] hover:bg-[#f5f5f5] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={visibleColumns.includes(col.key)}
                      onChange={(e) => {
                        if (e.target.checked) setVisibleColumns([...visibleColumns, col.key]);
                        else setVisibleColumns(visibleColumns.filter((c) => c !== col.key));
                      }}
                      className="rounded accent-[#e53935]"
                    />
                    {col.label}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-black/6 overflow-hidden" onClick={() => { setShowStatusDropdown(false); setShowColumnsDropdown(false); }}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#e5e5e5]">
                {columns.filter((c) => visibleColumns.includes(c.key)).map((col) => (
                  <th
                    key={col.key}
                    className={`px-4 py-3 text-[13px] font-medium text-[#0a0a0a] tracking-[-0.08px] whitespace-nowrap ${col.sortable ? "cursor-pointer select-none" : ""}`}
                    onClick={() => col.sortable && toggleSort(col.key as SortKey)}
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && <ArrowUpDown className="w-3 h-3 text-[#717182]" />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => (
                <tr key={item.id} onClick={() => navigate(`/dashboard/license-types/${item.id}`)} className="border-b border-[#f5f5f5] hover:bg-[#fafafa] transition-colors cursor-pointer">
                  {visibleColumns.includes("label") && (
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-[13px] text-[#0a0a0a] tracking-[-0.08px]">{item.label}</p>
                        <p className="text-[11px] text-[#717182] tracking-[0.06px] mt-0.5">{item.code}</p>
                      </div>
                    </td>
                  )}
                  {visibleColumns.includes("purposeFor") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] whitespace-nowrap">{item.purposeFor}</td>
                  )}
                  {visibleColumns.includes("ageRequirement") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] whitespace-nowrap">{item.ageRequirement}</td>
                  )}
                  {visibleColumns.includes("description") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] max-w-[240px] truncate">{item.description}</td>
                  )}
                  {visibleColumns.includes("status") && (
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-[0.06px] ${statusConfig[item.status].bg} ${statusConfig[item.status].text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[item.status].dot}`} />
                        {item.status}
                      </span>
                    </td>
                  )}
                  {visibleColumns.includes("createdAt") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] whitespace-nowrap">{item.createdAt}</td>
                  )}
                  {visibleColumns.includes("updatedAt") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] whitespace-nowrap">{item.updatedAt || "\u2014"}</td>
                  )}
                  {visibleColumns.includes("deletedAt") && (
                    <td className="px-4 py-3 text-[13px] text-[#717182] tracking-[-0.08px] whitespace-nowrap">{item.deletedAt || "\u2014"}</td>
                  )}
                </tr>
              ))}
              {paginatedData.length === 0 && (
                <tr>
                  <td colSpan={visibleColumns.length} className="px-4 py-12 text-center text-[14px] text-[#717182]">
                    No license types found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#717182] tracking-[-0.08px]">
        <div className="flex items-center gap-2">
          <span>Showing {startIndex} to {endIndex} of {filteredData.length} types</span>
          <span className="ml-2">Rows:</span>
          <div className="relative">
            <button
              onClick={() => setShowRowsDropdown(!showRowsDropdown)}
              className="flex items-center gap-1 px-2 py-1 rounded border border-black/10 bg-white cursor-pointer hover:bg-[#f5f5f5]"
            >
              {rowsPerPage}
              <ChevronRight className="w-3 h-3 rotate-90 text-[#717182]" />
            </button>
            {showRowsDropdown && (
              <div className="absolute bottom-8 left-0 bg-white rounded-lg shadow-lg border border-black/10 py-1 z-20 min-w-[60px]">
                {[5, 10, 20, 50].map((n) => (
                  <button
                    key={n}
                    onClick={() => { setRowsPerPage(n); setShowRowsDropdown(false); setCurrentPage(1); }}
                    className={`w-full text-left px-3 py-1.5 text-[13px] hover:bg-[#f5f5f5] cursor-pointer ${rowsPerPage === n ? "text-[#e53935] font-medium" : ""}`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#f5f5f5] disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {getPageNumbers().map((page, i) =>
            typeof page === "number" ? (
              <button
                key={i}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-[13px] font-medium cursor-pointer ${
                  page === currentPage
                    ? "bg-[#e53935] text-white"
                    : "text-[#717182] hover:bg-[#f5f5f5]"
                }`}
              >
                {page}
              </button>
            ) : (
              <span key={i} className="px-1">...</span>
            )
          )}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#f5f5f5] disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}