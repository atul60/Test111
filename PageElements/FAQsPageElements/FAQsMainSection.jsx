import { useState, useEffect } from "react";
import "./FAQsPageElementsCss/FAQsMainSection.css";
import AnimatedText from "../../AnimatedText";
import { getFaqCategory } from "../../api/api";
import { logDOM } from "@testing-library/dom";
import { getFaqdetails } from "../../api/api";

export default function FAQsMainSection() {
  const [activeTab, setActiveTab] = useState("General Queries");
  const [openIndex, setOpenIndex] = useState(null);
  const [faqCategory, setFaqCategory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [faqData, setFaqDetails] = useState([]);

  //
  //  calling api  getFaqCategory
  useEffect(() => {
    fetchFaqCategoryData();
  }, []);

  const fetchFaqCategoryData = async () => {
    const payload = {};
    try {
      setLoading(true);
      const res = await getFaqCategory(payload);
      if (res?.data?.message === "success") {
        const apiData = res?.data?.data || [];

        if (apiData.length > 0) {
          //fetch data in faqcategory
          setActiveTab(apiData[0].faqCategoryId); // set default active tab when enter the page
          setFaqCategory(apiData);
          setMessage(""); // clear message when data found
        } else {
          // set empty array when data not found
          setFaqCategory([]);
          setMessage("No data found"); // set message when data not found
        }
      } else {
        setFaqCategory([]);
        setMessage("Problem on API");
      }

      console.log("res.data===>", res?.data);
    } catch (error) {
      console.error("Error fetching  faq data :", error);
    } finally {
      setLoading(false);
    }
  };

  console.log("faqCategoryData=====>kkkkkk", faqCategory);

  //call api getFaqdetails

  // when changes active tab then trigger the function and fire the api
  useEffect(() => {
    if (activeTab) {
      fetchGetFaqDetails(activeTab);
    }
  }, [activeTab]);

  const fetchGetFaqDetails = async (categoryId) => {
    const payload = { faqCategoryId: categoryId };

    try {
      setLoading(true);
      const res = await getFaqdetails(payload);
      if (res?.data?.message === "success") {
        const apiData = res?.data?.data || [];

        if (apiData.length > 0) {
          //fetch data in getFaqdetails
          setFaqDetails(apiData);
          setMessage(""); // clear message when data found
        } else {
          // set empty array when data not found
          setFaqDetails([]);
          setMessage("No data found"); // set message when data not found
        }
      } else {
        setFaqDetails([]);
        setMessage("Problem on API");
      }

      console.log("res.data===>", res?.data);
    } catch (error) {
      console.error("Error fetching  faq data :", error);
    } finally {
      setLoading(false);
    }
  };
  const categories = [...faqCategory];
  console.log("categoris==>", categories);

  const toggleFAQ = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="faqMainContainer">
      <div className="ourPackageUpperSection">
        <AnimatedText
          tag="h2"
          type="words"
          y={30}
          className="rb-title ourpackageTitle"
        >
          FAQs
        </AnimatedText>
        <div className="textParaSection">
          <p className="paraText faqPara">
            RB Diagnostic offers a comprehensive range of health check-up
            packages tailored for every stage of life.
            <br />
            Each package is designed by experts to provide accurate insights and
            support preventive healthcare, ensuring timely diagnosis and better
            health outcomes.
          </p>
        </div>
      </div>

      {/* Desktop Buttons */}

      <div className="midNavButtons desktop-only">
        {faqCategory.map((category) => (
          <button
            key={category.faqCategoryId}
            className={`navBtn ${
              activeTab === category.faqCategoryId ? "active" : ""
            }`}
            onClick={() => {
              // set active tab
              setActiveTab(category.faqCategoryId);
              // or category.faqHeader if you want text
              setOpenIndex(null);
            }}
          >
            {category.faqHeader}
          </button>
        ))}
      </div>

      {/* mobile Buttons */}

      <div className="mobileDropdownContainer mobile-only">
        <select
          className="faqDropdown"
          value={activeTab}
          onChange={(e) => {
            setActiveTab(e.target.value);
            setOpenIndex(null);
          }}
        >
          {categories.map((category) => (
            <option key={category.faqCategoryId} value={category.faqCategoryId}>
              {category.faqHeader}
            </option>
          ))}
        </select>
      </div>

      <h3 className="faqHeading">Frequently Asked Question</h3>

      <div
        className={`faqGrid ${faqData?.length === 1 ? "singleItemCenter" : ""}`}
      >
        {/* Column 1 (even indices) */}
        <div className="faqColumn">
          {faqData
            ?.filter((_, i) => i % 2 === 0)
            .map((faq, index) => {
              const actualIndex = index * 2;
              return (
                <div
                  className={`faqItem ${
                    openIndex === actualIndex ? "open" : ""
                  }`}
                  key={faq.FaqId}
                >
                  <div
                    className="faqQuestion"
                    onClick={() => toggleFAQ(actualIndex)}
                  >
                    <span>{faq.FaqName}</span>
                    <button className="toggleIcon">
                      {openIndex === actualIndex ? "−" : "+"}
                    </button>
                  </div>
                  {openIndex === actualIndex && (
                    <div
                      className="faqAnswer"
                      dangerouslySetInnerHTML={{ __html: faq.FaqDesc }}
                    />
                  )}
                </div>
              );
            })}
        </div>

        {/* Column 2 (odd indices) */}
        <div className="faqColumn">
          {faqData
            ?.filter((_, i) => i % 2 !== 0)
            .map((faq, index) => {
              const actualIndex = index * 2 + 1;
              return (
                <div
                  className={`faqItem ${
                    openIndex === actualIndex ? "open" : ""
                  }`}
                  key={faq.FaqId}
                >
                  <div
                    className="faqQuestion"
                    onClick={() => toggleFAQ(actualIndex)}
                  >
                    <span>{faq.FaqName}</span>
                    <button className="toggleIcon">
                      {openIndex === actualIndex ? "−" : "+"}
                    </button>
                  </div>
                  {openIndex === actualIndex && (
                    <div
                      className="faqAnswerWrapper"
                      dangerouslySetInnerHTML={{ __html: faq.FaqDesc }}
                    />
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
