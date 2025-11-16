import { saveAs } from "file-saver";
import Papa from "papaparse";

export const downloadAllDoctorsInOneCSV = (doctors) => {
  const formattedDoctors = doctors.map(doc => ({
    Name: doc.name,
    Degree: doc.degree,
    Specialty: doc.specialty,
    Branch: doc.location,
    Experience: doc.experience,
    Fees: doc.fees,
    Contact: doc.contact,
    Rating: doc.rating,
    Reviews: doc.reviews,
    Languages: doc.languages?.join(", "),
    Availability: doc.availability ? "Available" : "Unavailable"
  }));

  const csv = Papa.unparse(formattedDoctors);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, "All_Doctors_From_RB_Diagnostic.csv");
};
