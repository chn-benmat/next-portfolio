const yuemnoiScreens = [
  {
    src: "/projects/yuemnoi/01-browse-equipment.png",
    th: "เลือกดูอุปกรณ์ตามหมวดหมู่",
    en: "Browse equipment by category",
  },
  {
    src: "/projects/yuemnoi/02-search-tents.png",
    th: "ค้นหาเต็นท์ให้เช่า",
    en: "Search for tents",
  },
  {
    src: "/projects/yuemnoi/03-favorites.png",
    th: "ดูอุปกรณ์ที่ถูกใจ",
    en: "View saved equipment",
  },
  {
    src: "/projects/yuemnoi/04-ai-assistant.png",
    th: "เลือกหัวข้อเพื่อถามผู้ช่วย AI",
    en: "Choose a topic for the AI assistant",
  },
  {
    src: "/projects/yuemnoi/05-ai-trip-preferences.png",
    th: "บอกผู้ช่วย AI ว่าอยากเช่าอะไร",
    en: "Tell the AI assistant what you need",
  },
  {
    src: "/projects/yuemnoi/06-ai-camping-suggestions.png",
    th: "ขอคำแนะนำอุปกรณ์ไปแคมป์ปิ้ง",
    en: "Get camping gear suggestions",
  },
  {
    src: "/projects/yuemnoi/07-equipment-details.png",
    th: "ดูรูปและค่าเช่ากระเป๋าเดินทาง",
    en: "Check suitcase photos and rental rates",
  },
  {
    src: "/projects/yuemnoi/08-rental-terms.png",
    th: "อ่านเงื่อนไขและค่าปรับ",
    en: "Check rental terms and late fees",
  },
  {
    src: "/projects/yuemnoi/09-reviews-and-nearby-items.png",
    th: "ดูรีวิวและอุปกรณ์ใกล้เคียง",
    en: "Explore reviews and nearby equipment",
  },
  {
    src: "/projects/yuemnoi/10-hourly-rental.png",
    th: "เลือกระยะเวลาเช่ารายชั่วโมง",
    en: "Select hourly rental times",
  },
  {
    src: "/projects/yuemnoi/11-payment-method.png",
    th: "ตรวจสอบยอดและเลือกวิธีชำระเงิน",
    en: "Review the total and choose how to pay",
  },
  {
    src: "/projects/yuemnoi/12-cancelled-rental.png",
    th: "ดูสถานะรายการเช่าที่ยกเลิก",
    en: "View a cancelled rental",
  },
  {
    src: "/projects/yuemnoi/13-listing-photo-and-name.png",
    th: "เพิ่มรูปและชื่ออุปกรณ์ให้เช่า",
    en: "Add a listing photo and name",
  },
  {
    src: "/projects/yuemnoi/14-listing-rates-and-fees.png",
    th: "ตั้งค่าเช่า ค่าปรับ และจุดนัดรับ",
    en: "Set rates, fees and a pickup location",
  },
  {
    src: "/projects/yuemnoi/15-my-equipment.png",
    th: "จัดการอุปกรณ์ที่ลงให้เช่า",
    en: "Manage equipment listings",
  },
];

const yuemnoi = {
  title: "Yuemnoi (ยืมหน่อย)",
  tags: ["Mobile App", "Marketplace", "AI"],
  image: yuemnoiScreens[0].src,
  previewImages: [yuemnoiScreens[6].src, yuemnoiScreens[0].src, yuemnoiScreens[5].src],
  github: "",
  demo: "/projects/yuemnoi",
};

export const th = {
  nav: {
    about: "เกี่ยวกับ",
    education: "การศึกษา",
    portfolio: "ผลงาน",
    contact: "ติดต่อ",
  },
  hero: {
    greeting: "สวัสดีครับ! ผม",
    name: "ชนะชัย เบญมาตย์",
    role: "นักศึกษาคณะศิลปศาสตร์และวิทยาศาสตร์ สาขาเทคโนโลยีดิจิทัลและนวัตกรรม",
    description:
      "มุ่งมั่นพัฒนาและสร้างสรรค์ผลงานทางด้านดิจิทัลและนวัตกรรม มีความสนใจในการพัฒนาเว็บไซต์และแอปพลิเคชัน",
    contactMe: "ติดต่อ",
    viewWork: "ดูผลงาน",
    cv: "CV",
    interestedPositions: [
      "Frontend Developer",
      "Backend Developer",
      "Mobile Developer",
      "AI Agent Builder",
    ],
  },
  about: {
    title: "เกี่ยวกับผม",
    age: "อายุ",
    ageValue: "22 ปี",
    educationLevel: "ระดับการศึกษา",
    education: "ปริญญาตรี",
    university: "มหาวิทยาลัยเอเชียอาคเนย์",
    faculty: "คณะศิลปศาสตร์และวิทยาศาสตร์",
    majorLabel: "สาขา",
    majorValue: "เทคโนโลยีดิจิทัลและนวัตกรรม",
    skillsTitle: "ทักษะและความถนัด",
  },
  skills: {
    programming: "ภาษาโปรแกรม",
    framework: "เฟรมเวิร์ก",
    database: "ฐานข้อมูล",
  },
  education: {
    title: "การศึกษา",
    history: [
      {
        degree: "ปริญญาตรี",
        major: "สาขาเทคโนโลยีดิจิทัลและนวัตกรรม",
        school: "มหาวิทยาลัยเอเชียอาคเนย์",
        period: "2023 - 2026",
        description:
          "ศึกษาทางด้านเทคโนโลยีดิจิทัลและนวัตกรรม เน้นการประยุกต์ใช้เทคโนโลยีสมัยใหม่ในการแก้ปัญหาและสร้างสรรค์สิ่งใหม่",
        current: true,
      },
      {
        degree: "ประกาศนียบัตรวิชาชีพ (ปวช.)",
        major: "สาขาคอมพิวเตอร์ธุรกิจ",
        school: "วิทยาลัยเทคโนโลยีหมู่บ้านครู",
        period: "2020 - 2022",
        description:
          "ศึกษาพื้นฐานทางด้านคอมพิวเตอร์ธุรกิจ การจัดการฐานข้อมูล และการพัฒนาโปรแกรมเบื้องต้น",
        current: false,
      },
    ],
  },
  certificates: {
    title: "เกียรติบัตร",
    openPdf: "เปิดดู PDF",
  },
  portfolio: {
    title: "ผลงาน",
    viewProject: "ดูโปรเจกต์",
    readMore: "อ่านเพิ่มเติม",
    showLess: "แสดงน้อยลง",
    projects: [
      {
        ...yuemnoi,
        description: "แอปเช่าและปล่อยเช่าอุปกรณ์ ค้นหาของที่ต้องการด้วยผู้ช่วย AI แล้วเลือกเช่าเป็นรายชั่วโมงหรือรายวัน",
      },
      {
        title: "Manage Task",
        description:
          "แอปพลิเคชันสำหรับจัดการงานรายวันของคุณ สร้างขึ้นด้วย Next.js และ Supabase ช่วยให้คุณติดตามงาน จัดการตารางเวลา และเพิ่มประสิทธิภาพการทำงานด้วยหน้าจอที่ใช้งานง่ายและสะอาดตา",
        tags: ["Next.js", "React", "Supabase", "Tailwind CSS"],
        image: "/projects/manage-task.png",
        github: "https://github.com/Chanachai04/next-manage-task-app.git",
        demo: "https://manage-task-zeta.vercel.app/",
      },
      {
        title: "Food Tracker",
        description:
          "แอปพลิเคชันบันทึกและติดตามการกินอาหาร โดดเด่นด้วยดีไซน์ทันสมัยพัฒนาด้วย Next.js, React, Tailwind CSS และ Supabase",
        tags: ["Next.js", "React", "Tailwind CSS", "Supabase"],
        image: "/projects/food-tracker.png",
        github: "https://github.com/Chanachai04/next-food-tracker-app.git",
        demo: "https://food-tracker-nine-xi.vercel.app/",
      },
      {
        title: "Calculator Varity",
        description:
          "แอปพลิเคชันรวมเครื่องมือคำนวณที่จำเป็นในชีวิตประจำวัน พัฒนาโดยใช้เทคโนโลยีสมัยใหม่ เพื่อความรวดเร็ว แม่นยำ และรองรับการใช้งานทุกระดับหน้าจอ (Responsive Design)",
        tags: ["Next.js", "React", "Tailwind CSS"],
        image: "/projects/calculator-varity.png",
        github: "https://github.com/Chanachai04/next-calculator-varity-app.git",
        demo: "https://calculator-varity.vercel.app/",
      },
      {
        title: "Money Share",
        description:
          "เว็บแอปพลิเคชันที่ทันสมัย สวยงาม และรองรับการแสดงผลทุกหน้าจอ เพื่อช่วยให้คุณคำนวณการหารค่าใช้จ่ายกับเพื่อนๆ ได้อย่างง่ายดาย มาพร้อมกับดีไซน์ธีมสีฟ้าพรีเมียมและเอฟเฟกต์ Glassmorphism",
        tags: ["Next.js", "React", "Tailwind CSS"],
        image: "/projects/money-share.png",
        github: "https://github.com/Chanachai04/next-money-share.git",
        demo: "https://money-share-swart.vercel.app/",
      },
      {
        title: "Money Tracking",
        description:
          "แอปพลิเคชัน Money Tracking สไตล์โมเดิร์น สวยงาม และใช้งานง่าย พัฒนาด้วย Flutter และ Node.js เพื่อให้คุณบันทึกรายรับ-รายจ่าย และจัดการการเงินส่วนตัวได้อย่างมีประสิทธิภาพ!",
        tags: ["Flutter", "Node.js"],
        image: "/projects/money-tracking/5.png",
        github: "https://github.com/Chanachai04/flutter_money_tracking_app.git",
        demo: "/projects/money-tracking",
      },
      {
        title: "Thai Hotline",
        description:
          "แอปพลิเคชันรวบรวมเบอร์โทรศัพท์สายด่วนที่จำเป็นในประเทศไทย ครอบคลุมทั้งด้านการเดินทาง, อุบัติเหตุ/ฉุกเฉิน, ธนาคาร และสาธารณูปโภค ออกแบบมาให้ใช้งานง่าย รวดเร็ว และสวยงาม ทันสมัยตามหลัก UX/UI",
        tags: ["Flutter"],
        image: "/projects/thai-hotline/1.png",
        github: "https://github.com/Chanachai04/flutter_thai_hotline_app.git",
        demo: "/projects/thai-hotline",
      },
      {
        title: "Expense Assistant",
        description:
          "แอปพลิเคชันจัดการรายรับ-รายจ่ายที่มาพร้อมกับระบบ AI อัจฉริยะ ช่วยให้คุณบันทึกข้อมูลได้ง่ายผ่านการแชทหรือสแกนสลิปโอนเงิน พร้อมการสรุปข้อมูลทางการเงินที่สวยงามและเข้าใจง่าย",
        tags: ["React Native", "Python", "AI"],
        image: "/projects/expense-app/3.png",
        github: "https://github.com/Chanachai04/rn-expense-app.git",
        demo: "/projects/expense-app",
      },
    ],
  },
  contact: {
    title: "ติดต่อ",
    lineId: "Line ID",
    github: "GitHub",
    email: "Email",
  },
  projectDetails: {
    yuemnoi: {
      title: "Yuemnoi (ยืมหน่อย) – แอปเช่าและปล่อยเช่าอุปกรณ์",
      overview: "ผู้เช่าค้นหาอุปกรณ์เองหรือให้ AI ช่วยแนะนำตามกิจกรรมและงบประมาณ จากนั้นดูรีวิว เลือกช่วงเวลา และส่งคำขอเช่า ส่วนเจ้าของอุปกรณ์ลงรูป ตั้งราคา และกำหนดจุดนัดรับได้ในแอปเดียวกัน",
      featureList: [
        "ค้นหาตามหมวดหมู่และบันทึกอุปกรณ์ที่ถูกใจ",
        "คุยกับผู้ช่วย AI เพื่อหาอุปกรณ์ที่เหมาะกับการใช้งาน",
        "ตรวจสอบค่าเช่าและค่าปรับก่อนเลือกจ่ายเงินสดหรือพร้อมเพย์",
        "ลงประกาศให้เช่าพร้อมกำหนดราคาและจุดนัดรับ",
      ],
      images: yuemnoiScreens.map(({ src, th }) => ({ src, caption: th })),
    },
    backToPortfolio: "กลับสู่หน้าผลงาน",
    features: "ฟีเจอร์หลัก",
    technologies: "เทคโนโลยีที่ใช้",
    "money-tracking": {
      title: "Money Tracking - จัดการการเงินส่วนตัว",
      overview:
        "แอปพลิเคชันรูปแบบ Mobile App ที่ช่วยให้คุณจดบันทึกรายรับ-รายจ่าย ประเมินสภาพคล่องทางการเงิน และบริหารเงินส่วนตัวได้อย่างมีประสิทธิภาพ ตัวแอปออกแบบมาให้ใช้งานง่าย รวดเร็ว และดีไซน์ทันสมัย",
      featureList: [
        "บันทึกรายรับและรายจ่ายประจำวันได้อย่างรวดเร็ว",
        "สรุปยอดเงินคงเหลือ และดูสถิติแยกตามหมวดหมู่",
        "ระบบ UI สไตล์โมเดิร์น ใช้งานง่ายบนมือถือ",
        "เชื่อมต่อข้อมูลแบบเรียลไทม์",
      ],
      images: [
        "/projects/money-tracking/1.png",
        "/projects/money-tracking/2.png",
        "/projects/money-tracking/3.png",
        "/projects/money-tracking/4.png",
        "/projects/money-tracking/5.png",
        "/projects/money-tracking/6.png",
        "/projects/money-tracking/7.png",
      ],
    },
    "thai-hotline": {
      title: "Thai Hotline - รวบรวมเบอร์โทรศัพท์สายด่วน",
      overview:
        "แอปพลิเคชันรวบรวมเบอร์โทรศัพท์สายด่วนที่จำเป็นในประเทศไทย ครอบคลุมทั้งด้านการเดินทาง, อุบัติเหตุ/ฉุกเฉิน, ธนาคาร และสาธารณูปโภค ออกแบบมาให้ใช้งานง่าย รวดเร็ว และสวยงาม ทันสมัยตามหลัก UX/UI",
      featureList: [
        "รวบรวมเบอร์โทรศัพท์สายด่วนที่จำเป็นในประเทศไทย",
        "แบ่งหมวดหมู่ชัดเจนและครอบคลุมทุกด้าน",
        "สามารถกดโทรออกได้ทันทีจากแอปพลิเคชัน",
        "ระบบ UI สไตล์โมเดิร์น ใช้งานง่ายบนมือถือ",
      ],
      images: [
        "/projects/thai-hotline/1.png",
        "/projects/thai-hotline/2.png",
        "/projects/thai-hotline/3.png",
        "/projects/thai-hotline/4.png",
        "/projects/thai-hotline/5.png",
        "/projects/thai-hotline/6.png",
        "/projects/thai-hotline/7.png",
        "/projects/thai-hotline/8.png",
        "/projects/thai-hotline/9.png",
        "/projects/thai-hotline/10.png",
        "/projects/thai-hotline/11.png",
      ],
    },
    "expense-app": {
      title: "Expense Assistant - จัดการรายรับ-รายจ่าย กับระบบ AI อัจฉริยะ",
      overview:
        'แอปพลิเคชันจัดการรายรับ-รายจ่ายยุคใหม่ ที่มาพร้อมกับระบบ AI อัจฉริยะ ช่วยให้คุณบันทึกข้อมูลได้ง่ายเพียงแค่ "แชท" หรือ "ส่งรูปสลิป"',
      featureList: [
        " พิมพ์บอกรายการให้ AI บันทึกให้โดยตรง",
        "ส่งรูปสลิปโอนเงินแล้ว AI จะดึงข้อมูล ยอดเงิน/วันเวลา/ผู้รับเงิน ให้โดยอัตโนมัติ",
        "ดูสถิติการใช้เงินในรูปแบบกราฟที่สวยงาม เข้าใจง่าย",
        "ประวัติรายการครบถ้วน ค้นหาย้อนหลังได้สะดวก",
        "หน้าตาระบบที่สะอาด ทันสมัย ในธีมสีขาว-เขียว สบายตา",
      ],
      images: [
        "/projects/expense-app/1.png",
        "/projects/expense-app/2.png",
        "/projects/expense-app/3.png",
        "/projects/expense-app/4.png",
        "/projects/expense-app/5.png",
        "/projects/expense-app/6.png",
        "/projects/expense-app/7.png",
        "/projects/expense-app/8.png",
        "/projects/expense-app/9.png",
        "/projects/expense-app/10.png",
        "/projects/expense-app/11.png",
        "/projects/expense-app/12.png",
        "/projects/expense-app/13.png",
        "/projects/expense-app/14.png",
      ],
    },
  },
};

export const en = {
  nav: {
    about: "About",
    education: "Education",
    portfolio: "Portfolio",
    contact: "Contact",
  },
  hero: {
    greeting: "Hello! I am",
    name: "Chanachai Benmat",
    role: "Digital Technology & Innovation Student",
    description:
      "Passionate about developing and creating digital and innovative projects. Interested in web and application development.",
    contactMe: "Contact Me",
    viewWork: "View Work",
    cv: "CV",
    interestedPositions: [
      "Frontend Developer",
      "Backend Developer",
      "Mobile Developer",
      "AI Agent Builder",
    ],
  },
  about: {
    title: "About Me",
    age: "Age",
    ageValue: "22 years old",
    educationLevel: "Education Level",
    education: "Bachelor's Degree",
    university: "Southeast Asia University",
    faculty: "Faculty of Liberal Arts and Science",
    majorLabel: "Major",
    majorValue: "Digital Technology and Innovation",
    skillsTitle: "Skills & Expertise",
  },
  skills: {
    programming: "Programming Language",
    framework: "Framework",
    database: "Database",
  },
  education: {
    title: "Education",
    history: [
      {
        degree: "Bachelor's Degree",
        major: "Digital Technology and Innovation",
        school: "Southeast Asia University",
        period: "2023 - 2026",
        description:
          "Studying Digital Technology and Innovation, focusing on applying modern technology to solve problems and innovate.",
        current: true,
      },
      {
        degree: "Vocational Certificate",
        major: "Business Computer",
        school: "Mubankru Technological College",
        period: "2020 - 2022",
        description:
          "Studied fundamentals of business computing, database management, and basic programming.",
        current: false,
      },
    ],
  },
  certificates: {
    title: "Certificates",
    openPdf: "Open PDF",
  },
  portfolio: {
    title: "Portfolio",
    viewProject: "View Project",
    readMore: "Read More",
    showLess: "Show Less",
    projects: [
      {
        ...yuemnoi,
        description: "A mobile marketplace for renting and listing equipment. Get AI recommendations and rent by the hour or day.",
      },
      {
        title: "Manage Task",
        description:
          "A daily task management application built with Next.js and Supabase. Helps you track tasks, manage schedules, and improve productivity with a clean and intuitive interface.",
        tags: ["Next.js", "React", "Supabase", "Tailwind CSS"],
        image: "/projects/manage-task.png",
        github: "https://github.com/Chanachai04/next-manage-task-app.git",
        demo: "https://manage-task-zeta.vercel.app/",
      },
      {
        title: "Food Tracker",
        description:
          "A food tracking and logging application featuring a modern design. Developed with Next.js, React, Tailwind CSS, and Supabase.",
        tags: ["Next.js", "React", "Tailwind CSS", "Supabase"],
        image: "/projects/food-tracker.png",
        github: "https://github.com/Chanachai04/next-food-tracker-app.git",
        demo: "https://food-tracker-nine-xi.vercel.app/",
      },
      {
        title: "Calculator Varity",
        description:
          "An application combining essential daily calculation tools. Developed using modern technologies for speed, accuracy, and fully responsive design.",
        tags: ["Next.js", "React", "Tailwind CSS"],
        image: "/projects/calculator-varity.png",
        github: "https://github.com/Chanachai04/next-calculator-varity-app.git",
        demo: "https://calculator-varity.vercel.app/",
      },
      {
        title: "Money Share",
        description:
          "A modern, beautiful, and fully responsive web application to easily calculate shared expenses with friends. Features a premium blue theme and glassmorphism effects.",
        tags: ["Next.js", "React", "Tailwind CSS"],
        image: "/projects/money-share.png",
        github: "https://github.com/Chanachai04/next-money-share.git",
        demo: "https://money-share-swart.vercel.app/",
      },
      {
        title: "Money Tracking",
        description:
          "A modern, beautiful, and easy-to-use Money Tracking application built with Flutter and Node.js to help you track your income and expenses and manage your personal finances efficiently!",
        tags: ["Flutter", "Node.js"],
        image: "/projects/money-tracking/5.png",
        github: "https://github.com/Chanachai04/flutter_money_tracking_app.git",
        demo: "/projects/money-tracking",
      },
      {
        title: "Thai Hotline",
        description:
          "A comprehensive collection of essential emergency numbers in Thailand, covering travel, emergencies, banking, and utilities. Designed with a modern UX/UI for fast and intuitive use.",
        tags: ["Flutter"],
        image: "/projects/thai-hotline/1.png",
        github: "https://github.com/Chanachai04/flutter_thai_hotline_app.git",
        demo: "/projects/thai-hotline",
      },
      {
        title: "Expense Assistant",
        description:
          "A smart expense management application with integrated AI. Easily track your finances by chatting with the AI or scanning payment slips, featuring beautiful and intuitive financial summaries.",
        tags: ["React Native", "Python", "AI"],
        image: "/projects/expense-app/3.png",
        github: "https://github.com/Chanachai04/rn-expense-app.git",
        demo: "/projects/expense-app",
      },
    ],
  },
  contact: {
    title: "Contact",
    lineId: "Line ID",
    github: "GitHub",
    email: "Email",
  },
  projectDetails: {
    yuemnoi: {
      title: "Yuemnoi – Equipment Rental Marketplace",
      overview: "Renters can browse equipment or ask the AI assistant for suggestions based on their plans and budget. They can then read reviews, select a rental period and send a request. Owners can upload photos, set rates and choose a pickup location.",
      featureList: [
        "Browse categories and save favorites",
        "Ask the AI assistant for equipment recommendations",
        "Check rates and fees before choosing cash or PromptPay",
        "List equipment with custom rates and pickup locations",
      ],
      images: yuemnoiScreens.map(({ src, en }) => ({ src, caption: en })),
    },
    backToPortfolio: "Back to Portfolio",
    features: "Key Features",
    technologies: "Technologies Used",
    "money-tracking": {
      title: "Money Tracking - Personal Finance",
      overview:
        "A Mobile App designed to help you track your income and expenses, evaluate your financial health, and manage your personal finances efficiently. It features a fast, easy-to-use, and modern UI.",
      featureList: [
        "Quickly log daily income and expenses",
        "View balance summaries and statistics by category",
        "Modern and intuitive mobile UI",
        "Real-time data synchronization",
      ],
      images: [
        "/projects/money-tracking/1.png",
        "/projects/money-tracking/2.png",
        "/projects/money-tracking/3.png",
        "/projects/money-tracking/4.png",
        "/projects/money-tracking/5.png",
        "/projects/money-tracking/6.png",
        "/projects/money-tracking/7.png",
      ],
    },
    "thai-hotline": {
      title: "Thai Hotline - Emergency Contact Center",
      overview:
        "An application that gathers all essential emergency and service numbers in Thailand. Categorized for quick access, including road assistance, emergency services, banks, and public utilities. Built with Flutter for a smooth and modern mobile experience.",
      featureList: [
        "Comprehensive collection of essential emergency numbers in Thailand",
        "Clearly categorized and easy to navigate",
        "Direct call feature within the application",
        "Modern and user-friendly mobile UI",
      ],
      images: [
        "/projects/thai-hotline/1.png",
        "/projects/thai-hotline/2.png",
        "/projects/thai-hotline/3.png",
        "/projects/thai-hotline/4.png",
        "/projects/thai-hotline/5.png",
        "/projects/thai-hotline/6.png",
        "/projects/thai-hotline/7.png",
        "/projects/thai-hotline/8.png",
        "/projects/thai-hotline/9.png",
        "/projects/thai-hotline/10.png",
        "/projects/thai-hotline/11.png",
      ],
    },
    "expense-app": {
      title: "Expense Assistant - Smart Income & Expense Management with AI",
      overview:
        "A next-generation expense tracking application powered by an intelligent AI system, making financial logging as easy as chatting or uploading a receipt.",
      featureList: [
        "Chat directly with the AI to record your transactions",
        "Automatically extract amount, date, time, and recipient from uploaded payment slips",
        "Visualize your spending habits with beautiful and easy-to-read charts",
        "Comprehensive transaction history with convenient search and filter options",
        "Clean, modern interface with a professional white-green theme",
      ],
      images: [
        "/projects/expense-app/1.png",
        "/projects/expense-app/2.png",
        "/projects/expense-app/3.png",
        "/projects/expense-app/4.png",
        "/projects/expense-app/5.png",
        "/projects/expense-app/6.png",
        "/projects/expense-app/7.png",
        "/projects/expense-app/8.png",
        "/projects/expense-app/9.png",
        "/projects/expense-app/10.png",
        "/projects/expense-app/11.png",
        "/projects/expense-app/12.png",
        "/projects/expense-app/13.png",
        "/projects/expense-app/14.png",
      ],
    },
  },
};
