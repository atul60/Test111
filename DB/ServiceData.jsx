// Pulmonology
import pulmonologyImg1 from '../Assets/Frame 2.png';
import pulmonologyImg2 from '../Assets/Frame 3.png';
import pulmonologyImg3 from '../Assets/Frame 2-1.png';

// Gastroenterology
import endoscopyImg from '../Assets/Endoscopy.png';
import colonoscopyImg from '../Assets/Colonoscopy.png';
import sigmoidoscopyImg from '../Assets/sigmoidoscopy.png';
import fibroscanImg from '../Assets/Fibroscan.png';

// Physiotherapy
import pt1 from '../Assets/pt1.png'
import pt2 from '../Assets/pt2.png'
import pt3 from '../Assets/pt3.png'

// Ophthalmology
import om1 from '../Assets/powerCheckUp.jpeg';
import om2 from '../Assets/om2.png';
import om3 from '../Assets/om3.png';
import om4 from '../Assets/om4.png';
import om5 from '../Assets/VisionRefraction.webp';
import om6 from '../Assets/Intraocular.jpg';

// Homecare
import hc1 from '../Assets/hc1.png';
import hc2 from '../Assets/hc2.png';
import hc3 from '../Assets/hc3.png';

// Dermatology
import dl1 from '../Assets/Hydrafacial.jpg';
import dl2 from '../Assets/dl2.png';
import dl3 from '../Assets/dl3.png';
import dl4 from '../Assets/dl4.png';
import dl5 from '../Assets/ChemicalPeel.webp';

// Dialysis
import ds1 from '../Assets/ds1.png';
import ds2 from '../Assets/ds2.png';
import ds3 from '../Assets/dializer.jpeg';
import ds4 from '../Assets/dializerType.jpg';

// Dental
import dn1 from '../Assets/dn1.png';
import dn2 from '../Assets/dn2.png';
import dn3 from '../Assets/dn3.png';
import dn4 from '../Assets/dn4.png';
import dn5 from '../Assets/Extraction.jpg';

// Neurology
import nl1 from '../Assets/nl1.png';
import nl2 from '../Assets/nl2.png';
import nl3 from '../Assets/nl3.png';
import nl4 from '../Assets/nl4.png';
import nl5 from '../Assets/nl5.png';
import nl6 from '../Assets/nl6.png';

// Radiology
import rl1 from '../Assets/rl1.png';
import rl2 from '../Assets/rl2.png';
import rl3 from '../Assets/rl3.png';
import rl4 from '../Assets/rl4.png';
import rl5 from '../Assets/DigitalMammography.png';
import rl6 from '../Assets/bmd.jpg';


// pathology
import pl1 from '../Assets/pl1.jpg';
import pl2 from '../Assets/pl2.jpg';
import pl3 from '../Assets/pl3.jpg';

// urology
import ul1 from '../Assets/ulUroflowMeters.webp';
import ul2 from '../Assets/ul2.jpg';
import ul3 from '../Assets/ul3.jpg';
// import ul4 from '../Assets/ul4.jpg';

// cardiology
import cdl1 from '../Assets/cardiology/cdlHigh1.jpg';
import cdl2 from '../Assets/cardiology/cdlHigh2.jpg';
import cdl3 from '../Assets/cardiology/cdlHigh3.jpg';
import cdl4 from '../Assets/cardiology/cdlHigh4.jpg';
import cdl5 from '../Assets/cardiology/cdlHigh5.jpg';


//// Portable Equipment
import pe1 from '../Assets/portableEcg.jpg';
import pe2 from '../Assets/xray.webp';



const ServiceData = {
  Pulmonology: {
    intro: "Our pulmonology experts use PFT, DLCO, and FeNO testing to assess lung capacity and inflammation, then customize treatments for asthma, COPD, or fibrosis—helping you breathe deeply and live actively.",
    services: [
      {
        title: "PFT",
        color: "black",
        description:
          "Pulmonary Function Tests (PFTs) are noninvasive breathing tests that determine how well your lungs work. They measure the volume of air inhaled and exhaled and how effectively oxygen moves from the lungs to the bloodstream. PFTs help diagnose or monitor conditions like asthma, chronic obstructive pulmonary disease (COPD) and pulmonary fibrosis. During the test, you blow into a mouthpiece while sensors record your airflow. The results provide doctors with detailed information on lung health and guide treatment decisions. PFTs are typically quick and painless, offering valuable data that help doctors tailor respiratory care.",
        image: pulmonologyImg1
      },
      {
        title: "DLCO Test",
        color: "black",
        description:
          "DLCO is a lung function test that measures how effectively oxygen transfers from the air sacs in your lungs into the blood. During the test, you inhale a small, harmless amount of carbon monoxide, and the machine calculates how much is absorbed into the bloodstream. This indicates your lung’s gas exchange efficiency. DLCO helps diagnose or monitor conditions like emphysema, pulmonary fibrosis or anemia that affect oxygen uptake. It’s one type of PFT and provides specific insight into lung performance.",
        image: pulmonologyImg2
      },
      {
        title: "Feno Test",
        color: "black",
        description:
          "A FeNO test is a simple, noninvasive breath test that measures the level of nitric oxide in the exhaled air. Nitric oxide is a marker of airway inflammation, so higher FeNO levels often indicate inflamed airways, commonly seen in asthma. Doctors use FeNO testing to help diagnose asthma and monitor how well asthma medications are controlling inflammation. During the test, a patient breathes slowly into a handheld device that measures nitric oxide in the breath, giving immediate feedback on airway inflammation levels.",
        image: pulmonologyImg3
      }
    ]
  },

  Gastroenterology: {
    intro: "With endoscopy, colonoscopy, sigmoidoscopy, and FibroScan, we inspect your digestive tract and evaluate liver health, diagnosing reflux, polyps, or fatty liver, then guiding you back to comfortable digestion.",
    services: [
      {
        title: "Endoscopy",
        color: "black",
        description:
          "Endoscopy is a procedure using a thin, flexible tube with a light and camera (an endoscope) to view the inside of the digestive tract. It allows doctors to directly inspect organs such as the esophagus, stomach and small intestine. Endoscopies help diagnose issues like ulcers, inflammation or tumors, and doctors can often treat some problems immediately (for example, removing a polyp or stopping bleeding during the exam). This minimally invasive test provides clear images on a monitor, aiding in both diagnosis and treatment of digestive tract conditions.",
        image: endoscopyImg
      },
      {
        title: "Colonoscopy",
        color: "black",
        description:
          "A colonoscopy is a procedure that uses a long, flexible scope with a camera to examine the entire large intestine (colon). It lets doctors inspect the colon lining and detect problems like polyps, inflammation, or cancer. Colonoscopy is commonly used to screen for colon cancer and to investigate symptoms such as rectal bleeding or chronic abdominal pain. If abnormalities are found, doctors can often remove polyps or take tissue samples (biopsies) during the same exam. This makes colonoscopy a valuable tool for diagnosing and preventing serious colon conditions.",
        image: colonoscopyImg
      },
      {
        title: "Sigmoidoscopy",
        color: "black",
        description:
          "A sigmoidoscopy is a diagnostic procedure similar to a colonoscopy but only examines the lower part of the large intestine (the sigmoid colon and rectum). A flexible tube with a light and camera is inserted through the anus to view this area. Sigmoidoscopy is often used to investigate causes of rectal bleeding, persistent diarrhea or other lower bowel symptoms. During the test, doctors can take tissue samples or remove polyps in this section. Since it focuses on the distal colon, the preparation and exam are generally shorter than for a full colonoscopy.",
        image: sigmoidoscopyImg
      },
      {
        title: "Fibroscan",
        color: "black",
        description:
          "FibroScan is a noninvasive imaging test that uses ultrasound waves to measure the stiffness of the liver. It helps detect and stage liver fibrosis (scarring) often due to chronic liver disease. During the test, a probe applied to the skin over the liver emits painless vibrations. The FibroScan machine measures how quickly these waves travel through the liver tissue; stiffer tissue (from scarring) transmits waves faster. This provides a numerical reading of liver stiffness. FibroScan avoids the need for biopsy and can be repeated to monitor liver health.",
        image: fibroscanImg
      }
    ]
  },

  Radiology: {
    intro: "Our radiologists utilize X‑ray, ultrasound, CT, and MRI to produce detailed images and rapid reports, pinpointing fractures, tumors, or organ anomalies to guide precise diagnoses and accelerate treatment.",
    services: [
      {
        title: "USG",
        color: "black",
        description:
          "Ultrasound (USG) is a safe, noninvasive imaging test that uses high-frequency sound waves to create real-time pictures of organs and structures inside the body. A handheld probe is moved over the skin (usually with gel) and sends sound waves into the body; the echoes are converted to images. Ultrasound can examine the heart, liver, kidneys, blood vessels, and a developing fetus during pregnancy. It’s widely used because it doesn’t involve radiation and can reveal issues like gallstones, tumors or pregnancy status. Ultrasound images help doctors diagnose problems and guide treatments (for example, checking blood flow or guiding needle biopsies).",
        image: rl1
      },
      {
        title: "CT Scan",
        color: "black",
        description:
          "A CT scan is an imaging test that uses a series of X-ray images and a computer to create detailed cross-sectional pictures of your body. It provides high-resolution images of bones, organs and blood vessels. CT scans are painless and noninvasive. They are often used to detect injuries or diseases that may not appear on regular X-rays, such as tumors, internal bleeding, or blockages. A CT scan can reveal the size and shape of organs or abnormal growths, helping doctors diagnose conditions and plan treatments more accurately.",
        image: rl3
      },
      {
        title: "X-ray",
        color: "black",
        description:
          "X-ray imaging uses a small dose of ionizing radiation to create pictures of the inside of your body. Bones and teeth show up clearly, so X-rays are often used to check for fractures, joint issues or dental cavities. They also reveal conditions like pneumonia or lung tumors on chest X-rays. For an X-ray exam, you stand or lie still while a machine sends a narrow beam of X-rays through your body onto a detector. Dense tissues (bones) block more X-rays and appear white on the image, while softer tissues appear gray. Doctors interpret these images to diagnose injuries.",
        image: rl2
      },

      {
        title: "Digital Mammography",
        color: "black",
        description:
          "Digital mammography is an advanced breast imaging test that uses low-dose X-rays to create detailed images of breast tissue. It is an essential screening tool for the early detection of breast cancer, even before a lump can be felt. The digital system captures clear images that can be enhanced, stored, and easily compared with past exams for accurate monitoring. This quick, non-invasive test helps detect abnormalities like lumps, calcifications, or structural changes, guiding further diagnosis or biopsy if needed.",
        image: rl5
      },
      {
        title: "BMD (Bone Mineral Density Scan)",
        color: "black",
        description:
          "A BMD scan, also known as a DEXA scan, measures bone mineral density to assess bone strength and the risk of osteoporosis or fractures. Using a low-dose X-ray, the scan evaluates the density of bones, usually in the hip and spine, providing vital information about bone health. The procedure is simple, painless, and takes only a few minutes. BMD testing is recommended for people at risk of bone loss, such as postmenopausal women or older adults, to help plan treatments that maintain strong, healthy bones.",
        image: rl6
      },
      {
        title: "MRI",
        color: "black",
        description:
          "MRI is a diagnostic imaging test that produces high-resolution images of structures inside the body using powerful magnets and radio waves. It is painless and noninvasive, and does not use any ionizing radiation. During the exam, you lie on a table that slides into a cylindrical scanner. The strong magnetic field aligns hydrogen atoms in your body, and radio waves cause them to emit signals that are recorded. MRI is particularly good for viewing the brain, spinal cord, muscles and joints, helping doctors diagnose a wide range of conditions.",
        image: rl4
      }
    ]
  },

  Neurology: {
    intro: "Our neurodiagnostic suite features EEG, NCV, EMG, RNST, VEP, and BERA to map brain, nerve, and muscle function, identifying seizures, neuropathy, or hearing disorders for targeted neurological care.",
    services: [
      {
        title: "NCV",
        color: "black",
        description:
          "An NCV test measures how fast electrical signals travel along a nerve. Electrodes on the skin stimulate a nerve with small electrical pulses, and the responses are recorded. NCV shows how well the nerve conducts the impulse. This helps doctors identify nerve damage or disorders, such as neuropathies or carpal tunnel syndrome. NCV is typically performed when patients have unexplained numbness, tingling or weakness, as it pinpoints nerve injury or demyelination. Multiple nerves can be tested in one session to localize problems precisely.",
        image: nl1
      },
      {
        title: "EMG",
        color: "black",
        description:
          "EMG measures the electrical activity of muscles in response to nerve stimulation. A small needle electrode is inserted into a muscle, and muscle activity is recorded at rest and during voluntary movement. EMG tests how well nerves and muscles work together and provides information about muscle health. Doctors use EMG to detect neuromuscular problems. It can identify conditions like neuropathies (nerve disorders) or myopathies (muscle diseases) by revealing abnormal electrical patterns. EMG is often performed when patients have unexplained muscle weakness, twitching or numbness.",
        image: nl2
      },
      {
        title: "EEG",
        color: "black",
        description:
          "EEG is a test that records the electrical activity of the brain. Small electrode discs are placed on the scalp to measure brain wave patterns. EEG captures the electrical signals produced by brain cells when they communicate. It is commonly used to help diagnose conditions that affect brain function, such as epilepsy (seizure disorders), sleep disorders or brain inflammation. The test is painless and noninvasive, and the patient may rest or perform tasks (like reading or looking at lights) while the EEG records the brain’s activity.",
        image: nl3
      },
      {
        title: "RNST",
        color: "black",
        description:
          "RNST is an electrodiagnostic procedure used to assess the neuromuscular junction. During RNST, electrodes deliver a series of mild electrical pulses to a nerve, and the muscle response is recorded for each stimulus. The test evaluates how well signals are transmitted from nerve to muscle over repeated stimulation. RNST is commonly used to detect disorders like myasthenia gravis, where nerve-to-muscle signaling weakens after repeated use. If muscle responses decline over the series of stimulations, it indicates a transmission problem at the neuromuscular junction.",
        image: nl4
      },
      {
        title: "VEP",
        color: "black",
        description:
          "VEP is a test that measures the brain’s electrical response to visual stimuli. During a VEP, the patient looks at a pattern or flashing lights on a screen. Electrodes placed on the back of the head (over the visual cortex) record the brain waves that are produced in response. The test evaluates the visual pathways from the eyes to the brain. VEP can detect issues like optic nerve damage or lesions along the visual pathway, such as those seen in multiple sclerosis or unexplained vision loss.",
        image: nl5
      },
      {
        title: "BERA",
        color: "black",
        description:
          "BERA (also known as BAER) is a test that measures how the brainstem processes sound. In a BERA test, earphones play a series of clicking sounds while electrodes on the scalp record the brain’s electrical activity in response to each click. The resulting waveform shows how sound signals travel from the ear through the auditory nerve to the brainstem. BERA is used to detect hearing loss (especially in infants or uncooperative patients) and to identify issues with the auditory nerve or brain pathways that could affect hearing.",
        image: nl6
      }
    ]
  },

  Dental: {
    intro: "Our dental team delivers preventive cleanings, teeth whitening, orthodontics, root canals, and implants with advanced techniques and gentle care to protect oral health and create lasting, confident smiles.",
    services: [
      {
        title: "Root Canal",
        color: "black",
        description:
          "A root canal (endodontic therapy) is a dental procedure used to treat infection or inflammation in the pulp (the innermost soft tissue) of a tooth. The dentist or endodontist removes the infected pulp, cleans and disinfects inside the tooth, then fills and seals the canals. Usually a crown is placed afterward to restore the tooth’s shape and strength. Root canals relieve pain from deep decay or injury and save the natural tooth from extraction. With proper care, a tooth that has had a root canal can last a lifetime.",
        image: dn1
      },
      {
        title: "Scaling",
        color: "black",
        description:
          "Dental scaling is a common procedure to remove plaque, tartar, and bacteria from the tooth surfaces and below the gumline. Using ultrasonic instruments or manual scalers, the dentist or hygienist thoroughly cleans the teeth to prevent or treat gum disease (gingivitis and periodontitis). Scaling helps reduce inflammation, prevent cavities, and maintain fresh breath. Regular scaling, combined with proper brushing and flossing, is essential for healthy gums and teeth.",
        image: dn2
      },
      {
        title: "Filling",
        color: "black",
        description:
          "A dental filling restores a tooth damaged by decay back to its normal shape and function. During the procedure, the dentist removes the decayed portion of the tooth and fills the space with a suitable material, such as composite resin, amalgam, or ceramic. Fillings prevent further decay, protect the tooth’s structure, and help maintain comfortable chewing. Modern filling techniques match the color of natural teeth, providing a seamless look.",
        image: dn3
      },
      {
        title: "Extraction",
        color: "black",
        description:
          "Tooth extraction is the removal of a tooth that cannot be saved due to severe decay, damage, infection, or overcrowding. Extractions may be simple or surgical, depending on the tooth’s position and condition. The dentist numbs the area to ensure the procedure is painless and provides aftercare instructions to promote healing and avoid complications. Extractions help prevent the spread of infection and may be the first step in treatment plans like braces or implants.",
        image: dn5
      },
      {
        title: "Dental Implants",
        color: "black",
        description:
          "Dental implants are artificial tooth roots (usually titanium posts) that are surgically placed into the jawbone to replace missing teeth. Once the implant integrates with the bone, a dentist attaches a custom crown (or bridge/denture) on top. The result looks and functions like a natural tooth, allowing you to chew normally. Implants help maintain jawbone strength and prevent shifting of adjacent teeth. Although implant placement involves surgery and a healing period, with proper care an implant can last many years and often a lifetime.",
        image: dn4
      }
    ]
  },

  Dialysis: {
    intro: "Our dialysis center offers hemodialysis, peritoneal dialysis, HDF, and CAPD with personalized protocols, expert nursing, and continuous monitoring to maintain kidney function, balance fluids, and enhance patient comfort.",
    services: [
      {
        title: "Hemodialysis",
        color: "black",
        description:
          "Hemodialysis is a treatment for kidney failure that uses a machine and filter to clean waste and excess fluid from the blood. During the procedure, blood is taken from the body (through a vein access) and passed through an artificial kidney (dialyzer). The dialyzer removes toxins, extra salt and water from the blood, and the cleaned blood is returned to the body. This process helps control blood pressure and maintain the body’s electrolyte balance. Hemodialysis is usually done three times a week for several hours per session, in a dialysis center or at home.",
        image: ds1
      },
      {
        title: "Treatment Process",
        color: "black",
        description:
          "Each hemodialysis session usually lasts about three to four hours and is typically done three times a week, depending on the patient’s medical needs and the nephrologist’s advice. Before each session, vital signs are checked and the access site is prepared under sterile conditions. Throughout the procedure, our trained staff monitors blood flow, machine settings, and patient comfort closely to ensure safe and effective dialysis. Any necessary adjustments are made immediately to maintain stability and efficiency",
        image: ds2
      },
      {
        title: "Dialyzer Choices",
        color: "black",
        description:
          `We provide patients with the option of single-use or medically approved multi-use dialyzers, allowing them to choose based on comfort, safety, and cost-effectiveness:

Single-use dialyzers
• Offer maximum sterility
• Provide a fresh filter for every session
• Reduce any risk of cross-contamination

Multi-use dialyzers
• Carefully cleaned and disinfected
• Reused only for the same patient
• Follow strict safety and quality guidelines

This approach ensures both safety and flexibility while upholding the highest standards of care.
`,
        image: ds3
      },
      {
        title: "Patient Support and Care",
        color: "black",
        description:
          "Our dedicated dialysis team includes experienced nephrologists, trained nurses, and skilled technicians who supervise every session from start to finish. We provide continuous patient education on managing diet, fluids, and medications along with dialysis. We also guide patients on how to care for their access site and follow lifestyle adjustments that support treatment success. Our goal is to help every patient feel supported, informed, and confident while maintaining the best possible quality of life.",
        image: ds4
      }
    ]
  },

  Dermatology: {
    intro: "Our dermatologists treat acne, psoriasis, perform skin biopsies, laser therapy, and chemical peels—tailoring each approach to restore healthy, radiant skin and address your unique dermatologic concerns.",
    services: [
      {
        title: "Hydra Facial",
        color: "black",
        description:
          "Hydra Facial is a non-invasive, multi-step treatment that deeply cleanses, exfoliates, and hydrates the skin. Using a special device, dead skin cells and impurities are removed while serums containing antioxidants and moisturizers are infused into the skin. This treatment helps unclog pores, improve skin tone and texture, and leave the face looking fresh and glowing. Hydra Facial is gentle, suitable for all skin types, and requires no downtime, making it popular for regular skin maintenance.",
        image: dl1
      },
      {
        title: "Psoriasis Care",
        color: "black",
        description:
          "Psoriasis care focuses on managing a chronic skin condition that causes red, scaly patches. Treatments aim to reduce skin inflammation, scaling and discomfort. Topical therapies (like steroid creams, vitamin D ointments or moisturizers) are often first steps. In-office options include light therapy (UVB phototherapy) to slow the rapid skin cell growth. For more severe cases, doctors may prescribe oral or injected medications (like methotrexate or biologic drugs) that suppress the overactive immune response. A good psoriasis care plan includes regular skin moisturization and avoiding triggers to improve skin appearance and comfort.",
        image: dl2
      },
      {
        title: "Skin Biopsy",
        color: "black",
        description:
          "A skin biopsy is a procedure where a small sample of skin is removed and sent to a lab for examination. This is often done when a dermatologist suspects a particular condition (such as skin cancer, infection or an unusual rash) and needs confirmation. Depending on the case, the doctor may shave off a thin layer of skin, punch out a circular piece, or cut out a larger sample. The tissue is then analyzed microscopically. Skin biopsies provide definitive information about skin issues, helping guide appropriate treatment. The procedure is quick and typically done in the clinic with local anesthesia.",
        image: dl3
      }
      ,
      {
        title: "Laser Therapy",
        color: "black",
        description:
          "Laser therapy in dermatology uses focused beams of light to treat various skin concerns. Different types of lasers target different tissues: some are used to remove unwanted hair by destroying hair follicles, while others are used to reduce wrinkles, scars or stretch marks by stimulating collagen production beneath the skin. Vascular lasers target red or brown discolorations (like rosacea, spider veins or pigmented lesions) by delivering light absorbed by blood or pigment. Laser treatments are typically quick and precise. They can significantly improve skin texture, tone or hair removal, though multiple sessions may be needed.",
        image: dl4
      },
      {
        title: "Chemical Peel",
        color: "black",
        description:
          "A chemical peel is a cosmetic skin-resurfacing treatment in which a chemical solution is applied to exfoliate the top layers of skin. Over a few days, the outer layer peels away, revealing smoother, regenerated skin beneath. Chemical peels vary in depth — light, medium, or deep — depending on the skin concern. They help treat fine lines, acne scars, uneven pigmentation, and rough skin texture. Light peels gently exfoliate, while deeper peels reach the lower skin layers to target more stubborn wrinkles or scars. After healing, the skin appears fresher, tighter, and more evenly toned.",
        image: dl5
      },
    ]
  },

  Homecare: {
    intro: "Our homecare team provides in‑home nursing, physiotherapy, and palliative services with compassionate support, medication management, mobility exercises, and symptom relief to enhance comfort and independence.",
    services: [
      {
        title: "Nursing Services",
        color: "black",
        description:
          "Nursing services at home provide professional medical care in a patient’s own home. Licensed nurses visit or stay with patients to perform tasks like administering medications or IV fluids, changing dressings, monitoring vital signs and managing treatments. They also educate patients and families about care routines, diet and exercise needed for recovery or chronic conditions. Home nursing helps people recuperate after surgery or during illness in a familiar environment. This service ensures proper medical support outside the hospital, improving comfort and continuity of care.",
        image: hc1
      },
      // {
      //   title: "Physiotherapy",
      //   color: "black",
      //   description:
      //     "Physiotherapy (physical therapy) in homecare involves a trained therapist working with patients at home to improve mobility and function. The therapist designs personalized exercise programs, performs hands-on treatments (like massage or joint mobilization) and advises on posture and body mechanics. Therapy can include balance training, strength exercises, or use of assistive devices. Home physiotherapy is commonly used to help people recover from injuries or surgeries (such as knee replacement), or to manage chronic conditions like arthritis or after a stroke. Regular sessions help patients regain independence and reduce pain in daily activities.",
      //   image: hc2
      // },
      {
        title: "Palliative Care",
        color: "black",
        description:
          "Palliative care in the home is specialized medical care for people with serious illnesses, focusing on relieving symptoms and stress to improve quality of life. The home care team includes doctors, nurses and other specialists who work with your regular medical providers. They help manage pain, nausea, breathing difficulties and other symptoms, and provide emotional and practical support to patients and families. Palliative care can be offered alongside curative treatments at any stage of illness. Its goal is to improve comfort, help patients live as actively as possible, and support family members during difficult times.",
        image: hc3
      }
    ]
  },

  Ophthalmology: {
    intro: "Our ophthalmologists perform cataract surgery, LASIK, glaucoma screening, and retinal imaging using state‑of‑the‑art technology and personalized care to preserve vision and sharpen visual clarity.",
    services: [
      {
        title: "Power Check-Up",
        color: "black",
        description:
          "A power check-up, also known as a vision screening or refraction check, measures the eye’s focusing ability to detect refractive errors like nearsightedness, farsightedness, or astigmatism. Using a phoropter and trial lenses, the eye specialist determines the most accurate prescription for eyeglasses or contact lenses. Routine power check-ups help track vision changes over time and ensure patients enjoy clear, comfortable sight for daily activities.",
        image: om1
      },
      {
        title: "Glaucoma Screening",
        color: "black",
        description:
          " Glaucoma screening is a series of painless diagnostic tests to detect early signs of optic nerve damage and increased intraocular pressure, which can lead to irreversible vision loss. These evaluations include tonometry to measure eye pressure, ophthalmoscopy to inspect the optic nerve, perimetry (visual field testing) to assess peripheral vision, and pachymetry to gauge corneal thickness. By combining these assessments, eye specialists identify glaucoma risk factors before symptoms appear. Early detection allows timely initiation of treatment—such as medicated eye drops, laser therapy, or surgery—to slow disease progression and preserve long‑term visual function.",
        image: om2
      },
      {
        title: "Diabetic Retinopathy Screening",
        color: "black",
        description:
          "Diabetic retinopathy screening focuses on identifying retinal damage caused by diabetes. Persistently high blood sugar levels can weaken or damage tiny blood vessels in the retina, leading to vision problems or blindness. Screening includes a detailed retinal examination using ophthalmoscopy or digital fundus photography to detect bleeding, swelling, or abnormal vessel growth. Early detection enables timely treatment like laser therapy or injections to prevent further damage and preserve sight.",
        image: om3
      }
      ,
      {
        title: "Retinal Examination",
        color: "black",
        description:
          "A comprehensive retinal examination is an essential part of routine eye health check-ups. Using an ophthalmoscope or special diagnostic lenses, the ophthalmologist carefully inspects the retina, macula, and optic nerve at the back of the eye. This helps detect early signs of retinal conditions such as macular degeneration, retinal tears, or vessel abnormalities. If any issues are found, additional tests or treatments can be planned promptly to safeguard vision.",
        image: om4
      }
      ,
      {
        title: "Vision Refraction",
        color: "black",
        description:
          "Vision refraction is a simple yet essential eye exam that measures how light rays bend as they pass through the eye’s lens and cornea to reach the retina. Using a phoropter and trial lenses, the eye specialist determines the exact prescription for eyeglasses or contact lenses to correct refractive errors like nearsightedness, farsightedness, or astigmatism. Accurate refraction testing helps patients achieve sharp, comfortable vision for everyday activities.",
        image: om5
      }
      ,
      {
        title: "Intraocular Pressure Measurement",
        color: "black",
        description:
          "Intraocular pressure (IOP) measurement is a key test used to check the fluid pressure inside the eye. Elevated IOP is one of the main risk factors for glaucoma and can damage the optic nerve if left untreated. Using non-contact tonometry (air-puff test) or handheld tonometers, specialists quickly and painlessly measure eye pressure to detect abnormalities. Regular IOP checks help diagnose glaucoma early and monitor the effectiveness of treatments that keep eye pressure within a safe range to protect vision.",
        image: om6
      }
    ]
  },

  Physiotherapy: {
    intro: "Our physiotherapists employ manual therapy, electrotherapy, and exercise programs tailored to your needs—reducing pain, improving joint mobility, rebuilding strength, and empowering you to achieve lasting functional independence.",
    services: [
      {
        title: "Manual Therapy",
        color: "black",
        description:
          "Manual therapy comprises hands‑on techniques—such as joint mobilization, soft tissue massage, myofascial release, and manipulation—applied by a trained physiotherapist to alleviate pain, restore joint mobility, and improve tissue flexibility. By targeting restrictions in muscles, tendons, ligaments, and joint capsules, manual therapy reduces stiffness and promotes circulation, facilitating the body’s natural healing processes. Therapists assess movement patterns, identify dysfunctional areas, and apply precise pressure or stretching motions to realign structures and decrease muscle tension. Integrated with therapeutic exercises, manual therapy helps patients recover from injuries, manage chronic musculoskeletal conditions, and enhance physical performance.",
        image: pt1
      },
      {
        title: "Electrotherapy",
        color: "black",
        description:
          "Electrotherapy uses controlled electrical currents delivered through skin‑surface electrodes to stimulate nerves and muscles, modulate pain, and accelerate tissue healing. Modalities include TENS (transcutaneous electrical nerve stimulation) for pain relief, NMES (neuromuscular electrical stimulation) to activate weakened muscles, and interferential therapy to address deep‑tissue discomfort. By influencing nerve conduction and blood flow, electrotherapy reduces inflammation, eases muscle spasms, and promotes nutrient delivery to injured areas. Sessions are customized in intensity, frequency, and duration according to individual needs. Often combined with exercise and manual techniques, electrotherapy supports rehabilitation following surgery, injury, or in managing chronic pain syndromes.",
        image: pt2
      },
      {
        title: "Exercise Therapy",
        color: "black",
        description:
          "Exercise therapy involves personalized movement programs designed to restore strength, flexibility, balance, and endurance under the guidance of a physiotherapist. After a thorough assessment, therapists prescribe targeted exercises—such as stretching, resistance training, proprioceptive drills, and functional activities—that address specific impairments and functional goals. Progressive exercise loads encourage tissue remodeling, joint stability, and cardiovascular fitness. Patients learn proper form, posture, and body mechanics to prevent reinjury and optimize daily performance. Regular, supervised sessions are complemented by home‑exercise regimens, empowering individuals to manage chronic conditions (like arthritis), recover from orthopedic surgery, or rehabilitate sports injuries with measurable, long‑term gains.",
        image: pt3
      }
    ]
  },

  Pathology: {
    intro: "Our pathology department provides comprehensive diagnostic services, including clinical pathology, histopathology, cytopathology, and molecular diagnostics. We ensure accurate detection and monitoring of diseases through advanced testing, skilled pathologists, and quality control for reliable results that guide effective treatment.",
    services: [
      {
        title: "Clinical Pathology",
        color: "black",
        description:
          "Clinical pathology involves laboratory analysis of blood, urine, and other body fluids to diagnose and monitor a wide range of diseases. Routine tests like complete blood counts (CBC), blood glucose, electrolytes, liver and kidney function tests, and urinalysis help detect infections, anemia, metabolic disorders, and organ dysfunction. Clinical pathology labs use automated analyzers and microscopic examination to deliver precise results. Reports aid physicians in early diagnosis, treatment planning, and disease management for both acute and chronic conditions.",
        image: pl1
      },
      {
        title: "Histopathology",
        color: "black",
        description:
          "Histopathology is the microscopic examination of tissue samples (biopsies or surgical specimens) to detect disease at the cellular level. After collection, tissues are preserved, sectioned, stained, and examined by pathologists to identify abnormalities like inflammation, tumors, or cancer. Histopathology is vital for cancer diagnosis, staging, and treatment decisions. Detailed reports provide information on cell types, tumor margins, and disease spread, supporting surgeons and oncologists in tailoring therapy for better outcomes.",
        image: pl2
      },
      {
        title: "Cytopathology",
        color: "black",
        description:
          "Cytopathology focuses on the study of individual cells to screen for and diagnose diseases. The most common example is the Pap smear, used to detect precancerous or cancerous changes in the cervix. Fine Needle Aspiration Cytology (FNAC) is another technique where a thin needle collects cell samples from lumps or masses for examination. Cytopathology allows early detection of cancers and infections with minimal invasiveness. Results help doctors plan further tests or treatments if needed.",
        image: pl3
      }
    ]
  },

  Urology: {
    intro: "Our urology department offers essential diagnostic and screening services for urinary tract health, focusing on early detection and management of common urological concerns through advanced testing like uroflowmetry, expert consultations, and supportive care.",
    services: [
      {
        title: "Uroflowmetry",
        color: "black",
        description:
          "Uroflowmetry is a simple, non-invasive test that measures how well urine flows from the bladder. It records flow rate, volume, and the time taken to empty the bladder. This test helps detect urinary obstructions, prostate enlargement, urethral strictures, or bladder dysfunction. Patients urinate into a special device called a flowmeter, which provides an automatic flow report for the urologist to analyze. Uroflowmetry helps plan further investigations or treatments if abnormal flow patterns are detected.",
        image: ul1
      },
      {
        title: "Urological Consultation",
        color: "black",
        description:
          "A urological consultation involves a detailed assessment of urinary symptoms like frequent urination, weak stream, burning, or difficulty passing urine. Our specialists take a complete medical history, perform a physical examination, and recommend appropriate tests like uroflowmetry or urine analysis to identify the underlying cause. Early diagnosis helps prevent complications and ensures patients receive personalized care and guidance.",
        image: ul2
      },
      {
        title: "Basic Screening & Follow-up",
        color: "black",
        description:
          "Routine urology screenings help monitor urinary health, especially for people with recurring urinary tract infections (UTIs), age-related prostate concerns, or bladder control issues. Follow-up appointments allow the urologist to review test results, adjust medications, or suggest lifestyle modifications. Patient education on hydration, hygiene, and bladder habits forms part of our preventive approach to maintain good urinary tract health.",
        image: ul3
      },
      // {
      //   title: "Male Infertility",
      //   color: "black",
      //   description:
      //     "Male infertility can result from low sperm count, poor sperm motility, hormonal imbalances, or blockages. Diagnosis involves semen analysis, hormone tests, and imaging. Treatment may include medication to correct hormonal issues, surgical procedures like varicocelectomy to treat enlarged veins in the scrotum, or sperm retrieval techniques for assisted reproductive technologies (ART) like IVF or ICSI. Counseling and advanced fertility solutions help couples achieve parenthood goals.",
      //   image: ul4
      // }
    ]
  },

  Cardiology: {
    intro: "Our cardiology department offers advanced diagnostic tests and monitoring to assess heart health, detect abnormalities early, and guide effective treatment plans for a range of heart and vascular conditions under the care of experienced cardiologists.",
    services: [
      {
        title: "Echocardiography (ECHO)",
        color: "black",
        description:
          "Echocardiography is a non-invasive ultrasound test that uses sound waves to create moving images of the heart’s chambers, valves, and blood flow. ECHO helps assess heart structure, pumping capacity, valve function, and detect conditions like heart failure, congenital defects, or valve disorders. It is painless, safe, and provides real-time information that guides diagnosis and treatment decisions. Stress echocardiography combines ECHO with exercise or medication to evaluate how the heart works under stress.",
        image: cdl1
      },
      {
        title: "Electrocardiogram (ECG)",
        color: "black",
        description:
          "An ECG is a simple, quick test that records the electrical activity of the heart through electrodes placed on the chest, arms, and legs. It shows the heart’s rhythm, rate, and electrical conduction patterns. ECG helps detect arrhythmias, heart attacks, previous heart damage, and electrolyte imbalances. It is often the first test performed for chest pain or palpitations. Results guide doctors in deciding if further tests or treatments are needed.",
        image: cdl2
      },
      {
        title: "Treadmill Test (TMT)",
        color: "black",
        description:
          "The TMT, or stress test, evaluates how the heart responds to physical exertion. The patient walks or runs on a treadmill while ECG, blood pressure, and heart rate are continuously monitored. This test can reveal hidden coronary artery disease, assess exercise tolerance, and guide safe exercise levels for patients with known heart conditions. It helps cardiologists detect reduced blood flow to the heart that may not show up when the patient is at rest.",
        image: cdl3
      },
      {
        title: "Holter Monitoring",
        color: "black",
        description:
          "Holter monitoring is a continuous ECG recording over 24 to 48 hours while the patient goes about daily activities. It detects intermittent arrhythmias, silent ischemia, or unexplained fainting that may not be captured during a standard ECG. Patients wear a small portable device that records heart rhythms for a full day or longer. The data is then analyzed by cardiologists to identify irregularities and plan appropriate management.",
        image: cdl4
      },
      {
        title: "Ambulatory Blood Pressure Monitoring (ABPM)",
        color: "black",
        description:
          "ABPM measures blood pressure at regular intervals over 24 hours while the patient continues normal activities. It provides a more accurate picture than a single clinic reading by detecting fluctuations, nighttime hypertension, or white-coat hypertension. ABPM is useful for diagnosing resistant hypertension, evaluating treatment effectiveness, and preventing complications from uncontrolled blood pressure. It supports tailored therapy to maintain optimal heart health.",
        image: cdl5
      }
    ]
  },

  "Portable Services": {
    intro: "Our portable diagnostic equipment brings essential testing directly to the patient’s bedside or home, ensuring timely care and added convenience for those who may have mobility challenges or require urgent assessments.",
    services: [
      {
        title: "Portable ECG",
        color: "black",
        description:
          "A portable ECG (Electrocardiogram) machine records the heart’s electrical activity quickly and accurately outside a traditional diagnostic room. This compact device helps detect irregular heartbeats, cardiac conditions, or chest pain causes in real time at the patient’s location. Portable ECGs are especially valuable for elderly patients, emergency care, or home visits, allowing doctors to monitor heart rhythms and make timely treatment decisions without delay.",
        image: pe1
      },
      {
        title: "Portable X-Ray",
        color: "black",
        description:
          "A portable X-ray unit allows high-quality imaging to be performed wherever the patient is — in hospital wards, intensive care units, or even at home when needed. This mobile equipment captures clear images of bones, lungs, or joints without moving critically ill or immobile patients. Portable X-rays help diagnose fractures, infections, or chest conditions quickly and safely, supporting prompt treatment and reducing patient discomfort from unnecessary transfers.",
        image: pe2
      }
    ]
  },

  Xray: {
    intro: "Our imaging specialists provide a range of X ray techniques—such as standard digital radiography, contrast-enhanced X ray, and spectral or dual energy X ray imaging—to deliver clear, diagnostic-quality insights into bone, tissue, and vascular structures while enabling precise clinical decisions.",
    services: [
      {
        title: "Standard Digital Radiography (Plain Radiography)",
        color: "black",
        description:
          "Standard digital radiography, or plain X ray, is a noninvasive imaging test that uses low-dose X rays and digital detectors to create static, high-resolution images of bones, soft tissue, and organs. It’s widely used to detect fractures, arthritis, lung infections like pneumonia, and foreign objects. During the test, the patient is positioned between the X ray source and detector, and a single X ray beam passes through the body to form an image instantly on screen. The procedure typically takes under five minutes, is completely painless, and requires no special preparation. These crisp images are instrumental in guiding diagnosis and treatment planning. ",
        image: 'https://www.news-medical.net/image-handler/picture/2018/11/shutterstock_407506846.jpg'
      },
      {
        title: "Contrast Enhanced X Ray (Radiography with Contrast)",
        color: "black",
        description:
          "Contrast-enhanced X ray uses an ingestible, injectable, or rectally administered radiocontrast agent—such as iodine or barium—to highlight anatomical structures that standard X rays cannot visualize well. It’s particularly useful for evaluating the gastrointestinal tract, urinary system, or vascular anatomy. After contrast is administered, multiple X ray images are taken to observe the passage or distribution of the dye. Though slightly longer in duration, the procedure remains noninvasive and safe. These enhanced images help clinicians identify blockages, ulcers, malformations, or vascular anomalies that ordinary radiography might miss. ",
        image: 'https://centersurgentcare.net/wp-content/uploads/2025/06/contrast-x-rays-for-gastrointestinal-imaging-tests.jpg'
      },
      {
        title: "Spectral/Dual Energy X Ray Imaging",
        color: "black",
        description:
          "Spectral or dual energy X ray imaging acquires images using two different energy levels of X rays to differentiate tissue composition and improve contrast resolution. This technology allows for better characterization of materials—such as distinguishing calcium from iodine—or suppressing bone shadows to visualize soft tissues more clearly. Though higher in complexity, it typically involves no greater patient discomfort than a standard X ray. The technique is valuable in evaluating trauma cases, vascular calcifications, or complex bone lesions. It enhances diagnostic accuracy and aids in more refined clinical decision-making. ",
        image: 'https://marketing.webassets.siemens-healthineers.com/809c29734c523420/15b235945a12/v/a47062c8c166/siemens-healthineers-computed-tomography-somatom-x.cite-lung-imaging-7.jpg'
      }
    ]
  },
  BMD: {
    intro: "Our bone health specialists use advanced BMD techniques—such as central DXA, peripheral DXR, and dual energy laser augmented scanning—to precisely evaluate bone strength, assess osteoporosis or fracture risk, and guide personalized prevention or treatment plans.",
    services: [
      {
        title: "Central Dual energy X ray Absorptiometry",
        color: "black",
        description:
          "Central DXA is the gold standard, noninvasive scan that uses two X ray beams at different energies to measure bone mineral density at key sites like the lumbar spine and hip. Results are converted into T scores and Z scores, allowing classification of osteoporosis or osteopenia based on WHO standards. During the test, you lie on a padded table while the scanning arm passes over these areas. The procedure generally takes around 10–20 minutes, emits very low radiation, and is painless. Central DXA offers reliable insight that helps clinicians diagnose bone loss and monitor treatment.",
        image: 'https://i.sstatic.net/fBBDk.png'
      },
      {
        title: "Peripheral Digital X ray Radiogrammetry",
        color: "black",
        description:
          "DXR is a BMD assessment technique that measures cortical bone thickness—typically in the hand—using a standard digital X ray image and texture analysis to derive bone density and porosity. After positioning your hand on the imaging plate, the device captures an image, and software converts bone measurements into T  and Z scores. The method is swift, noninvasive, and painless. Though peripheral, DXR serves as an effective screening tool or adjunct when central DXA is unavailable, helping detect early bone thinning and aiding fracture risk evaluation. ",
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYD8mUFegUPtpIssoz5ZsgRdqxsl6WwBDxNQ&s'
      },
      {
        title: "DXA + Laser Thickness Measurement",
        color: "black",
        description:
          "DXL improves upon standard DXA by adding a precise laser measurement of tissue thickness during scanning, which enhances accuracy in estimating bone density by better separating bone, muscle, and fat. As the scanner moves across the wrist or peripheral region, both dual energy X rays and laser data are collected. While slightly more complex, the procedure remains noninvasive, quick, and painless. DXL technology reduces soft tissue interference and delivers more reliable bone density values—especially valuable in patients with high body fat or atypical anatomy. ",
        image: 'https://img.medscape.com/pi/features/slideshow-slide/chest-x-ray/fig1.jpg'
      },
    ]
  },
  DigitalMammography: {
    intro: "Our breast imaging team employs multiple advanced mammography modalities—such as conventional 2D digital mammography, 3D breast tomosynthesis, and contrast enhanced spectral mammography—to enhance early detection, improve diagnostic accuracy, and tailor care based on breast density and clinical needs.",
    services: [
      {
        title: "Full Field Digital Mammography",
        color: "black",
        description:
          "2D FFDM is the classic, noninvasive breast X ray exam, using low dose radiation to produce high resolution static images from two standard views. It’s widely used for routine screening and detection of microcalcifications, masses, and architectural distortions. During the procedure, each breast is gently compressed between plates while X rays capture internal structures. The test is quick—typically under 15 minutes—and may cause mild discomfort. FFDM delivers immediate images that help physicians identify early breast changes and guide further evaluation or follow-up. ",
        image: 'https://www.mgcancerhospital.com/wp-content/uploads/2023/03/3D-Mammography-1.png'
      },
      {
        title: "Digital Breast Tomosynthesis",
        color: "black",
        description:
          "Also known as DBT, tomosynthesis acquires multiple X ray projections in a sweeping arc and reconstructs them into thin slice “3D” images, reducing tissue overlap. This method enhances cancer detection—especially in dense breast tissue—and lowers recall rates by improving lesion visibility. You’ll experience a procedure similar to standard mammography, often with slightly less compression, and total exam time is comparable. Although it involves a modest increase in radiation, new synthetic 2D image techniques keep dose at or near standard levels. DBT supports more precise diagnosis and fewer unnecessary callbacks. ",
        image: 'https://www.insideprecisionmedicine.com/wp-content/uploads/2024/09/Tomosynthesis-1799926176-696x464.jpg'
      },
      {
        title: "Contrast Enhanced Spectral Mammography",
        color: "black",
        description:
          "CEM combines intravenous iodine contrast with dual energy X ray acquisition to highlight vascular uptake in suspicious breast lesions—offering both anatomical and perfusion information in a single session. After contrast injection, low  and high energy images are taken within minutes and processed into recombined images that emphasize abnormal enhancements. The procedure remains noninvasive and similar to routine mammography in patient experience, though it slightly increases radiation and requires contrast use. CEM improves detection accuracy—particularly in dense breasts or equivocal cases—and may approach the performance of MRI in preoperative staging and treatment monitoring. ",
        image: 'https://www.mtmi.net/sites/default/files/styles/960x610/public/2024-04/Contrast%20Enhanced%20Spectral%20Mammography%20%28CESM%29%20Webinar.png.webp?itok=5uaI065n'
      }
    ]
  },
};

export default ServiceData;
