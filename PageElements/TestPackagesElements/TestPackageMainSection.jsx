import { useState, useEffect } from "react";
import { getDiscountedPrice } from "../OurPackagesPageElements/OurPackageMainSection";
import CompareModal from "../OurPackagesPageElements/CompareModal";
import useIsMobile from "../../Hooks/IsmobileHook";
import AnimatedText from "../../AnimatedText";
import rbdLogo from "../../Assets/rbdLogo.png";
import cornerIcon from "../../Assets/cornerIcon.png";

import { useCart } from "../../Contexts/Cart.contexts";

import "./TestPackageCss/TestPackageMainSectioin.css";
import { IoSearchOutline } from "react-icons/io5";
import png1 from "../../Assets/Medical doctor_ 1.png";

import PackageDetailsModal from "../OurPackagesPageElements/PackageDetailsModel";
import FloatingCompareBox from "../OurPackagesPageElements/FloatingCompareBox";
import { FaSearch } from "react-icons/fa";
import { GiHypodermicTest } from "react-icons/gi";

import { FaPhoneAlt } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { MdNoteAdd } from "react-icons/md";
import { getPackageList, getTestList } from "../../api/api";
import CustomPagination from "../../common/CustomPagination";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import toast from "react-hot-toast";
import CustomLoader from "../../common/loader/CustomLoader";
import { TruncateText } from "../../common/TruncateText";

export default function TestPackageMainSection() {
  const { addToCart, cartItems, setCartItems } = useCart();

  const [testList, setTestList] = useState([]); //testlist data store in state

  const [loading, setLoading] = useState(true);

  console.log("display test Data", testList);

  const discount = 11;

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width <= 768 && width > 480) {
        setRenderMode("dropdown");
      } else if (width <= 480) {
        setRenderMode("dropdown");
      } else {
        setRenderMode("buttons");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    fetchTestListData();
    // fetchPackageListData();
  }, []);

  // function to fetch test list data
  const fetchTestListData = async () => {
    const payload = {
      RBAuthKey: "RBDWAh!Q1s74e",
      Center_ID: "",
      search_key: "",
    };
    try {
      setLoading(true);
      const res = await getTestList(payload);
      const filterTests = res?.data?.data?.filter((item) => item.Package === "N");
      setTestList(filterTests || []);
    } catch (error) {
      console.error("Error fetching test list:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (packageData) => {
    if (packageData?.service_id === cartItems?.service_id) {
      toast.error("Item already in cart");
    }
    addToCart({
      id: packageData.service_id,
      product: packageData?.service_name,
      price: packageData.price,
      quantity: 1,
    });
  };

  const renderCard = (card, index) => {
    const isAdded =
      cartItems && cartItems.some((item) => item.id === card.service_id);
    const handleToggleCart = () => {
      if (isAdded) {
        // remove from cart
        setCartItems((prev) =>
          prev.filter((item) => item.id !== card.service_id)
        );
      } else {
        // add to cart
        // setCartItems((prev) => [...prev, { id: card.service_id, ...card }]);
        handleAddToCart(card);
      }
    };
    return (
      <div key={index} className="carouselCardWrapper">
        <div className="packageCard mainPackageCard wide-card">
          <div className="cornerImage">
            <div className="upperCardText">
              <img className="logoimg" src={rbdLogo} alt="RBD logo" />
            </div>
            <img
              src={cornerIcon}
              alt="corner icon"
              style={{ width: "3.5rem" }}
            />
          </div>

          <div className="cardTitlePack mainpackageTitlePack">
            <h2 style={{ color: "gray", fontSize: "16px" }}>
              <TruncateText text={card?.service_name} maxLength={20} />
            </h2>
          </div>

          <div className="priceSection">
            <h3 style={{ margin: "0",color: "gray" }}>&#8377; {card.price}</h3>
          </div>

          <div className="cardLowerSec">
            <button
              className="rbdButton"
              title="Click to View Details"
              onClick={() => handleViewDetails(card)}
            >
              <span className="btn-text">View Details</span>
            </button>

            <button
              className={`rbdButton addCartBtn ${isAdded ? "added" : ""}`}
              title={isAdded ? "Added" : "Item Added"}
              onClick={handleToggleCart}
            >
              <span className="btn-text">
                {isAdded ? "Added Item" : "Add to Cart"}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const [activeTab, setActiveTab] = useState("All");
  const [filters, setFilters] = useState({
    fasting: "",
    gender: "",
    ageRange: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const cardsPerPage = 27;
  const [searchResults, setSearchResults] = useState(null);
  const [testType, setTestType] = useState("all");

  const categories = [
    "All",
    "Heart",
    "Kidney",
    "Lungs",
    "Thyroid",
    "Liver",
    "Spinal Disc",
  ];

  // const getCardsForCategory = (category) => {
  //   if (category === "All") {
  //     return categories
  //       .filter((cat) => cat !== "All")
  //       .flatMap((cat) => getCardsForCategory(cat));
  //   }

  //   switch (category) {
  //     case "Heart":
  //       return [
  //         {
  //           title: "Basic Heart Checkup",
  //           TestsAndComp: ["5 Tests", "12 Components"],
  //           price: 1800,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-60",
  //           parameters: ["ECG", "Blood Pressure"],
  //         },
  //         {
  //           title: "Advanced Cardiac Profile",
  //           TestsAndComp: ["10 Tests", "25 Components"],
  //           price: 3500,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "40-70",
  //           parameters: ["Lipid Profile", "ECG"],
  //         },
  //         {
  //           title: "Basic Heart Checkup",
  //           TestsAndComp: ["5 Tests", "12 Components"],
  //           price: 1800,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-60",
  //           parameters: ["ECG", "Blood Pressure"],
  //         },
  //         {
  //           title: "Advanced Cardiac Profile",
  //           TestsAndComp: ["10 Tests", "25 Components"],
  //           price: 3500,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "40-70",
  //           parameters: ["Lipid Profile", "ECG"],
  //         },
  //         {
  //           title: "Basic Heart Checkup",
  //           TestsAndComp: ["5 Tests", "12 Components"],
  //           price: 1800,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-60",
  //           parameters: ["ECG", "Blood Pressure"],
  //         },
  //         {
  //           title: "Advanced Cardiac Profile",
  //           TestsAndComp: ["10 Tests", "25 Components"],
  //           price: 3500,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "40-70",
  //           parameters: ["Lipid Profile", "ECG"],
  //         },
  //       ];
  //     case "Kidney":
  //       return [
  //         {
  //           title: "Kidney Function Test (KFT)",
  //           TestsAndComp: ["6 Tests", "15 Components"],
  //           price: 1600,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "25-65",
  //           parameters: ["Creatinine", "Urea"],
  //         },
  //         {
  //           title: "Comprehensive Renal Profile",
  //           TestsAndComp: ["8 Tests", "20 Components"],
  //           price: 2600,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-70",
  //           parameters: ["KFT", "Urine Albumin"],
  //         },
  //       ];
  //     case "Spinal Disc":
  //       return [
  //         {
  //           title: "Spine MRI Screening",
  //           TestsAndComp: ["1 Test", "1 Component"],
  //           price: 4500,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "20-60",
  //           parameters: ["MRI - Lumbar Spine"],
  //         },
  //         {
  //           title: "Disc Degeneration Package",
  //           TestsAndComp: ["3 Tests", "5 Components"],
  //           price: 5200,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "30-65",
  //           parameters: ["X-Ray", "DEXA Scan"],
  //         },
  //       ];
  //     case "Liver":
  //       return [
  //         {
  //           title: "Liver Function Test (LFT)",
  //           TestsAndComp: ["7 Tests", "15 Components"],
  //           price: 1400,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "18-65",
  //           parameters: ["ALT", "AST"],
  //         },
  //         {
  //           title: "Comprehensive Liver Package",
  //           TestsAndComp: ["10 Tests", "22 Components"],
  //           price: 2900,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-70",
  //           parameters: ["LFT", "Hepatitis B & C"],
  //         },
  //         {
  //           title: "Liver Function Test (LFT)",
  //           TestsAndComp: ["7 Tests", "15 Components"],
  //           price: 1400,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "18-65",
  //           parameters: ["ALT", "AST"],
  //         },
  //         {
  //           title: "Comprehensive Liver Package",
  //           TestsAndComp: ["10 Tests", "22 Components"],
  //           price: 2900,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-70",
  //           parameters: ["LFT", "Hepatitis B & C"],
  //         },
  //         {
  //           title: "Liver Function Test (LFT)",
  //           TestsAndComp: ["7 Tests", "15 Components"],
  //           price: 1400,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "18-65",
  //           parameters: ["ALT", "AST"],
  //         },
  //         {
  //           title: "Comprehensive Liver Package",
  //           TestsAndComp: ["10 Tests", "22 Components"],
  //           price: 2900,
  //           fasting: "Yes",
  //           gender: "Any",
  //           ageRange: "30-70",
  //           parameters: ["LFT", "Hepatitis B & C"],
  //         },
  //       ];
  //     case "Thyroid":
  //       return [
  //         {
  //           title: "Thyroid Function Test",
  //           TestsAndComp: ["3 Tests", "3 Components"],
  //           price: 1000,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "18-65",
  //           parameters: ["TSH", "T3"],
  //         },
  //         {
  //           title: "Thyroid Advanced Panel",
  //           TestsAndComp: ["6 Tests", "8 Components"],
  //           price: 1800,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "18-65",
  //           parameters: ["TSH", "T3"],
  //         },
  //       ];
  //     case "Lungs":
  //       return [
  //         {
  //           title: "Pulmonary Function Test (PFT)",
  //           TestsAndComp: ["1 Test", "6 Components"],
  //           price: 1200,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "20-65",
  //           parameters: ["FEV1", "FVC"],
  //         },
  //         {
  //           title: "Comprehensive Lung Screening",
  //           TestsAndComp: ["4 Tests", "10 Components"],
  //           price: 3000,
  //           fasting: "No",
  //           gender: "Any",
  //           ageRange: "30-70",
  //           parameters: ["PFT", "Chest X-ray"],
  //         },
  //       ];
  //     default:
  //       return [];
  //   }
  // };

  const applyFilters = (cards) => {
    return cards.filter((card) => {
      const { fasting, gender, ageRange } = filters;
      return (
        (fasting ? card.fasting === fasting : true) &&
        (gender ? card.gender === gender : true) &&
        (ageRange ? card.ageRange === ageRange : true)
      );
    });
  };

  const handleResetFilters = () => {
    setTestType("all");
    setSearchQuery("");
    setSearchResults(null);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  const filteredBase = searchResults !== null ? searchResults : testList;

  function filterByTestType(cards) {
    if (testType === "single") {
      return cards.filter((card) => card.Package == "N");
    } else if (testType === "package") {
      return cards.filter((card) => card.Package == "Y");
    }
    return cards;
  }

  function sortByPrice(cards) {
    if (testType === "ascending") {
      return [...cards].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (testType === "descending") {
      return [...cards].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return cards;
  }

  // Chain: filter first, then sort if needed
  const filteredByType = filterByTestType(filteredBase);
  const filteredAndSorted = sortByPrice(filteredByType);

  // const allCards = applyFilters(getCardsForCategory(activeTab));
  // Filtering and pagination: filter first, then paginate

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const displayCards = filteredAndSorted.slice(
    indexOfFirstCard,
    indexOfLastCard
  );
  const totalPages = Math.ceil(filteredAndSorted.length / cardsPerPage);

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (card) => {
    // const cardWithToggle = {
    //     ...card,
    //     TestsAndComp: card.TestsAndComp.map((test) =>
    //         typeof test === 'string'
    //             ? {
    //                 name: test,
    //                 department: 'SEROLOGY',
    //                 reportTime: 0,
    //                 preparation: 'No special preparation',
    //                 serviceKey: `Service Key for ${test}`,
    //                 showDetails: false
    //             }
    //             : test
    //     ),
    //     toggleTest: (index) => {
    //         const updated = [...card.TestsAndComp];
    //         updated[index].showDetails = !updated[index].showDetails;
    //         setSelectedPackage({ ...cardWithToggle, TestsAndComp: updated });
    //     }
    // };
    // setSelectedPackage(cardWithToggle);
    setSelectedPackage(card);
    setIsModalOpen(true);
  };

  const [compareList, setCompareList] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const handleToggleCompare = (selectedCard) => {
    const alreadyInList = compareList.some(
      (c) => c.title === selectedCard.title
    );
    if (alreadyInList) {
      setCompareList(compareList.filter((c) => c.title !== selectedCard.title));
    } else {
      setCompareList([...compareList, selectedCard]);
    }
  };

  const [searchQuery, setSearchQuery] = useState("");

  // Search by service_name from API data (case-insensitive)
  const handleSearch = (query) => {
    const trimmedQuery = query.trim();
    setSearchQuery(query);

    if (!trimmedQuery) {
      setSearchResults(testList);
      setCurrentPage(1);
      return;
    }

    const lowerQuery = trimmedQuery.toLowerCase();
    const filteredCards = testList.filter((card) =>
      (card?.service_name || "").toLowerCase().includes(lowerQuery)
    );

    setSearchResults(filteredCards);
    setCurrentPage(1);
  };

  const handleCompare = (e) => {
    e.preventDefault();

    if (compareList.length < 2 || compareList.length > 3) {
      alert(`Select a minimum of 2 and a maximum of 3 packages to compare.`);
      return;
    }
    setShowCompareModal(true);
    setIsCompareModalOpen(false);
  };

  const [renderMode, setRenderMode] = useState("buttons");

  // 'all', 'single', 'package'
  // const displayCards = searchResults !== null ? searchResults : currentCards;

  useEffect(() => {
    setSearchResults(null);
  }, [filters, activeTab]);
  // function for checking test type
  // const filterByTestType = (cards) => {
  //   console.log("cards", cards);
  //   if (testType === "single") {
  //     return cards.filter((card) => card.Package == "N");
  //   } else if (testType === "package") {
  //     return cards.filter((card) => card.Package == "Y");
  //   }
  //   return cards;
  // };

  // displayCards is now filtered and paginated above

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResults(null);
  };

  return (
    <>
      <div className="ourPackageContainer">
        <div className="ourPackageUpperSection">
          <AnimatedText tag="h2" type="words" y={30} className="rb-title">
            Comprehensive Diagnostic Tests
          </AnimatedText>

          <p className="paraText">
            At RB Diagnostic, we offer an extensive range of tests covering all
            major health parameters. From routine screenings to advanced
            diagnostics,{" "}
          </p>
          <p className="paraText">
            our tests are designed to deliver accurate results with the highest
            precision—empowering you and your doctor to make informed health
            decisions at every step.
          </p>
        </div>

        <div className="midNavButtons">
          {/* {renderMode === "dropdown" ? (
            <select
              className="mobileDropdown"
              value={activeTab}
              onChange={(e) => {
                setActiveTab(e.target.value);
                setCurrentPage(1);
              }}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          ) : (
            <div
              className={`buttonContainer ${
                renderMode === "singleColumn" ? "columnView" : ""
              }`}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  className={`navBtn ${activeTab === category ? "active" : ""}`}
                  onClick={() => {
                    setActiveTab(category);
                    setCurrentPage(1);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          )} */}
        </div>

        <div className="searchBarWrapper">
          <GiHypodermicTest
            className="inputIcon"
            style={{ marginLeft: "1rem" }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search for tests..."
          />
          {searchQuery && (
            <CloseOutlinedIcon
              fontSize="small"
              style={{ color: "red" }}
              onClick={handleClearSearch}
            />
          )}
          <SearchOutlinedIcon fontSize="medium" style={{ color: "gray" }} />

          {/* <button
                        className="rbdButton"
                        onClick={() => handleSearch(searchQuery)}>
                        <span className="btn-text"> <FaSearch className="searchIcontest" /> Search</span>
                    </button> */}
        </div>

        <div className="packageBodySection">
          <div className="packageBodyLeftSection">
            {isMobile ? (
              <>
                <div className="mobileTestButtons">
                  <div className="mobile-option">
                    <div className="mobile-option-icon">
                      <FaPhoneAlt size={20} color="#f56a00" />
                    </div>
                    <div className="mobil-option-right">
                      <div className="mobile-option-text">
                        <strong>Call our Patient Support team to book</strong>
                        <p>Our team will help and guide you</p>
                      </div>
                      <IoIosArrowForward size={20} />
                    </div>
                  </div>

                  <div className="mobile-option">
                    <div className="mobile-option-icon">
                      <FaWhatsapp size={24} color="#25d366" />
                    </div>
                    <div className="mobil-option-right">
                      <div className="mobile-option-text">
                        <strong>Book through WhatsApp</strong>
                        <p>to book a test, say Hi</p>
                      </div>
                      <IoIosArrowForward size={20} />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* FILTERS */}
                <div className="filterSection">
                  <div className="filterHeader">
                    <p style={{ margin: 0, fontSize: "16px" }}>Filter By</p>
                    {/* <IoSearchOutline
                      size={20}
                      style={{
                        width: "1.5rem",
                        height: "1.5rem",
                        backgroundColor: "#01CAB8",
                        borderRadius: "50%",
                        padding: "5px",
                      }}
                    /> */}
                  </div>

                  <hr />

                  <label htmlFor="all" className="filter-class">
                    <input
                      style={{ marginRight: "1.5rem" }}
                      type="radio"
                      id="single"
                      name="testType"
                      value="all"
                      checked={testType === "all"}
                      onChange={() => setTestType("all")}
                    />
                    All({testList.length})
                  </label>

                  <label htmlFor="all" className="filter-class">
                    <input
                      style={{ marginRight: "1.5rem" }}
                      type="radio"
                      id="single"
                      name="testType"
                      value="single"
                      checked={testType === "single"}
                      onChange={() => setTestType("single")}
                    />
                    Single Test
                  </label>

                  {/* <label htmlFor="all" className="filter-class">
                    <input
                      style={{ marginRight: "1.5rem" }}
                      type="radio"
                      id="package"
                      name="testType"
                      value="package"
                      checked={testType === "package"}
                      onChange={() => setTestType("package")}
                    />
                    Package
                  </label> */}

                  <div
                    className="filterButtonsSec"
                    style={{ display: "flex", justifyContent: "flex-end" }}
                  >
                    <button
                      className="rbdButton reset-Btn"
                      onClick={handleResetFilters}
                    >
                      <span className="btn-text">Reset</span>
                    </button>
                  </div>
                </div>
              </>
            )}

            <div className="filterSection">
              <div className="filterHeader">
                <p style={{ margin: 0, fontSize: "16px" }}>Sort By</p>
              </div>
              <hr />
              <label htmlFor="all" className="filter-class">
                <input
                  style={{ marginRight: "1.5rem" }}
                  type="radio"
                  id="ascending"
                  name="ascending"
                  value="ascending"
                  checked={testType === "ascending"}
                  onChange={() => setTestType("ascending")}
                />
                Price: Ascending
              </label>

              <label htmlFor="all" className="filter-class">
                <input
                  style={{ marginRight: "1.5rem" }}
                  type="radio"
                  id="descending"
                  name="testType"
                  value="descending"
                  checked={testType === "descending"}
                  onChange={() => setTestType("descending")}
                />
                Price: Descending
              </label>

              <div className="filterButtonsSec">
                <button
                  className="rbdButton reset-Btn"
                  onClick={handleResetFilters}
                >
                  <span className="btn-text">Reset</span>
                </button>
              </div>
            </div>

            <div className="mainLeftDoctorImage">
              <img src={png1} alt="Doctor png" />
            </div>
          </div>

          {/* CARDS */}

          <div className="mainPackageCardSection">
            {loading ? (
              <div style={{ textAlign: "" }}>
                <CustomLoader />
              </div>
            ) : (
              
              displayCards.map((card, index) => renderCard(card, index))
            )}
            {/* {displayCards.map((card, index) => renderCard(card, index))} */}

            <PackageDetailsModal
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              packageData={selectedPackage}
            />
          </div>
        </div>
        {/* PAGINATION */}
        {/* {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="arrowBtn"
                        >
                            ‹
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={page === currentPage ? 'activePage' : ''}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="arrowBtn"
                        >
                            ›
                        </button>
                    </div>
                )} */}
        <CustomPagination
          totalPages={totalPages}
          currentPage={currentPage}
          onChange={handlePageChange}
        />
      </div>

      <FloatingCompareBox
        compareList={compareList}
        onCompareClick={handleCompare}
      />

      {showCompareModal && (
        <CompareModal
          compareList={compareList}
          onClose={() => setShowCompareModal(false)}
        />
      )}
    </>
  );
}
