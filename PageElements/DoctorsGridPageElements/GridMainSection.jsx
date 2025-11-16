import { useState, useEffect } from "react";
import DoctorCard from "./DoctorCards";
import { FaCheck, FaTimes, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import "./DoctorsGridPageCss/GridMainSection.css";
import doctors from "../../DB/DoctorsDetails";
import DoctorsGridFirstSection from "./DoctorGridFirstSection";
import useIsMobile from "../../Hooks/IsmobileHook";

import { downloadAllDoctorsInOneCSV } from "./downloadDoctors";
import toast from "react-hot-toast";
import { getBranchList, getDoctorList, getFilterData } from "../../api/api";
import CustomPagination from "../../common/CustomPagination";
import { Autocomplete, Button, TextField } from "@mui/material";
import OPdListPdf from "./OPdListPdf";
import { useNavigate } from "react-router-dom";
import CustomLoader from "../../common/loader/CustomLoader";
import { useDoctor } from "../../Contexts/Doctor.contexts";
import { FaFilter } from "react-icons/fa6";

import { PiStethoscopeBold } from "react-icons/pi";
import { MdFileDownload } from "react-icons/md";

export default function GridMainSection() {
  const isMobile = useIsMobile();

  const [price, setPrice] = useState(10000);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMoreSpecialties, setShowMoreSpecialties] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [sortBy, setSortBy] = useState("");

  const [searchFilters, setSearchFilters] = useState({
    doctorName: "",
    department: "",
    branch: "",
  });
  const [debouncedSearchFilters, setDebouncedSearchFilters] =
    useState(searchFilters);

  const [selectedSpecialties, setSelectedSpecialties] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedConsultations, setSelectedConsultations] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState([]);

  const [doctorList, setDoctorList] = useState([]);
  const [location, setLocation] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { doctorListData, setDoctorListData } = useDoctor();
  const [isOpen, setIsOpen] = useState(false);
  const [filterPayload, setFilterPayload] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await Promise.all([fetchDoctorList(), fetchBranch()]);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchBranch = async () => {
    try {
      setLoading(true);
      const res = await getBranchList();
      setLocation(res?.data?.data);
    } catch (error) {
      console.error("Error fetching Branch list:", error);
    }
  };

  const fetchDoctorList = async () => {
    try {
      setLoading(true);
      const response = await getDoctorList();
      console.log("it is response of dr", response);

      if (response?.data?.status === "Succesful") {
        const filteredDoctorData = response?.data?.data.filter((doc) => doc.OnlineBooking === "Y");
        setDoctorList(filteredDoctorData);
        setDoctorListData(filteredDoctorData); //context api store
      }
    } catch (error) {
      toast.error("Failed to fetch doctor list");
      console.error("Error fetching doctor list:", error);
    }
  };

  const genderOptions = [
    { label: "Male", value: "M" },
    { label: "Female", value: "F" },
  ];

  const experienceData = [
    { label: "5", value: "exp1" },
    { label: "10", value: "exp2" },
    { label: "15", value: "exp3" },
    { label: "20", value: "exp4" },
  ];

  const allSpecialties = Array.from(
    new Map(
      doctorList.map((doc) => [
        doc.specialization_id,
        { id: doc.specialization_id, name: doc.specialization },
      ])
    ).values()
  ).sort((a, b) => a.name?.localeCompare(b.name));
  // console.log("all specialties", allSpecialties);

  const displayedSpecialties = showMoreSpecialties
    ? allSpecialties
    : allSpecialties.slice(0, 7);

  const [openFilters, setOpenFilters] = useState({
    specialties: true,
    gender: false,
    availability: false,
    pricing: false,
    experience: false,
    consultation: false,
    rating: false,
  });

  const toggleFilter = (key) => {
    setOpenFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSelection = (value, selectedList, setSelectedList) => {
    if (selectedList.includes(value)) {
      setSelectedList(selectedList.filter((item) => item !== value));
    } else {
      setSelectedList([...selectedList, value]);
    }
  };

  const handleClearAll = () => {
    setSelectedSpecialties([]);
    setSelectedGenders("");
    setSelectedExperience("");
    setSelectedConsultations([]);
    setSelectedRatings([]);
    setSearchFilters({ doctorName: "", department: "", branch: "" });
    setPrice(10000);
    setIsChecked(false);
    setSortBy("");
    setFilterPayload({});
  };

  const doctorsPerPage = 12;

  const filteredDoctors = doctorList.filter((doc) => {
    const matchesName = searchFilters.doctorName
      ? doc?.doctor_name
          ?.toLowerCase()
          .includes(searchFilters.doctorName.toLowerCase())
      : true;

    const matchesDept = searchFilters.department
      ? doc?.specialization
          ?.toLowerCase()
          .includes(searchFilters.department.toLowerCase())
      : true;

    const matchesBranch = searchFilters.branch
      ? doc?.centers?.some(
          (center) => center?.center_id === Number(searchFilters.branch)
        )
      : true;
    // const matchesSpecialty =
    //   selectedSpecialties.length === 0 ||
    //   selectedSpecialties.includes(doc.specialty);
    // const matchesGender =
    //   selectedGenders.length === 0 || selectedGenders.includes(doc.gender);
    // const matchesExperience =
    //   selectedExperience.length === 0 ||
    //   selectedExperience.some((min) => doc.experience >= min);
    // const matchesConsultation =
    //   selectedConsultations.length === 0 ||
    //   selectedConsultations.some((type) =>
    //     doc.consultationTypes?.includes(type)
    //   );
    // const matchesRating =
    //   selectedRatings.length === 0 ||
    //   selectedRatings.includes(Math.floor(doc.rating));
    // const matchesPrice = parseInt(doc.fees) <= parseInt(price);
    // const isAvailable = !isChecked || doc.availability;

    return (
      matchesName && matchesDept && matchesBranch
      // &&
      // matchesSpecialty &&
      // matchesGender &&
      // matchesExperience &&
      // matchesConsultation &&
      // matchesRating &&
      // matchesPrice &&
      // isAvailable
    );
  });

  // const filteredDoctors = doctors.filter((doc) => {
  //     const filteredDoctors = doctorList.filter((doc) => {
  //     const matchesName = nameWords.every(word => doc?.doctor_name.toLowerCase().includes(word));
  //     const matchesDept = deptWords.every(word => doc?.specialization.toLowerCase().includes(word));
  //     const matchesSpecialty = selectedSpecialties === '' || selectedSpecialties === doc.specialization;
  //     const matchesGender = selectedGenders.length === 0 || selectedGenders.includes(doc?.sex);
  //     const matchesExperience = selectedExperience.length === 0 || selectedExperience.some(min => doc.experience >= min);
  //     const matchesConsultation = selectedConsultations.length === 0 || selectedConsultations.some(type => doc.consultationTypes?.includes(type));
  //     const matchesRating = selectedRatings.length === 0 || selectedRatings.includes(Math.floor(doc.rating));
  //     const matchesPrice = parseInt(doc.fees) <= parseInt(price);
  //     const isAvailable = !isChecked || doc.availability;
  //     return (
  //         matchesName &&
  //         matchesDept &&
  //         matchesSpecialty &&
  //         matchesGender &&
  //         matchesExperience &&
  //         matchesConsultation &&
  //         matchesRating &&
  //         matchesPrice &&
  //         isAvailable
  //     );
  // });

  // const sortedDoctors = [...filteredDoctors].sort((a, b) => {
  //     if (sortBy === "priceLow") return parseInt(a.fees) - parseInt(b.fees);
  //     if (sortBy === "priceHigh") return parseInt(b.fees) - parseInt(a.fees);
  //     if (sortBy === "rating") return b.rating - a.rating;
  //     return 0;
  // });

  // const totalPages = Math.ceil(sortedDoctors.length / doctorsPerPage);
  // const indexOfLastDoctor = currentPage * doctorsPerPage;
  // const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  // const currentDoctors = sortedDoctors.slice(indexOfFirstDoctor, indexOfLastDoctor);

  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = filteredDoctors.slice(
    indexOfFirstDoctor,
    indexOfLastDoctor
  );

  const [showOpdModal, setshowOpdMOdal] = useState(false);

  console.log("current dr list", doctorList);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  //// download doctors details
  const handleDownload = () => {
    // downloadAllDoctorsInOneCSV(doctors);
    setshowOpdMOdal(true);
  };

  const handleApplyFilters = async (sortValue) => {
    const appliedSort = sortValue ?? sortBy;
    const payload = {
      center_id: selectedCenter.join(","),
      specialization_id: selectedSpecialties.join(","),
      today: "",
      nextday: "",
      feesOrder: "",
      selectFilterFlag: "applyFilter",
      fromDate: "",
      sex: selectedGenders,
      expInYears: selectedExperience,
      online: "N",
      feesOrder: appliedSort,
    };
    try {
      setLoading(true);
      const response = await getFilterData(payload);
      if (response?.data?.status === "Success") {
        setDoctorList(response?.data?.data || []);
      }
      console.log("Filtered doctors response:", response);
    } catch (error) {
      console.error("Error applying filters:", error);
    } finally {
      setLoading(false); // stop loader
    }
    // Logic to apply filters
  };

  useEffect(() => {
    if (Object.keys(filterPayload).length > 0) {
      handleApplyFilters();
    }
  }, [filterPayload]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchFilters,
    selectedSpecialties,
    selectedGenders,
    selectedExperience,
    selectedConsultations,
    selectedRatings,
    price,
    isChecked,
  ]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchFilters(debouncedSearchFilters);
    }, 300);
    return () => clearTimeout(handler);
  }, [debouncedSearchFilters]);

  const handleSearchFilters = ({ doctorName, department, branch }) => {
    setDebouncedSearchFilters({ doctorName, department, branch });
  };

  // useEffect(() => {
  //   handleApplyFilters();
  // }, [
  //   selectedSpecialties,
  //   selectedGenders,
  //   selectedExperience,
  //   selectedConsultations,
  //   selectedRatings,
  //   selectedCenter,
  //   isChecked,
  //   price,
  // ]);

  const doctorDirectory = () => {
    navigate("/doctorDirectory");
  };

  if (loading) {
    return <CustomLoader />;
  }

  console.log("allSpecialties----", allSpecialties);

  return (
    <>
      <DoctorsGridFirstSection
        onSearch={handleSearchFilters}
        locations={location}
        setSelectedCenter={setSelectedCenter}
        selectedCenter={selectedCenter}
      />

      <div className="gridMainContainer">
        <div className="gridMainRightSection">
          <div className="doctors-header-bar">
            <div className="showingDiv">
              <h3>
                Showing <span>{filteredDoctors.length}</span> Doctors For You
              </h3>
            </div>

            <div className="header-controls">
              <div>
                {/* Filter Icon */}
                <div className="filters-Section">
                  <label htmlFor="sort-select">Filter:</label>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="filter-btn"
                  >
                    <FaFilter className="filter-icon" />
                  </button>
                </div>
              </div>

              <label className="availability-switch">
                Availability
                <div
                  className={`slider ${isChecked ? "on" : ""}`}
                  onClick={() => setIsChecked(!isChecked)}
                >
                  {isChecked ? (
                    <FaCheck className="icon onIcon" />
                  ) : (
                    <FaTimes className="icon" />
                  )}
                </div>
              </label>

              <div className="sort-dropdown">
                <label htmlFor="sort-select">Sort By:</label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    setSortBy(newValue);
                    handleApplyFilters(newValue);
                  }}
                >
                  <option value="">Default</option>
                  <option value="1">Price (Ascending)</option>
                  <option value="2">Price (Descending)</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
            <div
              className="opd-buttons"
              style={{ display: "flex", gap: "15px", marginBottom: "20px" }}
            >
              <button
                className="rbdButton"
                onClick={doctorDirectory}
                // onClick={handleDirectoryClick}
              >
                <span className="btn-text d-button">
                  <PiStethoscopeBold color="white" size={18} /> Doctor Directory
                </span>
              </button>

              <button className="rbdButton" onClick={handleDownload}>
                {" "}
                <span className="btn-text d-button">
                  <MdFileDownload color="white" size={18} /> Download Doctor’s
                  CSV
                </span>
              </button>
            </div>
          </div>

          {/* {currentDoctors.map((doc, idx) => (
            <DoctorCard key={idx} params={doc} />
          ))} */}
          {filteredDoctors.length > 0 ? (
            currentDoctors.map((doc, idx) => (
              <DoctorCard key={idx} params={doc} />
            ))
          ) : (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "30vh",
                fontSize: "2rem",
                color: "red",
                fontWeight: 500,
                gridColumn: "1 / -1", // ensures it spans full grid width
              }}
            >
              No Data Found
            </div>
          )}

          {doctorList.length > 0 && (
            <div
              style={{
                gridColumn: "1 / -1",
                display: "flex",
                justifyContent: "flex-end",
                marginTop: "20px",
              }}
            >
              <CustomPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={handlePageChange}
              />
            </div>
          )}
        </div>
      </div>
      {/* Popup Modal */}
      {isOpen && (
        <div className="filter-overlay">
          <div className="filter-modal">
            <button
              onClick={() => setIsOpen(false)}
              className="close-btn-filter"
            >
              ✖
            </button>

            <h2 className="filter-title">Apply Filters</h2>

            <div className="filter-section">
              {/* <div className="filter-group"> */}

              <label>Location</label>
              <Autocomplete
                multiple
                disablePortal
                options={location} // your API array
                getOptionLabel={(option) => option?.center_name || ""}
                value={location.filter((loc) =>
                  selectedCenter.includes(loc.center_id)
                )}
                onChange={(event, newValue) => {
                  setSelectedCenter(newValue.map((loc) => loc.center_id)); // directly store array of selected ids
                }}
                disableCloseOnSelect
                sx={{
                  p: 0,
                  "& .MuiAutocomplete-root": { padding: 0 },
                }}
                PaperProps={{ sx: { p: 0, m: 0 } }}
                ListboxProps={{ sx: { p: 0, m: 0 } }}
                renderOption={(props, option, { selected }) => (
                  <li {...props} key={option.center_id} style={{ padding: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        padding: "6px 8px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={selectedCenter.includes(option.center_id)}
                        readOnly
                      />
                      {option.center_name}
                    </div>
                  </li>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Locations"
                    placeholder="Search location"
                    variant="outlined"
                    size="small"
                    InputProps={{
                      ...params.InputProps,
                      sx: {
                        p: 0,
                        "& .MuiInputBase-input": { padding: "6px 8px" },
                      },
                    }}
                    inputProps={{
                      ...params.inputProps,
                      style: { padding: 0, margin: 0 },
                    }}
                  />
                )}
                fullWidth
              />
              <label>Specialties</label>

              {allSpecialties && allSpecialties.length > 0 ? (
                <Autocomplete
                  multiple
                  disablePortal
                  options={allSpecialties}
                  getOptionLabel={(option) => option.name || ""}
                  value={allSpecialties.filter((s) =>
                    selectedSpecialties.includes(s.id)
                  )}
                  onChange={(event, newValue) => {
                    // store only the ids in state (keeps existing code expecting ids)
                    setSelectedSpecialties(newValue.map((v) => v.id));
                  }}
                  disableCloseOnSelect
                  sx={{
                    // ensure the root has no extra padding
                    "& .MuiAutocomplete-root": { padding: 0 },
                    // shrink overall component padding
                    p: 0,
                  }}
                  PaperProps={{ sx: { p: 0, m: 0 } }}
                  ListboxProps={{ sx: { p: 0, m: 0 } }}
                  renderOption={(props, option, { selected }) => (
                    <li {...props} style={{ padding: 0 }} key={option.id}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          padding: "6px 8px",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedSpecialties.includes(option.id)}
                          readOnly
                        />
                        {option.name}
                      </div>
                    </li>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="outlined"
                      placeholder="Select specialties"
                      size="small"
                      InputProps={{
                        ...params.InputProps,
                        sx: {
                          p: 0,
                          "& .MuiInputBase-input": { padding: "6px 8px" },
                        },
                      }}
                      inputProps={{
                        ...params.inputProps,
                        style: { padding: 0, margin: 0 },
                      }}
                    />
                  )}
                />
              ) : (
                <p>No specialties available</p>
              )}
              {/* </div> */}

              <div className="filter-group">
                <label>Gender</label>
                <div className="checkbox-group">
                  {genderOptions.map((gender) => (
                    <label key={gender.value}>
                      {/* <input
                            type="radio"
                            checked={selectedGenders.includes(gender.value)}
                            onChange={() =>
                              toggleSelection(
                                gender.value,
                                selectedGenders,
                                setSelectedGenders
                              )
                            }
                          /> */}
                      <input
                        type="radio"
                        name="gender"
                        checked={selectedGenders === gender.value}
                        onChange={() => setSelectedGenders(gender.value)}
                      />{" "}
                      {gender.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <label>Experience</label>
                <select
                  value={selectedExperience[0] || ""}
                  onChange={(e) =>
                    setSelectedExperience(
                      e.target.value ? [parseInt(e.target.value)] : []
                    )
                  }
                >
                  <option value="">Select experience</option>
                  {[2, 5, 8, 10, 15, 20].map((years) => (
                    <option key={years} value={years}>
                      {years}+ years
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Consultation Type</label>
                <select
                  value={selectedConsultations[0] || ""}
                  onChange={(e) =>
                    setSelectedConsultations(
                      e.target.value ? [e.target.value] : []
                    )
                  }
                >
                  <option value="">Select consultation type</option>
                  {[
                    "Audio Call",
                    "Video Call",
                    "Instant Counselling",
                    "Chat",
                  ].map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Rating</label>
                <div className="checkbox-group">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <label key={rating}>
                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() =>
                          toggleSelection(
                            rating,
                            selectedRatings,
                            setSelectedRatings
                          )
                        }
                      />
                      {rating} Star
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="filter-actions">
              <button
                onClick={() => {
                  handleClearAll();
                  setIsOpen(false);
                }}
                className="rbdButton reset-Btn"
              >
                <span className="btn-text">Reset</span>
              </button>
              <button
                onClick={() => {
                  const payload = {
                    center_id: selectedCenter.join(","),
                    specialization_id: selectedSpecialties.join(","),
                    today: "",
                    nextday: "",
                    feesOrder: "",
                    selectFilterFlag: "applyFilter",
                    fromDate: "",
                    sex: selectedGenders,
                    expInYears: selectedExperience,
                    online: "N",
                    feesOrder: sortBy, // appliedSort,
                  };
                  setFilterPayload(payload);
                  setIsOpen(false);
                }}
                className="rbdButton"
              >
                <span className="btn-text">Apply</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {showOpdModal && (
        <OPdListPdf
          setshowOpdMOdal={handleDownload}
          doctors={doctorList}
          onclose={() => setshowOpdMOdal(false)}
          location={location}
        />
      )}
    </>
  );
}
