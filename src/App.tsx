import { useState, useEffect, useRef, useCallback } from "react";

// ══════════════════════════════════════════════════════
// SKILL CONFIG — 4 Kỹ năng × 11 Units
// ══════════════════════════════════════════════════════
const SKILLS = [
  {
    id: "listening", label: "Listening", emoji: "🎧",
    color: "#3B82F6", bg: "#EFF6FF", border: "#BFDBFE",
    desc: "Collins Listening for IELTS",
    units: [
      { id:1,  title:"On the Move",         topic:"Holidays & Travel" },
      { id:2,  title:"Being Young",         topic:"Youth" },
      { id:3,  title:"Climate",             topic:"Nature & Environment" },
      { id:4,  title:"Family Structures",   topic:"Family Matters" },
      { id:5,  title:"Starting University", topic:"Education" },
      { id:6,  title:"Fame",                topic:"Culture & Society" },
      { id:7,  title:"Alternative Energy",  topic:"Science & Technology" },
      { id:8,  title:"Migration",           topic:"People & Places" },
      { id:9,  title:"At the Gym",          topic:"Health & Fitness" },
      { id:10, title:"At the Office",       topic:"Employment & Finances" },
      { id:11, title:"Local Languages",     topic:"Language & Communication" },
    ]
  },
  {
    id: "reading", label: "Reading", emoji: "📖",
    color: "#10B981", bg: "#ECFDF5", border: "#A7F3D0",
    desc: "Collins Reading for IELTS",
    units: [
      { id:1,  title:"Family Matters",        topic:"Family & Relationships" },
      { id:2,  title:"Healthcare",            topic:"Health & Fitness" },
      { id:3,  title:"Getting an Education",  topic:"Education" },
      { id:4,  title:"Water",                 topic:"Nature & Environment" },
      { id:5,  title:"Non-verbal Clues",      topic:"Language & Communication" },
      { id:6,  title:"Scientists at Work",    topic:"Science & Technology" },
      { id:7,  title:"The Job Market",        topic:"Employment & Finances" },
      { id:8,  title:"Twenty-somethings",     topic:"Youth" },
      { id:9,  title:"Community Spirit",      topic:"People & Places" },
      { id:10, title:"On the Move",           topic:"Holidays & Travel" },
      { id:11, title:"Cultural Differences",  topic:"Culture & Society" },
    ]
  },
  {
    id: "speaking", label: "Speaking", emoji: "🗣️",
    color: "#F59E0B", bg: "#FFFBEB", border: "#FDE68A",
    desc: "Collins Speaking for IELTS",
    units: [
      { id:1,  title:"People & Relationships", topic:"Family & Personality" },
      { id:2,  title:"A Healthy Body",         topic:"Health & Fitness" },
      { id:3,  title:"Studies & Work",         topic:"Education & Career" },
      { id:4,  title:"The Natural World",      topic:"Nature & Environment" },
      { id:5,  title:"Getting There",          topic:"Travel & Transport" },
      { id:6,  title:"Culture & Entertainment",topic:"Arts & Culture" },
      { id:7,  title:"Consumerism",            topic:"Shopping & Finance" },
      { id:8,  title:"Changes",                topic:"Society & Change" },
      { id:9,  title:"Communication",          topic:"Language & Media" },
      { id:10, title:"Science & Technology",   topic:"Science & Tech" },
      { id:11, title:"Homes & Architecture",   topic:"Housing & Places" },
    ]
  },
  {
    id: "writing", label: "Writing", emoji: "✍️",
    color: "#8B5CF6", bg: "#F5F3FF", border: "#DDD6FE",
    desc: "Collins Writing for IELTS",
    units: [
      { id:1,  title:"Gender Roles",          topic:"Family Matters" },
      { id:2,  title:"Diet & Nutrition",      topic:"Health & Fitness" },
      { id:3,  title:"Educational Goals",     topic:"Education" },
      { id:4,  title:"Biodiversity",          topic:"Nature & Environment" },
      { id:5,  title:"Global English",        topic:"Language & Communication" },
      { id:6,  title:"The Internet",          topic:"Science & Technology" },
      { id:7,  title:"Consumer Spending",     topic:"Employment & Finances" },
      { id:8,  title:"Children & Parents",    topic:"Youth" },
      { id:9,  title:"An Ageing Population",  topic:"People & Places" },
      { id:10, title:"Fame",                  topic:"Culture & Society" },
      { id:11, title:"The Car",               topic:"Holidays & Travel" },
    ]
  },
];

// ══════════════════════════════════════════════════════
// FIX: ĐỊNH NGHĨA MODES ARRAY (bị thiếu hoàn toàn trong code gốc)
// ══════════════════════════════════════════════════════

const APP_CATEGORIES = [
  {
    "id": "student",
    "label": "H\u1ecdc sinh",
    "emoji": "\ud83c\udf92",
    "color": "#2563EB",
    "bg": "#EFF6FF",
    "border": "#BFDBFE",
    "desc": "T\u1eeb v\u1ef1ng theo l\u1edbp v\u00e0 n\u1ec1n t\u1ea3ng ph\u1ed5 th\u00f4ng",
    "status": "ready"
  },
  {
    "id": "toeic",
    "label": "TOEIC",
    "emoji": "\ud83d\udcbc",
    "color": "#059669",
    "bg": "#ECFDF5",
    "border": "#A7F3D0",
    "desc": "T\u1eeb v\u1ef1ng c\u00f4ng vi\u1ec7c v\u00e0 luy\u1ec7n thi TOEIC",
    "status": "soon"
  },
  {
    "id": "ielts",
    "label": "IELTS",
    "emoji": "\ud83c\udf93",
    "color": "#7C3AED",
    "bg": "#F5F3FF",
    "border": "#DDD6FE",
    "desc": "Collins 4-Skills Series hi\u1ec7n c\u00f3",
    "status": "ready"
  },
  {
    "id": "communication",
    "label": "Giao ti\u1ebfp",
    "emoji": "\ud83d\udcac",
    "color": "#EA580C",
    "bg": "#FFF7ED",
    "border": "#FED7AA",
    "desc": "T\u1eeb v\u1ef1ng cho t\u00ecnh hu\u1ed1ng giao ti\u1ebfp h\u1eb1ng ng\u00e0y",
    "status": "soon"
  },
  {
    "id": "technical",
    "label": "K\u1ef9 thu\u1eadt",
    "emoji": "\u2699\ufe0f",
    "color": "#475569",
    "bg": "#F8FAFC",
    "border": "#CBD5E1",
    "desc": "T\u1eeb v\u1ef1ng chuy\u00ean ng\u00e0nh k\u1ef9 thu\u1eadt",
    "status": "soon"
  }
];

const SCHOOL_PROGRAMS = [
  {
    "id": "student_basic",
    "label": "Cơ bản",
    "emoji": "🌱",
    "color": "#10B981",
    "bg": "#ECFDF5",
    "border": "#A7F3D0",
    "desc": "Nền tảng từ vựng cần nắm chắc",
    "units": [
      {
        "id": 1,
        "title": "Chủ đề Trường học & Đồ dùng",
        "topic": "School & Things"
      },
      {
        "id": 2,
        "title": "Chủ đề Nhà cửa & Đồ vật",
        "topic": "House & Appliances"
      },
      {
        "id": 3,
        "title": "Chủ đề Tính cách & Ngoại hình",
        "topic": "Personality & Appearance"
      },
      {
        "id": 4,
        "title": "Chủ đề Thiên nhiên & Môi trường",
        "topic": "Nature & Environment"
      },
      {
        "id": 5,
        "title": "Chủ đề Thể thao",
        "topic": "Sports & Games"
      }
    ]
  },
  {
    "id": "student_grade6",
    "label": "Lớp 6",
    "emoji": "6️⃣",
    "color": "#2563EB",
    "bg": "#EFF6FF",
    "border": "#BFDBFE",
    "desc": "Từ vựng Tiếng Anh lớp 6",
    "units": [
      {
        "id": 1,
        "title": "My New School",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 2,
        "title": "My House",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 3,
        "title": "My Friends",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 4,
        "title": "My Neighbourhood",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 5,
        "title": "Natural Wonders of Viet Nam",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 6,
        "title": "Our Tet Holiday",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 7,
        "title": "Television",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 8,
        "title": "Sports and Games",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 9,
        "title": "Cities of the World",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 10,
        "title": "Our Houses in the Future",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 11,
        "title": "Our Greener World",
        "topic": "Tiếng Anh lớp 6"
      },
      {
        "id": 12,
        "title": "Robots",
        "topic": "Tiếng Anh lớp 6"
      }
    ]
  },
  {
    "id": "student_grade7",
    "label": "Lớp 7",
    "emoji": "7️⃣",
    "color": "#0EA5E9",
    "bg": "#E0F2FE",
    "border": "#BAE6FD",
    "desc": "Từ vựng Tiếng Anh lớp 7",
    "units": [
      {
        "id": 1,
        "title": "Hobbies",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 2,
        "title": "Healthy Living",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 3,
        "title": "Community Service",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 4,
        "title": "Music and Arts",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 5,
        "title": "Food and Drink",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 6,
        "title": "A Visit to a School",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 7,
        "title": "Traffic",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 8,
        "title": "Films",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 9,
        "title": "Festivals Around the World",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 10,
        "title": "Energy Sources",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 11,
        "title": "Travelling in the Future",
        "topic": "Tiếng Anh lớp 7"
      },
      {
        "id": 12,
        "title": "English-speaking Countries",
        "topic": "Tiếng Anh lớp 7"
      }
    ]
  },
  {
    "id": "student_grade8",
    "label": "Lớp 8",
    "emoji": "8️⃣",
    "color": "#8B5CF6",
    "bg": "#F5F3FF",
    "border": "#DDD6FE",
    "desc": "Từ vựng Tiếng Anh lớp 8",
    "units": [
      {
        "id": 1,
        "title": "Leisure Time",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 2,
        "title": "Life in the Countryside",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 3,
        "title": "Teenagers",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 4,
        "title": "Ethnic Groups of Viet Nam",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 5,
        "title": "Our Customs and Traditions",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 6,
        "title": "Lifestyles",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 7,
        "title": "Environmental Protection",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 8,
        "title": "Shopping",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 9,
        "title": "Natural Disasters",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 10,
        "title": "Communication in the Future",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 11,
        "title": "Science and Technology",
        "topic": "Tiếng Anh lớp 8"
      },
      {
        "id": 12,
        "title": "Life on Other Planets",
        "topic": "Tiếng Anh lớp 8"
      }
    ]
  },
  {
    "id": "student_grade9",
    "label": "Lớp 9",
    "emoji": "9️⃣",
    "color": "#F59E0B",
    "bg": "#FFFBEB",
    "border": "#FDE68A",
    "desc": "Từ vựng Tiếng Anh lớp 9",
    "units": [
      {
        "id": 1,
        "title": "Local Community",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 2,
        "title": "City Life",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 3,
        "title": "Healthy Living for Teens",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 4,
        "title": "Remembering the Past",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 5,
        "title": "Our Experiences",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 6,
        "title": "Vietnamese Lifestyle: Then and Now",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 7,
        "title": "Natural Wonders of the World",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 8,
        "title": "Tourism",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 9,
        "title": "World Englishes",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 10,
        "title": "Planet Earth",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 11,
        "title": "Electronic Devices",
        "topic": "Tiếng Anh lớp 9"
      },
      {
        "id": 12,
        "title": "Career Choices",
        "topic": "Tiếng Anh lớp 9"
      }
    ]
  },
  {
    "id": "student_grade10",
    "label": "Lớp 10",
    "emoji": "🔟",
    "color": "#F59E0B",
    "bg": "#FFFBEB",
    "border": "#FDE68A",
    "desc": "Sẽ bổ sung dữ liệu từ vựng",
    "units": []
  },
  {
    "id": "student_grade11",
    "label": "Lớp 11",
    "emoji": "📘",
    "color": "#14B8A6",
    "bg": "#F0FDFA",
    "border": "#99F6E4",
    "desc": "Sẽ bổ sung dữ liệu từ vựng",
    "units": []
  },
  {
    "id": "student_grade12",
    "label": "Lớp 12",
    "emoji": "📗",
    "color": "#84CC16",
    "bg": "#F7FEE7",
    "border": "#D9F99D",
    "desc": "Sẽ bổ sung dữ liệu từ vựng",
    "units": []
  }
];

const SCHOOL_VOCAB = {
  "student_basic": {
    "1": [
      {
        "word": "subject",
        "vi": "môn học",
        "pos": "n"
      },
      {
        "word": "uniform",
        "vi": "đồng phục",
        "pos": "n"
      },
      {
        "word": "equipment",
        "vi": "thiết bị, dụng cụ học tập",
        "pos": "n"
      },
      {
        "word": "compass",
        "vi": "com-pa",
        "pos": "n"
      },
      {
        "word": "calculator",
        "vi": "máy tính cầm tay",
        "pos": "n"
      },
      {
        "word": "rubber",
        "vi": "cục tẩy",
        "pos": "n"
      },
      {
        "word": "pencil sharpener",
        "vi": "gọt bút chì",
        "pos": "n"
      },
      {
        "word": "notebook",
        "vi": "vở ghi chép",
        "pos": "n"
      },
      {
        "word": "textbook",
        "vi": "sách giáo khoa",
        "pos": "n"
      },
      {
        "word": "dictionary",
        "vi": "từ điển",
        "pos": "n"
      },
      {
        "word": "classmate",
        "vi": "bạn cùng lớp",
        "pos": "n"
      },
      {
        "word": "boarding school",
        "vi": "trường nội trú",
        "pos": "n"
      },
      {
        "word": "international",
        "vi": "quốc tế",
        "pos": "adj"
      },
      {
        "word": "playground",
        "vi": "sân chơi",
        "pos": "n"
      },
      {
        "word": "library",
        "vi": "thư viện",
        "pos": "n"
      }
    ],
    "2": [
      {
        "word": "flat",
        "vi": "căn hộ",
        "pos": "n"
      },
      {
        "word": "furniture",
        "vi": "đồ đạc (nói chung)",
        "pos": "n"
      },
      {
        "word": "cupboard",
        "vi": "tủ đựng bát đĩa/quần áo",
        "pos": "n"
      },
      {
        "word": "dishwasher",
        "vi": "máy rửa bát",
        "pos": "n"
      },
      {
        "word": "fridge",
        "vi": "tủ lạnh",
        "pos": "n"
      },
      {
        "word": "washing machine",
        "vi": "máy giặt",
        "pos": "n"
      },
      {
        "word": "chest of drawers",
        "vi": "tủ có ngăn kéo",
        "pos": "n"
      },
      {
        "word": "microwave",
        "vi": "lò vi sóng",
        "pos": "n"
      },
      {
        "word": "air conditioner",
        "vi": "máy điều hòa",
        "pos": "n"
      },
      {
        "word": "electric cooker",
        "vi": "nồi cơm điện",
        "pos": "n"
      },
      {
        "word": "ceiling",
        "vi": "trần nhà",
        "pos": "n"
      },
      {
        "word": "sink",
        "vi": "bồn rửa",
        "pos": "n"
      },
      {
        "word": "stilt house",
        "vi": "nhà sàn",
        "pos": "n"
      },
      {
        "word": "town house",
        "vi": "nhà phố",
        "pos": "n"
      },
      {
        "word": "hall",
        "vi": "hành lang, phòng lớn",
        "pos": "n"
      }
    ],
    "3": [
      {
        "word": "active",
        "vi": "năng động, hăng hái",
        "pos": "adj"
      },
      {
        "word": "friendly",
        "vi": "thân thiện",
        "pos": "adj"
      },
      {
        "word": "confident",
        "vi": "tự tin",
        "pos": "adj"
      },
      {
        "word": "smart",
        "vi": "thông minh",
        "pos": "adj"
      },
      {
        "word": "hard-working",
        "vi": "chăm chỉ",
        "pos": "adj"
      },
      {
        "word": "shy",
        "vi": "nhút nhát, e thẹn",
        "pos": "adj"
      },
      {
        "word": "funny",
        "vi": "hài hước, buồn cười",
        "pos": "adj"
      },
      {
        "word": "caring",
        "vi": "chu đáo, biết quan tâm",
        "pos": "adj"
      },
      {
        "word": "careful",
        "vi": "cẩn thận",
        "pos": "adj"
      },
      {
        "word": "kind",
        "vi": "tốt bụng",
        "pos": "adj"
      },
      {
        "word": "creative",
        "vi": "sáng tạo",
        "pos": "adj"
      },
      {
        "word": "clever",
        "vi": "khéo léo, thông minh",
        "pos": "adj"
      },
      {
        "word": "appearance",
        "vi": "ngoại hình",
        "pos": "n"
      },
      {
        "word": "chubby",
        "vi": "mũm mĩm, phúng phính",
        "pos": "adj"
      },
      {
        "word": "curly",
        "vi": "quăn, xoăn (tóc)",
        "pos": "adj"
      }
    ],
    "4": [
      {
        "word": "landscape",
        "vi": "phong cảnh",
        "pos": "n"
      },
      {
        "word": "waterfall",
        "vi": "thác nước",
        "pos": "n"
      },
      {
        "word": "island",
        "vi": "hòn đảo",
        "pos": "n"
      },
      {
        "word": "environment",
        "vi": "môi trường",
        "pos": "n"
      },
      {
        "word": "recycle",
        "vi": "tái chế",
        "pos": "v"
      },
      {
        "word": "rubbish",
        "vi": "rác thải",
        "pos": "n"
      },
      {
        "word": "desert",
        "vi": "sa mạc",
        "pos": "n"
      },
      {
        "word": "forest",
        "vi": "khu rừng",
        "pos": "n"
      },
      {
        "word": "mountain",
        "vi": "núi",
        "pos": "n"
      },
      {
        "word": "cave",
        "vi": "hang động",
        "pos": "n"
      },
      {
        "word": "natural wonder",
        "vi": "kỳ quan thiên nhiên",
        "pos": "n"
      },
      {
        "word": "reduce",
        "vi": "giảm bớt",
        "pos": "v"
      },
      {
        "word": "reuse",
        "vi": "tái sử dụng",
        "pos": "v"
      },
      {
        "word": "plastic bag",
        "vi": "túi nilon",
        "pos": "n"
      },
      {
        "word": "pollution",
        "vi": "sự ô nhiễm",
        "pos": "n"
      }
    ],
    "5": [
      {
        "word": "gym",
        "vi": "phòng tập thể dục",
        "pos": "n"
      },
      {
        "word": "match",
        "vi": "trận đấu",
        "pos": "n"
      },
      {
        "word": "racket",
        "vi": "cái vợt (cầu lông, tennis...)",
        "pos": "n"
      },
      {
        "word": "goggles",
        "vi": "kính bơi",
        "pos": "n"
      },
      {
        "word": "champion",
        "vi": "nhà vô địch",
        "pos": "n"
      },
      {
        "word": "marathon",
        "vi": "cuộc đua ma-ra-tông",
        "pos": "n"
      },
      {
        "word": "aerobics",
        "vi": "môn thể dục nhịp điệu",
        "pos": "n"
      },
      {
        "word": "tournament",
        "vi": "giải đấu",
        "pos": "n"
      },
      {
        "word": "score",
        "vi": "ghi bàn, ghi điểm",
        "pos": "v"
      },
      {
        "word": "sporty",
        "vi": "khỏe mạnh, có dáng thể thao",
        "pos": "adj"
      },
      {
        "word": "competition",
        "vi": "cuộc thi đấu",
        "pos": "n"
      },
      {
        "word": "stadium",
        "vi": "sân vận động",
        "pos": "n"
      },
      {
        "word": "skateboard",
        "vi": "ván trượt, trượt ván",
        "pos": "n, v"
      },
      {
        "word": "swimming pool",
        "vi": "hồ bơi",
        "pos": "n"
      },
      {
        "word": "fit",
        "vi": "cân đối, khỏe mạnh (về thể chất)",
        "pos": "adj"
      }
    ]
  },
  "student_grade6": {
    "1": [
      {
        "word": "activity",
        "vi": "hoạt động"
      },
      {
        "word": "art",
        "vi": "nghệ thuật"
      },
      {
        "word": "boarding school",
        "vi": "trường nội trú"
      },
      {
        "word": "calculator",
        "vi": "máy tính"
      },
      {
        "word": "classmate",
        "vi": "bạn cùng lớp"
      },
      {
        "word": "compass",
        "vi": "com-pa"
      },
      {
        "word": "favourite",
        "vi": "được yêu thích"
      },
      {
        "word": "help",
        "vi": "giúp đỡ"
      },
      {
        "word": "international",
        "vi": "quốc tế"
      },
      {
        "word": "interview",
        "vi": "cuộc phỏng vấn"
      },
      {
        "word": "knock",
        "vi": "gõ cửa"
      },
      {
        "word": "remember",
        "vi": "nhớ"
      },
      {
        "word": "share",
        "vi": "chia sẻ"
      },
      {
        "word": "smart",
        "vi": "bảnh bao, gọn gàng"
      },
      {
        "word": "swimming pool",
        "vi": "bể bơi"
      }
    ],
    "2": [
      {
        "word": "between",
        "vi": "ở giữa"
      },
      {
        "word": "chest of drawers",
        "vi": "tủ có ngăn kéo"
      },
      {
        "word": "cooker",
        "vi": "bếp"
      },
      {
        "word": "country house",
        "vi": "nhà ở vùng quê"
      },
      {
        "word": "crazy",
        "vi": "kì lạ"
      },
      {
        "word": "cupboard",
        "vi": "tủ đựng quần áo/bát đĩa"
      },
      {
        "word": "department store",
        "vi": "cửa hàng bách hoá"
      },
      {
        "word": "dishwasher",
        "vi": "máy rửa bát"
      },
      {
        "word": "flat",
        "vi": "căn hộ"
      },
      {
        "word": "furniture",
        "vi": "đồ đạc trong nhà"
      },
      {
        "word": "hall",
        "vi": "sảnh"
      },
      {
        "word": "in front of",
        "vi": "ở đằng trước"
      },
      {
        "word": "next to",
        "vi": "bên cạnh"
      },
      {
        "word": "shelf",
        "vi": "kệ, giá"
      },
      {
        "word": "sink",
        "vi": "bồn rửa bát"
      },
      {
        "word": "strange",
        "vi": "kì lạ"
      },
      {
        "word": "town house",
        "vi": "nhà phố"
      },
      {
        "word": "wardrobe",
        "vi": "tủ đựng quần áo"
      }
    ],
    "3": [
      {
        "word": "active",
        "vi": "hăng hái, năng động"
      },
      {
        "word": "appearance",
        "vi": "bề ngoài, ngoại hình"
      },
      {
        "word": "careful",
        "vi": "cẩn thận"
      },
      {
        "word": "caring",
        "vi": "chu đáo"
      },
      {
        "word": "cheek",
        "vi": "má"
      },
      {
        "word": "clever",
        "vi": "lanh lợi, thông minh"
      },
      {
        "word": "confident",
        "vi": "tự tin"
      },
      {
        "word": "creative",
        "vi": "sáng tạo"
      },
      {
        "word": "friendly",
        "vi": "thân thiện"
      },
      {
        "word": "funny",
        "vi": "ngộ nghĩnh, khôi hài"
      },
      {
        "word": "hard-working",
        "vi": "chăm chỉ"
      },
      {
        "word": "kind",
        "vi": "tốt bụng"
      },
      {
        "word": "loving",
        "vi": "giàu tình yêu thương"
      },
      {
        "word": "personality",
        "vi": "tính cách"
      },
      {
        "word": "shoulder",
        "vi": "vai"
      },
      {
        "word": "shy",
        "vi": "xấu hổ"
      },
      {
        "word": "slim",
        "vi": "mảnh khảnh"
      }
    ],
    "4": [
      {
        "word": "art gallery",
        "vi": "phòng trưng bày nghệ thuật"
      },
      {
        "word": "busy",
        "vi": "nhộn nhịp"
      },
      {
        "word": "cathedral",
        "vi": "nhà thờ lớn"
      },
      {
        "word": "cross",
        "vi": "đi ngang qua"
      },
      {
        "word": "dislike",
        "vi": "không thích"
      },
      {
        "word": "famous",
        "vi": "nổi tiếng"
      },
      {
        "word": "faraway",
        "vi": "xa xôi"
      },
      {
        "word": "finally",
        "vi": "cuối cùng"
      },
      {
        "word": "narrow",
        "vi": "hẹp"
      },
      {
        "word": "outdoor",
        "vi": "ngoài trời"
      },
      {
        "word": "railway station",
        "vi": "ga tàu hoả"
      },
      {
        "word": "sandy",
        "vi": "có cát"
      },
      {
        "word": "square",
        "vi": "quảng trường"
      },
      {
        "word": "suburb",
        "vi": "khu ngoại ô"
      },
      {
        "word": "turning",
        "vi": "chỗ rẽ"
      },
      {
        "word": "workshop",
        "vi": "phân xưởng"
      }
    ],
    "5": [
      {
        "word": "amazing",
        "vi": "tuyệt vời"
      },
      {
        "word": "backpack",
        "vi": "ba-lô"
      },
      {
        "word": "boat",
        "vi": "con thuyền"
      },
      {
        "word": "compass",
        "vi": "la bàn"
      },
      {
        "word": "desert",
        "vi": "sa mạc"
      },
      {
        "word": "island",
        "vi": "đảo"
      },
      {
        "word": "join in",
        "vi": "tham gia"
      },
      {
        "word": "landscape",
        "vi": "phong cảnh"
      },
      {
        "word": "litter",
        "vi": "vứt rác"
      },
      {
        "word": "man-made",
        "vi": "nhân tạo"
      },
      {
        "word": "mount",
        "vi": "núi, đồi"
      },
      {
        "word": "mountain range",
        "vi": "dãy núi"
      },
      {
        "word": "natural wonder",
        "vi": "kì quan thiên nhiên"
      },
      {
        "word": "plaster",
        "vi": "băng y tế"
      },
      {
        "word": "rock",
        "vi": "tảng đá"
      },
      {
        "word": "show",
        "vi": "trình diễn"
      },
      {
        "word": "suncream",
        "vi": "kem chống nắng"
      },
      {
        "word": "waterfall",
        "vi": "thác nước"
      }
    ],
    "6": [
      {
        "word": "behave",
        "vi": "đối xử"
      },
      {
        "word": "celebrate",
        "vi": "kỉ niệm"
      },
      {
        "word": "cheer",
        "vi": "chúc mừng"
      },
      {
        "word": "decorate",
        "vi": "trang hoàng"
      },
      {
        "word": "family gathering",
        "vi": "sum họp gia đình"
      },
      {
        "word": "firework",
        "vi": "pháo hoa"
      },
      {
        "word": "fun",
        "vi": "sự vui đùa, vui vẻ"
      },
      {
        "word": "luck",
        "vi": "điều may mắn"
      },
      {
        "word": "lucky money",
        "vi": "tiền lì xì"
      },
      {
        "word": "mochi rice cake",
        "vi": "bánh gạo mochi"
      },
      {
        "word": "relative",
        "vi": "họ hàng"
      },
      {
        "word": "strike",
        "vi": "đánh, điểm"
      },
      {
        "word": "temple",
        "vi": "ngôi đền"
      },
      {
        "word": "throw",
        "vi": "ném, vứt"
      },
      {
        "word": "welcome",
        "vi": "chào đón"
      },
      {
        "word": "wish",
        "vi": "điều ước, chúc"
      }
    ],
    "7": [
      {
        "word": "animated film",
        "vi": "hoạt hình"
      },
      {
        "word": "cartoon",
        "vi": "phim hoạt hình"
      },
      {
        "word": "channel",
        "vi": "kênh"
      },
      {
        "word": "character",
        "vi": "nhân vật"
      },
      {
        "word": "clever",
        "vi": "khôn ngoan"
      },
      {
        "word": "clip",
        "vi": "đoạn phim ngắn"
      },
      {
        "word": "comedy",
        "vi": "phim hài"
      },
      {
        "word": "compete",
        "vi": "thi đấu"
      },
      {
        "word": "cute",
        "vi": "xinh xắn"
      },
      {
        "word": "dolphin",
        "vi": "cá heo"
      },
      {
        "word": "educate",
        "vi": "giáo dục"
      },
      {
        "word": "educational",
        "vi": "mang tính giáo dục"
      },
      {
        "word": "funny",
        "vi": "buồn cười, ngộ nghĩnh"
      },
      {
        "word": "TV guide",
        "vi": "chương trình TV"
      },
      {
        "word": "live",
        "vi": "trực tiếp"
      },
      {
        "word": "programme",
        "vi": "chương trình"
      },
      {
        "word": "talent show",
        "vi": "cuộc thi tài năng"
      },
      {
        "word": "viewer",
        "vi": "người xem"
      }
    ],
    "8": [
      {
        "word": "aerobics",
        "vi": "thể dục nhịp điệu"
      },
      {
        "word": "career",
        "vi": "nghề nghiệp"
      },
      {
        "word": "competition",
        "vi": "cuộc đua"
      },
      {
        "word": "congratulation",
        "vi": "lời chúc mừng"
      },
      {
        "word": "equipment",
        "vi": "thiết bị"
      },
      {
        "word": "fantastic",
        "vi": "tuyệt"
      },
      {
        "word": "fit",
        "vi": "mạnh khoẻ"
      },
      {
        "word": "goggles",
        "vi": "kính bơi"
      },
      {
        "word": "gym",
        "vi": "trung tâm thể thao"
      },
      {
        "word": "karate",
        "vi": "môn võ ka-ra-tê"
      },
      {
        "word": "last",
        "vi": "kéo dài"
      },
      {
        "word": "marathon",
        "vi": "cuộc đua ma-ra-tông"
      },
      {
        "word": "racket",
        "vi": "cái vợt"
      },
      {
        "word": "score",
        "vi": "ghi bàn, ghi điểm"
      },
      {
        "word": "shoot",
        "vi": "bắn súng"
      },
      {
        "word": "sporty",
        "vi": "dáng thể thao"
      },
      {
        "word": "take place",
        "vi": "diễn ra"
      },
      {
        "word": "tournament",
        "vi": "giải đấu"
      }
    ],
    "9": [
      {
        "word": "bank",
        "vi": "bờ sông"
      },
      {
        "word": "crowded",
        "vi": "đông đúc"
      },
      {
        "word": "floating market",
        "vi": "chợ nổi"
      },
      {
        "word": "helpful",
        "vi": "sẵn sàng giúp đỡ"
      },
      {
        "word": "helmet",
        "vi": "mũ bảo hiểm"
      },
      {
        "word": "city map",
        "vi": "bản đồ thành phố"
      },
      {
        "word": "palace",
        "vi": "cung điện"
      },
      {
        "word": "possessive adjectives",
        "vi": "tính từ sở hữu"
      },
      {
        "word": "possessive pronouns",
        "vi": "đại từ sở hữu"
      },
      {
        "word": "postcard",
        "vi": "bưu thiếp"
      },
      {
        "word": "landmark",
        "vi": "địa điểm thu hút"
      },
      {
        "word": "rent",
        "vi": "thuê"
      },
      {
        "word": "Royal Palace",
        "vi": "Cung điện Hoàng gia"
      },
      {
        "word": "shell",
        "vi": "vỏ sò"
      },
      {
        "word": "stall",
        "vi": "gian hàng"
      },
      {
        "word": "street food",
        "vi": "đồ ăn bán ở đường phố"
      },
      {
        "word": "Times Square",
        "vi": "Quảng trường"
      }
    ],
    "10": [
      {
        "word": "appliance",
        "vi": "thiết bị"
      },
      {
        "word": "cottage",
        "vi": "nhà tranh"
      },
      {
        "word": "dishwasher",
        "vi": "máy rửa bát"
      },
      {
        "word": "dry",
        "vi": "làm khô"
      },
      {
        "word": "electric cooker",
        "vi": "bếp điện"
      },
      {
        "word": "helicopter",
        "vi": "máy bay lên thẳng"
      },
      {
        "word": "hi-tech",
        "vi": "công nghệ cao"
      },
      {
        "word": "housework",
        "vi": "công việc nhà"
      },
      {
        "word": "location",
        "vi": "địa điểm"
      },
      {
        "word": "look after",
        "vi": "chăm sóc"
      },
      {
        "word": "ocean",
        "vi": "đại dương"
      },
      {
        "word": "outside",
        "vi": "ngoài"
      },
      {
        "word": "solar energy",
        "vi": "năng lượng mặt trời"
      },
      {
        "word": "space",
        "vi": "không gian vũ trụ"
      },
      {
        "word": "super",
        "vi": "siêu đẳng"
      },
      {
        "word": "type",
        "vi": "kiểu, loại"
      },
      {
        "word": "UFO",
        "vi": "đĩa bay không xác định"
      },
      {
        "word": "washing machine",
        "vi": "máy giặt"
      },
      {
        "word": "wireless",
        "vi": "không dây"
      }
    ],
    "11": [
      {
        "word": "be in need",
        "vi": "cần"
      },
      {
        "word": "charity",
        "vi": "từ thiện"
      },
      {
        "word": "container",
        "vi": "đồ đựng"
      },
      {
        "word": "do a survey",
        "vi": "thực hiện khảo sát"
      },
      {
        "word": "environment",
        "vi": "môi trường"
      },
      {
        "word": "exchange",
        "vi": "trao đổi"
      },
      {
        "word": "fair",
        "vi": "hội chợ"
      },
      {
        "word": "go green",
        "vi": "sống xanh"
      },
      {
        "word": "instead of",
        "vi": "thay cho"
      },
      {
        "word": "pick up",
        "vi": "nhặt rác, đón"
      },
      {
        "word": "president",
        "vi": "chủ tịch"
      },
      {
        "word": "recycle",
        "vi": "tái chế"
      },
      {
        "word": "recycling bin",
        "vi": "thùng đựng rác tái chế"
      },
      {
        "word": "reduce",
        "vi": "giảm"
      },
      {
        "word": "reuse",
        "vi": "tái sử dụng"
      },
      {
        "word": "reusable",
        "vi": "có thể dùng lại"
      },
      {
        "word": "rubbish",
        "vi": "rác"
      },
      {
        "word": "tip",
        "vi": "mẹo, cách"
      },
      {
        "word": "wrap",
        "vi": "gói, bọc"
      }
    ],
    "12": [
      {
        "word": "age",
        "vi": "độ tuổi"
      },
      {
        "word": "broken",
        "vi": "bị hỏng"
      },
      {
        "word": "choice",
        "vi": "sự lựa chọn"
      },
      {
        "word": "do the dishes",
        "vi": "rửa bát"
      },
      {
        "word": "do the washing",
        "vi": "giặt giũ"
      },
      {
        "word": "feelings",
        "vi": "cảm xúc"
      },
      {
        "word": "guard",
        "vi": "bảo vệ, người canh gác"
      },
      {
        "word": "height",
        "vi": "chiều cao"
      },
      {
        "word": "iron",
        "vi": "là, ủi"
      },
      {
        "word": "pick",
        "vi": "hái, thu hoạch"
      },
      {
        "word": "planet",
        "vi": "hành tinh"
      },
      {
        "word": "price",
        "vi": "giá"
      },
      {
        "word": "put away",
        "vi": "cất, dọn"
      },
      {
        "word": "repair",
        "vi": "sửa chữa"
      },
      {
        "word": "robot",
        "vi": "người máy"
      },
      {
        "word": "space station",
        "vi": "trạm vũ trụ"
      },
      {
        "word": "useful",
        "vi": "hữu ích"
      },
      {
        "word": "water",
        "vi": "tưới nước"
      },
      {
        "word": "weight",
        "vi": "trọng lượng"
      }
    ]
  },
  "student_grade7": {
    "1": [
      {
        "word": "belong to",
        "vi": "thuộc về",
        "pos": "v"
      },
      {
        "word": "benefit",
        "vi": "lợi ích",
        "pos": "n"
      },
      {
        "word": "bug",
        "vi": "con bọ",
        "pos": "n"
      },
      {
        "word": "cardboard",
        "vi": "bìa các tông",
        "pos": "n"
      },
      {
        "word": "dollhouse",
        "vi": "nhà búp bê",
        "pos": "n"
      },
      {
        "word": "gardening",
        "vi": "làm vườn",
        "pos": "n"
      },
      {
        "word": "glue",
        "vi": "keo dán / hồ",
        "pos": "n"
      },
      {
        "word": "health",
        "vi": "sức khoẻ",
        "pos": "n"
      },
      {
        "word": "healthy",
        "vi": "khoẻ mạnh, lành mạnh",
        "pos": "adj"
      },
      {
        "word": "horse riding",
        "vi": "cưỡi ngựa",
        "pos": "n"
      },
      {
        "word": "indoors",
        "vi": "trong nhà",
        "pos": "adv"
      },
      {
        "word": "insect",
        "vi": "côn trùng",
        "pos": "n"
      },
      {
        "word": "jogging",
        "vi": "đi / chạy bộ thư giãn",
        "pos": "n"
      },
      {
        "word": "lip balm",
        "vi": "kem bôi môi (chống nứt nẻ)",
        "pos": "n"
      },
      {
        "word": "making models",
        "vi": "làm mô hình"
      },
      {
        "word": "maturity",
        "vi": "sự trưởng thành",
        "pos": "n"
      },
      {
        "word": "patient",
        "vi": "kiên nhẫn",
        "pos": "adj"
      },
      {
        "word": "pimple",
        "vi": "mụn",
        "pos": "n"
      },
      {
        "word": "pop",
        "vi": "nặn (mụn)",
        "pos": "v"
      },
      {
        "word": "popular",
        "vi": "được nhiều người ưa thích",
        "pos": "adj"
      },
      {
        "word": "protein",
        "vi": "chất đạm",
        "pos": "n"
      },
      {
        "word": "responsibility",
        "vi": "sự chịu trách nhiệm",
        "pos": "n"
      },
      {
        "word": "set",
        "vi": "(mặt trời) lặn",
        "pos": "v"
      },
      {
        "word": "skin condition",
        "vi": "tình trạng da"
      },
      {
        "word": "soybean",
        "vi": "đậu nành",
        "pos": "n"
      },
      {
        "word": "stress",
        "vi": "sự căng thẳng",
        "pos": "n"
      },
      {
        "word": "sunburn",
        "vi": "sự cháy nắng",
        "pos": "n"
      },
      {
        "word": "take on",
        "vi": "nhận thêm"
      },
      {
        "word": "tofu",
        "vi": "đậu phụ",
        "pos": "n"
      },
      {
        "word": "unusual",
        "vi": "khác thường",
        "pos": "adj"
      },
      {
        "word": "valuable",
        "vi": "quý giá",
        "pos": "adj"
      },
      {
        "word": "virus",
        "vi": "(con) vi rút",
        "pos": "n"
      },
      {
        "word": "vitamin",
        "vi": "vitamin",
        "pos": "n"
      },
      {
        "word": "yoga",
        "vi": "yoga",
        "pos": "n"
      }
    ],
    "2": [
      {
        "word": "acne",
        "vi": "mụn trứng cá",
        "pos": "n"
      },
      {
        "word": "affect",
        "vi": "tác động, ảnh hưởng đến",
        "pos": "v"
      },
      {
        "word": "avoid",
        "vi": "tránh",
        "pos": "v"
      },
      {
        "word": "chapped",
        "vi": "bị nứt nẻ, hiện tượng nứt nẻ (trên da)",
        "pos": "adj"
      },
      {
        "word": "dim",
        "vi": "lờ mờ, không đủ sáng",
        "pos": "adj"
      },
      {
        "word": "disease",
        "vi": "bệnh",
        "pos": "n"
      },
      {
        "word": "eye drops",
        "vi": "thuốc nhỏ mắt"
      },
      {
        "word": "health",
        "vi": "sức khoẻ",
        "pos": "n"
      },
      {
        "word": "healthy",
        "vi": "sức khoẻ, lành mạnh",
        "pos": "adj"
      },
      {
        "word": "indoors",
        "vi": "trong nhà",
        "pos": "adv"
      },
      {
        "word": "lip balm",
        "vi": "kem bôi môi",
        "pos": "n"
      },
      {
        "word": "pimle",
        "vi": "mụn",
        "pos": "n"
      },
      {
        "word": "pop",
        "vi": "nặn",
        "pos": "v"
      },
      {
        "word": "protein",
        "vi": "chất đạm",
        "pos": "n"
      },
      {
        "word": "skin condition",
        "vi": "tình trạng da"
      },
      {
        "word": "soybean",
        "vi": "đậu nành",
        "pos": "n"
      },
      {
        "word": "sunburn",
        "vi": "sự cháy nắng",
        "pos": "n"
      },
      {
        "word": "tofu",
        "vi": "đậu phụ",
        "pos": "n"
      },
      {
        "word": "virus",
        "vi": "vi-rút"
      }
    ],
    "3": [
      {
        "word": "board game",
        "vi": "trò chơi trên bàn cờ",
        "pos": "n"
      },
      {
        "word": "clean-up activity",
        "vi": "hoạt động dọn rửa"
      },
      {
        "word": "collect",
        "vi": "thu thập, sưu tầm",
        "pos": "v"
      },
      {
        "word": "community",
        "vi": "cộng đồng",
        "pos": "n"
      },
      {
        "word": "community service",
        "vi": "dịch vụ cộng đồng",
        "pos": "n"
      },
      {
        "word": "develop",
        "vi": "phát triển",
        "pos": "v"
      },
      {
        "word": "donate",
        "vi": "cho, tặng",
        "pos": "v"
      },
      {
        "word": "elderly",
        "vi": "lớn tuổi, cao tuổi",
        "pos": "adj"
      },
      {
        "word": "exchange",
        "vi": "trao đổi",
        "pos": "v"
      },
      {
        "word": "flooded",
        "vi": "bị lũ lụt",
        "pos": "adj"
      },
      {
        "word": "homeless",
        "vi": "vô gia cư, không có gia đình",
        "pos": "adj"
      },
      {
        "word": "mountainous",
        "vi": "vùng núi",
        "pos": "adj"
      },
      {
        "word": "nursing",
        "vi": "chăm sóc, điều dưỡng",
        "pos": "n"
      },
      {
        "word": "nursing home",
        "vi": "viện dưỡng lão",
        "pos": "n"
      },
      {
        "word": "orphanage",
        "vi": "trại trẻ mồ côi",
        "pos": "n"
      },
      {
        "word": "plant",
        "vi": "trồng cây",
        "pos": "v"
      },
      {
        "word": "proud",
        "vi": "tự hào",
        "pos": "adj"
      },
      {
        "word": "provide",
        "vi": "cung cấp",
        "pos": "v"
      },
      {
        "word": "rural area",
        "vi": "vùng nông thôn"
      },
      {
        "word": "skill",
        "vi": "kĩ năng",
        "pos": "n"
      },
      {
        "word": "teenager",
        "vi": "thanh thiếu niên",
        "pos": "n"
      },
      {
        "word": "tutor",
        "vi": "phụ đạo, dạy học",
        "pos": "v"
      }
    ],
    "4": [
      {
        "word": "anthem",
        "vi": "bài quốc ca",
        "pos": "n"
      },
      {
        "word": "character",
        "vi": "nhân vật (trong phim, tác phẩm văn học ...)",
        "pos": "n"
      },
      {
        "word": "compose",
        "vi": "soạn, biên soạn",
        "pos": "v"
      },
      {
        "word": "composer",
        "vi": "nhà soạn nhạc, nhạc sĩ",
        "pos": "n"
      },
      {
        "word": "concert",
        "vi": "buổi hoà nhạc",
        "pos": "n"
      },
      {
        "word": "control",
        "vi": "điều khiển",
        "pos": "v"
      },
      {
        "word": "country music",
        "vi": "nhạc đồng quê",
        "pos": "n"
      },
      {
        "word": "exhibition",
        "vi": "cuộc triển lãm",
        "pos": "n"
      },
      {
        "word": "folk music",
        "vi": "nhạc dân gian, nhạc truyền thống",
        "pos": "n"
      },
      {
        "word": "gallery",
        "vi": "phòng triển lãm tranh",
        "pos": "n"
      },
      {
        "word": "musical instrument",
        "vi": "nhạc cụ",
        "pos": "n"
      },
      {
        "word": "originate",
        "vi": "bắt nguồn, xuất phát từ",
        "pos": "v"
      },
      {
        "word": "perform",
        "vi": "biểu diễn, trình diễn",
        "pos": "v"
      },
      {
        "word": "performance",
        "vi": "sự trình diễn, tiết mục biểu diễn, buổi biểu diễn",
        "pos": "n"
      },
      {
        "word": "photography",
        "vi": "nhiếp ảnh",
        "pos": "n"
      },
      {
        "word": "portrait",
        "vi": "bức chân dung",
        "pos": "n"
      },
      {
        "word": "prefer",
        "vi": "thích hơn",
        "pos": "v"
      },
      {
        "word": "puppet",
        "vi": "con rối",
        "pos": "n"
      },
      {
        "word": "sculpture",
        "vi": "điêu khắc, tác phẩm điêu khắc",
        "pos": "n"
      },
      {
        "word": "water puppetry",
        "vi": "múa rối nước"
      }
    ],
    "5": [
      {
        "word": "beef",
        "vi": "thịt bò",
        "pos": "n"
      },
      {
        "word": "butter",
        "vi": "bơ",
        "pos": "n"
      },
      {
        "word": "dish",
        "vi": "món ăn",
        "pos": "n"
      },
      {
        "word": "eel",
        "vi": "con lươn",
        "pos": "n"
      },
      {
        "word": "flour",
        "vi": "bột",
        "pos": "n"
      },
      {
        "word": "fried",
        "vi": "được chiên / rán",
        "pos": "adj"
      },
      {
        "word": "green tea",
        "vi": "chè xanh, trà xanh",
        "pos": "n"
      },
      {
        "word": "ingredient",
        "vi": "thành phần (nguyên liệu để tạo một món ăn)",
        "pos": "n"
      },
      {
        "word": "juice",
        "vi": "nước ép (của quả, rau...)",
        "pos": "n"
      },
      {
        "word": "lemonade",
        "vi": "nước chanh",
        "pos": "n"
      },
      {
        "word": "omelette",
        "vi": "trứng tráng",
        "pos": "n"
      },
      {
        "word": "onion",
        "vi": "củ hành",
        "pos": "n"
      },
      {
        "word": "pancake",
        "vi": "bánh kếp",
        "pos": "n"
      },
      {
        "word": "pepper",
        "vi": "hạt tiêu",
        "pos": "n"
      },
      {
        "word": "pie",
        "vi": "bánh nướng, bánh hấp",
        "pos": "n"
      },
      {
        "word": "pork",
        "vi": "thịt lợn",
        "pos": "n"
      },
      {
        "word": "recipe",
        "vi": "công thức làm món ăn",
        "pos": "n"
      },
      {
        "word": "roast",
        "vi": "(được) quay, nướng",
        "pos": "adj"
      },
      {
        "word": "salt",
        "vi": "muối",
        "pos": "n"
      },
      {
        "word": "sauce",
        "vi": "nước chấm, nước xốt",
        "pos": "n"
      },
      {
        "word": "shrimp",
        "vi": "con tôm",
        "pos": "n"
      },
      {
        "word": "soup",
        "vi": "xúp, canh, cháo",
        "pos": "n"
      },
      {
        "word": "spring roll",
        "vi": "nem rán",
        "pos": "n"
      },
      {
        "word": "tablespoon",
        "vi": "khối lượng đựng trong một thìa / muỗng xúp",
        "pos": "n"
      },
      {
        "word": "teaspoon",
        "vi": "khối lượng đựng trong một thìa nhỏ dùng để quấy trà",
        "pos": "n"
      },
      {
        "word": "toast",
        "vi": "bánh mì nướng",
        "pos": "n"
      }
    ],
    "6": [
      {
        "word": "celebrate",
        "vi": "kỉ niệm, tổ chức",
        "pos": "v"
      },
      {
        "word": "entrance exam",
        "vi": "kì thi đầu vào"
      },
      {
        "word": "equipment",
        "vi": "đồ dùng, thiết bị",
        "pos": "n"
      },
      {
        "word": "extra",
        "vi": "thêm",
        "pos": "adj"
      },
      {
        "word": "facility",
        "vi": "thiết bị, tiện nghi",
        "pos": "n"
      },
      {
        "word": "gifted",
        "vi": "năng khiếu",
        "pos": "adj"
      },
      {
        "word": "laboratory",
        "vi": "phòng thí nghiệm",
        "pos": "n"
      },
      {
        "word": "lower secondary school",
        "vi": "trường trung học cơ sở"
      },
      {
        "word": "midterm",
        "vi": "giữa học kì",
        "pos": "adj"
      },
      {
        "word": "outdoor",
        "vi": "ngoài trời",
        "pos": "adj"
      },
      {
        "word": "private",
        "vi": "riêng, tư",
        "pos": "adj"
      },
      {
        "word": "projector",
        "vi": "máy chiếu",
        "pos": "n"
      },
      {
        "word": "resource",
        "vi": "tài nguyên",
        "pos": "n"
      },
      {
        "word": "royal",
        "vi": "thuộc hoàng gia",
        "pos": "adj"
      },
      {
        "word": "service",
        "vi": "dịch vụ",
        "pos": "n"
      },
      {
        "word": "share",
        "vi": "chia sẻ",
        "pos": "v"
      }
    ],
    "7": [
      {
        "word": "bumpy",
        "vi": "lồi lõm, nhiều ổ gà",
        "pos": "adj"
      },
      {
        "word": "distance",
        "vi": "khoảng cách",
        "pos": "n"
      },
      {
        "word": "fine",
        "vi": "phạt",
        "pos": "v"
      },
      {
        "word": "fly",
        "vi": "bay, lái máy bay, đi trên máy bay",
        "pos": "v"
      },
      {
        "word": "handlebars",
        "vi": "tay lái, ghi đông",
        "pos": "n"
      },
      {
        "word": "lane",
        "vi": "làn đường",
        "pos": "n"
      },
      {
        "word": "must-see",
        "vi": "bộ phim hấp dẫn, cần xem",
        "pos": "n"
      },
      {
        "word": "obey traffic rules",
        "vi": "tuân theo luật giao thông"
      },
      {
        "word": "passenger",
        "vi": "hành khách",
        "pos": "n"
      },
      {
        "word": "pavement",
        "vi": "vỉa hè (cho người đi bộ)",
        "pos": "n"
      },
      {
        "word": "pedestrian",
        "vi": "người đi bộ",
        "pos": "n"
      },
      {
        "word": "plane",
        "vi": "máy bay",
        "pos": "n"
      },
      {
        "word": "poster",
        "vi": "áp phích quảng cáo",
        "pos": "n"
      },
      {
        "word": "review",
        "vi": "bài phê bình (về một bộ phim)",
        "pos": "n"
      },
      {
        "word": "road sign / traffic sign",
        "vi": "biển báo giao thông",
        "pos": "n"
      },
      {
        "word": "roof",
        "vi": "nóc xe, mái nhà",
        "pos": "n"
      },
      {
        "word": "safety",
        "vi": "sự an toàn",
        "pos": "n"
      },
      {
        "word": "scary",
        "vi": "sợ hãi, rùng rợn",
        "pos": "adj"
      },
      {
        "word": "science fiction",
        "vi": "thể loại phim khoa học viễn tưởng",
        "pos": "n"
      },
      {
        "word": "seatbelt",
        "vi": "đai an toàn",
        "pos": "n"
      },
      {
        "word": "shocking",
        "vi": "làm sửng sốt",
        "pos": "adj"
      },
      {
        "word": "signal",
        "vi": "tín hiệu, dấu hiệu",
        "pos": "n"
      },
      {
        "word": "star",
        "vi": "đóng vai chính",
        "pos": "v"
      },
      {
        "word": "survey",
        "vi": "cuộc khảo sát",
        "pos": "n"
      },
      {
        "word": "traffic jam",
        "vi": "tắc đường",
        "pos": "n"
      },
      {
        "word": "traffic rule/law",
        "vi": "luật giao thông"
      },
      {
        "word": "twin",
        "vi": "đứa trẻ sinh đôi",
        "pos": "n"
      },
      {
        "word": "vehicle",
        "vi": "xe cộ, phương tiện giao thông",
        "pos": "n"
      },
      {
        "word": "violent",
        "vi": "có nhiều cảnh bạo lực",
        "pos": "adj"
      },
      {
        "word": "wizard",
        "vi": "phù thuỷ",
        "pos": "n"
      },
      {
        "word": "zebra crossing",
        "vi": "vạch kẻ cho người đi bộ sang đường",
        "pos": "n"
      }
    ],
    "8": [
      {
        "word": "acting",
        "vi": "diễn xuất",
        "pos": "n"
      },
      {
        "word": "comedy",
        "vi": "phim hài",
        "pos": "n"
      },
      {
        "word": "confusing",
        "vi": "khó hiểu, gây bối rối",
        "pos": "adj"
      },
      {
        "word": "director",
        "vi": "người đạo diễn (phim, kịch,...)",
        "pos": "v"
      },
      {
        "word": "documentary",
        "vi": "phim tài liệu",
        "pos": "n"
      },
      {
        "word": "dull",
        "vi": "buồn tẻ, chán ngắt",
        "pos": "adj"
      },
      {
        "word": "enjoyable",
        "vi": "thú vị, thích thú",
        "pos": "adj"
      },
      {
        "word": "fantasy",
        "vi": "phim giả tưởng",
        "pos": "n"
      },
      {
        "word": "frightening",
        "vi": "làm sợ hãi, rùng rợn",
        "pos": "adj"
      },
      {
        "word": "gripping",
        "vi": "hấp dẫn, thú vị",
        "pos": "adj"
      },
      {
        "word": "must-see",
        "vi": "bộ phim hấp dẫn,cần xem",
        "pos": "n"
      },
      {
        "word": "poster",
        "vi": "áp phích quảng cáo"
      },
      {
        "word": "review",
        "vi": "bài phê bình"
      },
      {
        "word": "scary",
        "vi": "sợ hãi, rùng rợn"
      },
      {
        "word": "science fiction",
        "vi": "thể loại phim khoa học viễn tưởng"
      },
      {
        "word": "shocking",
        "vi": "làm sửng sốt"
      },
      {
        "word": "star",
        "vi": "đóng vai chính"
      },
      {
        "word": "survey",
        "vi": "cuộc khảo sát"
      },
      {
        "word": "twin",
        "vi": "đứa trẻ sinh đôi"
      },
      {
        "word": "violent",
        "vi": "có nhiều cảnh bạo lực"
      },
      {
        "word": "wizard",
        "vi": "phù thuỷ"
      }
    ],
    "9": [
      {
        "word": "candy",
        "vi": "kẹo",
        "pos": "n"
      },
      {
        "word": "Cannes Film Festival",
        "vi": "Liên hoan phim Cannes"
      },
      {
        "word": "carve",
        "vi": "chạm, khắc",
        "pos": "v"
      },
      {
        "word": "costume",
        "vi": "trang phục",
        "pos": "n"
      },
      {
        "word": "decorate",
        "vi": "trang trí",
        "pos": "v"
      },
      {
        "word": "decoration",
        "vi": "đồ trang trí",
        "pos": "n"
      },
      {
        "word": "disappointing",
        "vi": "đáng thất vọng",
        "pos": "adj"
      },
      {
        "word": "disappointment",
        "vi": "sự thất vọng",
        "pos": "n"
      },
      {
        "word": "Dutch",
        "vi": "thuộc về Hà Lan, người Hà Lan",
        "pos": "adj, n"
      },
      {
        "word": "Easter",
        "vi": "Lễ Phục sinh",
        "pos": "n"
      },
      {
        "word": "feast",
        "vi": "bữa tiệc",
        "pos": "n"
      },
      {
        "word": "feature",
        "vi": "trình diễn đặc biệt",
        "pos": "v"
      },
      {
        "word": "fireworks display",
        "vi": "bắn pháo hoa"
      },
      {
        "word": "float",
        "vi": "xe diễu hành",
        "pos": "n"
      },
      {
        "word": "folk dance",
        "vi": "điệu nhảy / múa dân gian",
        "pos": "n"
      },
      {
        "word": "Mid-Autumn Festival",
        "vi": "Tết Trung thu"
      },
      {
        "word": "(the) Netherlands",
        "vi": "nước Hà Lan"
      },
      {
        "word": "parade",
        "vi": "cuộc diễu hành",
        "pos": "n"
      },
      {
        "word": "prosperity",
        "vi": "sự thịnh vượng, sự phồn vinh",
        "pos": "n"
      },
      {
        "word": "symbol",
        "vi": "biểu tượng",
        "pos": "n"
      }
    ],
    "10": [
      {
        "word": "available",
        "vi": "sẵn có",
        "pos": "adj"
      },
      {
        "word": "electricity",
        "vi": "điện năng",
        "pos": "n"
      },
      {
        "word": "energy",
        "vi": "năng lượng",
        "pos": "n"
      },
      {
        "word": "hydro",
        "vi": "liên quan đến nước",
        "pos": "adj"
      },
      {
        "word": "light bulb",
        "vi": "bóng đèn",
        "pos": "n"
      },
      {
        "word": "limited",
        "vi": "bị hạn chế",
        "pos": "adj"
      },
      {
        "word": "non-renewable",
        "vi": "không thể tái tạo",
        "pos": "adj"
      },
      {
        "word": "nuclear",
        "vi": "thuộc về hạt nhân",
        "pos": "adj"
      },
      {
        "word": "overcool",
        "vi": "làm cho quá lạnh",
        "pos": "v"
      },
      {
        "word": "overheat",
        "vi": "làm cho quá nóng",
        "pos": "v"
      },
      {
        "word": "panel",
        "vi": "tấm ghép",
        "pos": "n"
      },
      {
        "word": "produce",
        "vi": "sản xuất",
        "pos": "v"
      },
      {
        "word": "reduce",
        "vi": "giảm",
        "pos": "v"
      },
      {
        "word": "renewable",
        "vi": "có thể tái tạo",
        "pos": "adj"
      },
      {
        "word": "replace",
        "vi": "thay thế",
        "pos": "v"
      },
      {
        "word": "solar",
        "vi": "liên quan đến mặt trời",
        "pos": "adj"
      },
      {
        "word": "source",
        "vi": "nguồn",
        "pos": "n"
      },
      {
        "word": "syllable",
        "vi": "âm tiết",
        "pos": "n"
      },
      {
        "word": "tap",
        "vi": "vòi",
        "pos": "n"
      },
      {
        "word": "warm",
        "vi": "(làm cho) ấm lên, nóng lên",
        "pos": "v"
      }
    ],
    "11": [
      {
        "word": "appear",
        "vi": "xuất hiện",
        "pos": "v"
      },
      {
        "word": "bamboo-copter",
        "vi": "chong chóng tre",
        "pos": "n"
      },
      {
        "word": "comfortable",
        "vi": "thoải mái, đủ tiện nghi",
        "pos": "adj"
      },
      {
        "word": "convenient",
        "vi": "thuận tiện, tiện lợi",
        "pos": "adj"
      },
      {
        "word": "disappear",
        "vi": "biến mất",
        "pos": "v"
      },
      {
        "word": "driverless",
        "vi": "không người lái",
        "pos": "adj"
      },
      {
        "word": "eco-friendly",
        "vi": "thân thiện với môi trường",
        "pos": "adj"
      },
      {
        "word": "economical",
        "vi": "tiết kiệm nhiên liệu",
        "pos": "adj"
      },
      {
        "word": "fume",
        "vi": "khói",
        "pos": "n"
      },
      {
        "word": "function",
        "vi": "chức năng",
        "pos": "n"
      },
      {
        "word": "hyperloop",
        "vi": "hệ thống giao thông tốc độ cao",
        "pos": "n"
      },
      {
        "word": "mode of travel",
        "vi": "phương thức đi lại"
      },
      {
        "word": "pedal",
        "vi": "đạp (xe đạp)",
        "pos": "v"
      },
      {
        "word": "skyTran",
        "vi": "hệ thống tàu điện trên không",
        "pos": "n"
      },
      {
        "word": "solar-powered",
        "vi": "chạy bằng năng lượng mặt trời"
      },
      {
        "word": "solar-powered ship",
        "vi": "tàu thuỷ chạy bằng năng lượng mặt trời"
      },
      {
        "word": "solowheel",
        "vi": "phương tiện tự hành cá nhân một bánh",
        "pos": "n"
      },
      {
        "word": "teleporter",
        "vi": "phương tiện di chuyển tức thời",
        "pos": "n"
      },
      {
        "word": "walkcar",
        "vi": "ô tô tự hành dùng chân",
        "pos": "n"
      }
    ],
    "12": [
      {
        "word": "amazement",
        "vi": "sự ngạc nhiên, kinh ngạc (một cách thích thú)",
        "pos": "n"
      },
      {
        "word": "amazing",
        "vi": "ngạc nhiên (một cách thích thú)",
        "pos": "adj"
      },
      {
        "word": "ancient",
        "vi": "cổ, lâu đời",
        "pos": "adj"
      },
      {
        "word": "Australia",
        "vi": "nước Úc",
        "pos": "n"
      },
      {
        "word": "Canada",
        "vi": "nước Ca-na-đa",
        "pos": "n"
      },
      {
        "word": "capital",
        "vi": "thủ đô",
        "pos": "n"
      },
      {
        "word": "castle",
        "vi": "pháo đài",
        "pos": "n"
      },
      {
        "word": "coastline",
        "vi": "đường bờ biển",
        "pos": "n"
      },
      {
        "word": "culture",
        "vi": "nền văn hoá",
        "pos": "n"
      },
      {
        "word": "historic",
        "vi": "thuộc về lịch sử",
        "pos": "adj"
      },
      {
        "word": "island country",
        "vi": "đảo quốc"
      },
      {
        "word": "kilt",
        "vi": "váy truyền thống của đàn ông Xcốt-len",
        "pos": "n"
      },
      {
        "word": "landscape",
        "vi": "phong cảnh",
        "pos": "n"
      },
      {
        "word": "local",
        "vi": "thuộc về địa phương",
        "pos": "adj"
      },
      {
        "word": "native",
        "vi": "(cái gì, con gì) nguyên thuỷ, nguyên gốc (của một vùng đất)",
        "pos": "adj"
      },
      {
        "word": "New Zealand",
        "vi": "nước Niu Di-lân"
      },
      {
        "word": "penguin",
        "vi": "chim cánh cụt",
        "pos": "n"
      },
      {
        "word": "shining",
        "vi": "chói chang, chan hòa ánh nắng",
        "pos": "adj"
      },
      {
        "word": "sunset",
        "vi": "mặt trời lặn",
        "pos": "n"
      },
      {
        "word": "tattoo",
        "vi": "hình xăm",
        "pos": "n"
      },
      {
        "word": "(the) UK",
        "vi": "Vương quốc Anh và Bắc Ai-len"
      },
      {
        "word": "(the) USA",
        "vi": "Hợp chủng quốc"
      }
    ]
  },
  "student_grade8": {
    "1": [
      {
        "word": "balance",
        "vi": "sự thăng bằng, sự cân bằng",
        "pos": "n"
      },
      {
        "word": "bracelet",
        "vi": "vòng đeo tay",
        "pos": "n"
      },
      {
        "word": "crazy",
        "vi": "rất thích, quá say mê",
        "pos": "adj"
      },
      {
        "word": "cruel",
        "vi": "độc ác",
        "pos": "adj"
      },
      {
        "word": "detest",
        "vi": "căm ghét",
        "pos": "v"
      },
      {
        "word": "DIY (do-it-yourself)",
        "vi": "hoạt động tự làm ra, sửa chữa hoặc trang trí đồ vật tại nhà",
        "pos": "n"
      },
      {
        "word": "fancy",
        "vi": "mến, thích",
        "pos": "v"
      },
      {
        "word": "fold",
        "vi": "gấp, gập",
        "pos": "v"
      },
      {
        "word": "fond",
        "vi": "mến, thích",
        "pos": "adj"
      },
      {
        "word": "keen",
        "vi": "say mê, ham thích",
        "pos": "adj"
      },
      {
        "word": "keep in touch",
        "vi": "giữ liên lạc (với ai)"
      },
      {
        "word": "kit",
        "vi": "bộ đồ nghề",
        "pos": "n"
      },
      {
        "word": "leisure",
        "vi": "thời gian rảnh rỗi",
        "pos": "n"
      },
      {
        "word": "message",
        "vi": "gửi tin nhắn",
        "pos": "v"
      },
      {
        "word": "muscle",
        "vi": "cơ bắp",
        "pos": "n"
      },
      {
        "word": "origami",
        "vi": "nghệ thuật gấp giấy Nhật Bản",
        "pos": "n"
      },
      {
        "word": "outdoors",
        "vi": "ngoài trời",
        "pos": "adv"
      },
      {
        "word": "prefer",
        "vi": "thích hơn",
        "pos": "v"
      },
      {
        "word": "puzzle",
        "vi": "trò chơi câu đố, giải đố",
        "pos": "n"
      },
      {
        "word": "resort",
        "vi": "khu nghỉ dưỡng",
        "pos": "n"
      },
      {
        "word": "snowboarding",
        "vi": "trượt tuyết bằng ván",
        "pos": "n"
      },
      {
        "word": "stay in shape",
        "vi": "giữ dáng"
      }
    ],
    "2": [
      {
        "word": "catch",
        "vi": "đánh được, câu được (cá)",
        "pos": "v"
      },
      {
        "word": "cattle",
        "vi": "gia súc",
        "pos": "n"
      },
      {
        "word": "combine harvester",
        "vi": "máy gặt đập liên hợp"
      },
      {
        "word": "crop",
        "vi": "vụ, mùa",
        "pos": "n"
      },
      {
        "word": "cultivate",
        "vi": "trồng trọt",
        "pos": "v"
      },
      {
        "word": "dry",
        "vi": "phơi khô, sấy khô",
        "pos": "v"
      },
      {
        "word": "feed",
        "vi": "cho ăn",
        "pos": "v"
      },
      {
        "word": "ferry",
        "vi": "phà",
        "pos": "n"
      },
      {
        "word": "harvest",
        "vi": "vụ thu hoạch, vụ gặt, gặt hái, thu hoạch",
        "pos": "n, v"
      },
      {
        "word": "herd",
        "vi": "chăn giữ vật nuôi",
        "pos": "v"
      },
      {
        "word": "hospitable",
        "vi": "mến khách, hiếu khách",
        "pos": "adj"
      },
      {
        "word": "lighthouse",
        "vi": "đèn biển, hải đăng",
        "pos": "n"
      },
      {
        "word": "load",
        "vi": "chất, chở",
        "pos": "v"
      },
      {
        "word": "milk",
        "vi": "vắt sữa",
        "pos": "v"
      },
      {
        "word": "orchard",
        "vi": "vườn cây ăn quả",
        "pos": "n"
      },
      {
        "word": "paddy field",
        "vi": "ruộng lúa",
        "pos": "n"
      },
      {
        "word": "picturesque",
        "vi": "đẹp, hấp dẫn (phong cảnh)",
        "pos": "adj"
      },
      {
        "word": "plough",
        "vi": "cày (thửa ruộng)",
        "pos": "v"
      },
      {
        "word": "speciality",
        "vi": "đặc sản",
        "pos": "n"
      },
      {
        "word": "stretch",
        "vi": "kéo dài ra",
        "pos": "v"
      },
      {
        "word": "unload",
        "vi": "dỡ hàng",
        "pos": "v"
      },
      {
        "word": "vast",
        "vi": "rộng lớn, mênh mông, bao la",
        "pos": "adj"
      },
      {
        "word": "well-trained",
        "vi": "lành nghề, có tay nghề",
        "pos": "adj"
      }
    ],
    "3": [
      {
        "word": "account",
        "vi": "tài khoản",
        "pos": "n"
      },
      {
        "word": "browse",
        "vi": "đọc lướt, tìm (trên mạng)",
        "pos": "v"
      },
      {
        "word": "bully",
        "vi": "bắt nạt",
        "pos": "v"
      },
      {
        "word": "bullying",
        "vi": "sự bắt nạt",
        "pos": "n"
      },
      {
        "word": "concentrate",
        "vi": "tập trung (vào)",
        "pos": "v"
      },
      {
        "word": "connect",
        "vi": "kết nối",
        "pos": "v"
      },
      {
        "word": "craft",
        "vi": "(nghề, đồ, kĩ nghệ) thủ công",
        "pos": "n"
      },
      {
        "word": "enjoyable",
        "vi": "thú vị, gây hứng thú",
        "pos": "adj"
      },
      {
        "word": "expectation",
        "vi": "sự mong chờ, kì vọng",
        "pos": "n"
      },
      {
        "word": "focused",
        "vi": "chuyên tâm, tập trung",
        "pos": "adj"
      },
      {
        "word": "forum",
        "vi": "diễn đàn",
        "pos": "n"
      },
      {
        "word": "log (on to)",
        "vi": "đăng nhập",
        "pos": "v"
      },
      {
        "word": "mature",
        "vi": "chín chắn, trưởng thành",
        "pos": "adj"
      },
      {
        "word": "media",
        "vi": "(phương tiện) truyền thông",
        "pos": "n"
      },
      {
        "word": "midterm",
        "vi": "giữa kì",
        "pos": "adj"
      },
      {
        "word": "notification",
        "vi": "sự thông báo",
        "pos": "n"
      },
      {
        "word": "peer",
        "vi": "người ngang hàng, bạn đồng lứa",
        "pos": "n"
      },
      {
        "word": "pressure",
        "vi": "áp lực",
        "pos": "n"
      },
      {
        "word": "schoolwork",
        "vi": "bài làm trên lớp",
        "pos": "n"
      },
      {
        "word": "session",
        "vi": "tiết học",
        "pos": "n"
      },
      {
        "word": "stress",
        "vi": "căng thẳng",
        "pos": "n"
      },
      {
        "word": "stressful",
        "vi": "căng thẳng, tạo áp lực",
        "pos": "adj"
      },
      {
        "word": "upload",
        "vi": "tải lên",
        "pos": "v"
      },
      {
        "word": "user-friendly",
        "vi": "thân thiện với người dùng, dễ dùng",
        "pos": "adj"
      },
      {
        "word": "website",
        "vi": "trang mạng",
        "pos": "n"
      }
    ],
    "4": [
      {
        "word": "communal house",
        "vi": "nhà rông, nhà sinh hoạt cộng đồng"
      },
      {
        "word": "costume",
        "vi": "trang phục",
        "pos": "n"
      },
      {
        "word": "crop",
        "vi": "vụ mùa, vụ trồng trọt",
        "pos": "n"
      },
      {
        "word": "ethnic",
        "vi": "(nhóm) dân tộc",
        "pos": "adj"
      },
      {
        "word": "feature",
        "vi": "nét, đặc điểm",
        "pos": "n"
      },
      {
        "word": "flute",
        "vi": "cái sáo (nhạc cụ)",
        "pos": "n"
      },
      {
        "word": "folk",
        "vi": "thuộc về dân gian, truyền thống",
        "pos": "adj"
      },
      {
        "word": "gong",
        "vi": "cái cồng, cái chiêng",
        "pos": "n"
      },
      {
        "word": "harvest",
        "vi": "vụ mùa",
        "pos": "n"
      },
      {
        "word": "highland",
        "vi": "vùng cao nguyên",
        "pos": "n"
      },
      {
        "word": "livestock",
        "vi": "gia súc",
        "pos": "n"
      },
      {
        "word": "minority",
        "vi": "dân tộc thiểu số",
        "pos": "n"
      },
      {
        "word": "overlook",
        "vi": "nhìn ra, đối diện",
        "pos": "v"
      },
      {
        "word": "post",
        "vi": "cột",
        "pos": "n"
      },
      {
        "word": "raise",
        "vi": "chăn nuôi",
        "pos": "v"
      },
      {
        "word": "soil",
        "vi": "đất trồng",
        "pos": "n"
      },
      {
        "word": "staircase",
        "vi": "cầu thang bộ",
        "pos": "n"
      },
      {
        "word": "statue",
        "vi": "tượng",
        "pos": "n"
      },
      {
        "word": "stilt house",
        "vi": "nhà sàn"
      },
      {
        "word": "terraced",
        "vi": "có hình bậc thang",
        "pos": "adj"
      },
      {
        "word": "weave",
        "vi": "dệt, đan, kết lại",
        "pos": "v"
      },
      {
        "word": "wooden",
        "vi": "bằng gỗ",
        "pos": "adj"
      }
    ],
    "5": [
      {
        "word": "acrobatics",
        "vi": "nhào lộn",
        "pos": "n"
      },
      {
        "word": "admire",
        "vi": "khâm phục, ngưỡng mộ",
        "pos": "v"
      },
      {
        "word": "bad spirit",
        "vi": "điều xấu xa, tà ma"
      },
      {
        "word": "bamboo pole",
        "vi": "cây nêu"
      },
      {
        "word": "carp",
        "vi": "con cá chép",
        "pos": "n"
      },
      {
        "word": "ceremony",
        "vi": "nghi thức, nghi lễ",
        "pos": "n"
      },
      {
        "word": "chase away",
        "vi": "xua đuổi"
      },
      {
        "word": "coastal",
        "vi": "thuộc miền ven biển, duyên hải",
        "pos": "adj"
      },
      {
        "word": "contestant",
        "vi": "thí sinh, người thi đấu",
        "pos": "n"
      },
      {
        "word": "decorative",
        "vi": "có tính trang trí, để trang trí",
        "pos": "adj"
      },
      {
        "word": "family bonding",
        "vi": "sự gắn kết tình cảm gia đình"
      },
      {
        "word": "family reunion",
        "vi": "cuộc sum họp gia đình"
      },
      {
        "word": "festival goer",
        "vi": "người đi xem lễ hội"
      },
      {
        "word": "lantern",
        "vi": "đèn lồng",
        "pos": "n"
      },
      {
        "word": "longevity",
        "vi": "sự sống lâu, tuổi thọ",
        "pos": "n"
      },
      {
        "word": "martial arts",
        "vi": "võ thuật",
        "pos": "n"
      },
      {
        "word": "monk",
        "vi": "nhà sư",
        "pos": "n"
      },
      {
        "word": "offering",
        "vi": "đồ thờ cúng",
        "pos": "n"
      },
      {
        "word": "ornamental tree",
        "vi": "cây cảnh"
      },
      {
        "word": "pray",
        "vi": "cầu nguyện, lễ bái",
        "pos": "v"
      },
      {
        "word": "release",
        "vi": "thả",
        "pos": "v"
      },
      {
        "word": "table manners",
        "vi": "phép tắc ăn uống",
        "pos": "n"
      },
      {
        "word": "worship",
        "vi": "thờ phụng, tôn kính, tôn sùng",
        "pos": "v"
      },
      {
        "word": "young rice",
        "vi": "cốm"
      }
    ],
    "6": [
      {
        "word": "dogsled",
        "vi": "xe trượt tuyết chó kéo",
        "pos": "n"
      },
      {
        "word": "experience",
        "vi": "kinh nghiệm, trải nghiệm",
        "pos": "n, v"
      },
      {
        "word": "greet",
        "vi": "chào, chào hỏi",
        "pos": "v"
      },
      {
        "word": "greeting",
        "vi": "lời chào",
        "pos": "n"
      },
      {
        "word": "habit",
        "vi": "thói quen",
        "pos": "n"
      },
      {
        "word": "hurry",
        "vi": "vội vàng",
        "pos": "n, v"
      },
      {
        "word": "igloo",
        "vi": "lều tuyết",
        "pos": "n"
      },
      {
        "word": "impact",
        "vi": "sự ảnh hưởng",
        "pos": "n"
      },
      {
        "word": "in a hurry",
        "vi": "đang vội"
      },
      {
        "word": "in the habit of",
        "vi": "có thói quen làm gì"
      },
      {
        "word": "independent",
        "vi": "độc lập",
        "pos": "adj"
      },
      {
        "word": "interact",
        "vi": "tương tác",
        "pos": "v"
      },
      {
        "word": "interaction",
        "vi": "sự tương tác",
        "pos": "n"
      },
      {
        "word": "lifestyle",
        "vi": "lối sống",
        "pos": "n"
      },
      {
        "word": "maintain",
        "vi": "duy trì, gìn giữ",
        "pos": "v"
      },
      {
        "word": "make craft",
        "vi": "làm hàng thủ công"
      },
      {
        "word": "musher",
        "vi": "người điều khiển xe trượt tuyết chó kéo",
        "pos": "n"
      },
      {
        "word": "nomadic",
        "vi": "du mục",
        "pos": "adj"
      },
      {
        "word": "offline",
        "vi": "trực tiếp",
        "pos": "adj, adv"
      },
      {
        "word": "online",
        "vi": "trực tuyến",
        "pos": "adj, adv"
      },
      {
        "word": "online learning",
        "vi": "việc học trực tuyến",
        "pos": "n"
      },
      {
        "word": "revive",
        "vi": "làm sống lại, hồi sinh",
        "pos": "v"
      },
      {
        "word": "serve",
        "vi": "phục vụ",
        "pos": "v"
      },
      {
        "word": "staple",
        "vi": "cơ bản, chủ yếu",
        "pos": "adj"
      },
      {
        "word": "street food",
        "vi": "thức ăn đường phố",
        "pos": "n"
      },
      {
        "word": "tribal",
        "vi": "thuộc bộ tộc, thành bộ lạc",
        "pos": "adj"
      }
    ],
    "7": [
      {
        "word": "carbon dioxide",
        "vi": "đi ô xít các bon",
        "pos": "n"
      },
      {
        "word": "carbon footprint",
        "vi": "dấu chân cacbon",
        "pos": "n"
      },
      {
        "word": "coral",
        "vi": "san hô",
        "pos": "n"
      },
      {
        "word": "dugong",
        "vi": "con cá cúi, bò biển",
        "pos": "n"
      },
      {
        "word": "ecosystem",
        "vi": "hệ sinh thái",
        "pos": "n"
      },
      {
        "word": "endangered species",
        "vi": "các loài động thực vật có nguy cơ bị tuyệt chủng"
      },
      {
        "word": "extinction",
        "vi": "sự tuyệt chủng, tuyệt diệt",
        "pos": "n"
      },
      {
        "word": "habitat",
        "vi": "môi trường sống",
        "pos": "n"
      },
      {
        "word": "oxygen",
        "vi": "khí ô-xi",
        "pos": "n"
      },
      {
        "word": "participate",
        "vi": "tham gia",
        "pos": "v"
      },
      {
        "word": "product",
        "vi": "sản phẩm",
        "pos": "n"
      },
      {
        "word": "protect",
        "vi": "bảo vệ",
        "pos": "v"
      },
      {
        "word": "release",
        "vi": "thải ra, làm thoát ra",
        "pos": "v"
      },
      {
        "word": "resident",
        "vi": "người dân, dân cư",
        "pos": "n"
      },
      {
        "word": "single-use",
        "vi": "để sử dụng một lần",
        "pos": "adj"
      },
      {
        "word": "species",
        "vi": "giống, loài động thực vật",
        "pos": "n"
      },
      {
        "word": "substance",
        "vi": "chất",
        "pos": "n"
      },
      {
        "word": "toxic",
        "vi": "độc hại",
        "pos": "adj"
      }
    ],
    "8": [
      {
        "word": "access",
        "vi": "nguồn để tiếp cận, truy cập vào",
        "pos": "n"
      },
      {
        "word": "addicted (to)",
        "vi": "say mê, nghiện",
        "pos": "adj"
      },
      {
        "word": "advertisement",
        "vi": "quảng cáo",
        "pos": "n"
      },
      {
        "word": "bargain",
        "vi": "mặc cả",
        "pos": "v"
      },
      {
        "word": "complaint",
        "vi": "lời phàn nàn / khiếu nại",
        "pos": "n"
      },
      {
        "word": "convenience (store)",
        "vi": "(cửa hàng) tiện ích"
      },
      {
        "word": "customer",
        "vi": "khách hàng",
        "pos": "n"
      },
      {
        "word": "discount (shop)",
        "vi": "(cửa hàng) hạ giá"
      },
      {
        "word": "display",
        "vi": "sự trưng bày, bày biện, trưng bày",
        "pos": "n, v"
      },
      {
        "word": "dollar store",
        "vi": "cửa hàng đồng giá (một đô la)"
      },
      {
        "word": "fair",
        "vi": "hội chợ",
        "pos": "n"
      },
      {
        "word": "farmers market",
        "vi": "chợ nông sản",
        "pos": "n"
      },
      {
        "word": "goods",
        "vi": "hàng hoá",
        "pos": "n"
      },
      {
        "word": "home-grown",
        "vi": "tự trồng",
        "pos": "adj"
      },
      {
        "word": "home-made",
        "vi": "tự làm",
        "pos": "adj"
      },
      {
        "word": "item",
        "vi": "một món hàng",
        "pos": "n"
      },
      {
        "word": "on sale",
        "vi": "đang (được bán) hạ giá"
      },
      {
        "word": "open-air market",
        "vi": "chợ họp ngoài trời"
      },
      {
        "word": "overshopping",
        "vi": "việc mua sắm quá đà",
        "pos": "n"
      },
      {
        "word": "price tag",
        "vi": "nhãn ghi giá một mặt hàng",
        "pos": "n"
      },
      {
        "word": "schedule",
        "vi": "lịch trình, thời gian biểu",
        "pos": "n"
      },
      {
        "word": "shipping",
        "vi": "việc chuyển hàng",
        "pos": "n"
      },
      {
        "word": "shopaholic",
        "vi": "người nghiện mua sắm",
        "pos": "n"
      },
      {
        "word": "shopping",
        "vi": "việc mua sắm",
        "pos": "n"
      },
      {
        "word": "shopping centre",
        "vi": "trung tâm mua sắm",
        "pos": "n"
      },
      {
        "word": "shopping list",
        "vi": "danh sách những thứ cần mua",
        "pos": "n"
      },
      {
        "word": "speciality (shop)",
        "vi": "(cửa hàng) bán đồ chuyên dụng"
      }
    ],
    "9": [
      {
        "word": "authority",
        "vi": "chính quyền",
        "pos": "n"
      },
      {
        "word": "damage",
        "vi": "thiệt hại, gây tổn hại",
        "pos": "n, v"
      },
      {
        "word": "destroy",
        "vi": "phá huỷ",
        "pos": "v"
      },
      {
        "word": "disaster",
        "vi": "thảm hoạ",
        "pos": "n"
      },
      {
        "word": "earthquake",
        "vi": "trận động đất",
        "pos": "n"
      },
      {
        "word": "emergency kit",
        "vi": "bộ dụng cụ dùng trong trường hợp khẩn cấp"
      },
      {
        "word": "erupt",
        "vi": "phun trào",
        "pos": "v"
      },
      {
        "word": "Fahrenheit",
        "vi": "độ F (đo nhiệt độ)",
        "pos": "n"
      },
      {
        "word": "funnel",
        "vi": "cái phễu",
        "pos": "n"
      },
      {
        "word": "landslide",
        "vi": "vụ sạt lở",
        "pos": "n"
      },
      {
        "word": "liquid",
        "vi": "chất lỏng",
        "pos": "n"
      },
      {
        "word": "predict",
        "vi": "dự đoán",
        "pos": "v"
      },
      {
        "word": "pretty",
        "vi": "khá là",
        "pos": "adv"
      },
      {
        "word": "property",
        "vi": "của cải, nhà cửa",
        "pos": "n"
      },
      {
        "word": "pull up",
        "vi": "kéo lên, nhổ lên, lôi lên"
      },
      {
        "word": "rescue worker",
        "vi": "nhân viên cứu hộ",
        "pos": "n"
      },
      {
        "word": "Richter scale",
        "vi": "độ rích te (đo độ mạnh của động đất)",
        "pos": "n"
      },
      {
        "word": "shake",
        "vi": "rung, lắc",
        "pos": "v"
      },
      {
        "word": "storm",
        "vi": "bão",
        "pos": "n"
      },
      {
        "word": "suddenly",
        "vi": "đột nhiên, bỗng nhiên",
        "pos": "adv"
      },
      {
        "word": "tornado",
        "vi": "lốc xoáy",
        "pos": "n"
      },
      {
        "word": "tremble",
        "vi": "rung lắc",
        "pos": "v"
      },
      {
        "word": "tsunami",
        "vi": "trận sóng thần",
        "pos": "n"
      },
      {
        "word": "victim",
        "vi": "nạn nhân",
        "pos": "n"
      },
      {
        "word": "volcanic",
        "vi": "thuộc / gây ra bởi núi lửa",
        "pos": "adj"
      },
      {
        "word": "warn",
        "vi": "cảnh báo",
        "pos": "v"
      }
    ],
    "10": [
      {
        "word": "account",
        "vi": "tài khoản (ngân hàng, mạng xã hội...)",
        "pos": "n"
      },
      {
        "word": "advanced",
        "vi": "tiên tiến",
        "pos": "adj"
      },
      {
        "word": "carrier pigeon",
        "vi": "bồ câu đưa thư",
        "pos": "n"
      },
      {
        "word": "charge",
        "vi": "nạp, sạc (pin)",
        "pos": "v"
      },
      {
        "word": "emoji",
        "vi": "biểu tượng cảm xúc",
        "pos": "n"
      },
      {
        "word": "holography",
        "vi": "hình thức giao tiếp bằng ảnh không gian ba chiều",
        "pos": "n"
      },
      {
        "word": "instantly",
        "vi": "ngay lập tức",
        "pos": "adv"
      },
      {
        "word": "Internet connection",
        "vi": "kết nối mạng"
      },
      {
        "word": "language barrier",
        "vi": "rào cản ngôn ngữ"
      },
      {
        "word": "live",
        "vi": "(phát sóng, truyền hình) trực tiếp",
        "pos": "adj"
      },
      {
        "word": "smartphone",
        "vi": "điện thoại thông minh",
        "pos": "n"
      },
      {
        "word": "social network",
        "vi": "mạng xã hội",
        "pos": "n"
      },
      {
        "word": "tablet",
        "vi": "máy tính bảng",
        "pos": "n"
      },
      {
        "word": "telepathy",
        "vi": "hình thức giao tiếp bằng ý nghĩ, thần giao cách cảm",
        "pos": "n"
      },
      {
        "word": "text",
        "vi": "nhắn tin, văn bản",
        "pos": "v, n"
      },
      {
        "word": "thought",
        "vi": "ý nghĩ",
        "pos": "n"
      },
      {
        "word": "translation machine",
        "vi": "máy dịch thuật"
      },
      {
        "word": "transmit",
        "vi": "truyền, chuyển giao",
        "pos": "v"
      },
      {
        "word": "video conference",
        "vi": "cuộc họp trực tuyến"
      },
      {
        "word": "voice message",
        "vi": "tin nhắn thoại"
      },
      {
        "word": "webcam",
        "vi": "thiết bị ghi truyền hình ảnh",
        "pos": "n"
      },
      {
        "word": "zoom (in/out)",
        "vi": "phóng (to), thu (nhỏ)",
        "pos": "v"
      }
    ],
    "11": [
      {
        "word": "application",
        "vi": "ứng dụng",
        "pos": "n"
      },
      {
        "word": "attendance",
        "vi": "sự có mặt, sĩ số",
        "pos": "n"
      },
      {
        "word": "biometric",
        "vi": "thuộc về sinh trắc",
        "pos": "adj"
      },
      {
        "word": "breakout room",
        "vi": "phòng học chia nhỏ, chia nhóm",
        "pos": "n"
      },
      {
        "word": "cheating",
        "vi": "sự lừa dối, gian dối, gian lận",
        "pos": "n"
      },
      {
        "word": "complain",
        "vi": "phàn nàn, khiếu nại",
        "pos": "v"
      },
      {
        "word": "contact lens",
        "vi": "kính áp tròng",
        "pos": "n"
      },
      {
        "word": "convenient",
        "vi": "thuận tiện, tiện lợi",
        "pos": "adj"
      },
      {
        "word": "develop",
        "vi": "phát triển, khai triển",
        "pos": "v"
      },
      {
        "word": "digital",
        "vi": "số, kĩ thuật số",
        "pos": "adj"
      },
      {
        "word": "discover",
        "vi": "phát hiện, khám phá",
        "pos": "v"
      },
      {
        "word": "epidemic",
        "vi": "dịch bệnh",
        "pos": "n"
      },
      {
        "word": "experiment",
        "vi": "thí nghiệm",
        "pos": "n"
      },
      {
        "word": "eye tracking",
        "vi": "theo dõi (cử động) mắt"
      },
      {
        "word": "face to face",
        "vi": "trực tiếp, mặt đối mặt",
        "pos": "adj"
      },
      {
        "word": "feedback",
        "vi": "(ý kiến) phản hồi, hồi đáp",
        "pos": "n"
      },
      {
        "word": "fingerprint",
        "vi": "(dấu) vân tay",
        "pos": "n"
      },
      {
        "word": "invent",
        "vi": "phát minh",
        "pos": "v"
      },
      {
        "word": "invention",
        "vi": "sự phát minh, sáng chế",
        "pos": "n"
      },
      {
        "word": "mark",
        "vi": "chấm điểm",
        "pos": "v"
      },
      {
        "word": "platform",
        "vi": "nền tảng",
        "pos": "n"
      },
      {
        "word": "recognition",
        "vi": "sự nhận biết, sự công nhận",
        "pos": "n"
      },
      {
        "word": "scanner",
        "vi": "máy quét",
        "pos": "n"
      },
      {
        "word": "science",
        "vi": "khoa học",
        "pos": "n"
      },
      {
        "word": "screen",
        "vi": "màn hình, màn chiếu",
        "pos": "n"
      },
      {
        "word": "solution",
        "vi": "giải pháp, đáp án",
        "pos": "n"
      },
      {
        "word": "technology",
        "vi": "công nghệ",
        "pos": "n"
      },
      {
        "word": "truancy",
        "vi": "trốn học, nghỉ học không phép",
        "pos": "n"
      }
    ],
    "12": [
      {
        "word": "alien",
        "vi": "người ngoài hành tinh",
        "pos": "n"
      },
      {
        "word": "commander",
        "vi": "người chỉ huy, người cầm đầu",
        "pos": "n"
      },
      {
        "word": "crater",
        "vi": "miệng núi lửa",
        "pos": "n"
      },
      {
        "word": "creature",
        "vi": "sinh vật, loài vật",
        "pos": "n"
      },
      {
        "word": "galaxy",
        "vi": "thiên hà",
        "pos": "n"
      },
      {
        "word": "gravity",
        "vi": "trọng lực, lực hút trái đất",
        "pos": "n"
      },
      {
        "word": "habitable",
        "vi": "có thể ở được, phù hợp để ở",
        "pos": "adj"
      },
      {
        "word": "Jupiter",
        "vi": "sao Mộc, Mộc tinh",
        "pos": "n"
      },
      {
        "word": "Mars",
        "vi": "sao Hỏa, Hỏa tinh",
        "pos": "n"
      },
      {
        "word": "Mercury",
        "vi": "sao Thủy, Thủy tinh",
        "pos": "n"
      },
      {
        "word": "Neptune",
        "vi": "sao Hải Vương, Hải Vương tinh",
        "pos": "n"
      },
      {
        "word": "oppose",
        "vi": "chiến đấu, đánh lại ai",
        "pos": "v"
      },
      {
        "word": "possibility",
        "vi": "khả năng, sự có thể",
        "pos": "n"
      },
      {
        "word": "promising",
        "vi": "đầy hứa hẹn, nhiều triển vọng",
        "pos": "adj"
      },
      {
        "word": "rocket",
        "vi": "tàu vũ trụ con thoi",
        "pos": "n"
      },
      {
        "word": "Saturn",
        "vi": "sao Thổ, Thổ tinh",
        "pos": "n"
      },
      {
        "word": "telescope",
        "vi": "kính thiên văn",
        "pos": "n"
      },
      {
        "word": "trace",
        "vi": "dấu vết, vết tích, dấu hiệu",
        "pos": "n"
      },
      {
        "word": "UFO",
        "vi": "vật thể bay không xác định",
        "pos": "n"
      },
      {
        "word": "Uranus",
        "vi": "sao Thiên Vương, Thiên Vương tinh",
        "pos": "n"
      },
      {
        "word": "Venus",
        "vi": "sao Kim, Kim tinh",
        "pos": "n"
      }
    ]
  },
  "student_grade9": {
    "1": [
      {
        "word": "artisan",
        "vi": "thợ làm nghề thủ công",
        "pos": "n"
      },
      {
        "word": "community",
        "vi": "cộng đồng",
        "pos": "n"
      },
      {
        "word": "community helper",
        "vi": "người phục vụ cộng đồng",
        "pos": "n"
      },
      {
        "word": "craft village",
        "vi": "làng nghề thủ công",
        "pos": "n"
      },
      {
        "word": "cut down on",
        "vi": "cắt giảm",
        "pos": "v"
      },
      {
        "word": "delivery person",
        "vi": "nhân viên giao hàng",
        "pos": "n"
      },
      {
        "word": "electrician",
        "vi": "thợ điện",
        "pos": "n"
      },
      {
        "word": "facilities",
        "vi": "cơ sở vật chất",
        "pos": "n, plural"
      },
      {
        "word": "firefighter",
        "vi": "lính cứu hoả",
        "pos": "n"
      },
      {
        "word": "fragrance",
        "vi": "hương thơm",
        "pos": "n"
      },
      {
        "word": "function",
        "vi": "chức năng",
        "pos": "n"
      },
      {
        "word": "garbage collector",
        "vi": "nhân viên dọn vệ sinh",
        "pos": "n"
      },
      {
        "word": "get on with",
        "vi": "có quan hệ tốt với",
        "pos": "v"
      },
      {
        "word": "hand down",
        "vi": "truyền lại",
        "pos": "v"
      },
      {
        "word": "handicraft",
        "vi": "sản phẩm thủ công",
        "pos": "n"
      },
      {
        "word": "look around",
        "vi": "ngắm nghía xung quanh",
        "pos": "v"
      },
      {
        "word": "original",
        "vi": "nguyên bản",
        "pos": "adj"
      },
      {
        "word": "pass down",
        "vi": "truyền lại",
        "pos": "v"
      },
      {
        "word": "police officer",
        "vi": "công an",
        "pos": "n"
      },
      {
        "word": "pottery",
        "vi": "đồ gốm",
        "pos": "n"
      },
      {
        "word": "preserve",
        "vi": "bảo tồn",
        "pos": "v"
      },
      {
        "word": "run out of",
        "vi": "hết, cạn kiệt",
        "pos": "v"
      },
      {
        "word": "speciality",
        "vi": "đặc sản",
        "pos": "n"
      },
      {
        "word": "suburb",
        "vi": "vùng ngoại ô",
        "pos": "n"
      },
      {
        "word": "tourist attraction",
        "vi": "điểm du lịch",
        "pos": "n"
      }
    ],
    "2": [
      {
        "word": "bustling",
        "vi": "hối hả, nhộn nhịp, náo nhiệt",
        "pos": "adj"
      },
      {
        "word": "carry out",
        "vi": "tiến hành (nghiên cứu, nhiệm vụ)",
        "pos": "v"
      },
      {
        "word": "come down with",
        "vi": "bị ốm (vì bệnh gì)",
        "pos": "v"
      },
      {
        "word": "concrete jungle",
        "vi": "rừng bê tông (dùng để miêu tả một khu vực có nhiều nhà cao tầng)",
        "pos": "n"
      },
      {
        "word": "congested",
        "vi": "tắc nghẽn (giao thông)",
        "pos": "adj"
      },
      {
        "word": "construction site",
        "vi": "công trường xây dựng",
        "pos": "n"
      },
      {
        "word": "downtown",
        "vi": "khu trung tâm thành phố, thị trấn",
        "pos": "n"
      },
      {
        "word": "get around",
        "vi": "đi xung quanh (khu vực), di chuyển từ nơi này đến nơi khác",
        "pos": "v"
      },
      {
        "word": "hang out with",
        "vi": "đi chơi (cùng ai)",
        "pos": "v"
      },
      {
        "word": "hygiene",
        "vi": "vệ sinh, vấn đề vệ sinh",
        "pos": "n"
      },
      {
        "word": "itchy",
        "vi": "ngứa, gây ngứa",
        "pos": "adj"
      },
      {
        "word": "leftover",
        "vi": "thức ăn thừa",
        "pos": "n"
      },
      {
        "word": "liveable",
        "vi": "(nơi, địa điểm) đáng sống",
        "pos": "adj"
      },
      {
        "word": "metro",
        "vi": "hệ thống tàu điện ngầm",
        "pos": "n"
      },
      {
        "word": "pricey",
        "vi": "đắt đỏ",
        "pos": "adj"
      },
      {
        "word": "process",
        "vi": "xử lý",
        "pos": "v"
      },
      {
        "word": "public amenities",
        "vi": "những tiện ích công cộng",
        "pos": "n"
      },
      {
        "word": "rush hour",
        "vi": "giờ cao điểm",
        "pos": "n"
      },
      {
        "word": "sky train",
        "vi": "tàu điện trên không",
        "pos": "n"
      },
      {
        "word": "tram",
        "vi": "xe điện",
        "pos": "n"
      },
      {
        "word": "underground",
        "vi": "(hệ thống) tàu điện ngầm",
        "pos": "n"
      }
    ],
    "3": [
      {
        "word": "accomplish",
        "vi": "hoàn thành, đạt được (mục đích...)",
        "pos": "v"
      },
      {
        "word": "additional",
        "vi": "thêm, thêm vào",
        "pos": "adj"
      },
      {
        "word": "anxiety",
        "vi": "nỗi lo, mối băn khoăn, sự lo lắng",
        "pos": "n"
      },
      {
        "word": "appropriately",
        "vi": "phù hợp, thích đáng",
        "pos": "adv"
      },
      {
        "word": "assignment",
        "vi": "nhiệm vụ, bài tập dành cho học sinh / sinh viên",
        "pos": "n"
      },
      {
        "word": "counsellor",
        "vi": "cố vấn, người tư vấn",
        "pos": "n"
      },
      {
        "word": "deadline",
        "vi": "thời hạn cuối cùng, hạn cuối",
        "pos": "n"
      },
      {
        "word": "delay",
        "vi": "(làm) chậm trễ, trì hoãn",
        "pos": "v"
      },
      {
        "word": "distraction",
        "vi": "điều làm sao lãng",
        "pos": "n"
      },
      {
        "word": "due date",
        "vi": "hạn chót (ngày đến hạn để hoàn thành một việc gì đó)",
        "pos": "n"
      },
      {
        "word": "fattening",
        "vi": "gây béo phì",
        "pos": "adj"
      },
      {
        "word": "mental",
        "vi": "(thuộc) tinh thần, (thuộc) trí tuệ, trí óc",
        "pos": "adj"
      },
      {
        "word": "minimise",
        "vi": "giảm đến mức tối thiểu",
        "pos": "v"
      },
      {
        "word": "mood",
        "vi": "tâm trạng",
        "pos": "n"
      },
      {
        "word": "optimistic",
        "vi": "lạc quan",
        "pos": "adj"
      },
      {
        "word": "physical",
        "vi": "(thuộc) cơ thể, thân thể",
        "pos": "adj"
      },
      {
        "word": "priority",
        "vi": "sự ưu tiên, trường hợp ưu tiên",
        "pos": "n"
      },
      {
        "word": "stressed out",
        "vi": "căng thẳng",
        "pos": "adj"
      },
      {
        "word": "well-balanced",
        "vi": "cân bằng, đúng mực",
        "pos": "adj"
      }
    ],
    "4": [
      {
        "word": "ancient",
        "vi": "cổ đại, lâu đời",
        "pos": "adj"
      },
      {
        "word": "anniversary",
        "vi": "ngày kỉ niệm, lễ kỉ niệm",
        "pos": "n"
      },
      {
        "word": "barefoot",
        "vi": "chân trần",
        "pos": "adj, adv"
      },
      {
        "word": "basic",
        "vi": "cơ bản",
        "pos": "adj"
      },
      {
        "word": "castle",
        "vi": "lâu đài",
        "pos": "n"
      },
      {
        "word": "communal",
        "vi": "dùng chung, thuộc cộng đồng",
        "pos": "adj"
      },
      {
        "word": "complex",
        "vi": "khu phức hợp, quần thể",
        "pos": "n"
      },
      {
        "word": "deep-rooted",
        "vi": "lâu đời, ăn sâu bền rễ",
        "pos": "adj"
      },
      {
        "word": "face to face",
        "vi": "trực tiếp, trực diện",
        "pos": "adv"
      },
      {
        "word": "fish and chips",
        "vi": "món cá và khoai tây rán (món ăn truyền thống của người Anh)",
        "pos": "n"
      },
      {
        "word": "found",
        "vi": "thành lập",
        "pos": "v"
      },
      {
        "word": "generation",
        "vi": "thế hệ",
        "pos": "n"
      },
      {
        "word": "monument",
        "vi": "tượng đài",
        "pos": "n"
      },
      {
        "word": "observe",
        "vi": "duy trì, tuân theo",
        "pos": "v"
      },
      {
        "word": "occupied",
        "vi": "có người ở",
        "pos": "adj"
      },
      {
        "word": "occupy",
        "vi": "chiếm giữ",
        "pos": "v"
      },
      {
        "word": "promote",
        "vi": "thúc đẩy",
        "pos": "v"
      },
      {
        "word": "recognise",
        "vi": "công nhận",
        "pos": "v"
      },
      {
        "word": "religious",
        "vi": "(thuộc) tôn giáo",
        "pos": "adj"
      },
      {
        "word": "structure",
        "vi": "cấu trúc",
        "pos": "n"
      },
      {
        "word": "takeaway",
        "vi": "đồ ăn bán sẵn (để mang về)",
        "pos": "n"
      }
    ],
    "5": [
      {
        "word": "amazing",
        "vi": "ngạc nhiên ở mức đáng ngưỡng mộ",
        "pos": "adj"
      },
      {
        "word": "army-like",
        "vi": "như trong quân đội",
        "pos": "adj"
      },
      {
        "word": "brilliant",
        "vi": "rất ấn tượng, rất thông minh",
        "pos": "adj"
      },
      {
        "word": "campus",
        "vi": "khuôn viên (của một trường học)",
        "pos": "n"
      },
      {
        "word": "confidence",
        "vi": "niềm tin, sự tin tưởng, sự tự tin",
        "pos": "n"
      },
      {
        "word": "coral reef",
        "vi": "rặng san hô",
        "pos": "n"
      },
      {
        "word": "eco-tour",
        "vi": "du lịch sinh thái",
        "pos": "n"
      },
      {
        "word": "embarrassing",
        "vi": "làm ai bối rối, ngượng ngùng",
        "pos": "adj"
      },
      {
        "word": "exhilarating",
        "vi": "đầy phấn khích",
        "pos": "adj"
      },
      {
        "word": "experience",
        "vi": "sự trải nghiệm",
        "pos": "n"
      },
      {
        "word": "explore",
        "vi": "khám phá, tìm tòi và học hỏi",
        "pos": "v"
      },
      {
        "word": "fauna",
        "vi": "tất cả động vật của một khu vực",
        "pos": "n"
      },
      {
        "word": "flora",
        "vi": "tất cả thực vật của một khu vực",
        "pos": "n"
      },
      {
        "word": "lack",
        "vi": "thiếu",
        "pos": "v"
      },
      {
        "word": "learn by rote",
        "vi": "học vẹt"
      },
      {
        "word": "memorable",
        "vi": "đáng nhớ",
        "pos": "adj"
      },
      {
        "word": "performance",
        "vi": "buổi biểu diễn",
        "pos": "n"
      },
      {
        "word": "seabed",
        "vi": "đáy biển",
        "pos": "n"
      },
      {
        "word": "snorkelling",
        "vi": "môn thể thao bơi lặn dưới nước có bộ lặn và ống thở",
        "pos": "n"
      },
      {
        "word": "theme",
        "vi": "chủ đề, đề tài",
        "pos": "n"
      },
      {
        "word": "thrilling",
        "vi": "rất phấn khích và rất vui",
        "pos": "adj"
      },
      {
        "word": "touching",
        "vi": "gây xúc động, tạo cảm giác đồng cảm",
        "pos": "adj"
      },
      {
        "word": "tribal dance",
        "vi": "điệu múa của bộ tộc"
      },
      {
        "word": "unpleasant",
        "vi": "không thoải mái, không vui vẻ",
        "pos": "adj"
      }
    ],
    "6": [
      {
        "word": "democratic",
        "vi": "thuộc dân chủ",
        "pos": "adj"
      },
      {
        "word": "dependent",
        "vi": "lệ thuộc vào",
        "pos": "adj"
      },
      {
        "word": "dye",
        "vi": "nhuộm",
        "pos": "v"
      },
      {
        "word": "extended",
        "vi": "nhiều thế hệ (trong một gia đình)",
        "pos": "adj"
      },
      {
        "word": "family-oriented",
        "vi": "hướng về, coi trọng gia đình",
        "pos": "adj"
      },
      {
        "word": "gap",
        "vi": "khoảng cách",
        "pos": "n"
      },
      {
        "word": "generation",
        "vi": "thế hệ",
        "pos": "n"
      },
      {
        "word": "household",
        "vi": "hộ gia đình",
        "pos": "n"
      },
      {
        "word": "lifestyle",
        "vi": "lối sống",
        "pos": "n"
      },
      {
        "word": "memorise",
        "vi": "ghi nhớ",
        "pos": "v"
      },
      {
        "word": "monk",
        "vi": "nhà sư",
        "pos": "n"
      },
      {
        "word": "nuclear",
        "vi": "hai thế hệ (trong một gia đình)",
        "pos": "adj"
      },
      {
        "word": "opportunity",
        "vi": "cơ hội",
        "pos": "n"
      },
      {
        "word": "popularity",
        "vi": "sự phổ biến",
        "pos": "n"
      },
      {
        "word": "privacy",
        "vi": "sự riêng tư",
        "pos": "n"
      },
      {
        "word": "promise",
        "vi": "lời hứa, hứa",
        "pos": "n, v"
      },
      {
        "word": "pursue",
        "vi": "theo đuổi",
        "pos": "v"
      },
      {
        "word": "replace",
        "vi": "thay thế",
        "pos": "v"
      },
      {
        "word": "take notes",
        "vi": "ghi chép",
        "pos": "v"
      },
      {
        "word": "trend",
        "vi": "xu hướng",
        "pos": "n"
      },
      {
        "word": "western",
        "vi": "thuộc phương Tây",
        "pos": "adj"
      }
    ],
    "7": [
      {
        "word": "access",
        "vi": "tiếp cận, đến được",
        "pos": "n"
      },
      {
        "word": "annual",
        "vi": "(xảy ra) hàng năm",
        "pos": "adj"
      },
      {
        "word": "biodiversity",
        "vi": "sự đa dạng sinh học",
        "pos": "n"
      },
      {
        "word": "coral",
        "vi": "san hô",
        "pos": "n, adj"
      },
      {
        "word": "crazy (about something)",
        "vi": "thích mê",
        "pos": "adj"
      },
      {
        "word": "destination",
        "vi": "điểm đến",
        "pos": "n"
      },
      {
        "word": "ecosystem",
        "vi": "hệ sinh thái",
        "pos": "n"
      },
      {
        "word": "feature",
        "vi": "đặc điểm",
        "pos": "n"
      },
      {
        "word": "locate",
        "vi": "định vị, đặt ở",
        "pos": "v"
      },
      {
        "word": "location",
        "vi": "địa điểm, nơi chốn",
        "pos": "n"
      },
      {
        "word": "majestic",
        "vi": "uy nghi, tráng lệ",
        "pos": "adj"
      },
      {
        "word": "occur",
        "vi": "xảy ra",
        "pos": "v"
      },
      {
        "word": "paradise",
        "vi": "thiên đường, nơi đẹp tuyệt trần",
        "pos": "n"
      },
      {
        "word": "peak",
        "vi": "đỉnh, đỉnh núi",
        "pos": "n"
      },
      {
        "word": "permission",
        "vi": "sự cho phép",
        "pos": "n"
      },
      {
        "word": "permit",
        "vi": "cho phép",
        "pos": "v"
      },
      {
        "word": "possess",
        "vi": "có, sở hữu",
        "pos": "v"
      },
      {
        "word": "support",
        "vi": "ủng hộ, giúp đỡ",
        "pos": "v"
      },
      {
        "word": "sustainable",
        "vi": "bền vững",
        "pos": "adj"
      },
      {
        "word": "travel destination",
        "vi": "điểm đến du lịch",
        "pos": "n"
      },
      {
        "word": "urgent",
        "vi": "gấp, cấp bách",
        "pos": "adj"
      }
    ],
    "8": [
      {
        "word": "agency",
        "vi": "hãng (du lịch)",
        "pos": "n"
      },
      {
        "word": "agent",
        "vi": "nhân viên hãng",
        "pos": "n"
      },
      {
        "word": "brochure",
        "vi": "quyển quảng cáo (du lịch)",
        "pos": "n"
      },
      {
        "word": "domestic tourism",
        "vi": "du lịch trong nước",
        "pos": "n"
      },
      {
        "word": "estimate",
        "vi": "tính toán",
        "pos": "v"
      },
      {
        "word": "fixed",
        "vi": "cố định",
        "pos": "adj"
      },
      {
        "word": "food tourism",
        "vi": "du lịch ẩm thực",
        "pos": "n"
      },
      {
        "word": "graveyard",
        "vi": "nghĩa địa",
        "pos": "n"
      },
      {
        "word": "holidaymaker",
        "vi": "người đi nghỉ",
        "pos": "n"
      },
      {
        "word": "homestay",
        "vi": "nhà trọ",
        "pos": "n"
      },
      {
        "word": "hop-on hop-off",
        "vi": "(tour) bằng xe buýt có thể lên, xuống tại nhiều điểm",
        "pos": "n"
      },
      {
        "word": "hunt",
        "vi": "săn tìm",
        "pos": "v"
      },
      {
        "word": "itinerary",
        "vi": "lịch trình",
        "pos": "n"
      },
      {
        "word": "loft",
        "vi": "gác mái",
        "pos": "n"
      },
      {
        "word": "low season",
        "vi": "mùa (du lịch) vắng khách",
        "pos": "n"
      },
      {
        "word": "online app (application)",
        "vi": "ứng dụng trên mạng",
        "pos": "n"
      },
      {
        "word": "package holiday",
        "vi": "kì nghỉ trọn gói",
        "pos": "n"
      },
      {
        "word": "ruinous",
        "vi": "đổ nát",
        "pos": "adj"
      },
      {
        "word": "self-guided",
        "vi": "tự tổ chức",
        "pos": "adj"
      },
      {
        "word": "shopping tourism",
        "vi": "du lịch mua sắm",
        "pos": "n"
      },
      {
        "word": "smooth",
        "vi": "trôi chảy",
        "pos": "adj"
      },
      {
        "word": "wander",
        "vi": "dạo chơi",
        "pos": "v"
      },
      {
        "word": "world-famous",
        "vi": "nổi tiếng thế giới",
        "pos": "adj"
      },
      {
        "word": "work out",
        "vi": "soạn thảo, lên (kế hoạch)",
        "pos": "v"
      }
    ],
    "9": [
      {
        "word": "bilingual",
        "vi": "sử dụng được hai ngôn ngữ",
        "pos": "adj"
      },
      {
        "word": "borrowed word",
        "vi": "từ mượn",
        "pos": "n"
      },
      {
        "word": "concentric",
        "vi": "đồng tâm",
        "pos": "adj"
      },
      {
        "word": "consist",
        "vi": "bao gồm",
        "pos": "v"
      },
      {
        "word": "copy",
        "vi": "chép lại",
        "pos": "v"
      },
      {
        "word": "establish",
        "vi": "thành lập",
        "pos": "v"
      },
      {
        "word": "exchange student",
        "vi": "học sinh trao đổi",
        "pos": "n"
      },
      {
        "word": "Expanding Circle",
        "vi": "vòng tròn mở rộng",
        "pos": "n"
      },
      {
        "word": "first language",
        "vi": "ngôn ngữ thứ nhất",
        "pos": "n"
      },
      {
        "word": "fluent",
        "vi": "trôi chảy, thành thạo",
        "pos": "adj"
      },
      {
        "word": "go over",
        "vi": "ôn tập lại",
        "pos": "v"
      },
      {
        "word": "immigrant",
        "vi": "người nhập cư",
        "pos": "n"
      },
      {
        "word": "Inner Circle",
        "vi": "vòng tròn bên trong",
        "pos": "n"
      },
      {
        "word": "look up",
        "vi": "tra (từ điển)",
        "pos": "v"
      },
      {
        "word": "mean",
        "vi": "nghĩa là",
        "pos": "v"
      },
      {
        "word": "model",
        "vi": "mô hình",
        "pos": "n"
      },
      {
        "word": "official language",
        "vi": "ngôn ngữ chính thức",
        "pos": "n"
      },
      {
        "word": "Outer Circle",
        "vi": "vòng tròn bên ngoài",
        "pos": "n"
      },
      {
        "word": "pick up",
        "vi": "học (ngôn ngữ tự nhiên)",
        "pos": "v"
      },
      {
        "word": "propose",
        "vi": "đề xuất",
        "pos": "v"
      },
      {
        "word": "second language",
        "vi": "ngôn ngữ thứ hai",
        "pos": "n"
      },
      {
        "word": "standard",
        "vi": "chuẩn mực",
        "pos": "n"
      },
      {
        "word": "translate",
        "vi": "dịch",
        "pos": "v"
      },
      {
        "word": "variety",
        "vi": "biến thể",
        "pos": "n"
      },
      {
        "word": "vocabulary",
        "vi": "từ vựng",
        "pos": "n"
      }
    ],
    "10": [
      {
        "word": "affect",
        "vi": "gây ảnh hưởng",
        "pos": "v"
      },
      {
        "word": "appreciate",
        "vi": "đánh giá cao",
        "pos": "v"
      },
      {
        "word": "climate change",
        "vi": "biến đổi khí hậu",
        "pos": "n"
      },
      {
        "word": "droppings",
        "vi": "phân (động vật)",
        "pos": "n"
      },
      {
        "word": "essential",
        "vi": "vô cùng quan trọng",
        "pos": "adj"
      },
      {
        "word": "ecological balance",
        "vi": "cân bằng sinh thái",
        "pos": "n"
      },
      {
        "word": "fascinating",
        "vi": "rất thú vị và hấp dẫn",
        "pos": "adj"
      },
      {
        "word": "fertilizer",
        "vi": "phân bón",
        "pos": "n"
      },
      {
        "word": "food chain",
        "vi": "chuỗi thức ăn",
        "pos": "n"
      },
      {
        "word": "grassland",
        "vi": "khu vực đồng cỏ",
        "pos": "n"
      },
      {
        "word": "habitat",
        "vi": "môi trường sống của động thực vật",
        "pos": "n"
      },
      {
        "word": "harm",
        "vi": "làm hại",
        "pos": "v"
      },
      {
        "word": "landform",
        "vi": "dạng địa hình, địa mạo",
        "pos": "n"
      },
      {
        "word": "nature reserve",
        "vi": "khu bảo tồn thiên nhiên",
        "pos": "n"
      },
      {
        "word": "observe",
        "vi": "quan sát, chú ý",
        "pos": "v"
      },
      {
        "word": "orbit",
        "vi": "quay quanh quỹ đạo",
        "pos": "v"
      },
      {
        "word": "outer space",
        "vi": "ngoài vũ trụ",
        "pos": "n"
      },
      {
        "word": "pesticide",
        "vi": "thuốc diệt cỏ / sâu bọ",
        "pos": "n"
      },
      {
        "word": "pole",
        "vi": "cực (bắc/nam)",
        "pos": "n"
      },
      {
        "word": "preserve",
        "vi": "bảo tồn",
        "pos": "v"
      },
      {
        "word": "threat",
        "vi": "nỗi đe doạ",
        "pos": "n"
      },
      {
        "word": "vital",
        "vi": "quan trọng mức sống còn",
        "pos": "adj"
      }
    ],
    "11": [
      {
        "word": "3D printer",
        "vi": "máy in 3D",
        "pos": "n"
      },
      {
        "word": "aluminium",
        "vi": "nhôm",
        "pos": "n"
      },
      {
        "word": "camcorder",
        "vi": "máy quay phim xách tay",
        "pos": "n"
      },
      {
        "word": "cardboard",
        "vi": "bìa cứng, các tông",
        "pos": "n"
      },
      {
        "word": "copper",
        "vi": "đồng",
        "pos": "n"
      },
      {
        "word": "e-reader",
        "vi": "máy đọc sách điện tử",
        "pos": "n"
      },
      {
        "word": "leaflet",
        "vi": "tờ rơi (để quảng cáo)",
        "pos": "n"
      },
      {
        "word": "plastic",
        "vi": "chất dẻo",
        "pos": "n"
      },
      {
        "word": "portable",
        "vi": "có thể mang theo, xách tay",
        "pos": "adj"
      },
      {
        "word": "portable music player",
        "vi": "máy nghe nhạc cầm tay",
        "pos": "n"
      },
      {
        "word": "robotic vacuum cleaner",
        "vi": "robot hút bụi tự động",
        "pos": "n"
      },
      {
        "word": "rubber",
        "vi": "cao su",
        "pos": "n"
      },
      {
        "word": "self-portrait",
        "vi": "ảnh chân dung tự chụp",
        "pos": "n"
      },
      {
        "word": "smartwatch",
        "vi": "đồng hồ thông minh",
        "pos": "n"
      },
      {
        "word": "steel",
        "vi": "thép",
        "pos": "n"
      },
      {
        "word": "stylish",
        "vi": "hợp thời trang, kiểu cách",
        "pos": "adj"
      },
      {
        "word": "suck",
        "vi": "hút",
        "pos": "v"
      },
      {
        "word": "touchscreen",
        "vi": "màn hình cảm ứng",
        "pos": "n"
      },
      {
        "word": "virtual",
        "vi": "ảo",
        "pos": "adj"
      },
      {
        "word": "window shade",
        "vi": "mành cửa sổ",
        "pos": "n"
      },
      {
        "word": "wireless",
        "vi": "không dây, vô tuyến",
        "pos": "adj"
      }
    ],
    "12": [
      {
        "word": "agriculture engineering",
        "vi": "ngành kĩ sư nông nghiệp",
        "pos": "n"
      },
      {
        "word": "assembly worker",
        "vi": "công nhân dây chuyền",
        "pos": "n"
      },
      {
        "word": "bartender",
        "vi": "thợ pha chế đồ uống có cồn",
        "pos": "n"
      },
      {
        "word": "career",
        "vi": "sự nghiệp",
        "pos": "n"
      },
      {
        "word": "cashier",
        "vi": "thu ngân",
        "pos": "n"
      },
      {
        "word": "decisive",
        "vi": "quyết đoán",
        "pos": "adj"
      },
      {
        "word": "demanding",
        "vi": "(yêu cầu) khắt khe, phức tạp",
        "pos": "adj"
      },
      {
        "word": "fabric",
        "vi": "vải vóc",
        "pos": "n"
      },
      {
        "word": "garment worker",
        "vi": "công nhân may",
        "pos": "n"
      },
      {
        "word": "hand-eye coordination",
        "vi": "sự phối hợp tay và mắt",
        "pos": "n"
      },
      {
        "word": "hands-on",
        "vi": "có tính thực tiễn, thực hành",
        "pos": "adj"
      },
      {
        "word": "inquiring",
        "vi": "ham học hỏi, tìm tòi",
        "pos": "adj"
      },
      {
        "word": "knowledgeable",
        "vi": "am hiểu, thông thạo",
        "pos": "adj"
      },
      {
        "word": "mechanic",
        "vi": "thợ sửa chữa",
        "pos": "n"
      },
      {
        "word": "orientation",
        "vi": "sự định hướng",
        "pos": "n"
      },
      {
        "word": "repetitive",
        "vi": "lặp đi lặp lại",
        "pos": "adj"
      },
      {
        "word": "rewarding",
        "vi": "bổ ích, xứng đáng",
        "pos": "adj"
      },
      {
        "word": "sew",
        "vi": "khâu, may vá",
        "pos": "v"
      },
      {
        "word": "software engineer",
        "vi": "kĩ sư phần mềm",
        "pos": "n"
      },
      {
        "word": "surgeon",
        "vi": "bác sĩ phẫu thuật",
        "pos": "n"
      },
      {
        "word": "vocational",
        "vi": "thuộc về nghề nghiệp, hướng nghiệp",
        "pos": "adj"
      },
      {
        "word": "well-paid",
        "vi": "được trả lương cao",
        "pos": "adj"
      }
    ]
  }
};

const MODES = [
  { id: "flashcard", label: "Flashcard",   icon: "ti-cards"       },
  { id: "meaning",   label: "Điền nghĩa",  icon: "ti-writing"     },
  { id: "spelling",  label: "Chính tả",    icon: "ti-keyboard"    },
  { id: "quiz",      label: "Trắc nghiệm", icon: "ti-list-check"  },
  { id: "match",     label: "Ghép cặp",    icon: "ti-arrows-shuffle" },
];

// ══════════════════════════════════════════════════════
// DỮ LIỆU TỪ VỰNG 100% OFFLINE CHO CẢ 4 KỸ NĂNG
// ══════════════════════════════════════════════════════
const READING_WORDS = {
  1: [
    { word: "spouse", vi: "vợ/chồng (trang trọng)" },
    { word: "inheritance", vi: "di sản thừa kế" },
    { word: "sibling", vi: "anh/chị/em ruột" },
    { word: "deceased", vi: "người đã mất" },
    { word: "estate", vi: "tài sản để lại" },
    { word: "invalidate", vi: "làm mất hiệu lực" },
    { word: "widower", vi: "người đàn ông góa vợ" },
    { word: "dominant", vi: "chiếm ưu thế, nổi trội" },
    { word: "acquaintance", vi: "người quen biết sơ" },
    { word: "obliged", vi: "bị buộc phải, có nghĩa vụ" },
    { word: "adequately", vi: "một cách thỏa đáng" },
    { word: "payout", vi: "khoản tiền chi trả lớn" },
    { word: "emphasise", vi: "nhấn mạnh" },
    { word: "circumstances", vi: "hoàn cảnh, tình huống" },
    { word: "psychic", vi: "liên quan đến thần giao cách cảm" },
    { word: "lifelong", vi: "suốt đời, cả đời" },
    { word: "non-identical", vi: "không giống hệt (sinh đôi khác trứng)" },
    { word: "registered", vi: "được đăng ký chính thức" },
    { word: "distributed", vi: "phân phối, phân chia" },
    { word: "possession", vi: "tài sản, vật sở hữu" },
    { word: "dissolution", vi: "sự giải thể, ly hôn chính thức" },
    { word: "grandchildren", vi: "cháu (con của con)" },
    { word: "stepchild", vi: "con riêng của vợ/chồng" },
    { word: "separation", vi: "sự ly thân" },
    { word: "legitimate", vi: "hợp pháp, chính đáng" },
    { word: "entitled", vi: "có quyền được hưởng" },
    { word: "flatmate", vi: "người ở chung căn hộ" },
    { word: "adulthood", vi: "tuổi trưởng thành" },
    { word: "civil partner", vi: "người đồng hành hôn nhân dân sự" },
    { word: "misled", vi: "bị đánh lừa, bị hiểu sai" },
    { word: "telepathy", vi: "thần giao cách cảm" },
    { word: "questionnaire", vi: "bảng câu hỏi" },
    { word: "reunion", vi: "cuộc đoàn tụ" },
    { word: "surrogate", vi: "người/vật thay thế" },
    { word: "offspring", vi: "con cái, thế hệ con" },
    { word: "nurture", vi: "nuôi dưỡng, bồi dưỡng" },
    { word: "inherit", vi: "thừa kế" },
    { word: "guardian", vi: "người giám hộ" },
    { word: "dependent", vi: "phụ thuộc" },
    { word: "bonds", vi: "mối quan hệ gắn bó" },
    { word: "custody", vi: "quyền nuôi con" },
    { word: "reconcile", vi: "hòa giải" },
    { word: "estranged", vi: "xa cách, mất liên lạc" },
    { word: "patriarch", vi: "người đứng đầu gia đình (nam)" },
    { word: "matriarch", vi: "người đứng đầu gia đình (nữ)" },
    { word: "hereditary", vi: "di truyền" },
    { word: "bequest", vi: "di tặng, để lại trong di chúc" },
    { word: "disinherit", vi: "tước quyền thừa kế" },
    { word: "cohabit", vi: "sống chung không kết hôn" },
    { word: "nuclear family", vi: "gia đình hạt nhân" },
  ],
  2: [
    { word: "fatalities", vi: "các trường hợp tử vong" },
    { word: "commissioned", vi: "được giao, đặt hàng thực hiện" },
    { word: "ignorance", vi: "sự thiếu hiểu biết, ngu dốt" },
    { word: "scalded", vi: "bị bỏng nước nóng" },
    { word: "recovery", vi: "sự hồi phục" },
    { word: "survey", vi: "cuộc khảo sát" },
    { word: "alarming", vi: "đáng lo ngại" },
    { word: "admitted", vi: "được nhận vào bệnh viện" },
    { word: "equipment", vi: "thiết bị, dụng cụ" },
    { word: "cardiac arrest", vi: "ngừng tim" },
    { word: "resuscitate", vi: "hồi sức cấp cứu" },
    { word: "contamination", vi: "sự ô nhiễm, nhiễm bẩn" },
    { word: "epidemic", vi: "dịch bệnh" },
    { word: "diagnosis", vi: "chẩn đoán bệnh" },
    { word: "prescription", vi: "đơn thuốc" },
    { word: "obesity", vi: "béo phì" },
    { word: "immunity", vi: "miễn dịch" },
    { word: "sedentary", vi: "ít vận động, ngồi nhiều" },
    { word: "malnutrition", vi: "suy dinh dưỡng" },
    { word: "chronic", vi: "mãn tính, kéo dài" },
    { word: "fatigue", vi: "sự kiệt sức, mệt mỏi" },
    { word: "preventable", vi: "có thể phòng ngừa được" },
    { word: "inoculation", vi: "tiêm chủng, chủng ngừa" },
    { word: "symptom", vi: "triệu chứng bệnh" },
    { word: "deteriorate", vi: "suy giảm, xấu đi" },
    { word: "mortality", vi: "tỷ lệ tử vong" },
    { word: "rehabilitation", vi: "phục hồi chức năng" },
    { word: "nutritious", vi: "có dinh dưỡng" },
    { word: "hygiene", vi: "vệ sinh" },
    { word: "inflammation", vi: "sự viêm nhiễm" },
    { word: "paramedic", vi: "nhân viên cấp cứu y tế" },
    { word: "ailment", vi: "bệnh tật nhẹ" },
    { word: "dehydration", vi: "mất nước" },
    { word: "palliative", vi: "giảm nhẹ (không chữa khỏi)" },
    { word: "contagious", vi: "dễ lây lan" },
    { word: "prognosis", vi: "tiên lượng bệnh" },
    { word: "anaesthetic", vi: "thuốc gây mê" },
    { word: "donor", vi: "người hiến tặng" },
    { word: "susceptible", vi: "dễ bị ảnh hưởng, dễ mắc bệnh" },
    { word: "trauma", vi: "chấn thương; tổn thương tâm lý" },
    { word: "lethal", vi: "gây chết người" },
    { word: "remedy", vi: "phương thuốc, biện pháp chữa trị" },
    { word: "hospice", vi: "nhà chăm sóc bệnh nhân sắp mất" },
    { word: "well-being", vi: "sức khỏe và hạnh phúc" },
    { word: "afflict", vi: "làm khổ sở, gây ra bệnh" },
    { word: "fracture", vi: "gãy xương" },
    { word: "immunise", vi: "tiêm phòng miễn dịch" },
    { word: "pharmaceutical", vi: "liên quan đến dược phẩm" },
    { word: "allergy", vi: "dị ứng" },
  ],
  3: [
    { word: "boarding school", vi: "trường nội trú" },
    { word: "mainstream school", vi: "trường học phổ thông bình thường" },
    { word: "comprehensive school", vi: "trường tổng hợp (không phân loại)" },
    { word: "campus", vi: "khuôn viên trường đại học" },
    { word: "lectern", vi: "bục giảng" },
    { word: "laboratory", vi: "phòng thí nghiệm" },
    { word: "tuition", vi: "học phí; sự dạy học" },
    { word: "curriculum", vi: "chương trình giảng dạy" },
    { word: "scholarship", vi: "học bổng" },
    { word: "dissertation", vi: "luận văn, luận án" },
    { word: "tutor", vi: "gia sư, thầy/cô dạy kèm" },
    { word: "assessment", vi: "đánh giá, kiểm tra" },
    { word: "literacy", vi: "khả năng đọc viết" },
    { word: "compulsory", vi: "bắt buộc" },
    { word: "syllabus", vi: "đề cương môn học" },
    { word: "vocational", vi: "liên quan đến nghề nghiệp, đào tạo nghề" },
    { word: "extracurricular", vi: "hoạt động ngoại khoá" },
    { word: "enrolment", vi: "việc đăng ký nhập học" },
    { word: "pedagogy", vi: "phương pháp sư phạm" },
    { word: "undergraduate", vi: "sinh viên đại học (chưa tốt nghiệp)" },
    { word: "postgraduate", vi: "học viên sau đại học" },
    { word: "thesis", vi: "luận văn thạc sĩ/tiến sĩ" },
    { word: "autonomous", vi: "tự chủ, độc lập" },
    { word: "allocate", vi: "phân bổ, phân công" },
    { word: "facilitate", vi: "tạo điều kiện, hỗ trợ" },
    { word: "credential", vi: "bằng cấp, chứng chỉ" },
    { word: "dropout", vi: "người bỏ học" },
    { word: "merit", vi: "thành tích, sự xứng đáng" },
    { word: "seminar", vi: "buổi hội thảo/thảo luận nhỏ" },
    { word: "lecture", vi: "bài giảng đại học" },
    { word: "degree", vi: "bằng đại học" },
    { word: "graduate", vi: "tốt nghiệp đại học" },
    { word: "academic", vi: "liên quan đến học thuật" },
    { word: "institution", vi: "tổ chức, cơ sở giáo dục" },
    { word: "intellectual", vi: "trí tuệ, thuộc về trí óc" },
    { word: "initiative", vi: "sáng kiến; tinh thần chủ động" },
    { word: "aptitude", vi: "năng khiếu, thiên tư" },
    { word: "subsidised", vi: "được trợ cấp" },
    { word: "peer", vi: "người cùng lứa, đồng nghiệp" },
    { word: "apprenticeship", vi: "học nghề, thực tập nghề" },
    { word: "discipline", vi: "môn học; kỷ luật" },
    { word: "prestigious", vi: "uy tín, danh tiếng" },
    { word: "accreditation", vi: "công nhận, chứng nhận" },
    { word: "proficiency", vi: "trình độ thành thạo" },
    { word: "remedial", vi: "bổ trợ, phụ đạo (giáo dục)" },
    { word: "pedagogue", vi: "nhà sư phạm" },
    { word: "alumni", vi: "cựu sinh viên" },
    { word: "plagiarism", vi: "đạo văn, sao chép tác phẩm" },
    { word: "attainment", vi: "thành tích đạt được" },
    { word: "exempt", vi: "được miễn trừ" },
  ],
  4: [
    { word: "aquifer", vi: "tầng ngậm nước ngầm" },
    { word: "precipitation", vi: "lượng mưa, giáng thủy" },
    { word: "reservoir", vi: "hồ chứa nước" },
    { word: "irrigation", vi: "tưới tiêu, thủy lợi" },
    { word: "contaminate", vi: "làm ô nhiễm" },
    { word: "drought", vi: "hạn hán" },
    { word: "evaporation", vi: "sự bay hơi" },
    { word: "scarcity", vi: "sự khan hiếm" },
    { word: "watershed", vi: "lưu vực sông; bước ngoặt" },
    { word: "effluent", vi: "nước thải" },
    { word: "sanitation", vi: "vệ sinh môi trường, hệ thống vệ sinh" },
    { word: "turbine", vi: "tuabin" },
    { word: "condensation", vi: "sự ngưng tụ" },
    { word: "freshwater", vi: "nước ngọt" },
    { word: "depletion", vi: "sự cạn kiệt, suy giảm" },
    { word: "tidal", vi: "liên quan đến thuỷ triều" },
    { word: "glacier", vi: "sông băng" },
    { word: "estuary", vi: "cửa sông" },
    { word: "groundwater", vi: "nước ngầm" },
    { word: "hydraulic", vi: "thuỷ lực" },
    { word: "runoff", vi: "dòng chảy bề mặt" },
    { word: "purification", vi: "sự lọc sạch, thanh lọc" },
    { word: "desalination", vi: "khử muối trong nước biển" },
    { word: "monsoon", vi: "mùa mưa, gió mùa" },
    { word: "sediment", vi: "trầm tích, lắng cặn" },
    { word: "erosion", vi: "sự xói mòn" },
    { word: "flood plain", vi: "vùng đồng bằng ngập lụt" },
    { word: "aquatic", vi: "sống dưới nước, liên quan đến nước" },
    { word: "dam", vi: "đập nước" },
    { word: "infiltrate", vi: "thẩm thấu, ngấm vào" },
    { word: "saturated", vi: "bão hoà, thấm đẫm" },
    { word: "subsidence", vi: "sự sụt lún" },
    { word: "tributary", vi: "phụ lưu, nhánh sông" },
    { word: "arid", vi: "khô hạn, cằn cỗi" },
    { word: "humid", vi: "ẩm ướt" },
    { word: "algae", vi: "tảo" },
    { word: "sewage", vi: "nước thải, cống rãnh" },
    { word: "waterlogged", vi: "ngập nước, sũng nước" },
    { word: "permeate", vi: "thấm qua, lan tràn" },
    { word: "hydrological", vi: "liên quan đến thủy học" },
    { word: "potable", vi: "an toàn để uống, uống được" },
    { word: "catchment area", vi: "lưu vực thu nước" },
    { word: "salinity", vi: "độ mặn" },
    { word: "hydropower", vi: "thuỷ điện" },
    { word: "flooding", vi: "lũ lụt" },
    { word: "wetland", vi: "vùng đất ngập nước" },
    { word: "pollutant", vi: "chất gây ô nhiễm" },
    { word: "streamflow", vi: "lưu lượng dòng chảy" },
    { word: "consumption", vi: "sự tiêu thụ" },
    { word: "hydrosphere", vi: "thuỷ quyển" },
  ],
  5: [
    { word: "gesture", vi: "cử chỉ điệu bộ" },
    { word: "connotation", vi: "hàm ý, sắc thái nghĩa" },
    { word: "nudge", vi: "huých nhẹ bằng khuỷu tay" },
    { word: "shrug", vi: "nhún vai" },
    { word: "wink", vi: "nháy mắt ra hiệu" },
    { word: "frown", vi: "cau mày" },
    { word: "posture", vi: "tư thế, cách đứng/ngồi" },
    { word: "implicit", vi: "ngụ ý, không nói thẳng" },
    { word: "explicit", vi: "rõ ràng, nói thẳng" },
    { word: "articulate", vi: "diễn đạt rõ ràng, lưu loát" },
    { word: "rhetoric", vi: "hùng biện, lời lẽ thuyết phục" },
    { word: "ambiguous", vi: "mơ hồ, có thể hiểu nhiều nghĩa" },
    { word: "vernacular", vi: "ngôn ngữ địa phương, thổ ngữ" },
    { word: "intonation", vi: "ngữ điệu" },
    { word: "dialect", vi: "phương ngữ, tiếng địa phương" },
    { word: "bilingual", vi: "nói được hai thứ tiếng" },
    { word: "fluent", vi: "thành thạo, lưu loát" },
    { word: "decipher", vi: "giải mã, đọc hiểu" },
    { word: "persuasion", vi: "sự thuyết phục" },
    { word: "impolite", vi: "bất lịch sự, vô lễ" },
    { word: "assertive", vi: "quyết đoán, dứt khoát" },
    { word: "interpersonal", vi: "liên cá nhân, giữa người với người" },
    { word: "cue", vi: "tín hiệu, dấu hiệu nhắc" },
    { word: "mimicry", vi: "sự bắt chước" },
    { word: "sign language", vi: "ngôn ngữ ký hiệu" },
    { word: "subtext", vi: "ý nghĩa ẩn dưới lời nói" },
    { word: "colloquial", vi: "thông tục, ngôn ngữ hàng ngày" },
    { word: "monolingual", vi: "chỉ dùng một ngôn ngữ" },
    { word: "syntax", vi: "cú pháp, cấu trúc câu" },
    { word: "eloquent", vi: "hùng hồn, ăn nói lưu loát" },
    { word: "proximity", vi: "sự gần gũi, khoảng cách gần" },
    { word: "convey", vi: "truyền đạt, diễn đạt" },
    { word: "rapport", vi: "sự thấu hiểu, mối quan hệ thân thiện" },
    { word: "imply", vi: "ám chỉ, ngụ ý" },
    { word: "inference", vi: "suy luận, kết luận suy ra" },
    { word: "jargon", vi: "thuật ngữ chuyên ngành, tiếng lóng" },
    { word: "cross-cultural", vi: "đa văn hoá, giao thoa văn hoá" },
    { word: "expression", vi: "biểu cảm, cách diễn đạt" },
    { word: "literal", vi: "nghĩa đen, theo nghĩa đen" },
    { word: "idiom", vi: "thành ngữ" },
    { word: "tone", vi: "giọng điệu, sắc thái" },
    { word: "formality", vi: "sự trang trọng, tính chính thức" },
    { word: "emphasis", vi: "sự nhấn mạnh" },
    { word: "utterance", vi: "lời phát biểu, câu nói" },
    { word: "pitch", vi: "cao độ giọng nói" },
    { word: "stereotype", vi: "định kiến, khuôn mẫu" },
    { word: "perceive", vi: "nhận thức, cảm nhận" },
    { word: "redundant", vi: "dư thừa, không cần thiết" },
    { word: "phonology", vi: "âm vị học" },
    { word: "miscommunication", vi: "sự hiểu lầm trong giao tiếp" },
  ],
  6: [
    { word: "hypothesis", vi: "giả thuyết khoa học" },
    { word: "methodology", vi: "phương pháp nghiên cứu" },
    { word: "variable", vi: "biến số" },
    { word: "empirical", vi: "dựa trên thực nghiệm" },
    { word: "phenomenon", vi: "hiện tượng" },
    { word: "apparatus", vi: "dụng cụ, thiết bị thí nghiệm" },
    { word: "taxonomy", vi: "phân loại học" },
    { word: "fossil", vi: "hoá thạch" },
    { word: "anatomy", vi: "giải phẫu học" },
    { word: "ecology", vi: "sinh thái học" },
    { word: "meteorology", vi: "khí tượng học" },
    { word: "pharmacology", vi: "dược lý học" },
    { word: "organism", vi: "sinh vật, cơ thể sống" },
    { word: "catalyst", vi: "chất xúc tác; tác nhân kích thích" },
    { word: "molecule", vi: "phân tử" },
    { word: "genome", vi: "bộ gen" },
    { word: "synthesis", vi: "sự tổng hợp" },
    { word: "innovation", vi: "sự đổi mới, cải tiến" },
    { word: "prototype", vi: "nguyên mẫu, mô hình đầu tiên" },
    { word: "radiation", vi: "bức xạ" },
    { word: "quantum", vi: "lượng tử" },
    { word: "species", vi: "loài (sinh vật)" },
    { word: "chromosome", vi: "nhiễm sắc thể" },
    { word: "sediment", vi: "trầm tích" },
    { word: "gravity", vi: "trọng lực" },
    { word: "velocity", vi: "vận tốc" },
    { word: "nucleus", vi: "nhân (tế bào/nguyên tử)" },
    { word: "transparent", vi: "trong suốt" },
    { word: "dense", vi: "dày đặc, đặc" },
    { word: "circuit", vi: "mạch điện" },
    { word: "microscope", vi: "kính hiển vi" },
    { word: "combustion", vi: "sự đốt cháy" },
    { word: "telescope", vi: "kính thiên văn" },
    { word: "algorithm", vi: "thuật toán" },
    { word: "simulation", vi: "mô phỏng" },
    { word: "electrode", vi: "điện cực" },
    { word: "friction", vi: "ma sát" },
    { word: "osmosis", vi: "thẩm thấu" },
    { word: "specimen", vi: "mẫu vật" },
    { word: "inert", vi: "trơ (về mặt hoá học); không hoạt động" },
    { word: "photosynthesis", vi: "quang hợp" },
    { word: "hypothesis testing", vi: "kiểm định giả thuyết" },
    { word: "calibrate", vi: "hiệu chỉnh, hiệu chuẩn" },
    { word: "extrapolate", vi: "ngoại suy, ước tính" },
    { word: "anomaly", vi: "sự bất thường, dị thường" },
    { word: "biosphere", vi: "sinh quyển" },
    { word: "entropy", vi: "entropy, sự hỗn loạn" },
    { word: "frequency", vi: "tần số" },
    { word: "volatile", vi: "dễ bay hơi; không ổn định" },
    { word: "inorganic", vi: "vô cơ" },
  ],
  7: [
    { word: "workforce", vi: "lực lượng lao động" },
    { word: "recession", vi: "suy thoái kinh tế" },
    { word: "counterpart", vi: "người có vị trí tương đương" },
    { word: "redundant", vi: "dư thừa; bị thôi việc" },
    { word: "placement", vi: "kỳ thực tập, vị trí tạm thời" },
    { word: "remuneration", vi: "thù lao, tiền lương" },
    { word: "incentive", vi: "khuyến khích, động lực" },
    { word: "pension", vi: "lương hưu" },
    { word: "maternity leave", vi: "nghỉ thai sản" },
    { word: "career ladder", vi: "thang bậc nghề nghiệp" },
    { word: "promotion", vi: "thăng chức" },
    { word: "application", vi: "đơn xin việc, ứng tuyển" },
    { word: "candidate", vi: "ứng viên, thí sinh" },
    { word: "self-employed", vi: "tự kinh doanh, làm tự do" },
    { word: "entrepreneur", vi: "doanh nhân, người khởi nghiệp" },
    { word: "invoice", vi: "hoá đơn thương mại" },
    { word: "revenue", vi: "doanh thu, thu nhập" },
    { word: "audit", vi: "kiểm toán" },
    { word: "liability", vi: "trách nhiệm pháp lý; nợ phải trả" },
    { word: "asset", vi: "tài sản" },
    { word: "deficit", vi: "thâm hụt ngân sách" },
    { word: "inflation", vi: "lạm phát" },
    { word: "subsidy", vi: "trợ cấp nhà nước" },
    { word: "gross salary", vi: "lương tổng (trước khi trừ thuế)" },
    { word: "net salary", vi: "lương thực nhận (sau thuế)" },
    { word: "commission", vi: "tiền hoa hồng" },
    { word: "negotiate", vi: "đàm phán, thương lượng" },
    { word: "severance pay", vi: "tiền bồi thường thôi việc" },
    { word: "flexible hours", vi: "giờ làm việc linh hoạt" },
    { word: "trade union", vi: "công đoàn" },
    { word: "unemployment", vi: "thất nghiệp" },
    { word: "headhunter", vi: "người săn đầu người (tuyển dụng)" },
    { word: "probation", vi: "thử việc" },
    { word: "diversity", vi: "sự đa dạng" },
    { word: "initiative", vi: "sáng kiến, chương trình mới" },
    { word: "outsource", vi: "thuê ngoài" },
    { word: "telecommute", vi: "làm việc từ xa" },
    { word: "stakeholder", vi: "bên liên quan, cổ đông" },
    { word: "appraisal", vi: "đánh giá nhân viên" },
    { word: "hierarchy", vi: "hệ thống phân cấp" },
    { word: "qualification", vi: "bằng cấp, tiêu chuẩn năng lực" },
    { word: "recruitment", vi: "tuyển dụng" },
    { word: "downsizing", vi: "thu hẹp quy mô, cắt giảm nhân sự" },
    { word: "retraining", vi: "đào tạo lại, nâng cao kỹ năng" },
    { word: "perks", vi: "phúc lợi thêm ngoài lương" },
    { word: "turnover", vi: "tỷ lệ thay thế nhân viên" },
    { word: "mentoring", vi: "cố vấn, hướng dẫn nghề nghiệp" },
    { word: "productivity", vi: "năng suất lao động" },
    { word: "accountability", vi: "trách nhiệm giải trình" },
    { word: "budget", vi: "ngân sách, kế hoạch chi tiêu" },
  ],
  8: [
    { word: "adolescent", vi: "thanh thiếu niên" },
    { word: "octogenarian", vi: "người ở độ tuổi 80-89" },
    { word: "decrepit", vi: "già yếu, ọp ẹp" },
    { word: "senile", vi: "lú lẫn (do tuổi già)" },
    { word: "septuagenarian", vi: "người ở độ tuổi 70-79" },
    { word: "scam", vi: "trò lừa đảo" },
    { word: "retrieve", vi: "lấy lại, thu hồi" },
    { word: "deposit", vi: "tiền đặt cọc" },
    { word: "aspiration", vi: "khát vọng, hoài bão" },
    { word: "ambition", vi: "tham vọng" },
    { word: "disillusionment", vi: "sự vỡ mộng" },
    { word: "emerging adulthood", vi: "giai đoạn chuyển tiếp sang tuổi trưởng thành" },
    { word: "transition", vi: "sự chuyển tiếp" },
    { word: "mentor", vi: "người hướng dẫn, cố vấn" },
    { word: "autonomy", vi: "quyền tự chủ, độc lập" },
    { word: "peer pressure", vi: "áp lực từ bạn bè" },
    { word: "identity", vi: "bản sắc, danh tính" },
    { word: "vulnerability", vi: "sự dễ bị tổn thương" },
    { word: "resilience", vi: "khả năng phục hồi, kiên cường" },
    { word: "stereotype", vi: "định kiến, khuôn mẫu sẵn có" },
    { word: "entitlement", vi: "cảm giác có quyền được hưởng mọi thứ" },
    { word: "generational", vi: "liên quan đến một thế hệ" },
    { word: "internship", vi: "thực tập" },
    { word: "anxiety", vi: "lo âu" },
    { word: "mediocre", vi: "tầm thường, trung bình" },
    { word: "commitment", vi: "cam kết, sự cống hiến" },
    { word: "precarious", vi: "bấp bênh, không chắc chắn" },
    { word: "cynical", vi: "hoài nghi, đa nghi" },
    { word: "disenchanted", vi: "vỡ mộng, mất ảo tưởng" },
    { word: "mortgage", vi: "vay thế chấp mua nhà" },
    { word: "graduate", vi: "sinh viên tốt nghiệp" },
    { word: "debt", vi: "nợ" },
    { word: "initiative", vi: "chủ động, óc sáng kiến" },
    { word: "self-reliance", vi: "tự lực, tự cường" },
    { word: "boomerang generation", vi: "thế hệ quay trở về sống với cha mẹ" },
    { word: "expectations", vi: "kỳ vọng" },
    { word: "adulthood", vi: "tuổi trưởng thành" },
    { word: "nomadic", vi: "du mục, không định cư" },
    { word: "gap year", vi: "năm nghỉ (du lịch, khám phá)" },
    { word: "postgraduate", vi: "sau đại học" },
    { word: "quarter-life crisis", vi: "khủng hoảng tứ thập (giai đoạn 20-30 tuổi)" },
    { word: "stagnant", vi: "trì trệ, đình trệ" },
    { word: "socialise", vi: "giao lưu xã hội" },
    { word: "consume", vi: "tiêu thụ" },
    { word: "digital native", vi: "người lớn lên cùng công nghệ số" },
    { word: "disposable income", vi: "thu nhập khả dụng" },
    { word: "unstable", vi: "không ổn định" },
    { word: "self-awareness", vi: "tự nhận thức" },
    { word: "passion", vi: "đam mê" },
    { word: "procrastinate", vi: "trì hoãn, chần chừ" },
  ],
  9: [
    { word: "neighbourhood", vi: "khu phố, vùng lân cận" },
    { word: "volunteer", vi: "tình nguyện viên" },
    { word: "initiative", vi: "sáng kiến, chương trình mới" },
    { word: "mobilise", vi: "huy động, tập hợp" },
    { word: "civic", vi: "liên quan đến công dân, đô thị" },
    { word: "vibrant", vi: "sôi động, năng động" },
    { word: "activist", vi: "nhà hoạt động xã hội" },
    { word: "precinct", vi: "khu vực công cộng, khu đi bộ" },
    { word: "charity", vi: "tổ chức từ thiện" },
    { word: "landmark", vi: "công trình tiêu biểu, mốc nhận biết" },
    { word: "heritage", vi: "di sản" },
    { word: "promote", vi: "thúc đẩy, quảng bá" },
    { word: "oppose", vi: "phản đối" },
    { word: "assert", vi: "khẳng định mạnh mẽ" },
    { word: "distinctive", vi: "đặc trưng, nổi bật" },
    { word: "reputable", vi: "có uy tín, đáng tin cậy" },
    { word: "allotment", vi: "mảnh đất thuê trồng rau" },
    { word: "composting", vi: "ủ phân compost" },
    { word: "integrate", vi: "hội nhập, tích hợp" },
    { word: "solidarity", vi: "đoàn kết" },
    { word: "cohesion", vi: "sự gắn kết, đoàn kết" },
    { word: "deprived", vi: "thiếu thốn, bị tước đoạt" },
    { word: "regeneration", vi: "tái phát triển, cải tạo đô thị" },
    { word: "engagement", vi: "sự tham gia, gắn kết" },
    { word: "amenity", vi: "tiện ích công cộng" },
    { word: "infrastructure", vi: "cơ sở hạ tầng" },
    { word: "resident", vi: "cư dân, người dân địa phương" },
    { word: "dispute", vi: "tranh chấp, bất đồng" },
    { word: "campaign", vi: "chiến dịch vận động" },
    { word: "petition", vi: "kiến nghị, đơn yêu cầu" },
    { word: "safeguard", vi: "bảo vệ, đảm bảo" },
    { word: "instil", vi: "khơi dậy, thấm dần" },
    { word: "empowerment", vi: "trao quyền" },
    { word: "grassroots", vi: "phong trào cơ sở, từ cộng đồng" },
    { word: "urban", vi: "đô thị, thành thị" },
    { word: "deprivation", vi: "sự thiếu thốn, bần cùng" },
    { word: "segregate", vi: "phân biệt, tách biệt" },
    { word: "revitalise", vi: "làm sống lại, phục hưng" },
    { word: "donate", vi: "quyên góp, hiến tặng" },
    { word: "neutral", vi: "trung lập" },
    { word: "outreach", vi: "tiếp cận cộng đồng" },
    { word: "tolerance", vi: "sự khoan dung, chấp nhận" },
    { word: "diversity", vi: "sự đa dạng" },
    { word: "tenant", vi: "người thuê nhà" },
    { word: "inclusion", vi: "sự hòa nhập" },
    { word: "upkeep", vi: "chi phí bảo trì, giữ gìn" },
    { word: "locality", vi: "địa phương, vùng lân cận" },
    { word: "collaborate", vi: "hợp tác, cùng làm" },
  ],
  10: [
    { word: "itinerary", vi: "lịch trình chuyến đi" },
    { word: "sustainable tourism", vi: "du lịch bền vững" },
    { word: "nomadic", vi: "du mục, không định cư" },
    { word: "migration", vi: "di cư" },
    { word: "expatriate", vi: "người sống ở nước ngoài" },
    { word: "pilgrimage", vi: "hành hương, hành trình tâm linh" },
    { word: "jet lag", vi: "chứng trễ múi giờ" },
    { word: "accommodation", vi: "chỗ ở, nơi nghỉ" },
    { word: "expedition", vi: "cuộc thám hiểm" },
    { word: "destination", vi: "điểm đến" },
    { word: "commute", vi: "đi làm hàng ngày bằng phương tiện" },
    { word: "transit", vi: "quá cảnh, trung chuyển" },
    { word: "emigrate", vi: "di cư ra nước ngoài" },
    { word: "immigrate", vi: "nhập cư vào nước khác" },
    { word: "refugee", vi: "người tị nạn" },
    { word: "passport", vi: "hộ chiếu" },
    { word: "visa", vi: "thị thực, visa" },
    { word: "disembark", vi: "xuống tàu/máy bay" },
    { word: "embark", vi: "lên tàu/máy bay; bắt đầu" },
    { word: "tourism", vi: "ngành du lịch" },
    { word: "souvenir", vi: "quà lưu niệm" },
    { word: "currency", vi: "tiền tệ" },
    { word: "landscape", vi: "phong cảnh, cảnh quan" },
    { word: "heritage site", vi: "di sản lịch sử văn hoá" },
    { word: "ecotourism", vi: "du lịch sinh thái" },
    { word: "wanderlust", vi: "khát khao đi khám phá thế giới" },
    { word: "queue", vi: "hàng chờ" },
    { word: "charter", vi: "thuê bao (xe, máy bay)" },
    { word: "encounter", vi: "gặp gỡ, trải nghiệm bất ngờ" },
    { word: "depart", vi: "khởi hành, rời đi" },
    { word: "arrival", vi: "sự đến nơi" },
    { word: "route", vi: "lộ trình, tuyến đường" },
    { word: "excursion", vi: "chuyến tham quan ngắn ngày" },
    { word: "backpacker", vi: "người du lịch ba lô" },
    { word: "layover", vi: "thời gian chờ giữa các chuyến bay" },
    { word: "turbulence", vi: "nhiễu động không khí" },
    { word: "customs", vi: "hải quan" },
    { word: "intercontinental", vi: "liên lục địa" },
    { word: "native", vi: "người bản địa, người bản xứ" },
    { word: "frontier", vi: "biên giới; ranh giới tiên phong" },
    { word: "habitat", vi: "môi trường sống" },
    { word: "diverse", vi: "đa dạng" },
    { word: "culture shock", vi: "cú sốc văn hoá" },
    { word: "remote", vi: "xa xôi, hẻo lánh" },
    { word: "hazardous", vi: "nguy hiểm, có hại" },
    { word: "fare", vi: "giá vé" },
    { word: "timetable", vi: "thời gian biểu, bảng lịch trình" },
    { word: "global citizen", vi: "công dân toàn cầu" },
    { word: "peninsula", vi: "bán đảo" },
  ],
  11: [
    { word: "stereotype", vi: "định kiến, khuôn mẫu" },
    { word: "assimilate", vi: "hoà nhập văn hoá, đồng hóa" },
    { word: "multicultural", vi: "đa văn hoá" },
    { word: "taboo", vi: "điều cấm kỵ" },
    { word: "ritual", vi: "nghi lễ, lễ nghi" },
    { word: "etiquette", vi: "phép lịch sự, nghi thức xã giao" },
    { word: "indigenous", vi: "bản địa, bản xứ" },
    { word: "norm", vi: "chuẩn mực xã hội" },
    { word: "custom", vi: "phong tục, tập quán" },
    { word: "prejudice", vi: "thành kiến" },
    { word: "discrimination", vi: "sự phân biệt đối xử" },
    { word: "cosmopolitan", vi: "quốc tế, đa văn hóa" },
    { word: "heritage", vi: "di sản văn hoá" },
    { word: "globalisation", vi: "toàn cầu hoá" },
    { word: "diaspora", vi: "cộng đồng hải ngoại, di tản" },
    { word: "tradition", vi: "truyền thống" },
    { word: "superstition", vi: "mê tín dị đoan" },
    { word: "colonialism", vi: "chủ nghĩa thực dân" },
    { word: "identity", vi: "bản sắc, danh tính" },
    { word: "subculture", vi: "tiểu văn hoá, văn hoá nhỏ" },
    { word: "inequality", vi: "bất bình đẳng" },
    { word: "integration", vi: "hội nhập" },
    { word: "tolerance", vi: "lòng khoan dung" },
    { word: "ethnocentrism", vi: "chủ nghĩa dân tộc trung tâm" },
    { word: "acculturation", vi: "tiếp biến văn hóa" },
    { word: "sovereignty", vi: "chủ quyền" },
    { word: "secular", vi: "thế tục, phi tôn giáo" },
    { word: "sacred", vi: "thiêng liêng, tôn giáo" },
    { word: "bilingual", vi: "nói được hai ngôn ngữ" },
    { word: "minority", vi: "thiểu số" },
    { word: "majority", vi: "đa số" },
    { word: "conform", vi: "tuân theo, phù hợp với" },
    { word: "deviate", vi: "lệch khỏi chuẩn, đi chệch" },
    { word: "xenophobia", vi: "thái độ bài ngoại" },
    { word: "anthropology", vi: "nhân học" },
    { word: "intercultural", vi: "liên văn hoá" },
    { word: "protocol", vi: "nghi thức, giao thức" },
    { word: "feudal", vi: "phong kiến" },
    { word: "migration", vi: "sự di cư" },
    { word: "rite of passage", vi: "nghi lễ chuyển tiếp (trưởng thành...)" },
    { word: "gender role", vi: "vai trò giới" },
    { word: "bias", vi: "sự thiên vị, thành kiến" },
    { word: "value", vi: "giá trị (đạo đức, xã hội)" },
    { word: "hierarchy", vi: "hệ thống phân cấp" },
    { word: "liberation", vi: "sự giải phóng" },
    { word: "clan", vi: "tộc họ, thị tộc" },
    { word: "kinship", vi: "mối quan hệ họ hàng" },
    { word: "monoculture", vi: "độc văn hoá" },
    { word: "fusion", vi: "sự hợp nhất, pha trộn văn hoá" },
    { word: "relativism", vi: "chủ nghĩa tương đối văn hoá" },
  ],
  12: [
    { word: "assertion", vi: "sự khẳng định, tuyên bố" },
    { word: "refute", vi: "bác bỏ, phủ nhận" },
    { word: "substantiate", vi: "chứng minh, xác nhận" },
    { word: "implicit", vi: "ngụ ý, không nói thẳng" },
    { word: "explicit", vi: "rõ ràng, cụ thể" },
    { word: "coherent", vi: "mạch lạc, nhất quán" },
    { word: "concise", vi: "ngắn gọn, súc tích" },
    { word: "contradict", vi: "mâu thuẫn, phủ nhận" },
    { word: "premise", vi: "tiền đề, giả thiết" },
    { word: "perspective", vi: "quan điểm, góc nhìn" },
    { word: "consensus", vi: "sự đồng thuận" },
    { word: "controversial", vi: "gây tranh cãi" },
    { word: "objective", vi: "khách quan" },
    { word: "subjective", vi: "chủ quan" },
    { word: "credibility", vi: "sự đáng tin cậy" },
    { word: "sceptical", vi: "hoài nghi, tỏ ra ngờ vực" },
    { word: "impartial", vi: "công bằng, không thiên vị" },
    { word: "allegation", vi: "cáo buộc, tố cáo" },
    { word: "ambiguity", vi: "sự mơ hồ, không rõ ràng" },
    { word: "analogy", vi: "sự tương tự, phép loại suy" },
    { word: "justify", vi: "chứng minh là đúng, biện hộ" },
    { word: "hypothesis", vi: "giả thuyết" },
    { word: "fallacy", vi: "sự ngụy biện, lập luận sai lầm" },
    { word: "nuance", vi: "sắc thái, ý nghĩa tinh tế" },
    { word: "abstract", vi: "trừu tượng" },
    { word: "concrete", vi: "cụ thể, rõ ràng" },
    { word: "validity", vi: "tính hợp lệ, giá trị" },
    { word: "elaboration", vi: "sự trình bày chi tiết" },
    { word: "correlation", vi: "tương quan" },
    { word: "causation", vi: "quan hệ nhân quả" },
    { word: "quantitative", vi: "định lượng" },
    { word: "qualitative", vi: "định tính" },
    { word: "verify", vi: "xác minh, kiểm chứng" },
    { word: "acknowledge", vi: "thừa nhận, công nhận" },
    { word: "stance", vi: "lập trường, quan điểm" },
    { word: "implication", vi: "hàm ý, ý nghĩa sâu xa" },
    { word: "inference", vi: "suy luận, kết luận" },
    { word: "argument", vi: "lập luận, tranh luận" },
    { word: "evidence", vi: "bằng chứng" },
    { word: "evaluate", vi: "đánh giá" },
    { word: "paraphrase", vi: "diễn giải lại bằng lời khác" },
    { word: "summarise", vi: "tóm tắt" },
    { word: "illustrate", vi: "minh hoạ, làm rõ bằng ví dụ" },
    { word: "compare", vi: "so sánh" },
    { word: "contrast", vi: "đối chiếu, làm nổi bật sự khác biệt" },
    { word: "significant", vi: "quan trọng, đáng kể" },
    { word: "relevant", vi: "liên quan, phù hợp" },
    { word: "complex", vi: "phức tạp" },
    { word: "fundamental", vi: "cơ bản, thiết yếu" },
  ]
};

const RAW_WRITING = `
Unit 1: Family matters (Gia đình và vai trò giới tính)
gender  (n): giới tính | 2.  role  (n): vai trò | 3.  aggressive  (adj): hung hăng, tháo vát | 4.  authoritative  (adj): có uy quyền | 5.  competitive  (adj): có tính cạnh tranh
compliant  (adj): phục tùng, tuân thủ | 7.  gentle  (adj): dịu dàng | 8.  strong  (adj): mạnh mẽ | 9.  vulnerable  (adj): dễ bị tổn thương | 10.  trait  (n): đặc điểm
feminine  (adj): nữ tính | 12.  masculine  (adj): nam tính | 13.  expectation  (n): sự kỳ vọng | 14.  stereotype  (n): khuôn mẫu, định kiến | 15.  equality  (n): sự bình đẳng
opportunity  (n): cơ hội | 17.  responsibility  (n): trách nhiệm | 18.  domestic  (adj): nội trợ, trong nhà | 19.  chore  (n): việc vặt trong nhà | 20.  breadwinner  (n): trụ cột gia đình
upbringing  (n): sự nuôi dưỡng | 22.  child-rearing  (n): việc nuôi dạy con | 23.  motherhood  (n): tình mẹ, cương vị làm mẹ | 24.  fatherhood  (n): cương vị làm cha | 25.  intervene  (v): can thiệp
labour market  (n): thị trường lao động | 27.  workplace  (n): nơi làm việc | 28.  inequality  (n): sự bất bình đẳng | 29.  percentage  (n): tỷ lệ phần trăm | 30.  proportion  (n): tỷ trọng
axis  (n): trục (đồ thị) | 32.  vertical  (adj): theo chiều dọc | 33.  horizontal  (adj): theo chiều ngang | 34.  trend  (n): xu hướng | 35.  comparison  (n): sự so sánh
feature  (n): đặc điểm chính | 37.  majority  (n): phần lớn, đa số | 38.  minority  (n): thiểu số | 39.  outnumber  (v): áp đảo về số lượng | 40.  identical  (adj): giống hệt nhau
reverse  (n/v): sự đảo ngược | 42.  distribution  (n): sự phân bổ | 43.  significant  (adj): đáng kể | 44.  presence  (n): sự hiện diện | 45.  dominate  (v): thống trị, chiếm ưu thế
devote  (v): cống hiến, dành ra | 47.  leisure  (n): thời gian rảnh rỗi | 48.  feasible  (adj): khả thi | 49.  norm  (n): chuẩn mực | 50.  promote  (v): thúc đẩy, thăng chức
Unit 2: Health and fitness (Sức khỏe và dinh dưỡng)
organic  (adj): hữu cơ | 2.  supplement  (n): thực phẩm bổ sung | 3.  obesity  (n): béo phì | 4.  fast food  (n): thức ăn nhanh | 5.  modify  (v): biến đổi
seasonal  (adj): theo mùa | 7.  produce  (n): nông sản | 8.  convenience  (n): sự tiện lợi | 9.  malnutrition  (n): suy dinh dưỡng | 10.  vegetarianism  (n): việc ăn chay
expenditure  (n): chi tiêu | 12.  consumption  (n): sự tiêu thụ | 13.  fluctuate  (v): dao động | 14.  peak  (v/n): đạt đỉnh | 15.  dip  (v/n): giảm nhẹ
decrease  (v/n): giảm | 17.  drop  (v/n): rớt, sụt giảm | 18.  gradual  (adj): dần dần | 19.  moderate  (adj): vừa phải | 20.  modest  (adj): khiêm tốn, nhỏ
sharp  (adj): sắc bén, đột ngột | 22.  dramatic  (adj): kịch tính, đáng kể | 23.  slight  (adj): nhẹ | 24.  steep  (adj): dốc, mạnh | 25.  steadily  (adv): một cách đều đặn
agricultural  (adj): thuộc nông nghiệp | 27.  artificial  (adj): nhân tạo | 28.  pesticide  (n): thuốc trừ sâu | 29.  fertilizer  (n): phân bón | 30.  environmental  (adj): thuộc môi trường
shortage  (n): sự thiếu hụt | 32.  preservative  (n): chất bảo quản | 33.  public health  (n): y tế cộng đồng | 34.  manufacturer  (n): nhà sản xuất | 35.  nutrient  (n): dưỡng chất
regulate  (v): điều chỉnh, quản lý | 37.  industry  (n): ngành công nghiệp | 38.  prevalent  (adj): thịnh hành, phổ biến | 39.  epidemic  (n): dịch bệnh | 40.  consequence  (n): hậu quả
drawback  (n): hạn chế | 42.  fortify  (v): củng cố, bổ sung thêm | 43.  ingredient  (n): thành phần | 44.  recipe  (n): công thức | 45.  digestion  (n): sự tiêu hóa
dietary  (adj): thuộc chế độ ăn | 47.  hygiene  (n): vệ sinh | 48.  wholesome  (adj): lành mạnh, tốt cho sức khỏe | 49.  additive  (n): chất phụ gia | 50.  allergic  (adj): dị ứng
Unit 3: Educational goals (Giáo dục và mục tiêu học tập)
mathematics  (n): toán học | 2.  biology  (n): sinh học | 3.  chemistry  (n): hóa học | 4.  rote learning  (n): học vẹt | 5.  critical thinking  (n): tư duy phản biện
higher education  (n): giáo dục đại học | 7.  continuous assessment  (n): đánh giá thường xuyên | 8.  formal examination  (n): kỳ thi chính thức | 9.  academic standard  (n): tiêu chuẩn học thuật | 10.  dishonesty  (n): sự gian lận
memorise  (v): ghi nhớ | 12.  evaluate  (v): đánh giá | 13.  graduate  (v/n): tốt nghiệp, sinh viên tốt nghiệp | 14.  performance  (n): hiệu suất, thành tích | 15.  achievement  (n): thành tựu
syllabus  (n): đề cương khóa học | 17.  curriculum  (n): chương trình giảng dạy | 18.  assignment  (n): bài tập lớn | 19.  dissertation  (n): luận văn | 20.  methodology  (n): phương pháp luận
compulsory  (adj): bắt buộc | 22.  optional  (adj): tự chọn | 23.  vocational  (adj): học nghề | 24.  theoretical  (adj): thuộc lý thuyết | 25.  practical  (adj): thực tiễn
tuition  (n): học phí | 27.  scholarship  (n): học bổng | 28.  faculty  (n): khoa (trong trường ĐH) | 29.  peer  (n): bạn đồng trang lứa | 30.  capability  (n): năng lực
vastly  (adv): rất lớn | 32.  slightly  (adv): hơi nhẹ | 33.  significantly  (adv): đáng kể | 34.  equivalent  (n/adj): tương đương | 35.  identical  (adj): giống nhau
contrast  (v/n): đối lập | 37.  similarity  (n): sự tương đồng | 38.  teamwork  (n): làm việc nhóm | 39.  independent  (adj): độc lập | 40.  investigate  (v): điều tra, nghiên cứu
monitor  (v): giám sát | 42.  self-assessment  (n): tự đánh giá | 43.  burden  (n): gánh nặng | 44.  predictable  (adj): dễ đoán | 45.  intellectual  (adj): thuộc trí tuệ
cognitive  (adj): thuộc nhận thức | 47.  discipline  (n): kỷ luật, môn học | 48.  literacy  (n): sự biết chữ | 49.  numeracy  (n): kỹ năng toán học cơ bản | 50.  extracurricular  (adj): ngoại khóa
Unit 4: Biodiversity (Thiên nhiên và đa dạng sinh học)
biodiversity  (n): đa dạng sinh học | 2.  habitat  (n): môi trường sống | 3.  estuary  (n): cửa sông | 4.  swamp  (n): đầm lầy | 5.  rainforest  (n): rừng mưa nhiệt đới
intensive farming  (n): thâm canh | 7.  logging  (n): việc khai thác gỗ | 8.  overgrazing  (n): chăn thả quá mức | 9.  oil spill  (n): tràn dầu | 10.  global warming  (n): nóng lên toàn cầu
acid rain  (n): mưa axit | 12.  strip mining  (n): khai thác lộ thiên | 13.  degradation  (n): sự suy thoái | 14.  desertification  (n): sa mạc hóa | 15.  extinction  (n): sự tuyệt chủng
endangered  (adj): có nguy cơ tuyệt chủng | 17.  predator  (n): thú săn mồi | 18.  prey  (n): con mồi | 19.  ecosystem  (n): hệ sinh thái | 20.  exploitation  (n): sự khai thác
deforestation  (n): phá rừng | 22.  crop  (n): mùa màng, cây trồng | 23.  extract  (v): chiết xuất, khai thác | 24.  harvest  (v/n): thu hoạch | 25.  pioneer  (n/v): tiên phong
moisture  (n): độ ẩm | 27.  organic  (adj): hữu cơ | 28.  thrive  (v): phát triển mạnh | 29.  emerge  (v): xuất hiện | 30.  construct  (v): xây dựng
salinity  (n): độ mặn | 32.  consequence  (n): hệ quả | 33.  cultivate  (v): cày cấy, canh tác | 34.  scarce  (adj): khan hiếm | 35.  reserve  (n): khu bảo tồn
settlement  (n): khu dân cư | 37.  perspective  (n): quan điểm | 38.  survival  (n): sự sinh tồn | 39.  atmospheric  (adj): thuộc khí quyển | 40.  emission  (n): khí thải
catastrophe  (n): thảm họa | 42.  footprint  (n): dấu chân (sinh thái) | 43.  sustainable  (adj): bền vững | 44.  renewable  (adj): có thể tái tạo | 45.  conservation  (n): sự bảo tồn
ecological  (adj): thuộc sinh thái | 47.  fertile  (adj): màu mỡ | 48.  barren  (adj): cằn cỗi | 49.  terrestrial  (adj): thuộc trên cạn | 50.  marine  (adj): thuộc dưới biển
Unit 5: Global English (Ngôn ngữ và giao tiếp)
bilingual  (adj): song ngữ | 2.  lingua franca  (n): ngôn ngữ chung | 3.  mother tongue  (n): tiếng mẹ đẻ | 4.  minority  (n): dân tộc thiểu số | 5.  native  (adj): bản xứ
official  (adj): chính thức | 7.  standard  (adj/n): tiêu chuẩn | 8.  dialect  (n): phương ngữ | 9.  colloquialism  (n): từ lóng, lối nói thông tục | 10.  loanword  (n): từ mượn
technical  (adj): thuộc chuyên ngành | 12.  obsolete  (adj): lỗi thời | 13.  fluency  (n): sự lưu loát | 14.  linguistic  (adj): thuộc ngôn ngữ | 15.  translation  (n): bản dịch
integration  (n): sự hội nhập | 17.  interpretation  (n): sự phiên dịch | 18.  variation  (n): sự biến đổi, dạng khác | 19.  assert  (v): khẳng định | 20.  concede  (v): thừa nhận
refute  (v): bác bỏ | 22.  advocate  (v): ủng hộ | 23.  object  (v): phản đối | 24.  mandatory  (adj): bắt buộc | 25.  justify  (v): bào chữa, biện minh
breakdown  (n): sự sụp đổ, gián đoạn | 27.  dominance  (n): sự thống trị | 28.  prominent  (adj): nổi bật | 29.  regional  (adj): thuộc khu vực | 30.  boundary  (n): ranh giới
cultural  (adj): thuộc văn hóa | 32.  barrier  (n): rào cản | 33.  interaction  (n): sự tương tác | 34.  alphabet  (n): bảng chữ cái | 35.  syllable  (n): âm tiết
character  (n): ký tự | 37.  vowel  (n): nguyên âm | 38.  consonant  (n): phụ âm | 39.  pronunciation  (n): phát âm | 40.  spelling  (n): chính tả
outnumber  (v): đông hơn | 42.  phenomenon  (n): hiện tượng | 43.  purity  (n): sự thuần khiết | 44.  impact  (n): tác động | 45.  heritage  (n): di sản
diversity  (n): sự đa dạng | 47.  competent  (adj): có năng lực | 48.  articulate  (adj): diễn đạt rõ ràng | 49.  nuance  (n): sắc thái | 50.  vocabulary  (n): từ vựng
Unit 6: The Internet (Khoa học công nghệ và Internet)
access  (v): truy cập | 2.  download  (v): tải xuống | 3.  networking  (n): kết nối mạng | 4.  browse  (v): lướt (web) | 5.  distinctive  (adj): đặc biệt, khác biệt
significant  (adj): đáng chú ý | 7.  noticeable  (adj): dễ nhận thấy | 8.  underlying  (adj): cơ bản, nền tảng | 9.  widespread  (adj): lan rộng | 10.  correlation  (n): sự tương quan
advance  (n/v): tiến bộ | 12.  tool  (n): công cụ | 13.  enable  (v): cho phép | 14.  accelerate  (v): tăng tốc | 15.  device  (n): thiết bị
advent  (n): sự ra đời | 17.  instant  (adj): tức thì | 18.  virtual  (adj): ảo | 19.  cyber  (adj): thuộc không gian mạng | 20.  telecommunication  (n): viễn thông
infrastructure  (n): cơ sở hạ tầng | 22.  application  (n): ứng dụng | 23.  gadget  (n): đồ công nghệ | 24.  portable  (adj): có thể mang theo | 25.  convenient  (adj): tiện lợi
interact  (v): tương tác | 27.  decline  (v): suy giảm | 28.  constant  (adj): không đổi | 29.  exponential  (adj): theo cấp số nhân | 30.  proportion  (n): tỷ lệ
broadband  (n): băng thông rộng | 32.  censorship  (n): sự kiểm duyệt | 33.  firewall  (n): tường lửa | 34.  inequality  (n): sự bất bình đẳng | 35.  prosperity  (n): sự thịnh vượng
obstacle  (n): trở ngại | 37.  privacy  (n): quyền riêng tư | 38.  isolate  (v): cô lập | 39.  addicted  (adj): nghiện | 40.  transform  (v): thay đổi, biến đổi
commercial  (adj): thương mại | 42.  revolution  (n): cuộc cách mạng | 43.  artificial  (adj): nhân tạo | 44.  automation  (n): sự tự động hóa | 45.  breakthrough  (n): bước đột phá
cutting-edge  (adj): hiện đại, tiên tiến | 47.  outdated  (adj): lỗi thời | 48.  upgrade  (v): nâng cấp | 49.  user-friendly  (adj): thân thiện với người dùng | 50.  malfunction  (n): trục trặc
Unit 7: Consumer spending (Việc làm, tài chính và tiêu dùng)
expenditure  (n): chi phí | 2.  utility  (n): tiện ích (điện, nước...) | 3.  consumer  (n): người tiêu dùng | 4.  disposable  (adj): có thể tùy ý sử dụng | 5.  debt  (n): món nợ
income  (n): thu nhập | 7.  confidence  (n): sự tự tin | 8.  possession  (n): vật sở hữu | 9.  necessity  (n): thứ thiết yếu | 10.  irrational  (adj): phi lý
transaction  (n): giao dịch | 12.  purchase  (v/n): mua sắm | 13.  retail  (n): bán lẻ | 14.  wholesale  (adj/n): bán buôn | 15.  budget  (n): ngân sách
invest  (v): đầu tư | 17.  tax  (n/v): thuế | 18.  commerce  (n): thương mại | 19.  credit  (n): tín dụng | 20.  endorse  (v): xác nhận, quảng cáo cho
brand  (n): thương hiệu | 22.  advertisement  (n): quảng cáo | 23.  display  (v/n): trưng bày | 24.  status  (n): địa vị | 25.  wealth  (n): sự giàu có
temptation  (n): sự cám dỗ | 27.  impulse  (n): sự bốc đồng | 28.  accessory  (n): phụ kiện | 29.  indebtedness  (n): sự mắc nợ | 30.  institution  (n): tổ chức, cơ quan
borrow  (v): vay mượn | 32.  lend  (v): cho vay | 33.  interval  (n): khoảng thời gian | 34.  peak  (v): chạm đỉnh | 35.  constant  (adj): hằng số, không đổi
steady  (adj): ổn định | 37.  sector  (n): khu vực | 38.  proportional  (adj): tỷ lệ thuận | 39.  taxation  (n): hệ thống thuế | 40.  economic  (adj): thuộc kinh tế
profitable  (adj): sinh lời | 42.  affordable  (adj): có thể chi trả được | 43.  luxurious  (adj): xa xỉ | 44.  bargain  (n): món hời | 45.  inflation  (n): lạm phát
recession  (n): suy thoái | 47.  interest rate  (n): lãi suất | 48.  mortgage  (n): thế chấp | 49.  bankrupt  (adj): phá sản | 50.  revenue  (n): doanh thu
Unit 8: Children and parents (Tuổi trẻ và mối quan hệ cha mẹ - con cái)
adult  (n): người lớn | 2.  adolescent  (n): thanh thiếu niên | 3.  infant  (n): trẻ sơ sinh | 4.  pensioner  (n): người nhận lương hưu | 5.  childhood  (n): tuổi thơ
adulthood  (n): tuổi trưởng thành | 7.  infancy  (n): thời kỳ sơ sinh | 8.  entitle  (v): cho quyền | 9.  duty  (n): bổn phận | 10.  oblige  (v): bắt buộc
empower  (v): trao quyền | 12.  authorize  (v): ủy quyền | 13.  permit  (v): cho phép | 14.  accountable  (adj): chịu trách nhiệm | 15.  compel  (v): ép buộc
coerce  (v): ép buộc, cưỡng bức | 17.  interfere  (v): can thiệp | 18.  negotiate  (v): đàm phán, thương lượng | 19.  maturity  (n): sự trưởng thành | 20.  unethical  (adj): phi đạo đức
initiative  (n): thế chủ động | 22.  restriction  (n): sự hạn chế | 23.  exception  (n): ngoại lệ | 24.  safeguard  (v): bảo vệ | 25.  scrutinise  (v): xem xét kỹ lưỡng
legislation  (n): luật pháp | 27.  confidential  (adj): bảo mật | 28.  disseminate  (v): phổ biến, gieo rắc | 29.  discipline  (n): tính kỷ luật | 30.  petty crime  (n): tội phạm vặt
misuse  (n): sự lạm dụng | 32.  reinstate  (v): phục hồi | 33.  supervision  (n): sự giám sát | 34.  guidance  (n): sự hướng dẫn | 35.  milestone  (n): cột mốc
privilege  (n): đặc quyền | 37.  offspring  (n): con cái | 38.  sibling  (n): anh chị em ruột | 39.  nurture  (v): nuôi dưỡng | 40.  pamper  (v): nuông chiều
spoil  (v): làm hư (trẻ) | 42.  foster  (v): thúc đẩy, nhận nuôi | 43.  overprotective  (adj): bảo bọc quá mức | 44.  rebellious  (adj): nổi loạn | 45.  peer pressure  (n): áp lực đồng trang lứa
juvenile  (adj/n): vị thành niên | 47.  reliant  (adj): dựa dẫm | 48.  boundary  (n): ranh giới | 49.  consequence  (n): hậu quả | 50.  curfew  (n): giờ giới nghiêm
Unit 9: An ageing population (Dân cư và sự già hóa dân số)
pension  (n): lương hưu | 2.  longevity  (n): tuổi thọ | 3.  mortality  (n): tỷ lệ tử vong | 4.  fertility  (n): khả năng sinh sản | 5.  retire  (v): nghỉ hưu
median  (adj/n): trung bình, số trung vị | 7.  chronic  (adj): mãn tính | 8.  density  (n): mật độ | 9.  demographic  (adj): thuộc nhân khẩu học | 10.  census  (n): điều tra dân số
life expectancy  (n): tuổi thọ dự kiến | 12.  care-giver  (n): người chăm sóc | 13.  infrastructure  (n): cơ sở hạ tầng | 14.  urbanisation  (n): đô thị hóa | 15.  migration  (n): di cư
inhabitant  (n): cư dân | 17.  overpopulation  (n): bùng nổ dân số | 18.  elderly  (adj/n): người già | 19.  frail  (adj): yếu đuối | 20.  burden  (n): gánh nặng
infectious  (adj): lây nhiễm | 22.  curb  (v): kiềm chế | 23.  rural  (adj): nông thôn | 24.  urban  (adj): thành thị | 25.  distribute  (v): phân phối
forecast  (v): dự báo | 27.  industrialized  (adj): công nghiệp hóa | 28.  proportion  (n): phần tỷ lệ | 29.  guarantee  (v): đảm bảo | 30.  obligation  (n): nghĩa vụ
adequate  (adj): đầy đủ | 32.  institution  (n): viện (dưỡng lão) | 33.  acknowledge  (v): thừa nhận | 34.  stimulate  (v): kích thích | 35.  mandatory  (adj): bắt buộc
inevitable  (adj): không thể tránh khỏi | 37.  shift  (v): chuyển đổi | 38.  welfare  (n): phúc lợi | 39.  dependency  (n): sự phụ thuộc | 40.  self-sufficient  (adj): tự cung tự cấp
descendant  (n): hậu duệ | 42.  ancestor  (n): tổ tiên | 43.  generation gap  (n): khoảng cách thế hệ | 44.  standard of living  (n): mức sống | 45.  over-crowded  (adj): đông đúc
metropolis  (n): siêu đô thị | 47.  dweller  (n): người cư ngụ | 48.  poverty  (n): đói nghèo | 49.  residential  (adj): thuộc khu dân cư | 50.  suburban  (adj): thuộc ngoại ô
Unit 10: Fame (Văn hóa, xã hội hiện đại và sự nổi tiếng)
fame  (n): sự nổi tiếng | 2.  ambition  (n): tham vọng | 3.  achievement  (n): thành tựu | 4.  shortcoming  (n): thiếu sót | 5.  idol  (n): thần tượng
transient  (adj): phù du, nhất thời | 7.  endorse  (v): tán thành, quảng cáo cho | 8.  infamous  (adj): tai tiếng | 9.  notorious  (adj): khét tiếng | 10.  icon  (n): biểu tượng
stardom  (n): ngôi sao, danh tiếng | 12.  aspiration  (n): khát vọng | 13.  flaw  (n): điểm yếu, lỗi | 14.  impression  (n): ấn tượng | 15.  legendary  (adj): huyền thoại
worthless  (adj): vô giá trị | 17.  idolise  (v): thần tượng hóa | 18.  acclaim  (n/v): ca ngợi | 19.  recognition  (n): sự công nhận | 20.  emulate  (v): noi gương
obsess  (v): ám ảnh | 22.  celebrity  (n): người nổi tiếng | 23.  paparazzi  (n): thợ săn ảnh | 24.  gossip  (n): tin đồn | 25.  phenomenon  (n): hiện tượng
prominent  (adj): xuất chúng | 27.  coverage  (n): sự đưa tin | 28.  preference  (n): sự ưa thích | 29.  mismatch  (n): sự không khớp | 30.  role model  (n): hình mẫu
superior  (adj): cấp trên, ưu việt hơn | 32.  envy  (v/n): ghen tị | 33.  fantasy  (n): ảo tưởng | 34.  denigrate  (v): gièm pha | 35.  talent  (n): tài năng
charisma  (n): sức hút | 37.  influential  (adj): có sức ảnh hưởng | 38.  glamorous  (adj): hào nhoáng | 39.  scandal  (n): bê bối | 40.  mainstream  (adj): đại trà
broadcast  (v): phát sóng | 42.  media  (n): truyền thông | 43.  spotlight  (n): tâm điểm chú ý | 44.  tabloid  (n): báo lá cải | 45.  privacy  (n): sự riêng tư
invasion  (n): sự xâm phạm | 47.  public figure  (n): nhân vật công chúng | 48.  well-known  (adj): nổi tiếng | 49.  distinguish  (v): phân biệt | 50.  controversy  (n): sự tranh cãi
Unit 11: The car (Du lịch và phương tiện đi lại)
pedestrian  (n): người đi bộ | 2.  motorway  (n): đường cao tốc | 3.  junction  (n): giao lộ | 4.  surveillance  (n): sự giám sát | 5.  congestion  (n): sự tắc nghẽn
commute  (v): đi lại (đi làm) | 7.  commuter  (n): người đi làm | 8.  network  (n): mạng lưới | 9.  upgrade  (v): nâng cấp | 10.  combust  (v): đốt cháy
propel  (v): đẩy tới | 12.  emission  (n): khí thải | 13.  exhaust  (n): khí thải, ống xả | 14.  maintain  (v): bảo trì | 15.  restriction  (n): sự hạn chế
alternative  (adj/n): thay thế | 17.  correlate  (v): tương quan | 18.  reliable  (adj): đáng tin cậy | 19.  outweight  (v): lớn hơn, giá trị hơn | 20.  conurbation  (n): khu vực đô thị
inhabitant  (n): cư dân | 22.  fatality  (n): tử vong (tai nạn) | 23.  vehicle  (n): phương tiện | 24.  licence  (n): giấy phép | 25.  insurance  (n): bảo hiểm
numerous  (adj): vô số | 27.  respiratory  (adj): thuộc hô hấp | 28.  reluctant  (adj): miễn cưỡng | 29.  conventional  (adj): truyền thống, thông thường | 30.  recharge  (v): sạc lại
public transport  (n): phương tiện công cộng | 32.  destination  (n): điểm đến | 33.  distance  (n): khoảng cách | 34.  intersection  (n): ngã tư | 35.  multi-lane  (adj): nhiều làn đường
passenger  (n): hành khách | 37.  eco-friendly  (adj): thân thiện với môi trường | 38.  subsidy  (n): trợ cấp | 39.  toll  (n): trạm thu phí | 40.  fare  (n): tiền vé
itinerary  (n): lịch trình chuyến đi | 42.  mode of transport  (n): phương thức vận tải | 43.  traffic jam  (n): kẹt xe | 44.  bottleneck  (n): chỗ thắt cổ chai (tắc đường) | 45.  infrastructure  (n): cơ sở hạ tầng
overpass  (n): cầu vượt | 47.  underpass  (n): hầm chui | 48.  mobility  (n): sự dịch chuyển | 49.  autonomous  (adj): tự trị, tự lái | 50.  maneuver  (v): điều khiển, chuyển động
`;

const RAW_LISTENING = `
Unit 1: On the move (Du lịch và Di chuyển) 1-10: passenger (hành khách), receptionist (lễ tân), tour guide (hướng dẫn viên), travel agent (nhân viên du lịch), customer (khách hàng), alternative (lựa chọn thay thế), common (phổ biến), old-fashioned (lỗi thời), reasonable (hợp lý), sufficient (đầy đủ).
11-20: suitable (phù hợp), traditional (truyền thống), unique (độc đáo), conventional (thông thường), frequent (thường xuyên), dated (cũ, lỗi thời), adequate (đầy đủ), appropriate (thích hợp), fair (công bằng), individual (cá nhân).
21-30: outbound (chuyến đi ra nước ngoài), depart (khởi hành), departure (sự khởi hành), arrive (đến nơi), arrival (sự đến), twin room (phòng 2 giường đơn), fare (giá vé), infrequent (hiếm khi), express bus (xe buýt tốc hành), discount (giảm giá).
31-40: cruise (du thuyền), reserve (đặt trước), overlook (nhìn ra), entertainment (giải trí), decorate (trang trí), manage (quản lý), quality (chất lượng), budget (ngân sách), destination (điểm đến), accommodation (chỗ ở).
41-50: facility (cơ sở vật chất), interior (nội thất), break (kỳ nghỉ ngắn), sailing (đi thuyền), recommend (giới thiệu), fix (sửa chữa), collection (bộ sưu tập), serve (phục vụ), book (đặt chỗ), operator (người điều hành).
Unit 2: Being young (Giới trẻ) 1-10: infant (trẻ sơ sinh), toddler (trẻ mới biết đi), adolescent (thanh thiếu niên), teenager (tuổi teen), maturity (sự trưởng thành), youth hostel (nhà trọ thanh niên), youth club (câu lạc bộ thanh niên), leisure (giải trí), distinct (khác biệt), behaviour (hành vi).
11-20: motivate (thúc đẩy), successful (thành công), concentrate (tập trung), instruction (sự hướng dẫn), capable (có khả năng), expressive (có sức biểu cảm), participate (tham gia), emergency (tình trạng khẩn cấp), spare time (thời gian rảnh), revision (sự ôn tập).
21-30: encourage (khuyến khích), professionally (chuyên nghiệp), annual (hàng năm), membership (tư cách thành viên), mind (tâm trí), instructor (người hướng dẫn), assess (đánh giá), tournament (giải đấu), substitute (người thay thế), application (đơn đăng ký).
31-40: attend (tham dự), enrol (ghi danh), obtain (đạt được), approval (sự chấp thuận), assessor (người đánh giá), authority (thẩm quyền), certificate (chứng chỉ), confirm (xác nhận), subscription (sự đăng ký trả phí), post (gửi bưu điện).
41-50: receipt (biên lai), programme (chương trình), evaluate (định giá), session (phiên/buổi), reception (quầy lễ tân), timetable (thời gian biểu), layout (bố cục), express (bày tỏ), objective (mục tiêu), culture (văn hóa).
Unit 3: Climate (Khí hậu và Môi trường) 1-10: blizzard (bão tuyết), drought (hạn hán), flood (lũ lụt), hurricane (bão cuồng phong), lightning (sấm sét), heat wave (đợt nắng nóng), precipitation (lượng mưa), moisture (độ ẩm), humidity (sự ẩm ướt), atmosphere (bầu khí quyển).
11-20: global warming (nóng lên toàn cầu), climate change (biến đổi khí hậu), greenhouse effect (hiệu ứng nhà kính), ozone layer (tầng ozone), tidal wave (sóng thần), cyclone (lốc xoáy), gale (gió mạnh), fog (sương mù đặc), haze (sương khói), mist (sương mù nhẹ).
21-30: drizzle (mưa phùn), initially (ban đầu), eventually (cuối cùng), prior (trước đó), simultaneously (đồng thời), ultimately (rốt cuộc), forecast (dự báo), predict (dự đoán), hazard (mối nguy hiểm), shade (bóng râm).
31-40: dehydrate (mất nước), lethargic (thờ ơ, uể oải), incoherent (không mạch lạc), symptom (triệu chứng), ambulance (xe cứu thương), untreated (không được điều trị), disastrous (thảm khốc), overwhelming (tràn ngập), presentation (bài thuyết trình), assignment (bài tập).
41-50: evacuate (sơ tán), pollutant (chất ô nhiễm), emission (sự phát thải), smelter (lò luyện kim), exhaust (khí thải), deposition (sự lắng đọng), victim (nạn nhân), survive (sống sót), consequence (hậu quả), phenomenon (hiện tượng).
Unit 4: Family structures (Cấu trúc gia đình) 1-10: extended family (gia đình đa thế hệ), step-family (gia đình có bố/mẹ kế), nuclear family (gia đình hạt nhân), one-parent family (gia đình đơn thân), relative (họ hàng), marry (kết hôn), parent (phụ huynh), inheritance (tài sản thừa kế), household (hộ gia đình), engaged (đính hôn).
11-20: adopt (nhận nuôi), cousin (anh em họ), participate (tham gia), struggle (đấu tranh/khó khăn), disapprove (không tán thành), concentrate (tập trung), succeed (thành công), refer (ám chỉ/tham khảo), suffer (chịu đựng), agree (đồng ý).
21-30: aim (mục tiêu), frail (yếu ớt), unmarried (chưa kết hôn), socialise (hòa nhập xã hội), responsibility (trách nhiệm), fiancé (vị hôn phu/hôn thê), single parent (bố/mẹ đơn thân), generation (thế hệ), traditional (truyền thống), consequence (hệ quả).
31-40: variation (sự biến đổi), function (chức năng), affordable (có thể chi trả), structure (cấu trúc), sibling (anh chị em ruột), rely (dựa dẫm), wealth (sự giàu có), myth (chuyện hoang đường), home-schooled (giáo dục tại nhà), generous (hào phóng).
41-50: strict (nghiêm khắc), reside (cư trú), erode (xói mòn/mai một), cohabit (sống thử), liable (có khả năng bị), disadvantage (bất lợi), community (cộng đồng), foster (nuôi dưỡng/thúc đẩy), fragmented (phân mảnh), shortage (sự thiếu hụt).
Unit 5: Starting university (Giáo dục đại học) 1-10: lecturer (giảng viên), tutor (người hướng dẫn), essay (bài tiểu luận), report (báo cáo), presentation (bài thuyết trình), dissertation (luận văn), journal (tạp chí học thuật), brochure (sách giới thiệu), seminar (hội thảo), tutorial (buổi học kèm).
11-20: faculty (khoa), subdivision (phân khoa), practical (thực hành), workshop (xưởng/buổi thảo luận), assess (đánh giá), astronomy (thiên văn học), philosopher (nhà triết học), sociology (xã hội học), statistics (thống kê học), politician (chính trị gia).
21-30: biology (sinh học), economics (kinh tế học), physics (vật lý học), fulfilling (thỏa mãn), supervise (giám sát), effective (hiệu quả), manageable (có thể quản lý), assignment (bài tập), preferred (được ưa thích), mature (trưởng thành).
31-40: visual (thuộc về thị giác), represent (đại diện), entrance (lối vào), register (đăng ký), enroll (ghi danh), administrator (quản trị viên), procedure (thủ tục), union (hiệp hội), campaign (chiến dịch), rights (quyền lợi).
41-50: specialist (chuyên gia), reserve (đặt trước), confirmation (sự xác nhận), advance (nâng cao/tiến bộ), locate (xác định vị trí), limit (giới hạn), module (học phần), scheme (kế hoạch), campus (khuôn viên), requirement (yêu cầu).
Unit 6: Fame (Văn hóa và Xã hội hiện đại) 1-10: actress (nữ diễn viên), director (đạo diễn), musician (nhạc sĩ), politician (chính trị gia), writer (nhà văn), agent (người đại diện), programme (chương trình), script (kịch bản), flexible (linh hoạt), creative (sáng tạo).
11-20: blockbuster (phim bom tấn), press (báo chí), media (truyền thông), character (nhân vật), project (dự án), location (địa điểm), passion (niềm đam mê), unimaginable (không thể tưởng tượng được), post-production (hậu kỳ), preview (xem trước).
21-30: bilingual (song ngữ), irregular (không thường xuyên), unreasonable (vô lý), substitute (thay thế), synonym (từ đồng nghĩa), release (phát hành), replace (thay thế), hero (anh hùng), composer (nhà soạn nhạc), president (tổng thống).
31-40: perform (biểu diễn), differ (khác biệt), premier (buổi ra mắt phim), award (giải thưởng), behaviour (hành vi), burial (lễ an táng), inspire (truyền cảm hứng), mystery (điều bí ẩn), immense (to lớn), double (gấp đôi).
41-50: celebrity (người nổi tiếng), boost (thúc đẩy), tourism (ngành du lịch), awareness (nhận thức), publicity (sự công khai), preservation (sự bảo tồn), nominate (đề cử), remarkable (đáng chú ý), fund (tài trợ/quỹ), profile (hồ sơ).
Unit 7: Alternative energy (Khoa học và Công nghệ) 1-10: boil (đun sôi), freeze (đóng băng), burn (đốt cháy), fuel (nhiên liệu), liquid (chất lỏng), melt (tan chảy), oil (dầu), chemical (hóa chất), gas (khí đốt), metal (kim loại).
11-20: oxygen (oxy), solar (thuộc về mặt trời), cool (làm mát), heat (làm nóng), nuclear (hạt nhân), substance (vật chất), electricity (điện), fission (phân hạch), generate (tạo ra), matter (vật chất).
21-30: combustible (dễ cháy), lubricate (bôi trơn), refrigerator (tủ lạnh), report (báo cáo), warn (cảnh báo), recommend (khuyên), persuade (thuyết phục), announce (thông báo), deny (phủ nhận), confirm (xác nhận).
31-40: accuse (buộc tội), argue (lập luận), claim (tuyên bố), mention (đề cập), intervention (sự can thiệp), insulate (cách nhiệt), alternative (thay thế), cost-effective (tiết kiệm chi phí), long-term (dài hạn), solution (giải pháp).
41-50: contentious (gây tranh cãi), detractor (người chỉ trích), investment (đầu tư), environmentally-friendly (thân thiện với môi trường), sustainable (bền vững), disaster (thảm họa), conclusive (thuyết phục), forecast (dự báo), comparison (sự so sánh), discrepancy (sự khác biệt).
Unit 8: Migration (Người và Nơi chốn) 1-10: census (điều tra dân số), civilian (thường dân), demography (nhân khẩu học), indigenous (bản địa), migration (sự di cư), overpopulation (bùng nổ dân số), heritage (di sản), monarch (quốc vương), ancestor (tổ tiên), chronologically (theo trình tự thời gian).
11-20: colony (thuộc địa), colonialism (chủ nghĩa thực dân), inheritance (sự thừa kế), nomadic (du mục), habitation (sự cư trú), resist (chống lại), restore (phục hồi), amend (sửa đổi), distort (xuyên tạc), manipulate (thao túng).
21-30: boom (sự bùng nổ), deteriorate (xấu đi), diminish (giảm bớt), eradicate (xóa bỏ), shrink (co lại), proportion (tỷ lệ), native (bản xứ), immigrant (người nhập cư), emigrant (người di cư), restriction (sự hạn chế).
31-40: resident (cư dân), register (đăng ký), construction (xây dựng), transportation (vận tải), financial (tài chính), amusement (giải trí), expansion (sự mở rộng), settlement (sự định cư), diversity (sự đa dạng), custom (phong tục).
41-50: dynamic (năng động), origin (nguồn gốc), destination (điểm đến), integration (sự hội nhập), alienation (sự tha hóa), cope (đối phó), ethnic (dân tộc), transition (sự chuyển đổi), refugee (người tị nạn), regulation (quy định).
Unit 9: At the gym (Sức khỏe và Thể hình) 1-10: recommend (gợi ý), fit (cân đối), health (sức khỏe), exercise (tập thể dục), instruct (hướng dẫn), run (quản lý), predominant (chiếm ưu thế), proportional (tỷ lệ thuận), confined (hạn chế), compatible (tương thích).
11-20: optimum (tối ưu), monotonous (đơn điệu), hostile (thù địch), immune (miễn dịch), obesity (béo phì), genetic (thuộc di truyền), predisposition (khuynh hướng), manageable (có thể quản lý), repetitive (lặp đi lặp lại), disposition (tính tình).
21-30: slim (mảnh khảnh), stiffness (sự cứng cơ), incentive (động lực), pinpoint (chỉ ra chính xác), coincide (trùng hợp), prompt (thúc giục), recover (phục hồi), frequency (tần suất), equipment (thiết bị), pedal (bàn đạp).
31-40: grip (tay cầm), screen (màn hình), wheel (bánh xe), spine (cột sống/trục), workout (bài tập), routine (thói quen), condition (tình trạng), membership (tư cách hội viên), induction (buổi làm quen), trainer (huấn luyện viên).
41-50: payment (khoản thanh toán), anti-clockwise (ngược chiều kim đồng hồ), lane (làn đường/bơi), reservation (sự đặt chỗ), circuit (tập theo vòng), facility (cơ sở vật chất), physical (thể chất), active (năng động), endurance (sức bền), vitality (sức sống).
Unit 10: At the office (Việc làm và Tài chính) 1-10: revenue (doanh thu), thrive (phát triển mạnh), commission (tiền hoa hồng), collaborate (hợp tác), franchise (nhượng quyền thương mại), restructure (tái cơ cấu), audit (kiểm toán), subsidiary (công ty con), optimise (tối ưu hóa), facilitate (tạo điều kiện).
11-20: recruit (tuyển dụng), proceed (tiến hành), interact (tương tác), opt (lựa chọn), resolve (giải quyết), incorporate (kết hợp), leadership (sự lãnh đạo), elusive (khó nắm bắt), promotion (sự thăng chức), tackle (giải quyết).
21-30: takeover (tiếp quản), merger (sáp nhập), turnover (doanh số), gross profit (lợi nhuận gộp), net profit (lợi nhuận ròng), copyright (bản quyền), trademark (nhãn hiệu), marketing (tiếp thị), advertising (quảng cáo), bankrupt (phá sản).
31-40: redundant (dư thừa/sa thải), stakeholder (các bên liên quan), entrepreneur (doanh nhân), founder (người sáng lập), employer (nhà tuyển dụng), employee (nhân viên), manager (người quản lý), assistant (trợ lý), contract (hợp đồng), presentation (bài thuyết trình).
41-50: negotiation (sự đàm phán), objective (mục tiêu), communication (giao tiếp), efficiency (hiệu quả), output (sản lượng), strategy (chiến lược), resource (nguồn lực), feedback (phản hồi), streamline (tinh gọn), expansion (sự mở rộng).
Unit 11: Local languages (Ngôn ngữ và Giao tiếp) 1-10: eloquent (hùng biện), epigram (châm ngôn), idiom (thành ngữ), illiterate (mù chữ), jargon (biệt ngữ), metaphor (phép ẩn dụ), monologue (độc thoại), nuance (sắc thái), slang (từ lóng), inarticulate (không có tài ăn nói).
11-20: dialect (phương ngữ), semaphore (ký hiệu cờ), rhetoric (thuật hùng biện), connotation (hàm ý), transcription (bản phiên âm), bilingual (song ngữ), accent (giọng điệu), methodology (phương pháp luận), credible (đáng tin cậy), sceptical (hoài nghi).
21-30: insufficiently (không đủ), cautious (thận trọng), logical (hợp lý), viable (khả thi), flawed (có thiếu sót), rigorously (nghiêm ngặt), authentic (đích thực), erroneous (sai lầm), compelling (thuyết phục), needlessly (không cần thiết).
31-40: succinctly (ngắn gọn/súc tích), deceptive (dễ lừa dối), reliable (đáng tin cậy), auxiliary (trợ động từ), preposition (giới từ), pronoun (đại từ), article (mạo từ), conjunction (liên từ), minority (thiểu số), fluent (lưu loát).
41-50: native (bản ngữ), colloquial (thông tục), pronunciation (phát âm), intonation (ngữ điệu), bilingualism (tình trạng song ngữ), diversity (sự đa dạng), vocabulary (từ vựng), translation (bản dịch), interpret (thông dịch), linguistics (ngôn ngữ học).
`;

const RAW_SPEAKING = `
Unit 1: People & relationships (Con người và các mối quan hệ) ​1-10: ambitious (tham vọng), blunt (thẳng thắn/lỗ mãng), clever (thông minh), creative (sáng tạo), good fun (thú vị/vui vẻ), hard-working (chăm chỉ), impatient (thiếu kiên nhẫn), judgemental (hay phán xét), nosy (tò mò/tọc mạch), open-minded (cởi mở).
​11-20: outgoing (hướng ngoại), over-sensitive (quá nhạy cảm), reliable (đáng tin cậy), self-assured (tự tin), sociable (hòa đồng), stingy (keo kiệt), get on with (có quan hệ tốt với), look up to (kính trọng), keep in touch (giữ liên lạc), fall out with (cãi vã/bất hòa).
​21-30: grow apart (dần xa cách), take after (giống ai đó trong gia đình), grow up (lớn lên), close to (thân thiết với), relative (họ hàng), colleague (đồng nghiệp), respond (phản hồi), upset (làm buồn lòng), spontaneous (tự nhiên/tự phát), interview (phỏng vấn).
​31-40: identity (danh tính), familiar (quen thuộc), memorable (đáng nhớ), friendship (tình bạn), folks (người thân), bloke (chàng trai/gã), mate (bạn bè), beau (người yêu), kinsfolk (họ hàng), in-laws (gia đình thông gia).
​41-50: other half (nửa kia), sibling (anh chị em ruột), acquaintance (người quen), connotation (hàm ý), skinny (gầy gò), slim (mảnh khảnh), compliment (lời khen ngợi), insult (lời xúc phạm), strictly (một cách nghiêm ngặt), confirm (xác nhận).
​Unit 2: A healthy body (Sức khỏe và thể chất) ​1-10: keep fit (giữ dáng), keep in shape (giữ cơ thể khỏe mạnh), jog (chạy bộ), work out (tập thể dục), active (năng động), tedious (tẻ nhạt), entertaining (giải trí), exhilarating (hào hứng), exhausting (kiệt sức), fanatical (cuồng nhiệt).
​11-20: contact sports (thể thao va chạm), water sports (thể thao dưới nước), extreme sports (thể thao mạo hiểm), team sports (thể thao individual sports (thể thao cá nhân), tie (hòa điểm), stadium (sân vận động), pitch (sân cỏ), supporter (người hâm mộ), opponent (đối thủ).
​21-30: umpire (trọng tài), tournament (giải đấu), balanced diet (chế độ ăn cân bằng), junk food (đồ ăn vặt), malnourished (suy dinh dưỡng), metabolism (quá trình trao đổi chất), carbohydrates (tinh bột), vitamins (vitamin), calories (calo), crash diet (ăn kiêng cấp tốc).
​31-40: put on weight (tăng cân), lose weight (giảm cân), obese (béo phì), underweight (thiếu cân), sedentary (ít vận động), ingest (tiêu thụ/ăn vào), immune (miễn dịch), incentive (động lực), breathtaking (ngoạn mục), incredible (không thể tin được).
​41-50: amazing (tuyệt vời), convert (chuyển đổi), predisposition (khuynh hướng), passive smoking (hút thuốc thụ động), public place (nơi công cộng), achievement (thành tựu), controversial (gây tranh cãi), scheme (kế hoạch/chương trình), enthusiasm (sự nhiệt tình), amateur (nghiệp dư).
​Unit 3: Studies & work (Học tập và Công việc) ​1-10: qualification (bằng cấp/trình độ), tuition fees (học phí), lecture (bài giảng), seminar (hội thảo), fail (trượt), retake (thi lại), pass (đỗ), coursework (bài tập khóa học), dream job (công việc mơ ước), job security (sự đảm bảo việc làm).
​11-20: art subject (môn nghệ thuật/xã hội), presentation (bài thuyết trình), office job (công việc văn phòng), earn (kiếm tiền), job satisfaction (sự hài lòng với công việc), own boss (tự làm chủ), redundant (bị sa thải do dư thừa), sacked (bị sa thải), self-employed (tự kinh doanh), responsible (chịu trách nhiệm).
​21-30: overtime (làm thêm giờ), volunteer (tình nguyện), breadwinner (trụ cột gia đình), wage (tiền lương), part-time (bán thời gian), stay-at-home mum (mẹ nội trợ), career-minded (chú trọng sự nghiệp), workaholic (người nghiện công việc), unemployment (sự thất nghiệp), promotion (sự thăng tiến).
​31-40: appraisal (sự đánh giá), lay off (sa thải), stressful (áp lực), deal với (giải quyết/đối phó), inexperienced (thiếu kinh nghiệm), rewarding (đáng giá/bổ ích), prestigious (uy tín), speculate (suy đoán), hazard a guess (đánh liều đoán), unlikely (khó xảy ra).
​41-50: satisfied (hài lòng), straight As (điểm A toàn diện), stand out (nổi bật), deadline (hạn chót), colleague (đồng nghiệp), struggle (chật vật/phấn đấu), equation (phương trình), symbol (ký hiệu), fraction (phân số), evaluate (đánh giá).
​Unit 4: The world around us (Thế giới quanh ta) ​1-10: recycle (tái chế), boycott (tẩy chay), switch (chuyển đổi), reduce (cắt giảm), carbon footprint (dấu chân carbon), organic (hữu cơ), pesticide (thuốc trừ sâu), fertiliser (phân bón), biting (lạnh thấu xương), bitterly cold (lạnh buốt).
​11-20: boiling hot (nóng đổ lửa), heavy rain (mưa to), high humidity (độ ẩm cao), torrential (cuồn cuộn/xối xả), severe (khắc nghiệt), unbearable (không thể chịu nổi), soaked (ướt sũng), dehydrated (mất nước), waterproof (chống nước), drenched (ướt sũng).
​21-30: chattering (đánh bò cạp - răng), layer (lớp áo), frozen (đóng băng), shade (bóng râm), snowdrift (đống tuyết), mild (ôn hòa), sticky (nhớt nháp), environment (môi trường), climate (khí hậu), smog (khói bụi).
​31-40: emission (khí thải), exhaust (khí thải động cơ), conservation (sự bảo tồn), unsustainable (không bền vững), reckless (thiếu suy nghĩ/liều lĩnh), consumption (sự tiêu thụ), repercussion (hậu quả), unprecedented (chưa từng thấy), depletion (sự suy kiệt), offender (người vi phạm).
​41-50: transition (sự chuyển đổi), habitat (môi trường sống), ecosystem (hệ sinh thái), biodiversity (đa dạng sinh học), endangered (bị đe dọa), extinction (tuyệt chủng), renewable (có thể tái tạo), alternative (thay thế), eco-friendly (thân thiện với môi trường), footprint (dấu chân/tác động).
​Unit 5: Communication (Giao tiếp) ​1-10: mother tongue (tiếng mẹ đẻ), bilingual (song ngữ), multilingual (đa ngôn ngữ), fluent (lưu loát), get by (xây xở/đủ dùng), rusty (bị mai một), pick up (học lỏm), global language (ngôn ngữ toàn cầu), minority language (ngôn ngữ thiểu số), foreign language (ngoại ngữ).
​11-20: second language (ngôn ngữ thứ hai), accent (giọng), dialect (phương ngữ), dubbed (được lồng tiếng), loanword (từ mượn), subtitled (có phụ đề), keep in touch (giữ liên lạc), lose touch (mất liên lạc), face-to-face (trực tiếp), integration (sự hội nhập).
​21-30: predominantly (phần lớn), advanced (tiên tiến), available (có sẵn), brand (thương hiệu), recognised (được công nhận), admittedly (phải thừa nhận rằng), arguably (người ta có thể cho rằng), inevitably (chắc chắn xảy ra), undoubtedly (không thể nghi ngờ), predictably (có thể đoán trước).
​31-40: fortunately (may mắn thay), unfortunately (không may), obviously (rõ ràng là), express (bày tỏ), attitude (thái độ), clarify (làm rõ), precise (chính xác), communicate (giao tiếp), network (mạng lưới), literal (nghĩa đen).
​41-50: figurative (nghĩa bóng), metaphor (ẩn dụ), informal (không trang trọng), slang (từ lóng), idiom (thành ngữ), register (sự sử dụng từ ngữ theo ngữ cảnh), vocabulary (từ vựng), grammar (ngữ pháp), context (ngữ cảnh), interpretation (sự diễn dịch).
​Unit 6: Technology (Công nghệ) ​1-10: technophile (người yêu công nghệ), gadget (thiết bị tiện ích), state-of-the-art (hiện đại nhất), shrink (co lại/chùn bước), cutting-edge (tiên tiến), technophobe (người sợ công nghệ), fixated (bị ám ảnh), artificial intelligence (trí tuệ nhân tạo), genetic engineering (công nghệ gen), upgrade (nâng cấp).
​11-20: outdated (lỗi thời), trusty (đáng tin cậy), break down (hỏng hóc), blow up (nổ tung/phóng to), turn up (xuất hiện/tăng âm), turn down (từ chối/giảm âm), set off (khởi hành/kích hoạt), turn over (lật lại/chuyển kênh), cyber bullying (bắt nạt qua mạng), identity theft (đánh cắp danh tính).
​21-30: firewall (tường lửa), antivirus (chống virus), addiction (sự nghiện), log on (đăng nhập), plug in (cắm điện), key in (nhập dữ liệu), indispensable (không thể thiếu), coherence (sự mạch lạc), surgery (phẫu thuật), incision (vết rạch).
​31-40: obsolete (lỗi thời), innovative (có tính đổi mới), appliance (thiết bị gia dụng), revolutionise (cách mạng hóa), virtual reality (thực tế ảo), interact (tương tác), automated (tự động hóa), operate (vận hành), malfunction (sự cố/lỗi), tech-savvy (am hiểu công nghệ).
​41-50: digital (kỹ thuật số), wireless (không dây), bandwidth (băng thông), database (cơ sở dữ liệu), encryption (mã hóa), interface (giao diện), navigate (điều hướng), prototype (nguyên mẫu), simulate (mô phỏng), browse (lướt web).
​Unit 7: Hobbies (Sở thích) ​1-10: keen on (hứng thú với), can't stand (không thể chịu đựng), crazy about (phát cuồng vì), don't mind (không bận tâm), fanatical about (cuồng tín về), take it or leave it (sao cũng được), reading (việc đọc), page-turner (sách hay khó bỏ xuống), set in (lấy bối cảnh), opening chapter (chương mở đầu).
​11-20: character (nhân vật), abstract (trừu tượng), exhibition (buổi triển lãm), hype (sự thổi phồng), original (nguyên bản), representational (tượng hình/chân thực), work of art (tác phẩm nghệ thuật), live performance (biểu diễn trực tiếp), gig (buổi diễn âm nhạc nhỏ), lyric (lời bài hát).
​21-30: tune (giai điệu), chart (bảng xếp hạng), genre (thể loại), predictable (dễ đoán), rave review (đánh giá cực kỳ tốt), rom-com (phim hài lãng mạn), slow-moving (diễn biến chậm), star-studded (có nhiều ngôi sao), fortnight (nửa tháng), pastime (thú tiêu khiển).
​31-40: recreation (giải trí), leisure (thời gian rảnh), amateur (nghiệp dư), collecting (sưu tầm), craft (thủ công), DIY (tự làm), photography (nhiếp ảnh), woodwork (nghề mộc), strategy (chiến lược), engaging (lôi cuốn).
​41-50: demanding (đòi hỏi khắt khe), absorbing (hấp dẫn), unwind (thư giãn), switch off (ngừng suy nghĩ về công việc), let hair down (xõa/thư giãn), socialize (giao lưu), participate (tham gia), passionate (đam mê), routine (thói quen), preference (sự ưa thích).
​Unit 8: Youth (Tuổi trẻ) ​1-10: take back (đưa về quá khứ), vivid (sống động), lasting impression (ấn tượng sâu sắc), fresh (còn mới/nhớ rõ), barely (hiếm khi/hầu như không), vague (mơ hồ), escape (quên mất), tip of tongue (nhớ mang máng/sắp nhớ ra), reminisce (hồi tưởng), rose-tinted (màu hồng/lạc quan).
​11-20: flooding back (ùa về), time flies (thời gian trôi nhanh), latchkey child (trẻ em tự xoay xở khi bố mẹ đi làm), only child (con một), child benefit (trợ cấp trẻ em), child labour (lao động trẻ em), child's play (trò trẻ con/rất dễ), child-friendly (thân thiện với trẻ nhỏ), childhood (tuổi thơ), childish (trẻ con).
​21-30: well brought up (được nuôi dạy tốt), upbringing (sự nuôi nấng), parenting (việc làm cha mẹ), elder (người lớn tuổi hơn), obey (vâng lời), good manners (lễ phép), tell off (la mắng), help around (giúp việc nhà), adolescent (thanh thiếu niên), teenager (tuổi teen).
​31-40: maturity (sự trưởng thành), juvenile (vị thành niên), peer pressure (áp lực đồng trang lứa), rebellious (nổi loạn), independent (độc lập), innocent (ngây thơ), naive (ngây ngô), nostalgic (hoài niệm), recall (gợi nhớ), memorable (đáng nhớ).
​41-50: unforgettable (không thể quên), look back (nhìn lại), retrospect (hồi tưởng lại), sentimental (đa cảm), formative (hình thành tính cách), minor (trẻ vị thành niên), coming of age (sự trưởng thành), strictly (nghiêm khắc), recall (nhớ lại), memory (ký ức).
​Unit 9: Home (Nhà ở và Nơi chốn) ​1-10: urban regeneration (cải tạo đô thị), derelict (bỏ hoang), remote (hẻo lánh), walking distance (khoảng cách có thể đi bộ), hustle and bustle (sự hối hả và nhộn nhịp), idyllic (bình dị/thơ mộng), detached (nhà biệt lập), high-rise (nhà cao tầng), backwater (vùng khỉ ho cò gáy), middle of nowhere (nơi xa xôi hẻo lánh).
​11-20: picturesque (đẹp như tranh vẽ), congested (tắc nghẽn), cosmopolitan (đa văn hóa), destination (điểm đến), spacious (rộng rãi), cramped (chật chội), outskirts (vùng ven), suburbs (ngoại ô), vibrant (sôi động), hive of activity (nơi sầm uất).
​21-30: bustling (nhộn nhịp), bewail (than vãn), poignancy (sự sâu sắc/cảm động), disused (bỏ không), shortage (sự thiếu hụt), scarcity (sự khan hiếm), motherhood (tình mẫu tử), forgetfulness (sự đãng trí), addressee (người nhận), treatment (sự đối xử/điều trị).
​31-40: alcoholism (chứng nghiện rượu), craftsmanship (sự khéo léo/tay nghề), awareness (nhận thức), employee (nhân viên), disappointment (sự thất vọng), heroism (chủ nghĩa anh hùng), leadership (tài lãnh đạo), neighbourhood (khu phố), dwelling (chỗ ở), residence (nơi cư trú).
​41-50: inhabitant (cư dân), tenant (người thuê nhà), landlord (chủ nhà), mortgage (thế chấp), rent (thuê), renovate (nâng cấp/cải tạo), refurbish (tân trang), interior (nội thất), exterior (ngoại thất), architecture (kiến trúc).
​Unit 10: Culture (Văn hóa) ​1-10: celebrate (kỷ niệm), in honour of (để vinh danh), mark (đánh dấu), anniversary (lễ kỷ niệm), independence (sự độc lập), banner (băng rôn), national anthem (quốc ca), street party (tiệc đường phố), fireworks (pháo hoa), small hours (những giờ đầu của buổi sáng).
​11-20: day off (ngày nghỉ), excavation (sự khai quật), remains (di tích/tàn tích), roundhouse (nhà tròn), unearth (khai quật), post-hole (lỗ cắm cọc), artefact (hiện vật), carbon dating (xác định niên đại bằng carbon), primitive (nguyên thủy), sophisticated (tinh vi/phức tạp).
​21-30: elaborate (tỉ mỉ/trau chuốt), ornament (đồ trang trí), construct (xây dựng), heritage (di sản), listing building (tòa nhà được xếp hạng bảo tồn), demolish (phá hủy), site (địa điểm/di chỉ), archaeology (khảo cổ học), historic (mang tính lịch sử), traditional (truyền thống).
​31-40: custom (phong tục), ritual (nghi lễ), ceremony (nghi thức), folklore (văn hóa dân gian), mythology (thần thoại), descendant (hậu duệ), ancestor (tổ tiên), preserve (gìn giữ), conserve (bảo tồn), civilization (nền văn minh).
​41-50: diverse (đa dạng), multicultural (đa văn hóa), integrate (hội nhập), assimilate (đồng hóa), clash (sự xung đột), indigenous (bản địa), legacy (di sản/tài sản thừa kế), landmark (cột mốc), monumental (vĩ đại), society (xã hội).
​Unit 11: On the move (Du lịch và di chuyển) ​1-10: package deal (chuyến du lịch trọn gói), backpacking (du lịch bụi), self-catering (tự phục vụ ăn uống), rough it (sống tạm bợ/thiếu tiện nghi), last-minute (phút chót), sightseeing (ngắm cảnh), sunbathing (tắm nắng), excursion (chuyến tham quan), hiking (đi bộ đường dài), nightlife (cuộc sống về đêm).
​11-20: impact (tác động), unspoilt (hoang sơ), infrastructure (cơ sở hạ tầng), seasonal (theo mùa), erosion (sự xói mòn), trade (thương mại), conserve (bảo tồn), destination (điểm đến), itinerary (lịch trình), passport (hộ chiếu).
​21-30: visa (thị thực), immigration (nhập cư), customs (hải quan), currency (tiền tệ), exchange rate (tỷ giá hối đoái), budget (ngân sách), luxury (xa xỉ), resort (khu nghỉ dưỡng), travel agent (đại lý du lịch), expedition (cuộc thám hiểm).
​31-40: voyage (chuyến đi biển), cruise (du thuyền), commute (đi lại đều đặn), delayed (bị hoãn), cancelled (bị hủy), board (lên tàu/xe), depart (khởi hành), arrive (đến nơi), transfer (chuyển tuyến), stopover (điểm dừng chân).
​41-50: layover (thời gian chờ nối chuyến), domestic (nội địa), international (quốc tế), overseas (hải ngoại), wanderlust (niềm đam mê du lịch), adventurous (thích phiêu lưu), explore (khám phá), spontaneous (ngẫu hứng), remote (hẻo lánh), getaway (chuyến đi trốn/kỳ nghỉ ngắn).
`;

function parseAllVocab() {
  const parsed = {
    writing: {}, listening: {}, speaking: {}, reading: READING_WORDS
  };

  const sanitize = str => (str || "").replace(/[\u200B-\u200D\uFEFF\xA0]/g, ' ').trim();

  // 1. Parse Writing
  const cleanWriting = sanitize(RAW_WRITING);
  const writingUnits = cleanWriting.split(/Unit \d+:/).slice(1);
  writingUnits.forEach((unitStr, idx) => {
    const unitId = idx + 1;
    const words = [];
    unitStr.split(/\||\n/).forEach(item => {
      const match = sanitize(item).match(/([a-zA-Z\s-']+?)\s*\([a-zA-Z/]+\)\s*:\s*(.+)/);
      if (match) {
        let word = match[1].replace(/^\s*\d+\.\s*/, '').trim();
        let vi = match[2].trim();
        if (word && vi) words.push({ word, vi });
      }
    });
    parsed.writing[unitId] = words;
  });

  // 2. Parse Listening & Speaking
  [ { id: 'listening', raw: RAW_LISTENING }, { id: 'speaking', raw: RAW_SPEAKING } ].forEach(({ id, raw }) => {
    const cleanRaw = sanitize(raw);
    const units = cleanRaw.split(/Unit \d+:/).slice(1);
    units.forEach((unitStr, idx) => {
      const unitId = idx + 1;
      const words = [];
      const startIdx = unitStr.search(/\d+-\d+:/);
      if (startIdx > -1) {
        const dataPortion = unitStr.substring(startIdx);
        const regex = /([a-zA-Z\s-']+?)\s*\(([^)]+)\)/g;
        let match;
        while ((match = regex.exec(dataPortion)) !== null) {
          let word = match[1].replace(/^\s*\d+-\d+:\s*/, '').replace(/^,\s*/, '').trim();
          let vi = match[2].trim();
          if (word && vi) words.push({ word, vi });
        }
      }
      parsed[id][unitId] = words;
    });
  });

  return parsed;
}

const ALL_VOCAB = parseAllVocab();
Object.assign(ALL_VOCAB, SCHOOL_VOCAB);

// ══════════════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════════════
function shuffle(arr) { return [...(arr || [])].sort(() => Math.random() - 0.5); }
function pickN(arr, n) { return shuffle(arr).slice(0, n); }

function useTTS() {
  const [speaking, setSpeaking] = useState(false);
  function speak(text) {
    if (!window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "en-GB"; utt.rate = 0.88; utt.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find(v => v.lang.startsWith("en") && v.name.toLowerCase().includes("female"))
      || voices.find(v => v.lang.startsWith("en-GB"))
      || voices.find(v => v.lang.startsWith("en"));
    if (v) utt.voice = v;
    utt.onstart = () => setSpeaking(true);
    utt.onend = () => setSpeaking(false);
    utt.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utt);
  }
  return { speak, speaking };
}

// ══════════════════════════════════════════════════════
// MINI GAMES (Flashcard, Meaning, Spelling, Quiz, Match)
// ══════════════════════════════════════════════════════
const PALETTES = [
  { bg: "linear-gradient(135deg,#e8f4fd 0%,#d6eaf8 100%)", dot: "#378ADD", light: "#B5D4F4" },
  { bg: "linear-gradient(135deg,#e9f7ef 0%,#d5f5e3 100%)", dot: "#1D9E75", light: "#9FE1CB" },
  { bg: "linear-gradient(135deg,#fef9e7 0%,#fef3c7 100%)", dot: "#BA7517", light: "#FAC775" },
  { bg: "linear-gradient(135deg,#fdf2f8 0%,#f8d7ea 100%)", dot: "#993556", light: "#F4C0D1" },
  { bg: "linear-gradient(135deg,#f0edfb 0%,#e0d9f8 100%)", dot: "#534AB7", light: "#CECBF6" },
];

function Flashcard({ words, accentColor }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());
  const [sliding, setSliding] = useState(false);
  const [slideDir, setSlideDir] = useState(null);
  const [deck] = useState(() => shuffle(words));
  const { speak, speaking } = useTTS();
  const card = deck[idx] || {};
  const meaning = card.vi || card.meaning || card.translation || "Chưa có nghĩa tiếng Việt";
  const palette = PALETTES[idx % PALETTES.length] || PALETTES[0];

  useEffect(() => { if (window.speechSynthesis) window.speechSynthesis.getVoices(); }, []);
  useEffect(() => { if (card.word) speak(card.word); }, [idx]);

  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") { e.preventDefault(); speak(card.word); }
      if (e.code === "ArrowRight") navigate("next", false);
      if (e.code === "ArrowLeft") navigate("prev", false);
      if (e.code === "Enter") !sliding && setFlipped(f => !f);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, sliding]);

  function navigate(dir, markKnown) {
    if (sliding) return;
    if (markKnown && card.word) setKnown(s => new Set([...s, card.word]));
    setSliding(true);
    setSlideDir(dir);
    setFlipped(false);
    setTimeout(() => {
      setIdx(i => dir === "next" ? (i + 1) % deck.length : (i - 1 + deck.length) % deck.length);
      setSlideDir(null);
      setTimeout(() => setSliding(false), 30);
    }, 240);
  }

  const progress = Math.round((known.size / (deck.length || 1)) * 100);

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", padding: "0.5rem 0 1.5rem" }}>
      <style>{`
        .fc-scene { perspective: 1000px; width: 100%; }
        .fc-inner {
          position: relative; width: 100%; min-height: 252px;
          transform-style: preserve-3d;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        .fc-inner.is-flipped { transform: rotateY(180deg); }
        .fc-face {
          position: absolute; top: 0; left: 0; right: 0; min-height: 252px;
          backface-visibility: hidden; -webkit-backface-visibility: hidden;
          border-radius: 20px; box-sizing: border-box;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 2.25rem 2rem 1.75rem;
        }
        .fc-front { background: var(--fc-bg); border: 0.5px solid var(--fc-border); }
        .fc-back { background: var(--color-background-primary); border: 0.5px solid var(--color-border-secondary); transform: rotateY(180deg); }
        .fc-face { transition: box-shadow 0.15s; }
        .fc-scene:hover .fc-inner:not(.is-flipped) .fc-front { box-shadow: 0 8px 20px rgba(0,0,0,0.08); }
        .fc-scene:hover .fc-inner.is-flipped .fc-back { box-shadow: 0 8px 20px rgba(0,0,0,0.06); }
        @keyframes slideOutL  { from { opacity:1; transform:translateX(0);   } to { opacity:0; transform:translateX(-36px); } }
        @keyframes slideOutR  { from { opacity:1; transform:translateX(0);   } to { opacity:0; transform:translateX(36px);  } }
        @keyframes slideInL   { from { opacity:0; transform:translateX(-36px);} to { opacity:1; transform:translateX(0);   } }
        @keyframes slideInR   { from { opacity:0; transform:translateX(36px); } to { opacity:1; transform:translateX(0);   } }
        .slide-out-next { animation: slideOutL 0.22s ease forwards; }
        .slide-out-prev { animation: slideOutR 0.22s ease forwards; }
        .slide-in       { animation: slideInR  0.22s ease; }
        .tts-btn { transition: transform 0.15s; }
        .tts-btn:hover { transform: scale(1.1); }
        .action-btn { transition: all 0.15s cubic-bezier(.4,0,.2,1); }
        .action-btn:hover { transform: translateY(-1px); filter: brightness(1.04); }
        .action-btn:active { transform: scale(0.96); }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 13, color: "var(--color-text-secondary)", fontWeight: 500 }}>
          {idx + 1} <span style={{ color: "var(--color-text-tertiary)" }}>/ {deck.length}</span>
        </span>
        <span style={{ fontSize: 12, color: "var(--color-text-success)", background: "var(--color-background-success)", padding: "3px 10px", borderRadius: 20, fontWeight: 500 }}>
          ✓ {known.size} đã thuộc
        </span>
      </div>
      <div style={{ height: 5, background: "var(--color-background-secondary)", borderRadius: 6, marginBottom: 22, overflow: "hidden" }}>
        <div style={{ height: 5, width: `${progress}%`, background: `linear-gradient(90deg, ${accentColor || '#378ADD'}, #378ADD)`, borderRadius: 6, transition: "width 0.5s cubic-bezier(.4,0,.2,1)" }} />
      </div>

      <div className={slideDir === "next" ? "slide-out-next" : slideDir === "prev" ? "slide-out-prev" : !sliding ? "slide-in" : ""} style={{ "--fc-bg": palette.bg, "--fc-border": palette.light }}>
        <div className="fc-scene" onClick={() => !sliding && setFlipped(f => !f)}>
          <div className={`fc-inner${flipped ? " is-flipped" : ""}`}>
            
            {/* FRONT */}
            <div className="fc-face fc-front">
              <div style={{ position: "absolute", top: 16, right: 16 }}>
                <button className="tts-btn" onClick={e => { e.stopPropagation(); speak(card.word); }}
                  style={{ background: speaking ? palette.dot : "rgba(255,255,255,0.75)", border: `1.5px solid ${palette.light}`, borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: speaking ? "#fff" : palette.dot }}>
                  <i className={speaking ? "ti ti-volume-3" : "ti ti-volume"} style={{ fontSize: 16 }} />
                </button>
              </div>
              <div style={{ fontSize: 10, letterSpacing: 2, color: palette.dot, fontWeight: 600, textTransform: "uppercase", marginBottom: 14, opacity: 0.8 }}>English</div>
              <div style={{ fontSize: 34, fontWeight: 600, color: "var(--color-text-primary)", marginBottom: 10, lineHeight: 1.2, textAlign: "center" }}>{card.word}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--color-text-tertiary)", fontSize: 13, marginTop: 6 }}>
                <i className="ti ti-hand-click" style={{ fontSize: 14 }} /> Nhấp để xem nghĩa
              </div>
            </div>

            {/* BACK */}
            <div className="fc-face fc-back">
              <div style={{ position: "absolute", top: 16, right: 16 }}>
                <button className="tts-btn" onClick={e => { e.stopPropagation(); speak(card.word); }}
                  style={{ background: speaking ? "#378ADD" : "var(--color-background-secondary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: speaking ? "#fff" : "var(--color-text-secondary)" }}>
                  <i className={speaking ? "ti ti-volume-3" : "ti ti-volume"} style={{ fontSize: 16 }} />
                </button>
              </div>
              <div style={{ textAlign: "center", width: "100%", padding: "0 10px" }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: palette.dot, lineHeight: 1.4, letterSpacing: 0.2 }}>{meaning}</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 18 }}>
        <button className="action-btn" onClick={() => navigate("prev", false)}
          style={{ width: 40, height: 40, borderRadius: "50%", border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-secondary)", flexShrink: 0 }}>
          <i className="ti ti-chevron-left" style={{ fontSize: 18 }} />
        </button>
        <button className="action-btn" onClick={() => navigate("next", false)}
          style={{ flex: 1, height: 44, border: "0.5px solid var(--color-border-secondary)", borderRadius: 12, background: "var(--color-background-secondary)", cursor: "pointer", color: "var(--color-text-secondary)", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <i className="ti ti-x" style={{ fontSize: 16 }} /> Chưa thuộc
        </button>
        <button className="action-btn" onClick={() => navigate("next", true)}
          style={{ flex: 1, height: 44, border: "none", borderRadius: 12, background: "linear-gradient(135deg,#1D9E75,#0F6E56)", cursor: "pointer", color: "#fff", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <i className="ti ti-check" style={{ fontSize: 16 }} /> Đã thuộc ✓
        </button>
        <button className="action-btn" onClick={() => navigate("next", false)}
          style={{ width: 40, height: 40, borderRadius: "50%", border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-secondary)", flexShrink: 0 }}>
          <i className="ti ti-chevron-right" style={{ fontSize: 18 }} />
        </button>
      </div>
      <div style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "var(--color-text-tertiary)" }}>
        <i className="ti ti-keyboard" style={{ fontSize: 12, marginRight: 4 }} />
        Nhấp để lật · Space phát âm · ← → chuyển thẻ
      </div>
    </div>
  );
}

function FillMeaning({ words }) {
  const [deck] = useState(() => shuffle(words));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ c:0, t:0 });
  const ref = useRef(null);
  const card = deck[idx] || {};

  function check() {
    if (!card.vi) return;
    const ans = input.trim().toLowerCase();
    const parts = card.vi.toLowerCase().split(/[,;/]/).map(p => p.trim());
    const ok = parts.some(p => p === ans || (ans.length >= 3 && p.includes(ans)));
    setResult(ok ? "ok" : "no");
    setScore(s => ({ c: s.c + (ok?1:0), t: s.t + 1 }));
  }
  
  function next() { 
    setResult(null); setInput(""); 
    setIdx(i => (i+1) % deck.length); 
    setTimeout(() => ref.current?.focus(), 50); 
  }

  return (
    <div style={{ maxWidth:520, margin:"0 auto", paddingBottom:"1.5rem" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14, fontSize:13, color:"var(--color-text-secondary)" }}>
        <span>{idx+1} / {deck.length}</span><span>✓ {score.c} / {score.t}</span>
      </div>
      <div style={{ background:"var(--color-background-secondary)", borderRadius:16, padding:"1.5rem", marginBottom:14, textAlign:"center" }}>
        <div style={{ fontSize:24, fontWeight:600 }}>{card.word}</div>
      </div>
      <label style={{ fontSize:13, color:"var(--color-text-secondary)", display:"block", marginBottom:6 }}>Nghĩa tiếng Việt:</label>
      <input ref={ref} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if (e.key === "Enter") result ? next() : check(); }} disabled={!!result}
        placeholder="Nhập nghĩa tiếng Việt..."
        style={{ width:"100%", boxSizing:"border-box", padding:"12px 14px", borderRadius:10, border:`1px solid ${result==="ok"?"var(--color-border-success)":result==="no"?"var(--color-border-danger)":"var(--color-border-secondary)"}`, background:"var(--color-background-primary)", color:"var(--color-text-primary)", fontSize:15, marginBottom:10 }} />
      {result && (
        <div style={{ padding:"12px 14px", borderRadius:10, background:result==="ok"?"var(--color-background-success)":"var(--color-background-danger)", color:result==="ok"?"var(--color-text-success)":"var(--color-text-danger)", fontSize:14, marginBottom:10 }}>
          {result==="ok" ? "✓ Chính xác tuyệt đối!" : `✗ Đáp án: ${card.vi}`}
        </div>
      )}
      <button onClick={result?next:check} style={{ width:"100%", padding:"12px", border:"none", borderRadius:10, background:result?"#2563EB":"var(--color-background-secondary)", cursor:"pointer", fontWeight:600, fontSize:15, color:result?"#fff":"var(--color-text-primary)", transition:"0.2s" }}>
        {result?"Từ tiếp theo →":"Kiểm tra"}
      </button>
    </div>
  );
}

function Spelling({ words }) {
  const [deck] = useState(() => shuffle(words));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ c:0, t:0 });
  const [hint, setHint] = useState(false);
  const ref = useRef(null);
  const card = deck[idx] || {};
  const hintText = (card.word || "").split("").map((c,i)=>i===0||i===(card.word||"").length-1?c:"_").join(" ");

  function check() {
    if (!card.word) return;
    const ok = input.trim().toLowerCase() === card.word.toLowerCase();
    setResult(ok?"ok":"no");
    setScore(s => ({ c:s.c+(ok?1:0), t:s.t+1 }));
  }
  
  function next() { 
    setResult(null); setInput(""); setHint(false); 
    setIdx(i=>(i+1)%deck.length); 
    setTimeout(()=>ref.current?.focus(),50); 
  }

  return (
    <div style={{ maxWidth:520, margin:"0 auto", paddingBottom:"1.5rem" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:14, fontSize:13, color:"var(--color-text-secondary)" }}>
        <span>{idx+1} / {deck.length}</span><span>✓ {score.c} / {score.t}</span>
      </div>
      <div style={{ background:"var(--color-background-secondary)", borderRadius:16, padding:"1.5rem", marginBottom:14, textAlign:"center" }}>
        <div style={{ fontSize:13, color:"var(--color-text-secondary)", marginBottom:6 }}>Viết đúng chính tả từ này:</div>
        <div style={{ fontSize:20, fontWeight:600, color:"var(--color-text-primary)" }}>🇻🇳 {card.vi}</div>
        {hint && <div style={{ marginTop:12, fontSize:18, letterSpacing:4, color:"var(--color-text-secondary)", fontFamily:"monospace" }}>{hintText}</div>}
      </div>
      <input ref={ref} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if (e.key === "Enter") result ? next() : check(); }} disabled={!!result}
        placeholder="Nhập từ tiếng Anh..."
        style={{ width:"100%", boxSizing:"border-box", padding:"12px 14px", borderRadius:10, border:`1px solid ${result==="ok"?"var(--color-border-success)":result==="no"?"var(--color-border-danger)":"var(--color-border-secondary)"}`, background:"var(--color-background-primary)", color:"var(--color-text-primary)", fontSize:15, marginBottom:10 }} />
      {result && (
        <div style={{ padding:"12px 14px", borderRadius:10, background:result==="ok"?"var(--color-background-success)":"var(--color-background-danger)", color:result==="ok"?"var(--color-text-success)":"var(--color-text-danger)", fontSize:14, marginBottom:10 }}>
          {result==="ok"?"✓ Xuất sắc!":`✗ Đáp án: ${card.word}`}
        </div>
      )}
      <div style={{ display:"flex", gap:8 }}>
        {!result && <button onClick={()=>setHint(h=>!h)} style={{ flex:1, padding:"12px", border:"0.5px solid var(--color-border-secondary)", borderRadius:10, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", fontWeight:500 }}>
          <i className="ti ti-eye" /> Gợi ý
        </button>}
        <button onClick={result?next:check} style={{ flex:2, padding:"12px", border:"none", borderRadius:10, background:result?"#2563EB":"var(--color-background-primary)", border:!result?"0.5px solid var(--color-border-secondary)":"none", cursor:"pointer", fontWeight:600, fontSize:15, color:result?"#fff":"var(--color-text-primary)" }}>
          {result?"Từ tiếp theo →":"Kiểm tra"}
        </button>
      </div>
    </div>
  );
}

function Quiz({ words }) {
  const LABELS = ["A", "B", "C", "D"];
  const makeQ = useCallback(() => {
    return shuffle(words).map(card => {
      const wrong = shuffle(words.filter(w => w.word !== card.word)).slice(0, 3).map(w => w.vi || "Khác");
      return { card, choices: shuffle([card.vi || "Nghĩa", ...wrong]) };
    });
  }, [words]);

  const [questions] = useState(makeQ);
  const [idx, setIdx]       = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore]   = useState(0);
  const [done, setDone]     = useState(false);
  const [qKey, setQKey]     = useState(0);
  const { card, choices }   = questions[idx] || { card: {}, choices: [] };

  function pick(choice) {
    if (chosen) return;
    setChosen(choice);
    if (choice === card.vi) setScore(s => s + 1);
  }

  function next() {
    if (idx + 1 >= questions.length) { setDone(true); return; }
    setChosen(null);
    setQKey(k => k + 1);
    setIdx(i => i + 1);
  }

  if (done) {
    const pct = Math.round(score / questions.length * 100);
    return (
      <div style={{ textAlign: "center", padding: "2.5rem 1rem", maxWidth: 520, margin: "0 auto" }}>
        <style>{`@keyframes popIn{from{opacity:0;transform:scale(.5) rotate(-8deg)}to{opacity:1;transform:scale(1) rotate(0)}}`}</style>
        <div style={{ fontSize: 60, marginBottom: 16, display: "inline-block", animation: "popIn .5s cubic-bezier(.34,1.56,.64,1)" }}>
          {pct >= 80 ? "🎉" : pct >= 60 ? "👍" : "📚"}
        </div>
        <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>
          {pct >= 80 ? "Xuất sắc!" : pct >= 60 ? "Khá tốt!" : "Cần ôn thêm!"}
        </div>
        <div style={{ fontSize: 48, fontWeight: 700, color: pct >= 70 ? "#10B981" : "#F59E0B", margin: "16px 0 4px" }}>
          {score}<span style={{ fontSize: 24, fontWeight: 400, color: "var(--color-text-secondary)" }}>/{questions.length}</span>
        </div>
        <div style={{ fontSize: 15, color: "var(--color-text-secondary)", marginBottom: 28 }}>Tỷ lệ đúng: {pct}%</div>
        <div style={{ height: 8, background: "var(--color-background-secondary)", borderRadius: 8, overflow: "hidden" }}>
          <div style={{ height: 8, width: `${pct}%`, borderRadius: 8, background: pct >= 70 ? "linear-gradient(90deg,#10B981,#34D399)" : "linear-gradient(90deg,#F59E0B,#FBBF24)", transition: "width 1s ease" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "1rem 0" }}>
      <style>{`
        @keyframes qIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shakeWrong { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-6px)} 40%,80%{transform:translateX(6px)} }
        @keyframes popCorrect { 0%{transform:scale(1)} 40%{transform:scale(1.04)} 100%{transform:scale(1)} }
        .quiz-btn {
          position: relative; overflow: hidden; display: flex; align-items: center; gap: 13px;
          width: 100%; padding: 13px 16px; border-radius: 13px; text-align: left; font-size: 14px; line-height: 1.45;
          cursor: pointer; transition: all 0.17s ease;
        }
        .quiz-btn:not(.locked):hover { transform: translateX(3px); }
        .quiz-btn.correct-anim { animation: popCorrect 0.35s ease; }
        .quiz-btn.wrong-anim   { animation: shakeWrong 0.38s ease; }
        .quiz-badge {
          min-width: 30px; height: 30px; border-radius: 9px; display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 700; flex-shrink: 0; transition: all 0.17s;
        }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, color: "var(--color-text-secondary)" }}>
        <span style={{ fontWeight: 500 }}>Câu {idx + 1} / {questions.length}</span>
        <span>✓ {score} đúng</span>
      </div>
      <div style={{ height: 6, background: "var(--color-background-secondary)", borderRadius: 6, marginBottom: 22, overflow: "hidden" }}>
        <div style={{ height: 6, width: `${idx / questions.length * 100}%`, background: "linear-gradient(90deg,#3B82F6,#6366F1)", borderRadius: 6, transition: "width 0.35s ease" }} />
      </div>

      <div key={qKey} style={{ background: "var(--color-background-secondary)", borderRadius: 18, padding: "1.5rem 1.5rem 1.25rem", textAlign: "center", marginBottom: 20, animation: "qIn .28s ease" }}>
        <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", letterSpacing: 1.5, fontWeight: 600, textTransform: "uppercase", marginBottom: 10 }}>Chọn nghĩa đúng</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: "var(--color-text-primary)", lineHeight: 1.2 }}>{card.word}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {choices.map((ch, i) => {
          const isCorrect = ch === card.vi;
          const isChosen  = ch === chosen;
          let bg = "var(--color-background-primary)";
          let bd = "1.5px solid var(--color-border-secondary)";
          let badgeBg = "var(--color-background-secondary)";
          let badgeColor = "var(--color-text-secondary)";
          let textColor = "var(--color-text-primary)";
          let extraClass = "quiz-btn";

          if (chosen) {
            extraClass += " locked";
            if (isCorrect) {
              bg = "#DCFCE7"; bd = "1.5px solid #16A34A";
              badgeBg = "#16A34A"; badgeColor = "#fff"; textColor = "#14532D";
              if (isChosen) extraClass += " correct-anim";
            } else if (isChosen) {
              bg = "#FEE2E2"; bd = "1.5px solid #DC2626";
              badgeBg = "#DC2626"; badgeColor = "#fff"; textColor = "#7F1D1D";
              extraClass += " wrong-anim";
            } else {
              bg = "var(--color-background-secondary)"; textColor = "var(--color-text-tertiary)";
            }
          }

          return (
            <button key={i} className={extraClass} onClick={() => pick(ch)} style={{ background: bg, border: bd, color: textColor }}>
              <span className="quiz-badge" style={{ background: badgeBg, color: badgeColor }}>
                {chosen && isCorrect ? "✓" : chosen && isChosen && !isCorrect ? "✗" : (LABELS[i]||"")}
              </span>
              <span style={{ flex: 1 }}>{ch}</span>
            </button>
          );
        })}
      </div>

      {chosen && (
        <button onClick={next} style={{ width: "100%", marginTop: 16, padding: "13px", border: "none", borderRadius: 12, background: chosen === card.vi ? "#16A34A" : "#2563EB", cursor: "pointer", fontWeight: 600, fontSize: 14, color: "#fff", transition: "all 0.15s" }}>
          {idx + 1 >= questions.length ? "🎯 Xem kết quả" : "Câu tiếp →"}
        </button>
      )}
    </div>
  );
}

function Match({ words }) {
  const N = Math.min(8, words.length);
  const [deck]       = useState(() => pickN(words, N));
  const [selected,   setSelected]   = useState(null);
  const [matched,    setMatched]     = useState(new Set());
  const [errors,     setErrors]      = useState(0);
  const [wrongFlash, setWrongFlash]  = useState(null); 
  const [done,       setDone]        = useState(false);
  const [rightItems] = useState(() => shuffle(deck.map(w => ({ id: w.word, text: w.vi || "Nghĩa", side: "right" }))));
  const leftItems = deck.map(w => ({ id: w.word, text: w.word, side: "left" }));

  function pick(item) {
    if (matched.has(item.id) || wrongFlash) return;

    if (!selected) { setSelected(item); return; }
    if (selected.side === item.side) { setSelected(item); return; } 

    if (selected.id === item.id) {
      setMatched(prev => {
        const ns = new Set([...prev, item.id]);
        if (ns.size === N) setTimeout(() => setDone(true), 420);
        return ns;
      });
      setSelected(null);
    } else {
      setErrors(e => e + 1);
      const leftId  = selected.side === "left"  ? selected.id : item.id;
      const rightId = selected.side === "right" ? selected.id : item.id;
      setWrongFlash({ leftId, rightId });
      setTimeout(() => { setWrongFlash(null); setSelected(null); }, 650);
    }
  }

  if (done) return (
    <div style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
      <style>{`@keyframes celebrate{0%{transform:scale(0) rotate(-15deg)}60%{transform:scale(1.25) rotate(4deg)}100%{transform:scale(1) rotate(0)}}`}</style>
      <div style={{ fontSize: 54, marginBottom: 14, display: "inline-block", animation: "celebrate .5s cubic-bezier(.34,1.56,.64,1)" }}>🎊</div>
      <div style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>Hoàn thành!</div>
      <div style={{ fontSize: 15, color: "var(--color-text-secondary)" }}>
        {errors === 0 ? "🌟 Không sai lần nào — hoàn hảo!" : `Số lần nhầm: ${errors}`}
      </div>
    </div>
  );

  function itemStyle(item) {
    const isM = matched.has(item.id);
    const isSel = selected?.id === item.id && selected?.side === item.side;
    const isWrong = wrongFlash && ((item.side === "left" && wrongFlash.leftId === item.id) || (item.side === "right" && wrongFlash.rightId === item.id));

    if (isM) return { base: { background: "#DCFCE7", border: "1.5px solid #16A34A", color: "#14532D", cursor: "default", opacity: 0.82 }, badge: { background: "#16A34A", color: "#fff" } };
    if (isWrong) return { base: { background: "#FEE2E2", border: "1.5px solid #DC2626", color: "#7F1D1D", cursor: "pointer", animation: "matchShake .4s ease" }, badge: { background: "#DC2626", color: "#fff" } };
    if (isSel) return { base: { background: "#EFF6FF", border: "2px solid #3B82F6", color: "#1D4ED8", cursor: "pointer", boxShadow: "0 0 0 3px #BFDBFE" }, badge: { background: "#3B82F6", color: "#fff" } };
    return { base: { background: "var(--color-background-primary)", border: "1.5px solid var(--color-border-secondary)", color: "var(--color-text-primary)", cursor: "pointer" }, badge: { background: "var(--color-background-secondary)", color: "var(--color-text-tertiary)" } };
  }

  return (
    <div style={{ padding: "0.5rem 0 1.5rem" }}>
      <style>{`
        @keyframes matchShake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 75%{transform:translateX(5px)} }
        @keyframes matchPop   { 0%{transform:scale(1)} 45%{transform:scale(1.05)} 100%{transform:scale(1)} }
        .match-btn { width: 100%; border-radius: 12px; padding: 11px 10px 11px 8px; display: flex; align-items: center; gap: 8px; font-size: 13px; line-height: 1.35; text-align: left; transition: all 0.16s cubic-bezier(.4,0,.2,1); }
        .match-btn:not([disabled]):hover { transform: translateY(-1px); box-shadow: 0 4px 14px rgba(0,0,0,0.08); }
        .match-btn.matched-pop { animation: matchPop .3s ease; }
        .match-dot { min-width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}><i className="ti ti-arrows-shuffle" style={{ marginRight: 5 }} /> Chọn từ → chọn nghĩa</div>
        {errors > 0 && <span style={{ fontSize: 12, color: "#DC2626", background: "#FEE2E2", padding: "2px 9px", borderRadius: 10, fontWeight: 500 }}>✗ {errors} lỗi</span>}
      </div>

      <div style={{ height: 5, background: "var(--color-background-secondary)", borderRadius: 5, marginBottom: 4, overflow: "hidden" }}>
        <div style={{ height: 5, width: `${(matched.size / (N || 1)) * 100}%`, background: "linear-gradient(90deg,#10B981,#34D399)", borderRadius: 5, transition: "width .4s ease" }} />
      </div>
      <div style={{ textAlign: "right", fontSize: 12, color: "var(--color-text-tertiary)", marginBottom: 14 }}>{matched.size} / {N} ghép đúng</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: 1.2, textTransform: "uppercase", textAlign: "center", marginBottom: 3 }}>Từ tiếng Anh</div>
          {leftItems.map((item, i) => {
            const s = itemStyle(item);
            const isM = matched.has(item.id);
            return (
              <button key={`left-${item.id}-${i}`} className={`match-btn${isM ? " matched-pop" : ""}`} disabled={isM} onClick={() => pick(item)} style={{ ...s.base }}>
                <span className="match-dot" style={{ ...s.badge }}>{isM ? "✓" : i + 1}</span><span style={{ fontWeight: 600 }}>{item.text}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--color-text-tertiary)", letterSpacing: 1.2, textTransform: "uppercase", textAlign: "center", marginBottom: 3 }}>Nghĩa tiếng Việt</div>
          {rightItems.map((item, i) => {
            const s = itemStyle(item);
            const isM = matched.has(item.id);
            return (
              <button key={`right-${item.id}-${i}`} className={`match-btn${isM ? " matched-pop" : ""}`} disabled={isM} onClick={() => pick(item)} style={{ ...s.base }}>
                <span className="match-dot" style={{ ...s.badge }}>{isM ? "✓" : "→"}</span><span>{item.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// SCREENS
// ══════════════════════════════════════════════════════
function UnitScreen({ skill, unit, onBack }) {
  const [mode, setMode] = useState("flashcard");
  const [key, setKey] = useState(0);
  const words = ALL_VOCAB[skill?.id]?.[unit?.id] || [];

  function changeMode(m) { setMode(m); setKey(k=>k+1); }

  if (!skill || !unit) return null;

  return (
    <div style={{ padding:"1rem 1rem 1.5rem", maxWidth:680, margin:"0 auto" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18, paddingBottom:14, borderBottom:"0.5px solid var(--color-border-tertiary)" }}>
        <button onClick={onBack} style={{ padding:"6px 11px", border:"0.5px solid var(--color-border-secondary)", borderRadius:9, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", display:"flex", alignItems:"center", gap:4 }}>
          <i className="ti ti-arrow-left" style={{ fontSize:13 }} /> Units
        </button>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:11, color:skill.color, fontWeight:600, letterSpacing:.5, marginBottom:2 }}>
            {skill.emoji} {skill.label} · UNIT {unit.id} · {unit.topic}
          </div>
          <div style={{ fontSize:16, fontWeight:500, color:"var(--color-text-primary)" }}>{unit.title}</div>
        </div>
        {words.length > 0 && <div style={{ fontSize:11, color:skill.color, background:`${skill.color}18`, padding:"3px 10px", borderRadius:12, fontWeight:500, flexShrink:0 }}>{words.length} từ</div>}
      </div>

      <div style={{ display:"flex", gap:7, marginBottom:22, overflowX:"auto", paddingBottom:4 }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => changeMode(m.id)}
            style={{ padding:"7px 13px", border:`0.5px solid ${mode===m.id?skill.color:"var(--color-border-secondary)"}`, borderRadius:9, background:mode===m.id?`${skill.color}15`:"transparent", cursor:"pointer", fontSize:13, color:mode===m.id?skill.color:"var(--color-text-secondary)", fontWeight:mode===m.id?500:400, whiteSpace:"nowrap", flexShrink:0, transition:"all .15s" }}>
            <i className={`ti ${m.icon}`} style={{ marginRight:5, fontSize:12 }} />{m.label}
          </button>
        ))}
      </div>

      {words.length > 0 ? (
        <div key={key}>
          {mode==="flashcard" && <Flashcard words={words} accentColor={skill.color} />}
          {mode==="meaning"   && <FillMeaning words={words} />}
          {mode==="spelling"  && <Spelling words={words} />}
          {mode==="quiz"      && <Quiz words={words} />}
          {mode==="match"     && <Match words={words} />}
        </div>
      ) : (
        <div style={{ textAlign:"center", padding:"3rem 1rem", background:"var(--color-background-secondary)", borderRadius:14 }}>
          <div style={{ fontSize:15, color:"var(--color-text-secondary)", marginBottom:6 }}>Chưa có dữ liệu từ vựng cho Unit này.</div>
        </div>
      )}
    </div>
  );
}

function UnitListScreen({ skill, onSelectUnit, onBack }) {
  const dotColors = ["#3B82F6","#10B981","#F59E0B","#8B5CF6","#EC4899","#0EA5E9","#14B8A6","#6366F1","#F97316","#84CC16","#A855F7","#EF4444"];
  const bgColors  = ["#EFF6FF","#ECFDF5","#FFFBEB","#F5F3FF","#FDF2F8","#E0F7FA","#E6FFFA","#EEF2FF","#FFF7ED","#F7FEE7","#FAF5FF","#FFF1F2"];

  if (!skill) return null;
  const isSchoolProgram = skill.id?.startsWith("student_");

  return (
    <div style={{ padding:"1.5rem 1rem 2rem", maxWidth:680, margin:"0 auto" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:22, paddingBottom:16, borderBottom:"0.5px solid var(--color-border-tertiary)" }}>
        <button onClick={onBack} style={{ padding:"6px 11px", border:"0.5px solid var(--color-border-secondary)", borderRadius:9, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", display:"flex", alignItems:"center", gap:4 }}>
          <i className="ti ti-arrow-left" style={{ fontSize:13 }} /> {isSchoolProgram ? "Chương trình" : "Kỹ năng"}
        </button>
        <div>
          <div style={{ fontSize:20, fontWeight:500, color:"var(--color-text-primary)" }}>{skill.emoji} {skill.label}</div>
          <div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{skill.desc} {"\u00b7"} {skill.units.length} units</div>
        </div>
      </div>

      <div style={{ fontSize:12, color:"var(--color-text-tertiary)", letterSpacing:1, fontWeight:600, textTransform:"uppercase", marginBottom:14 }}>Chọn unit để học</div>

      {skill.units.length === 0 ? (
        <div style={{ textAlign:"center", padding:"2.5rem 1.5rem", border:"0.5px dashed var(--color-border-secondary)", borderRadius:16, background:"var(--color-background-secondary)" }}>
          <div style={{ fontSize:36, marginBottom:10 }}>{skill.emoji}</div>
          <div style={{ fontSize:18, fontWeight:600, color:"var(--color-text-primary)", marginBottom:6 }}>{skill.label}</div>
          <div style={{ fontSize:13, color:"var(--color-text-secondary)", lineHeight:1.5 }}>
            Dữ liệu từ vựng cho mục này đang chờ bổ sung. Bạn có thể quay lại chọn Cơ bản hoặc Lớp 6-9 để học ngay.
          </div>
        </div>
      ) : (
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(145px,1fr))", gap:10 }}>
        {skill.units.map((u, i) => {
          return (
            <button key={u.id} onClick={() => onSelectUnit(u)}
              style={{ padding:"18px 14px", minHeight:86, border:`0.5px solid ${dotColors[i%12]}33`, borderRadius:16, background:bgColors[i%12], cursor:"pointer", textAlign:"left", transition:"transform .14s, box-shadow .14s", display:"flex", alignItems:"center" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,.08)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
              <div style={{ fontSize:16, fontWeight:700, color:"var(--color-text-primary)", lineHeight:1.32 }}>
                Unit {u.id} {u.title}
              </div>
            </button>
          );
        })}
      </div>
      )}

      <div style={{ marginTop:22, padding:"12px 16px", background:`${skill.color}10`, border:`0.5px solid ${skill.color}30`, borderRadius:12, fontSize:13, color:"var(--color-text-secondary)", lineHeight:1.6 }}>
        <span style={{ fontWeight:500, color:skill.color }}>✨ Offline Mode: </span>
        {isSchoolProgram
          ? "Từ vựng học sinh đã được tích hợp sẵn trong ứng dụng. Các unit có dữ liệu có thể học ngay bằng đủ 5 phương pháp."
          : "Từ vựng cho cả 4 kỹ năng đã được tích hợp sẵn đầy đủ vào ứng dụng, giúp bạn học mượt mà 100% không cần tải thêm dữ liệu."}
      </div>
    </div>
  );
}




function HomeScreen({ onSelectCategory }) {
  return (
    <div style={{ padding:"1.5rem 1rem 2.5rem", maxWidth:680, margin:"0 auto" }}>
      <style>{`\n        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}\n        .path-card{transition:transform .16s,box-shadow .16s;animation:fadeUp .4s ease both}\n        .path-card:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(0,0,0,.1)}\n      `}</style>
      <div style={{ marginBottom:28, paddingBottom:22, borderBottom:"0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:12 }}>
          <div style={{ width:48, height:48, borderRadius:14, background:"linear-gradient(135deg,#2563EB,#10B981)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{"\ud83d\udcda"}</div>
          <div><div style={{ fontSize:22, fontWeight:600, color:"var(--color-text-primary)", lineHeight:1.2 }}>Vocabulary Learning</div><div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{"Ch\u1ecdn l\u1ed9 tr\u00ecnh t\u1eeb v\u1ef1ng ph\u00f9 h\u1ee3p"}</div></div>
        </div>
        <div style={{ display:"flex", gap:20, marginTop:14, flexWrap:"wrap" }}>
          {[["5","L\u1ed9 tr\u00ecnh"],["5","\u0110\u00e3 c\u00f3 d\u1eef li\u1ec7u"],["5","Ph\u01b0\u01a1ng ph\u00e1p h\u1ecdc"]].map(([n,l]) => (<div key={l}><div style={{ fontSize:18, fontWeight:600, color:"var(--color-text-primary)" }}>{n}</div><div style={{ fontSize:11, color:"var(--color-text-tertiary)" }}>{l}</div></div>))}
        </div>
      </div>
      <div style={{ fontSize:12, color:"var(--color-text-tertiary)", letterSpacing:1, fontWeight:600, textTransform:"uppercase", marginBottom:14 }}>{"Ch\u1ecdn m\u1ee5c h\u1ecdc"}</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(185px,1fr))", gap:12 }}>
        {APP_CATEGORIES.map((cat, i) => (<button key={cat.id} className="path-card" onClick={() => onSelectCategory(cat)} style={{ padding:"18px 16px", border:`0.5px solid ${cat.border}`, borderRadius:18, background:cat.bg, cursor:"pointer", textAlign:"left", animationDelay:`${i*.07}s` }}><div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:10, marginBottom:10 }}><span style={{ fontSize:30 }}>{cat.emoji}</span><span style={{ fontSize:10, color:cat.color, background:`${cat.color}18`, padding:"3px 8px", borderRadius:10, fontWeight:600 }}>{cat.status === "ready" ? "S\u1eb5n s\u00e0ng" : "S\u1eafp c\u00f3"}</span></div><div style={{ fontSize:19, fontWeight:600, color:cat.color, marginBottom:5 }}>{cat.label}</div><div style={{ fontSize:12, color:"var(--color-text-secondary)", lineHeight:1.45 }}>{cat.desc}</div></button>))}
      </div>
    </div>
  );
}

function PlaceholderScreen({ category, onBack }) {
  return (<div style={{ padding:"1.5rem 1rem 2rem", maxWidth:680, margin:"0 auto" }}><button onClick={onBack} style={{ padding:"6px 11px", border:"0.5px solid var(--color-border-secondary)", borderRadius:9, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", display:"flex", alignItems:"center", gap:4, marginBottom:22 }}><i className="ti ti-arrow-left" style={{ fontSize:13 }} /> {"M\u1ee5c h\u1ecdc"}</button><div style={{ textAlign:"center", padding:"3rem 1rem", background:category.bg, border:`0.5px solid ${category.border}`, borderRadius:16 }}><div style={{ fontSize:42, marginBottom:12 }}>{category.emoji}</div><div style={{ fontSize:22, fontWeight:600, color:category.color, marginBottom:8 }}>{category.label}</div><div style={{ fontSize:14, color:"var(--color-text-secondary)" }}>{"M\u1ee5c n\u00e0y \u0111ang ch\u1edd b\u1ed5 sung d\u1eef li\u1ec7u t\u1eeb v\u1ef1ng."}</div></div></div>);
}

function SchoolProgramScreen({ onSelectProgram, onBack }) {
  return (
    <div style={{ padding:"1.5rem 1rem 2rem", maxWidth:680, margin:"0 auto" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:22, paddingBottom:16, borderBottom:"0.5px solid var(--color-border-tertiary)" }}><button onClick={onBack} style={{ padding:"6px 11px", border:"0.5px solid var(--color-border-secondary)", borderRadius:9, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", display:"flex", alignItems:"center", gap:4 }}><i className="ti ti-arrow-left" style={{ fontSize:13 }} /> {"M\u1ee5c h\u1ecdc"}</button><div><div style={{ fontSize:20, fontWeight:500, color:"var(--color-text-primary)" }}>{"\ud83c\udf92 H\u1ecdc sinh"}</div><div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{"Ch\u1ecdn kh\u1ed1i l\u1edbp ho\u1eb7c n\u1ec1n t\u1ea3ng c\u01a1 b\u1ea3n"}</div></div></div>
      <div style={{ fontSize:12, color:"var(--color-text-tertiary)", letterSpacing:1, fontWeight:600, textTransform:"uppercase", marginBottom:14 }}>{"Ch\u1ecdn ch\u01b0\u01a1ng tr\u00ecnh"}</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(145px,1fr))", gap:10 }}>
        {SCHOOL_PROGRAMS.map((program, i) => { const wordCount = Object.values(ALL_VOCAB[program.id] || {}).reduce((total, arr) => total + arr.length, 0); return (<button key={program.id} onClick={() => onSelectProgram(program)} style={{ padding:"14px 12px", border:`0.5px solid ${program.border}`, borderRadius:16, background:program.bg, cursor:"pointer", textAlign:"left", transition:"transform .14s, box-shadow .14s" }} onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,.08)"}} onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}><div style={{ fontSize:24, marginBottom:8 }}>{program.emoji}</div><div style={{ fontSize:17, fontWeight:600, color:program.color, marginBottom:4 }}>{program.label}</div><div style={{ fontSize:11, color:"var(--color-text-secondary)", lineHeight:1.4, minHeight:30 }}>{program.desc}</div><div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:10 }}><span style={{ fontSize:11, color:program.color, background:`${program.color}18`, padding:"2px 7px", borderRadius:10 }}>{program.units.length} unit</span><span style={{ fontSize:11, color:program.color, background:`${program.color}18`, padding:"2px 7px", borderRadius:10 }}>{wordCount} {"t\u1eeb"}</span></div></button>); })}
      </div>
    </div>
  );
}

function IeltsSkillScreen({ onSelectSkill, onBack }) {
  return (
    <div style={{ padding:"1.5rem 1rem 2.5rem", maxWidth:680, margin:"0 auto" }}>
      <button onClick={onBack} style={{ padding:"6px 11px", border:"0.5px solid var(--color-border-secondary)", borderRadius:9, background:"var(--color-background-secondary)", cursor:"pointer", fontSize:13, color:"var(--color-text-secondary)", display:"flex", alignItems:"center", gap:4, marginBottom:16 }}><i className="ti ti-arrow-left" style={{ fontSize:13 }} /> {"M\u1ee5c h\u1ecdc"}</button>
      <style>{`
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .skill-card{transition:transform .16s,box-shadow .16s;animation:fadeUp .4s ease both}
        .skill-card:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(0,0,0,.1)}
      `}</style>

      <div style={{ marginBottom:28, paddingBottom:22, borderBottom:"0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:12 }}>
          <div style={{ width:48, height:48, borderRadius:14, background:"linear-gradient(135deg,#3B82F6,#8B5CF6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>🎓</div>
          <div>
            <div style={{ fontSize:22, fontWeight:600, color:"var(--color-text-primary)", lineHeight:1.2 }}>IELTS Vocabulary</div>
            <div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>Collins 4-Skills Series</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:20, marginTop:14 }}>
          {[["4","Kỹ năng"],["44","Units"],["2,400+","Từ vựng"],["5","Phương pháp"]].map(([n,l]) => (
            <div key={l}>
              <div style={{ fontSize:18, fontWeight:600, color:"var(--color-text-primary)" }}>{n}</div>
              <div style={{ fontSize:11, color:"var(--color-text-tertiary)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize:12, color:"var(--color-text-tertiary)", letterSpacing:1, fontWeight:600, textTransform:"uppercase", marginBottom:14 }}>Chọn kỹ năng</div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {SKILLS.map((sk, i) => (
          <button key={sk.id} className="skill-card" onClick={() => onSelectSkill(sk)}
            style={{ padding:"20px 16px", border:`0.5px solid ${sk.border}`, borderRadius:18, background:sk.bg, cursor:"pointer", textAlign:"left", animationDelay:`${i*.07}s` }}>
            <div style={{ fontSize:32, marginBottom:10 }}>{sk.emoji}</div>
            <div style={{ fontSize:20, fontWeight:600, color:sk.color, marginBottom:4 }}>{sk.label}</div>
            <div style={{ fontSize:12, color:"var(--color-text-secondary)", marginBottom:10, lineHeight:1.4 }}>{sk.desc}</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              <span style={{ fontSize:11, color:sk.color, background:`${sk.color}18`, padding:"3px 9px", borderRadius:10, fontWeight:500 }}>11 units</span>
              <span style={{ fontSize:11, color:sk.color, background:`${sk.color}18`, padding:"3px 9px", borderRadius:10, fontWeight:500 }}>~50 từ/unit</span>
            </div>
          </button>
        ))}
      </div>

      <div style={{ marginTop:24, background:"var(--color-background-secondary)", borderRadius:14, padding:"14px 16px" }}>
        <div style={{ fontSize:13, fontWeight:500, color:"var(--color-text-primary)", marginBottom:10 }}>📚 5 phương pháp học hiệu quả</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
          {[
            ["🃏","Flashcard","Nhận biết từ"],
            ["✍️","Điền nghĩa","Ghi nhớ nghĩa TV"],
            ["⌨️","Chính tả","Luyện viết đúng"],
            ["☑️","Trắc nghiệm","Kiểm tra hiểu biết"],
            ["🔗","Ghép cặp","Kết nối từ & nghĩa"]
          ].map(([e,name,desc])=>(
            <div key={name} style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 8px", background:"var(--color-background-primary)", borderRadius:9 }}>
              <span style={{ fontSize:16 }}>{e}</span>
              <div><div style={{ fontSize:12, fontWeight:500, color:"var(--color-text-primary)" }}>{name}</div><div style={{ fontSize:11, color:"var(--color-text-secondary)" }}>{desc}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════
export default function App() {
  const [category, setCategory] = useState(null);
  const [skill, setSkill] = useState(null);
  const [unit, setUnit] = useState(null);

  function backToHome() {
    setCategory(null);
    setSkill(null);
    setUnit(null);
  }

  function chooseCategory(cat) {
    setCategory(cat);
    setSkill(null);
    setUnit(null);
  }

  function chooseSkill(nextSkill) {
    setSkill(nextSkill);
    setUnit(null);
  }

  if (!category) return <HomeScreen onSelectCategory={chooseCategory} />;

  if (category.id === "ielts") {
    if (!skill) return <IeltsSkillScreen onSelectSkill={chooseSkill} onBack={backToHome} />;
    if (!unit) return <UnitListScreen skill={skill} onSelectUnit={setUnit} onBack={() => setSkill(null)} />;
    return <UnitScreen skill={skill} unit={unit} onBack={() => setUnit(null)} />;
  }

  if (category.id === "student") {
    if (!skill) return <SchoolProgramScreen onSelectProgram={chooseSkill} onBack={backToHome} />;
    if (!unit) return <UnitListScreen skill={skill} onSelectUnit={setUnit} onBack={() => setSkill(null)} />;
    return <UnitScreen skill={skill} unit={unit} onBack={() => setUnit(null)} />;
  }

  return <PlaceholderScreen category={category} onBack={backToHome} />;
}

