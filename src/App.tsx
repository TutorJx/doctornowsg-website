import React, { useMemo, useState, useEffect } from "react";

/* =========================================================
   Cloudinary helper + Carousel (images are Cloudinary-ready)
   ========================================================= */
const CLOUD_NAME = "dwppxvexs";

/**
 * cld(url, { w, h, crop, gravity, dpr, fmt, q })
 * - Applies Cloudinary transforms to Cloudinary URLs only.
 * - Non-Cloudinary URLs are returned unchanged.
 */
function cld(
  url,
  {
    w,
    h,
    crop = "fill",
    gravity = "auto",
    dpr = "auto",
    fmt = "auto",
    q = "auto",
  } = {}
) {
  if (!url || !url.includes("res.cloudinary.com")) return url;
  const tfms = [
    `f_${fmt}`,
    `q_${q}`,
    `dpr_${dpr}`,
    w ? `w_${w}` : null,
    h ? `h_${h}` : null,
    crop ? `c_${crop}` : null,
    gravity ? `g_${gravity}` : null,
  ]
    .filter(Boolean)
    .join(",");
  return url.replace("/upload/", `/upload/${tfms}/`);
}

const CAROUSEL_IMAGES = [
  "https://res.cloudinary.com/dwppxvexs/image/upload/v1762509111/MlHMCDS_-_Imgur_ecso5u.png",
  "https://res.cloudinary.com/dwppxvexs/image/upload/v1762509127/QbvazHk_-_Imgur_aag3jy.png",
  "https://res.cloudinary.com/dwppxvexs/image/upload/v1762509133/sizti4n_-_Imgur_j6obll.jpg",
];

function AutoCarousel({ images }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length]);

  return (
    <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden">
      {images.map((raw, i) => (
        <img
          key={i}
          src={cld(raw, { w: 1600, h: 480 })}
          alt={`Slide ${i + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
          loading="lazy"
        />
      ))}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === idx ? "bg-white" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ======================================
   Brand + External URLs (editable here)
   ====================================== */
const CRM_LOGIN =
  "https://doctornowsg.zcrmportals.com/portal/doctornowsg/crm/login.sas";

const BRAND = {
  name: "DoctorNowSG",
  email: "doctornowsg@gmail.com",
  phone: "(+65) 8938 8812",
  address: "47 Tanglin Halt Road, #01-35 S141047",
  hours: "Working Hours: 10 am to 5 pm",
  registrationForm:
    "https://forms.zohopublic.com/doctornowsg1/form/PatientRegistrationForm/formperma/8tva_ZDCeMyoUCQvQX-kncPO0eD1tk3HjQI2uhdRPjA",
  supportDesk: "https://doctornowsg.zohodesk.com/portal/en/home",
  logo: "https://res.cloudinary.com/dwppxvexs/image/upload/v1762509351/DNS_logo_without_background_msvxoe.jpg",
};

/* ======================================================
   Iframe-safe external navigation (CodeSandbox-friendly)
   ====================================================== */
function safeExternalNavigate(url) {
  try {
    // If we’re inside an iframe (e.g., Codesandbox preview), break out to top.
    if (window.top && window.top !== window.self) {
      window.top.location.href = url;
      return;
    }
  } catch (_) {
    /* Some sandboxes block window.top access */
  }
  // Fallback: open a clean new tab
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ============================
   Data: Specialties & Doctors
   ============================ */
const SPECIALTIES = [
  "Cardiology",
  "Gastroenterology",
  "Ophthalmology",
  "Orthopaedics & Spine",
  "Neurosurgery",
  "Pain Management",
  "General Practice (GP)",
  "Neurology",
  "Plastic Surgery",
  "Dermatology",
  "ENT (Otolaryngology)",
  "Urology",
  "General Surgery",
  "Obstetrics & Gynaecology",
  "Paediatrics",
  "Endocrinology",
  "Oncology",
  "Internal Medicine",
];

const DOCTORS = [
  // --- New Doctors (Johor) ---
  {
    id: "ng-kwang-how",
    name: "Dr Ng Kwang How",
    specialty: "Cardiology",
    subtitle: "Consultant Cardiologist",
    hospital: "Bandar Dato' Onn Specialist Hospital",
    tags: ["Heart Health", "Cardiovascular", "Patient-Centered Care"],
    bio: "Meet Dr. Ng Kwang How, our dedicated and highly skilled Consultant Cardiologist. With a passion for heart health and patient-centered care, Dr. Ng brings years of experience in managing and treating a wide range of cardiovascular conditions.\n\nMBBS (IMU), MRCP (UK), FRCP(Edin), FRCP (London), AM(Mal), Fellowship in Coronary & Peripheral Interventional Cardiology (Mal)",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762510111/Ng_Kwang_How_xwpd8w.png",
  },
  {
    id: "goh-kian-liang",
    name: "Dr Goh Kian Liang",
    specialty: "Orthopaedics & Spine",
    subtitle: "Consultant Orthopaedic Surgeon (Musculoskeletal Oncology)",
    hospital: "Bandar Dato' Onn Specialist Hospital",
    tags: ["Bone Tumours", "Soft Tissue", "Oncology", "Trauma"],
    bio: "Meet Dr. Goh Kian Liang, an Orthopaedic Surgeon with a sub specialty in Musculoskeletal Oncology. He is dedicated to providing comprehensive care for patients with bone and soft tissue tumours, as well as other complex orthopaedic conditions.\n\nSpecialties:\n• Musculoskeletal Tumours (Bone and Soft Tissue)\n• Fracture and Trauma Management\n• Joint and Limb Reconstruction\n• Orthopaedic Oncology Surgery\n• General Orthopaedic Conditions\n\nMD (UNIMAS), M. ORTH (IIUM)",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762510113/Goh_Kian_Liang_kuzq47.png",
  },
  {
    id: "tan-zi-han",
    name: "Dr Tan Zi Han",
    specialty: "Neurosurgery",
    subtitle: "Consultant Neurosurgeon",
    hospital: "Bandar Dato' Onn Specialist Hospital",
    tags: ["Brain Surgery", "Spine", "Minimally Invasive", "Neuro"],
    bio: "Dr. Tan Zi Han is a dedicated and highly skilled Consultant Neurosurgeon with expertise in the management of brain, spine, and nerve disorders. He specializes in minimally invasive neurosurgical and spinal procedures, offering patients advanced treatments with faster recovery and improved outcomes.\n\nSpecialties:\n• Brain and Spine Surgery\n• Minimally Invasive Neurosurgery\n• Complex Spine Surgery\n• Brain Tumour and Skull Base Surgery\n• Stroke and Aneurysm Management\n• Nerve and Peripheral Nerve Disorders\n• Head and Spinal Trauma Management\n\nMD (UMS, Malaysia), MRCSEd (UK), M Surgery (USM, Malaysia)",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762510112/Tan_Zi_Han_eiv84m.png",
  },
  {
    id: "lam-mun-wei",
    name: "Dr Lam Mun Wei",
    specialty: "Ophthalmology",
    subtitle: "Consultant Ophthalmologist",
    hospital: "Bandar Dato' Onn Specialist Hospital",
    tags: ["Cataract", "Glaucoma", "Diabetic Retinopathy", "Eye Care"],
    bio: "Meet Dr. Lam Mun Wei, a skilled and compassionate Consultant Ophthalmologist dedicated to protecting and preserving your vision. With extensive training and a patient-first approach, she provides comprehensive care for a wide range of eye conditions, from routine check-ups to complex medical and surgical treatments.\n\nSpecialties:\n• Cataract Surgery: Offering modern surgical techniques to restore clear vision\n• Glaucoma Management: Providing comprehensive care for this common eye condition\n• Diabetic Retinopathy: Specializing in the treatment of retinal complications from diabetes\n• General Eye Care: Handling a full spectrum of eye health needs, from eye pain to blurry vision\n\nMBBS (MANIPAL), MMED (USM), CMIA (NIOSH)",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762510111/Lam_Mun_Wei_vozf8f.png",
  },

  // --- SG Specialists (Cloudinary) ---
  {
    id: "goh-yaw-chong",
    name: "Dr Goh Yaw Chong",
    specialty: "Gastroenterology",
    subtitle: "Senior Consultant in General Surgery",
    hospital: "Private Practice (Visiting Senior Consultant at SGH)",
    tags: ["Endoscopy", "Laparoscopic Surgery", "GI Surgery"],
    bio: "Senior Consultant in gastrointestinal & laparoscopic surgery, endoscopy, and endoluminal therapy. PhD (Edinburgh). Visiting Senior Consultant at SGH.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508749/LTGZ8hM_-_Imgur_sb06x1.png",
  },
  {
    id: "john-hsiang",
    name: "Dr John Hsiang",
    specialty: "Gastroenterology",
    subtitle: "Senior Consultant Gastroenterologist & Hepatologist",
    hospital: "Private Practice",
    tags: ["Liver", "Endoscopy", "Digestive Disorders"],
    bio: "20+ years in liver & digestive care; Otago Medical School; specialist training at Prince of Wales Hospital (HK). Patient-centred and education-focused.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508786/NH2b0Bh_-_Imgur_cdmw0u.png",
  },
  {
    id: "xu-yan-ping",
    name: "Dr Xu Yan Ping",
    specialty: "Ophthalmology",
    subtitle: "Senior Consultant Eye Surgeon & Glaucoma Specialist",
    hospital: "Private Practice",
    tags: ["Cataract", "Glaucoma", "Minimally Invasive"],
    bio: "Glaucoma & cataract specialist; advanced training in SG & Australia. Fluent in English, Mandarin, Teochew, Malay.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508757/7diQzti_-_Imgur_ni3zyz.png",
  },
  {
    id: "roy-tan",
    name: "Dr Roy Tan",
    specialty: "Ophthalmology",
    subtitle: "Fellowship-Trained Oculoplastic & Orbital Surgeon",
    hospital: "Cornerstone Eye Centre",
    tags: ["Oculoplastic", "Eyelid Disorders", "Eye Tumours"],
    bio: "Oculoplastics & orbital surgery; fellow of RCOphth (UK). Trained in Amsterdam. Precision, empathy, patient-centric.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508748/StMAtBJ_-_Imgur_lcoama.png",
  },
  {
    id: "nivan-loganathan",
    name: "Dr Nivan Loganathan",
    specialty: "Pain Management",
    subtitle: "Consultant Anaesthesiologist & Pain Physician",
    hospital: "Private Practice",
    tags: ["Chronic Pain", "Interventional"],
    bio: "Evidence-based interventional pain solutions for chronic and complex pain conditions.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=640&auto=format&fit=crop",
  },
  {
    id: "aravind-kumar",
    name: "Dr Aravind Kumar",
    specialty: "Orthopaedics & Spine",
    subtitle: "Orthopaedic & Spine Surgeon",
    hospital: "Parkway East Hospital & Mount Elizabeth Novena Hospital",
    tags: ["Sports", "Spine", "Minimally Invasive"],
    bio: "Minimally invasive spinal surgery for slipped discs, fractures, tumours, degenerative diseases.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508752/7qvbB4H_-_Imgur_cmypmd.png",
  },
  {
    id: "bernard-lau",
    name: "Dr Bernard Lau",
    specialty: "Orthopaedics & Spine",
    subtitle: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    hospital: "Private Practice",
    tags: ["Foot & Ankle", "Minimally Invasive", "Sports Injuries"],
    bio: "15+ years; subspecialty in foot & ankle; advanced training in Melbourne; academic roles at NUS & NTU.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508748/88ImFoS_-_Imgur_gb1cre.png",
  },
  {
    id: "bryan-wang",
    name: "Dr Bryan Wang",
    specialty: "Orthopaedics & Spine",
    subtitle: "Fellowship-Trained Orthopaedic Surgeon",
    hospital: "Private Practice",
    tags: ["Shoulder", "Knee", "Sports Injuries"],
    bio: "Shoulder/elbow/knee; former Senior Consultant at CGH; Clinical Assistant Professor at Duke-NUS.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508755/MlETJLo_-_Imgur_oaeenf.png",
  },
  {
    id: "colum-nolan",
    name: "Dr Colum Nolan",
    specialty: "Orthopaedics & Spine",
    subtitle: "Senior Consultant Neurosurgeon & Spine Specialist",
    hospital: "Oxford Spine & Neurosurgery Centre",
    tags: ["Spine", "Minimally Invasive", "Spinal Navigation"],
    bio: "Ex NNI Spine Programme lead; focuses on minimally invasive spine, navigation; tumour/degenerative/trauma.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508749/djaOq8w_-_Imgur_ivq8j5.png",
  },
  {
    id: "gowreeson-thevendran",
    name: "Dr Gowreeson Thevendran",
    specialty: "Orthopaedics & Spine",
    subtitle: "Consultant Orthopaedic Surgeon (Foot & Ankle)",
    hospital: "Island Orthopaedics (Mount Elizabeth & Mount Alvernia)",
    tags: ["Foot & Ankle", "Sports", "Minimally Invasive"],
    bio: "UK-trained; pioneered Magnezix bioresorbable implants in Asia; active educator.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508748/wmHLyHg_-_Imgur_rlex9o.png",
  },
  {
    id: "james-wee",
    name: "Dr James Wee",
    specialty: "Orthopaedics & Spine",
    subtitle: "Dual Subspecialty-Trained Orthopaedic Surgeon",
    hospital: "Private Practice",
    tags: ["Hip", "Knee", "Foot & Ankle", "Limb Lengthening"],
    bio: "Pioneer in minimally invasive techniques; founded Limb Lengthening & Reconstruction Surgery at TTSH.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508758/pzWhC29_-_Imgur_fnbphh.png",
  },
  {
    id: "edwin-tan",
    name: "Dr Edwin Tan",
    specialty: "Orthopaedics & Spine",
    subtitle: "Fellowship-Trained Orthopaedic Surgeon",
    hospital: "Mount Elizabeth Hospital",
    tags: ["Hand", "Wrist", "Upper Limb", "Sports Surgery"],
    bio: "1000+ surgeries incl. reverse shoulder arthroplasty; ex-SGH; Adjunct Asst Prof at Duke-NUS.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508748/x8SDtKi_-_Imgur_srdzxo.png",
  },
  {
    id: "john-thomas",
    name: "Dr John Thomas",
    specialty: "Neurosurgery",
    subtitle: "Senior Consultant Neurosurgeon & Medical Director",
    hospital: "Immanuel Centre for Neurosurgery",
    tags: ["Brain", "Spine", "Functional Neurosurgery", "Radiosurgery"],
    bio: "Ex-Head of Neurosurgery at SGH; MOH fellowships (UK/USA/France); neuro-oncology, functional & radiosurgery.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508749/oVL9O2F_-_Imgur_tkqypk.png",
  },
  {
    id: "lai-kah-ho",
    name: "Dr Lai Kah Ho",
    specialty: "General Practice (GP)",
    subtitle: "Family Physician",
    hospital: "Clinic",
    tags: ["Primary Care", "Chronic Disease"],
    bio: "Long-term primary care, screening and chronic condition management.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=640&auto=format&fit=crop",
  },
  {
    id: "kong-huijia-estella",
    name: "Dr Kong Huijia Estella",
    specialty: "General Practice (GP)",
    subtitle: "Family Physician",
    hospital: "Beacon Medical Clinic Tanjong Pagar",
    tags: ["Women's Health", "Family Care", "Chronic Disease"],
    bio: "Patient-centred, holistic care for women across life stages; on-site X-ray and ultrasound.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508749/jRT7LcU_-_Imgur_ekfdss.png",
  },
  {
    id: "heng-li-wei",
    name: "Dr Heng Li Wei",
    specialty: "General Practice (GP)",
    subtitle: "Family Physician",
    hospital: "Beacon Medical Clinic Jelita",
    tags: ["Men's Health", "Metabolic", "Dermatology", "Palliative Care"],
    bio: "“To cure sometimes, to relieve often, to comfort always.” Aesthetic dermatology accredited and LPA issuer.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508785/a0zl6t6_-_Imgur_o0ampf.png",
  },
  {
    id: "wong-shing-yip",
    name: "Dr Wong Shing Yip Alexander",
    specialty: "General Practice (GP)",
    subtitle: "Family Physician",
    hospital: "Alex Wong Clinic (Beacon Medical Clinic Group)",
    tags: ["Vaccination", "Acute Care", "Chronic Disease", "Preventive Health"],
    bio: "Approachable GP providing comprehensive primary care; medical exams for employment, student, domestic helpers.",
    image:
      "https://res.cloudinary.com/dwppxvexs/image/upload/v1762508749/yF2aDcc_-_Imgur_blwac6.png",
  },
];

const JOURNAL = [
  "Dr Ng Kwang How",
  "Dr Goh Kian Liang",
  "Dr Tan Zi Han",
  "Dr Lam Mun Wei",
  "Dr Xu Yan Ping",
  "Dr John Hsiang",
  "Dr Bernard Lau",
  "Dr Gowreeson Thevendran",
  "Dr Heng Li Wei",
  "Dr John Thomas",
  "Dr Aravind Kumar",
  "Dr Goh Yaw Chong",
  "Dr Roy Tan",
  "Dr Bryan Wang",
  "Dr Colum Nolan",
  "Dr James Wee",
  "Dr Edwin Tan",
  "Dr Lai Kah Ho",
  "Dr Kong Huijia Estella",
  "Dr Wong Shing Yip Alexander",
  "Dr Nivan Loganathan",
].map((name) => {
  const doctor = DOCTORS.find((d) => d.name === name);
  return (
    doctor || {
      name,
      specialty: "General",
      image:
        "https://images.unsplash.com/photo-1584982758281-7f49a5f7c0c2?q=80&w=800&auto=format&fit=crop",
    }
  );
});

/* ============================
   FAQs (compact copy version)
   ============================ */
const FAQS = [
  {
    q: "Why people go to the hospital?",
    a: "Emergencies, surgeries, specialist care, tests, chronic disease management, childbirth, mental health, follow-ups, preventive care.",
  },
  {
    q: "Why people go to the General Practitioner (GP) doctor?",
    a: "Common illnesses, check-ups, chronic disease management, minor injuries, vaccinations, medical advice, referrals.",
  },
  {
    q: "Why people go to Specialist Doctor?",
    a: "Advanced diagnosis/treatment for specific conditions beyond GP scope (e.g., cardiology, orthopaedics, dermatology).",
  },
  {
    q: "What is the difference between GP doctor and Specialist doctor?",
    a: "GPs deliver broad primary care and refer for complex issues. Specialists have extra training in a focused field and offer advanced diagnostics/treatments.",
  },
  {
    q: "What is the cost of GP doctor?",
    a: "Public polyclinics ~S$17–40 (residency-dependent); private GP ~S$20–55+; telemedicine ~S$8–25. Meds/tests extra.",
  },
  {
    q: "What is the cost of going to the hospital?",
    a: "Varies widely by ward/procedure/doctor/residency; build your detailed table later based on MOH fee benchmarks.",
  },
  {
    q: "What is the cost of going to Specialist?",
    a: "Public SOC (citizen) ~S$50–100; PR ~S$80–150; foreigner S$150–300+. Private specialists S$100–300+ (tests/procedures extra).",
  },
];

/* ============================
   Small UI Building Blocks
   ============================ */
function FloatingSupportButton() {
  return (
    <a
      href={BRAND.supportDesk}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-pink-600 to-rose-500 text-white rounded-full p-4 shadow-2xl hover:shadow-pink-500/50 hover:scale-110 transition-all duration-300"
      title="Customer Support"
      aria-label="Customer Support"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse font-bold">
        ?
      </span>
    </a>
  );
}

const Section = ({ title, children, right }) => (
  <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="flex items-end justify-between mb-6">
      <h2 className="text-2xl sm:text-3xl font-extrabold">{title}</h2>
      {right}
    </div>
    {children}
  </section>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow p-6 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold bg-pink-50 text-pink-700 mr-2 mb-2">
    {children}
  </span>
);

function QuickLink({ href, label }) {
  return (
    <a
      href={href}
      className="px-4 py-2 border rounded-xl hover:bg-gray-50 transition text-sm"
    >
      {label}
    </a>
  );
}

const DoctorCard = ({ d, onOpen }) => (
  <Card className="hover:shadow-md transition">
    <img
      src={cld(d.image, { w: 640, h: 320 })}
      alt={d.name}
      className="w-full h-48 object-cover rounded-xl mb-4"
      loading="lazy"
    />
    <h3 className="font-bold text-lg">{d.name}</h3>
    <p className="text-pink-700 font-semibold">{d.subtitle}</p>
    <p className="text-sm text-gray-500">{d.hospital}</p>
    <div className="mt-3 mb-4">
      {d.tags?.map((t) => (
        <Badge key={t}>{t}</Badge>
      ))}
    </div>
    <button
      className="w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white py-2 px-4 rounded-xl font-semibold hover:shadow-lg transition"
      onClick={() => onOpen(d)}
    >
      View Profile
    </button>
  </Card>
);

const Modal = ({ open, onClose, children }) =>
  !open ? null : (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white">
          <div className="font-bold">Profile</div>
          <button
            className="px-4 py-2 border rounded-xl hover:bg-gray-50 transition"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );

/* ==============
   Top navigation
   ============== */
function TopNav() {
  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-sm flex flex-wrap gap-x-4 gap-y-1">
        <a
          className="hover:underline hover:text-pink-600"
          href="#/video-library"
        >
          Video Library
        </a>
        <a className="hover:underline hover:text-pink-600" href="#/faqs">
          FAQs
        </a>
        <a className="hover:underline hover:text-pink-600" href="#/whoweare">
          Who We Are
        </a>
        <a className="hover:underline hover:text-pink-600" href="#/specialist">
          Specialist
        </a>
        <a className="hover:underline hover:text-pink-600" href="#/journal">
          Journal
        </a>
        <a className="hover:underline hover:text-pink-600" href="#/pdpa">
          T&amp;C
        </a>
        <span className="ml-auto hidden sm:inline font-semibold">
          DoctorNowSG
        </span>

        {/* Register */}
        <a
          className="hover:underline hover:text-pink-600 font-semibold"
          href={BRAND.registrationForm}
          target="_blank"
          rel="noopener noreferrer"
        >
          Register Here
        </a>

        {/* Login (safe external nav) */}
        <a
          href={CRM_LOGIN}
          onClick={(e) => {
            e.preventDefault();
            safeExternalNavigate(CRM_LOGIN);
          }}
          className="hover:underline hover:text-pink-600"
        >
          Login
        </a>

        <a
          className="hover:underline text-pink-600 font-semibold"
          href="#/contact"
        >
          CONTACT
        </a>
      </div>
    </div>
  );
}

/* ============
   Pages
   ============ */
function HomePage() {
  return (
    <div>
      <TopNav />
      <Section title="">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden">
            <AutoCarousel images={CAROUSEL_IMAGES} />
          </div>
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-pink-100 flex items-center justify-center">
                <span className="text-pink-600 text-2xl">✚</span>
              </div>
              <div>
                <div className="text-pink-600 font-bold">DoctorNowSG</div>
                <div className="text-sm text-gray-600">
                  Smart. Simple. Specialist Care.
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-6">
              Our Difference? Your Experience
            </h1>
            <p className="text-lg text-gray-700 mt-3">
              Because healthcare should be personal, not complicated.
            </p>
            <p className="text-gray-700 mt-4">
              At DoctorNowSG, we simplify the process and take care of
              coordination and paperwork — so you can focus on what truly
              matters: getting the care you need, fast.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#/whoweare"
                className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition"
              >
                Learn more
              </a>
              <a
                href="#/contact"
                className="border-2 border-gray-300 px-6 py-3 rounded-xl font-semibold hover:border-pink-600 transition"
              >
                Contact
              </a>
            </div>
          </Card>
        </div>
      </Section>

      <Section title="">
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <div className="text-sm text-pink-600 font-semibold">
              Professional & Reassuring
            </div>
            <h3 className="text-xl font-bold mt-2">
              Guided by Experience. Powered by Insight.
            </h3>
            <p className="text-gray-700 mt-3">
              <strong>18 Years of Medical Mastery.</strong> From insurance
              claims to finding the right doctor — we manage it so you can focus
              on healing.
            </p>
          </Card>
          <Card>
            <div className="text-sm text-pink-600 font-semibold">
              Urgent & Direct
            </div>
            <h3 className="text-xl font-bold mt-2">24/7. 365. No Delays.</h3>
            <p className="text-gray-700 mt-3">
              We’re always available. Day or night, we’re ready to assist when
              you need us most.
            </p>
          </Card>
          <Card>
            <div className="text-sm text-pink-600 font-semibold">
              Warm & Professional
            </div>
            <h3 className="text-xl font-bold mt-2">
              Thoughtful Guidance, Every Step
            </h3>
            <p className="text-gray-700 mt-3">
              We walk alongside you — helping you make informed choices.
            </p>
          </Card>
        </div>
      </Section>

      <Section title="Specialist: Specialists You Can Trust">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <p className="text-gray-700">
            As Singapore&apos;s premier medical tourism facilitator, DoctorNowSG
            opens the door to expert care across every discipline. Our carefully
            curated network of specialists is committed to outstanding outcomes.
          </p>
          <Card className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Explore our directory</div>
              <div className="text-xl font-bold">Find your specialist</div>
            </div>
            <a
              href="#/specialist"
              className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition"
            >
              SEE MORE
            </a>
          </Card>
        </div>
      </Section>

      <Section title="">
        <Card className="text-center">
          <div className="text-2xl font-extrabold tracking-wide">
            YOUR ONE STOP SERVICE OR ONE COMPLETE SERVICE
          </div>
          <div className="mt-2 text-lg">一条龙服务 OR 一站式服务</div>
          <div className="mt-6">
            <a
              href="#/contact"
              className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition mr-3"
            >
              JOIN US!!
            </a>
            <a
              href="#/contact"
              className="border-2 border-gray-300 px-8 py-3 rounded-xl font-bold hover:border-pink-600 transition"
            >
              Contact
            </a>
          </div>
        </Card>
      </Section>

      <Section title="Questions?">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-bold mb-2">Contact us</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                <span className="font-semibold">Email: </span>
                <a
                  className="text-pink-600 hover:underline"
                  href={`mailto:${BRAND.email}`}
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="font-semibold">Phone: </span>
                {BRAND.phone}{" "}
                <span className="text-xs text-gray-500">
                  (WhatsApp, Telegram, WeChat, Line)
                </span>
              </li>
              <li>
                <span className="font-semibold">Address: </span>
                {BRAND.address}
              </li>
              <li>
                <span className="font-semibold">Hours: </span>
                {BRAND.hours}
              </li>
            </ul>
          </Card>
          <Card>
            <h3 className="font-bold mb-2">Quick Links</h3>
            <div className="flex flex-wrap gap-2">
              <QuickLink href="#/video-library" label="Video Library" />
              <QuickLink href="#/faqs" label="FAQs" />
              <QuickLink href="#/whoweare" label="Who We Are" />
              <QuickLink href="#/specialist" label="Specialist" />
              <QuickLink href="#/journal" label="Journal" />
              <a
                href="#/contact"
                className="px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-500 text-white rounded-xl hover:shadow-lg transition text-sm font-semibold"
              >
                CONTACT
              </a>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function VideoLibraryPage() {
  const videos = [
    {
      id: 1,
      title: "Our App",
      description: "DoctorNowSG is your personal medical facilitator...",
      date: "01/08/2025",
    },
    {
      id: 2,
      title: "Specialist Video",
      description: "Simplify your healthcare journey with DoctorNowSG...",
      date: "01/08/2025",
    },
    {
      id: 3,
      title: "Medical Product Service",
      description: "Affordable, comprehensive care in Singapore...",
      date: "01/08/2025",
    },
  ];

  return (
    <div>
      <TopNav />
      <div id="content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold">Video library</h1>
          <a
            href="#videos"
            className="text-sm text-pink-600 hover:underline font-semibold"
          >
            Skip to Videos
          </a>
        </div>

        <div id="videos" className="space-y-8">
          {videos.map((video) => (
            <Card key={video.id} className="hover:shadow-xl transition">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                  <div className="aspect-video bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl flex items-center justify-center border-2 border-dashed border-pink-300">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <svg
                          className="w-8 h-8 text-pink-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                      <div className="text-xs font-semibold text-pink-700">
                        Video Placeholder
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Insert video here
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <div className="text-xs text-gray-500 mb-2">{video.date}</div>
                  <h3 className="font-bold text-xl mb-3">{video.title}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {video.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Questions?</h2>
          <Card>
            <h3 className="font-bold text-lg mb-4">Contact us</h3>
            <ul className="space-y-2 text-gray-700">
              <li>
                <a
                  className="text-pink-600 hover:underline"
                  href={`mailto:${BRAND.email}`}
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                {BRAND.phone}{" "}
                <span className="text-sm text-gray-500">
                  (WhatsApp, Telegram, WeChat, Line)
                </span>
              </li>
              <li>{BRAND.address}</li>
              <li>{BRAND.hours}</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FAQsPage({ faqOpen, setFaqOpen }) {
  return (
    <div>
      <TopNav />
      <Section title="Frequently Asked Questions (FAQs)">
        <div className="space-y-4">
          {FAQS.map((f, i) => {
            const isOpen = faqOpen === i;
            return (
              <Card key={i}>
                <button
                  className="w-full text-left flex items-start justify-between gap-4"
                  onClick={() => setFaqOpen(isOpen ? -1 : i)}
                >
                  <div className="font-bold text-lg">{f.q}</div>
                  <span className="text-pink-600 font-semibold text-xl">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <pre className="whitespace-pre-wrap text-gray-700 mt-3 text-sm leading-relaxed">
                    {f.a}
                  </pre>
                )}
              </Card>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

function WhoWeArePage() {
  return (
    <div>
      <TopNav />
      <Section title="Who We Are">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-bold mb-2">Medical Facilitator</h3>
            <p>
              We connect patients to the right doctor quickly, coordinate
              appointments and paperwork, and guide decisions with empathy and
              clarity.
            </p>
          </Card>
          <Card>
            <h3 className="font-bold mb-2">Always On</h3>
            <p>
              We&apos;re available 24/7/365 to help you at any point in your
              healthcare journey.
            </p>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function SpecialistPage({
  activeSpecialty,
  setActiveSpecialty,
  searchQuery,
  setSearchQuery,
  filteredDoctors,
  setSelectedDoctor,
}) {
  return (
    <div>
      <TopNav />
      <Section
        title="Specialists"
        right={
          <input
            className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            placeholder="Search name or tag…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
      >
        <div className="flex overflow-x-auto gap-2 pb-2 mb-6">
          {SPECIALTIES.map((s) => (
            <button
              key={s}
              onClick={() => {
                setActiveSpecialty(s);
                setSearchQuery("");
              }}
              className={
                "px-4 py-2 rounded-full border text-sm whitespace-nowrap " +
                (activeSpecialty === s
                  ? "bg-gradient-to-r from-pink-600 to-rose-500 text-white border-pink-600"
                  : "bg-white hover:bg-pink-50 border-gray-300")
              }
            >
              {s}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDoctors.length === 0 ? (
            <div className="text-gray-500 col-span-full text-center py-8">
              No doctors found in "{activeSpecialty}"
              {searchQuery && ` matching "${searchQuery}"`}.
            </div>
          ) : (
            filteredDoctors.map((d) => (
              <DoctorCard key={d.id} d={d} onOpen={setSelectedDoctor} />
            ))
          )}
        </div>
      </Section>
    </div>
  );
}

function JournalPage({
  journalSearch,
  setJournalSearch,
  filteredJournal,
  setSelectedDoctor,
}) {
  return (
    <div>
      <TopNav />
      <Section
        title="Doctor Profiles"
        right={
          <input
            className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
            placeholder="Search articles…"
            value={journalSearch}
            onChange={(e) => setJournalSearch(e.target.value)}
          />
        }
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredJournal.map((doctor, idx) => (
            <Card key={doctor.id || idx}>
              <img
                src={cld(doctor.image, { w: 480, h: 240 })}
                alt={doctor.name}
                className="w-full h-40 object-cover rounded-xl mb-3"
                loading="lazy"
              />
              <h3 className="font-bold text-lg">{doctor.name}</h3>
              <p className="text-pink-600 font-semibold text-sm">
                {doctor.specialty}
              </p>
              <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                {doctor.subtitle}
              </p>
              {doctor.tags && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {doctor.tags.slice(0, 2).map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-pink-50 text-pink-700 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-4">
                <button
                  onClick={() => setSelectedDoctor(doctor)}
                  className="w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white py-2 px-4 rounded-xl text-sm font-semibold hover:shadow-lg transition"
                >
                  View Profile
                </button>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </div>
  );
}

function PDPAPage() {
  return (
    <div>
      <TopNav />
      <Section title="T&C / PDPA">
        <Card>
          <p className="text-gray-700">
            Add your complete PDPA and terms content here. We only collect
            information required to coordinate care and appointments. You may
            request access, correction or deletion of your records where the law
            allows.
          </p>
        </Card>
      </Section>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <TopNav />
      <Section title="Contact / Enquiries">
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-bold mb-2">Message Us</h3>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Enquiry sent. We'll reply soon.");
              }}
            >
              <input
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-300 px-3 py-2"
                required
              />
              <input
                placeholder="Email"
                type="email"
                className="w-full rounded-xl border border-gray-300 px-3 py-2"
                required
              />
              <input
                placeholder="Phone / WhatsApp"
                className="w-full rounded-xl border border-gray-300 px-3 py-2"
              />
              <textarea
                placeholder="How can we help?"
                className="w-full rounded-xl border border-gray-300 px-3 py-2"
                rows={4}
                required
              />
              <button className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition">
                Send
              </button>
            </form>
          </Card>
          <Card>
            <h3 className="font-bold mb-2">Contact Details</h3>
            <ul className="space-y-2">
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  className="text-pink-600 hover:underline"
                  href={`mailto:${BRAND.email}`}
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="font-semibold">Phone:</span> {BRAND.phone}{" "}
                <span className="text-xs text-gray-500">
                  (WhatsApp / Telegram / WeChat / Line)
                </span>
              </li>
              <li>
                <span className="font-semibold">Address:</span> {BRAND.address}
              </li>
              <li>
                <span className="font-semibold">Working Hours:</span>{" "}
                {BRAND.hours}
              </li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}

function LoginPage() {
  // Auto-redirect out of iframe (Codesandbox) or open new tab
  useEffect(() => {
    safeExternalNavigate(CRM_LOGIN);
  }, []);

  return (
    <div>
      <TopNav />
      <Section title="Redirecting to Login…">
        <Card className="max-w-md mx-auto text-center space-y-3">
          <p>Opening the secure CRM portal in a new tab.</p>
          <a
            href={CRM_LOGIN}
            onClick={(e) => {
              e.preventDefault();
              safeExternalNavigate(CRM_LOGIN);
            }}
            className="inline-block bg-gradient-to-r from-pink-600 to-rose-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition"
          >
            Go to Login Now
          </a>
        </Card>
      </Section>
    </div>
  );
}

/* ============================
   Main App + Client-side Router
   ============================ */
export default function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || "/");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [activeSpecialty, setActiveSpecialty] = useState(SPECIALTIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [faqOpen, setFaqOpen] = useState(-1);
  const [journalSearch, setJournalSearch] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.slice(1) || "/");
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter(
      (d) =>
        d.specialty === activeSpecialty &&
        (d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.tags?.some((t) =>
            t.toLowerCase().includes(searchQuery.toLowerCase())
          ))
    );
  }, [activeSpecialty, searchQuery]);

  const filteredJournal = useMemo(() => {
    return JOURNAL.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(journalSearch.toLowerCase()) ||
        doctor.specialty?.toLowerCase().includes(journalSearch.toLowerCase()) ||
        doctor.subtitle?.toLowerCase().includes(journalSearch.toLowerCase())
    );
  }, [journalSearch]);

  const renderPage = () => {
    switch (route) {
      case "/":
      case "":
        return <HomePage />;
      case "/video-library":
        return <VideoLibraryPage />;
      case "/faqs":
        return <FAQsPage faqOpen={faqOpen} setFaqOpen={setFaqOpen} />;
      case "/whoweare":
        return <WhoWeArePage />;
      case "/specialist":
        return (
          <SpecialistPage
            activeSpecialty={activeSpecialty}
            setActiveSpecialty={setActiveSpecialty}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filteredDoctors={filteredDoctors}
            setSelectedDoctor={setSelectedDoctor}
          />
        );
      case "/journal":
        return (
          <JournalPage
            journalSearch={journalSearch}
            setJournalSearch={setJournalSearch}
            filteredJournal={filteredJournal}
            setSelectedDoctor={setSelectedDoctor}
          />
        );
      case "/pdpa":
        return <PDPAPage />;
      case "/contact":
        return <ContactPage />;
      case "/login":
        return <LoginPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Preserve brand text while adding logo */}
            <a href="#/" className="flex items-center gap-2">
              <img
                src={cld(BRAND.logo, { h: 32 })}
                alt="DoctorNowSG logo"
                className="h-8 w-auto"
              />
              <span className="text-xl font-extrabold text-pink-600">
                DoctorNowSG
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-4">
              <a
                href="#/"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Home
              </a>
              <a
                href="#/video-library"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Video Library
              </a>
              <a
                href="#/faqs"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                FAQs
              </a>
              <a
                href="#/whoweare"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Who We Are
              </a>
              <a
                href="#/specialist"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Specialist
              </a>
              <a
                href="#/journal"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Journal
              </a>
              <a
                href="#/pdpa"
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                T&C
              </a>

              {/* Login that works in Codesandbox & production */}
              <a
                href={CRM_LOGIN}
                onClick={(e) => {
                  e.preventDefault();
                  safeExternalNavigate(CRM_LOGIN);
                }}
                className="text-sm font-semibold text-gray-700 hover:text-pink-600"
              >
                Login
              </a>

              <a
                href={BRAND.registrationForm}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-pink-700 transition"
              >
                Register Here
              </a>
              <a
                href="#/contact"
                className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:shadow-lg transition"
              >
                Contact
              </a>
            </nav>

            <button className="md:hidden text-pink-600" aria-label="Open Menu">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main>{renderPage()}</main>

      {/* Doctor Modal */}
      <Modal open={!!selectedDoctor} onClose={() => setSelectedDoctor(null)}>
        {selectedDoctor && (
          <div className="grid md:grid-cols-2 gap-5">
            <img
              src={cld(selectedDoctor.image, { w: 640, h: 384 })}
              alt={selectedDoctor.name}
              className="w-full h-64 object-cover rounded-xl"
            />
            <div>
              <h3 className="text-2xl font-extrabold">{selectedDoctor.name}</h3>
              <div className="text-pink-700 font-semibold text-lg">
                {selectedDoctor.subtitle}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                {selectedDoctor.hospital}
              </div>
              <div className="mt-3">
                {selectedDoctor.tags?.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
              <p className="mt-4 whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
                {selectedDoctor.bio}
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href="#/contact"
                  className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition"
                  onClick={() => setSelectedDoctor(null)}
                >
                  Book / Enquire
                </a>
                <a
                  href="#/journal"
                  className="border-2 border-gray-300 px-6 py-2 rounded-xl font-semibold hover:border-pink-600 transition"
                  onClick={() => setSelectedDoctor(null)}
                >
                  Read Journal
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Floating Support Button */}
      <FloatingSupportButton />

      {/* Footer */}
      <footer className="mt-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-extrabold">DoctorNowSG</div>
            <p className="text-gray-300 text-sm mt-2">
              We help you find the right doctor — fast.
            </p>
          </div>
          <div>
            <div className="font-bold mb-2">Pages</div>
            <ul className="space-y-1 text-sm text-gray-300">
              {[
                ["Home", "#/"],
                ["Video Library", "#/video-library"],
                ["FAQs", "#/faqs"],
                ["Who We Are", "#/whoweare"],
                ["Specialist", "#/specialist"],
                ["Journal", "#/journal"],
                ["T&C", "#/pdpa"],
                ["Contact", "#/contact"],
                ["Login", "#/login"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a className="hover:underline" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-bold mb-2">Contact</div>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>
                <span className="font-semibold">Email:</span>{" "}
                <a href={`mailto:${BRAND.email}`} className="underline">
                  {BRAND.email}
                </a>
              </li>
              <li>
                <span className="font-semibold">Phone:</span> {BRAND.phone}
              </li>
              <li>
                <span className="font-semibold">Address:</span> {BRAND.address}
              </li>
              <li>
                <span className="font-semibold">Hours:</span> {BRAND.hours}
              </li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-2">Legal</div>
            <p className="text-sm text-gray-300">
              See full T&C / PDPA policies.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 text-center text-xs text-gray-400 py-4">
          © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
