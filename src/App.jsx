import { useState, useEffect } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

const TEAM = [
  {id:"kamal",   name:"Kamal Khatri",     role:"Script Writer",            avatar:"KK"},
  {id:"pratima", name:"Pratima Shrestha", role:"Content Head & Presenter", avatar:"PS"},
  {id:"kritika", name:"Kritika Baniya",   role:"Content Support",          avatar:"KB"},
  {id:"hasila",  name:"Hasila Lama",      role:"Posting & Analytics",      avatar:"HL"},
  {id:"sabidya", name:"Sabidya Kafle",    role:"Jr. Graphic Designer",     avatar:"SK"},
  {id:"pravash", name:"Pravash Shrestha", role:"Sr. Graphic Designer",     avatar:"PrS"},
  {id:"youraj",  name:"Youraj Sarraf",    role:"Video Editor & Camera",    avatar:"YS"},
  {id:"adhik",   name:"Adhik Shrestha",   role:"Video Editor",             avatar:"AS"},
];

const CATS  = ["Pant Diapers","Tape Diapers","Feeding Series","Baby Cosmetics","Baby Accessories"];
const CSHORT= ["Pant D.","Tape D.","Feeding","Cosmetics","Accessories"];
const CCOLS = ["#3b82f6","#8b5cf6","#10b981","#f59e0b","#ef4444"];

// ── SAMPLE POSTS FOR ALL MONTHS Aug–Dec 2026 ─────────────────────────────────
const EXTRA_POSTS = [
  // AUGUST 2026
  {id:"A001",date:"2026-08-01",cat:"Pant Diapers",type:"Video",format:"Educational",theme:"Pant Diaper Night Test August",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-01",postingDate:"2026-08-01",status:"Posted",delayReason:"",views:16200,likes:1100,comments:72,shares:280,saves:130,notes:"Strong August opener",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Aug+Night+Test",creativeType:"video"},
  {id:"A002",date:"2026-08-01",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"Summer Skin Care Tips for Babies",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-08-01",postingDate:"2026-08-01",status:"Posted",delayReason:"",views:7400,likes:560,comments:34,shares:110,saves:95,notes:"Summer content",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Summer+Skin+Care",creativeType:"image"},
  {id:"A003",date:"2026-08-03",cat:"Feeding Series",type:"Video",format:"Educational",theme:"Formula Milk Temperature Guide",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-03",postingDate:"2026-08-03",status:"Posted",delayReason:"",views:19800,likes:1380,comments:98,shares:390,saves:240,notes:"High saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Milk+Temperature",creativeType:"video"},
  {id:"A004",date:"2026-08-05",cat:"Tape Diapers",type:"Graphic",format:"Brand Trust",theme:"Aiwibi Tape Diaper Quality Assurance",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-08-05",postingDate:"2026-08-06",status:"Posted",delayReason:"Design revision",views:5100,likes:380,comments:22,shares:75,saves:55,notes:"1 revision",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Quality+Assurance",creativeType:"image"},
  {id:"A005",date:"2026-08-07",cat:"Baby Accessories",type:"Video",format:"Educational",theme:"How to Use Baby Wipes Correctly",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-07",postingDate:"2026-08-07",status:"Posted",delayReason:"",views:11500,likes:820,comments:55,shares:175,saves:145,notes:"Good saves",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Baby+Wipes+Guide",creativeType:"video"},
  {id:"A006",date:"2026-08-10",cat:"Pant Diapers",type:"Graphic",format:"Offer/Sales",theme:"August Special Offer Pant Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-08-10",postingDate:"2026-08-10",status:"Posted",delayReason:"",views:9200,likes:690,comments:42,shares:195,saves:80,notes:"Promo performing",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Aug+Special+Offer",creativeType:"image"},
  {id:"A007",date:"2026-08-12",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Newborn Feeding Mistakes to Avoid",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-08-12",postingDate:"2026-08-12",status:"Posted",delayReason:"",views:12300,likes:920,comments:78,shares:290,saves:210,notes:"High shares",creativeImage:"https://placehold.co/300x200/10b981/white?text=Feeding+Mistakes",creativeType:"image"},
  {id:"A008",date:"2026-08-15",cat:"Baby Cosmetics",type:"Video",format:"Testimonial",theme:"Mom Shares Baby Lotion Experience",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-15",postingDate:"2026-08-15",status:"Posted",delayReason:"",views:14600,likes:1040,comments:68,shares:245,saves:180,notes:"Trust content",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Mom+Testimonial",creativeType:"video"},
  {id:"A009",date:"2026-08-18",cat:"Tape Diapers",type:"Video",format:"Educational",theme:"Newborn Diaper Change Tutorial",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-18",postingDate:"2026-08-20",status:"Posted",delayReason:"Editing delay",views:17900,likes:1260,comments:89,shares:320,saves:195,notes:"Evergreen content",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Newborn+Diaper+Change",creativeType:"video"},
  {id:"A010",date:"2026-08-22",cat:"Baby Accessories",type:"Graphic",format:"Product Benefit",theme:"5 Must Have Baby Cleaning Products",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-08-22",postingDate:"2026-08-22",status:"Posted",delayReason:"",views:6800,likes:510,comments:31,shares:120,saves:88,notes:"",creativeImage:"https://placehold.co/300x200/ef4444/white?text=5+Must+Have+Products",creativeType:"image"},
  {id:"A011",date:"2026-08-25",cat:"Pant Diapers",type:"Video",format:"Testimonial",theme:"Active Baby Day with Aiwibi Pant Diaper",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-25",postingDate:"2026-08-25",status:"Posted",delayReason:"",views:21000,likes:1480,comments:102,shares:370,saves:200,notes:"Top performer August",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Active+Baby+Day",creativeType:"video"},
  {id:"A012",date:"2026-08-28",cat:"Feeding Series",type:"Video",format:"Educational",theme:"When to Switch from Formula to Solid Food",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-08-28",postingDate:"2026-08-29",status:"Posted",delayReason:"Minor script edit",views:22400,likes:1590,comments:118,shares:445,saves:295,notes:"Very high engagement",creativeImage:"https://placehold.co/300x200/10b981/white?text=Formula+to+Solid",creativeType:"video"},

  // SEPTEMBER 2026
  {id:"S001",date:"2026-09-01",cat:"Baby Cosmetics",type:"Video",format:"Educational",theme:"Baby Skincare Routine for Monsoon Season",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-09-01",postingDate:"2026-09-01",status:"Posted",delayReason:"",views:18500,likes:1290,comments:85,shares:305,saves:185,notes:"Seasonal content",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Monsoon+Skincare",creativeType:"video"},
  {id:"S002",date:"2026-09-03",cat:"Pant Diapers",type:"Graphic",format:"Educational",theme:"How to Tell If Diaper Fits Correctly",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-09-03",postingDate:"2026-09-03",status:"Posted",delayReason:"",views:8900,likes:670,comments:48,shares:155,saves:130,notes:"High saves",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Diaper+Fit+Guide",creativeType:"image"},
  {id:"S003",date:"2026-09-05",cat:"Feeding Series",type:"Video",format:"Testimonial",theme:"Pediatrician Recommends Aiwibi Feeding Guide",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-09-05",postingDate:"2026-09-05",status:"Posted",delayReason:"",views:25600,likes:1810,comments:148,shares:530,saves:320,notes:"Best September post",creativeImage:"https://placehold.co/300x200/10b981/white?text=Pediatrician+Recommends",creativeType:"video"},
  {id:"S004",date:"2026-09-08",cat:"Tape Diapers",type:"Graphic",format:"Offer/Sales",theme:"September Bundle Offer Tape Diaper",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-09-08",postingDate:"2026-09-10",status:"Posted",delayReason:"Designer absent",views:7200,likes:540,comments:35,shares:128,saves:60,notes:"Delayed 2 days",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Sep+Bundle+Offer",creativeType:"image"},
  {id:"S005",date:"2026-09-12",cat:"Baby Accessories",type:"Video",format:"Educational",theme:"Complete Baby Hygiene Routine Guide",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-09-12",postingDate:"2026-09-12",status:"Posted",delayReason:"",views:13400,likes:950,comments:65,shares:225,saves:170,notes:"Evergreen",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Hygiene+Routine",creativeType:"video"},
  {id:"S006",date:"2026-09-15",cat:"Pant Diapers",type:"Video",format:"Product Benefit",theme:"Aiwibi Pant Diaper Leak Proof Challenge",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-09-15",postingDate:"2026-09-15",status:"Posted",delayReason:"",views:23100,likes:1640,comments:122,shares:480,saves:270,notes:"Viral content",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Leak+Proof+Challenge",creativeType:"video"},
  {id:"S007",date:"2026-09-20",cat:"Baby Cosmetics",type:"Graphic",format:"Brand Trust",theme:"Dermatologist Approved Aiwibi Baby Wash",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-09-20",postingDate:"2026-09-20",status:"Posted",delayReason:"",views:9800,likes:740,comments:52,shares:175,saves:110,notes:"Trust building",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Derm+Approved",creativeType:"image"},
  {id:"S008",date:"2026-09-25",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Formula Milk FAQ Top 10 Questions",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-09-25",postingDate:"2026-09-25",status:"Posted",delayReason:"",views:11200,likes:840,comments:72,shares:260,saves:195,notes:"High saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Formula+FAQ",creativeType:"image"},

  // OCTOBER 2026
  {id:"O001",date:"2026-10-01",cat:"Pant Diapers",type:"Video",format:"Educational",theme:"Choosing Diaper Size for Growing Baby",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-10-01",postingDate:"2026-10-01",status:"Posted",delayReason:"",views:19200,likes:1350,comments:91,shares:340,saves:210,notes:"High saves",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Diaper+Size+Guide",creativeType:"video"},
  {id:"O002",date:"2026-10-03",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"Winter Baby Skin Care Preparation",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-10-03",postingDate:"2026-10-03",status:"Posted",delayReason:"",views:8600,likes:645,comments:43,shares:148,saves:112,notes:"Seasonal prep",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Winter+Skin+Prep",creativeType:"image"},
  {id:"O003",date:"2026-10-07",cat:"Feeding Series",type:"Video",format:"Educational",theme:"6 Month Baby Feeding Schedule Complete Guide",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-10-07",postingDate:"2026-10-07",status:"Posted",delayReason:"",views:26800,likes:1900,comments:158,shares:560,saves:340,notes:"Best October performer",creativeImage:"https://placehold.co/300x200/10b981/white?text=6+Month+Feeding",creativeType:"video"},
  {id:"O004",date:"2026-10-10",cat:"Tape Diapers",type:"Video",format:"Testimonial",theme:"New Mom Reviews Tape Diaper for Newborn",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-10-10",postingDate:"2026-10-10",status:"Posted",delayReason:"",views:15800,likes:1120,comments:80,shares:290,saves:165,notes:"Strong trust content",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=New+Mom+Review",creativeType:"video"},
  {id:"O005",date:"2026-10-15",cat:"Baby Accessories",type:"Graphic",format:"Educational",theme:"Dashain Baby Care Tips for Nepali Families",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-10-15",postingDate:"2026-10-15",status:"Posted",delayReason:"",views:14200,likes:1060,comments:88,shares:310,saves:195,notes:"Dashain seasonal",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Dashain+Baby+Tips",creativeType:"image"},
  {id:"O006",date:"2026-10-18",cat:"Pant Diapers",type:"Graphic",format:"Offer/Sales",theme:"Dashain Special Offer Pant Diaper Bundle",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-10-18",postingDate:"2026-10-18",status:"Posted",delayReason:"",views:13500,likes:1010,comments:75,shares:295,saves:140,notes:"Festival promo",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Dashain+Offer",creativeType:"image"},
  {id:"O007",date:"2026-10-22",cat:"Feeding Series",type:"Graphic",format:"Brand Trust",theme:"Aiwibi Trusted by Nepali Pediatricians",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-10-22",postingDate:"2026-10-22",status:"Posted",delayReason:"",views:10400,likes:780,comments:58,shares:200,saves:145,notes:"Authority content",creativeImage:"https://placehold.co/300x200/10b981/white?text=Trusted+by+Doctors",creativeType:"image"},
  {id:"O008",date:"2026-10-28",cat:"Baby Cosmetics",type:"Video",format:"Educational",theme:"Baby Massage Oil Benefits Winter Season",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-10-28",postingDate:"2026-10-29",status:"Posted",delayReason:"Minor edit",views:17400,likes:1230,comments:88,shares:325,saves:215,notes:"High seasonal relevance",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Winter+Massage+Oil",creativeType:"video"},

  // NOVEMBER 2026
  {id:"N001",date:"2026-11-01",cat:"Pant Diapers",type:"Video",format:"Educational",theme:"Winter Diaper Tips for Active Babies",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-11-01",postingDate:"2026-11-01",status:"Posted",delayReason:"",views:17800,likes:1250,comments:86,shares:315,saves:195,notes:"Seasonal content",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Winter+Diaper+Tips",creativeType:"video"},
  {id:"N002",date:"2026-11-03",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Baby Nutrition Guide 6 to 12 Months",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-11-03",postingDate:"2026-11-03",status:"Posted",delayReason:"",views:13600,likes:1020,comments:82,shares:290,saves:225,notes:"High saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Baby+Nutrition+Guide",creativeType:"image"},
  {id:"N003",date:"2026-11-05",cat:"Baby Cosmetics",type:"Video",format:"Testimonial",theme:"Real Mom Winter Baby Skin Care Review",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-11-05",postingDate:"2026-11-05",status:"Posted",delayReason:"",views:20200,likes:1430,comments:108,shares:390,saves:230,notes:"Strong trust",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Winter+Skin+Review",creativeType:"video"},
  {id:"N004",date:"2026-11-08",cat:"Tape Diapers",type:"Graphic",format:"Product Benefit",theme:"Soft Waist Tape Diaper No Marks Guarantee",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-11-08",postingDate:"2026-11-09",status:"Posted",delayReason:"Revision x1",views:7900,likes:595,comments:38,shares:140,saves:88,notes:"1 revision",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=No+Marks+Tape",creativeType:"image"},
  {id:"N005",date:"2026-11-12",cat:"Baby Accessories",type:"Video",format:"Educational",theme:"Baby Winter Care Complete Checklist",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-11-12",postingDate:"2026-11-12",status:"Posted",delayReason:"",views:16100,likes:1140,comments:78,shares:285,saves:210,notes:"High saves checklist",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Winter+Checklist",creativeType:"video"},
  {id:"N006",date:"2026-11-15",cat:"Pant Diapers",type:"Graphic",format:"Offer/Sales",theme:"November Year End Sale Pant Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-11-15",postingDate:"2026-11-15",status:"Posted",delayReason:"",views:11800,likes:885,comments:62,shares:255,saves:115,notes:"Year end promo",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Nov+Year+End+Sale",creativeType:"image"},
  {id:"N007",date:"2026-11-20",cat:"Feeding Series",type:"Video",format:"Educational",theme:"Weaning Baby Off Formula Guide",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-11-20",postingDate:"2026-11-20",status:"Posted",delayReason:"",views:22800,likes:1610,comments:132,shares:480,saves:305,notes:"Very high engagement",creativeImage:"https://placehold.co/300x200/10b981/white?text=Weaning+Guide",creativeType:"video"},
  {id:"N008",date:"2026-11-25",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"5 Signs Baby Skin Needs More Moisture",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-11-25",postingDate:"2026-11-25",status:"Posted",delayReason:"",views:9600,likes:720,comments:54,shares:180,saves:148,notes:"Seasonal relevance",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Dry+Skin+Signs",creativeType:"image"},

  // DECEMBER 2026
  {id:"D001",date:"2026-12-01",cat:"Pant Diapers",type:"Video",format:"Product Benefit",theme:"Year End Aiwibi Pant Diaper Review",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-01",postingDate:"2026-12-01",status:"Posted",delayReason:"",views:20500,likes:1450,comments:105,shares:375,saves:220,notes:"Year end review",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Year+End+Review",creativeType:"video"},
  {id:"D002",date:"2026-12-03",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Year End Baby Feeding Achievements",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-12-03",postingDate:"2026-12-03",status:"Posted",delayReason:"",views:11500,likes:860,comments:68,shares:235,saves:175,notes:"Celebratory content",creativeImage:"https://placehold.co/300x200/10b981/white?text=Feeding+Achievements",creativeType:"image"},
  {id:"D003",date:"2026-12-05",cat:"Baby Cosmetics",type:"Video",format:"Testimonial",theme:"2026 Best Baby Skincare Routine by Moms",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-05",postingDate:"2026-12-05",status:"Posted",delayReason:"",views:24300,likes:1720,comments:138,shares:510,saves:305,notes:"Year end top performer",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=2026+Best+Routine",creativeType:"video"},
  {id:"D004",date:"2026-12-08",cat:"Tape Diapers",type:"Graphic",format:"Offer/Sales",theme:"Christmas New Year Diaper Bundle Deal",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-12-08",postingDate:"2026-12-08",status:"Posted",delayReason:"",views:14800,likes:1110,comments:85,shares:320,saves:165,notes:"Holiday promo",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Holiday+Bundle",creativeType:"image"},
  {id:"D005",date:"2026-12-10",cat:"Baby Accessories",type:"Video",format:"Educational",theme:"Baby Care Gift Guide for New Parents",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-10",postingDate:"2026-12-10",status:"Posted",delayReason:"",views:18700,likes:1320,comments:98,shares:355,saves:240,notes:"Gift season content",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Gift+Guide+Babies",creativeType:"video"},
  {id:"D006",date:"2026-12-15",cat:"Pant Diapers",type:"Graphic",format:"Brand Trust",theme:"Thank You 2026 Aiwibi Nepal Milestones",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-12-15",postingDate:"2026-12-15",status:"Posted",delayReason:"",views:16400,likes:1230,comments:95,shares:380,saves:210,notes:"Milestone celebration",creativeImage:"https://placehold.co/300x200/1e40af/white?text=2026+Milestones",creativeType:"image"},
  {id:"D007",date:"2026-12-18",cat:"Feeding Series",type:"Video",format:"Educational",theme:"Top 5 Baby Feeding Lessons of 2026",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-18",postingDate:"2026-12-18",status:"Posted",delayReason:"",views:27400,likes:1940,comments:162,shares:575,saves:350,notes:"Best December post",creativeImage:"https://placehold.co/300x200/10b981/white?text=Top+5+Lessons+2026",creativeType:"video"},
  {id:"D008",date:"2026-12-22",cat:"Baby Cosmetics",type:"Graphic",format:"Offer/Sales",theme:"New Year Baby Cosmetics Mega Sale",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-12-22",postingDate:"2026-12-22",status:"Posted",delayReason:"",views:13200,likes:990,comments:72,shares:285,saves:145,notes:"New Year promo",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=NY+Mega+Sale",creativeType:"image"},
  {id:"D009",date:"2026-12-25",cat:"Baby Accessories",type:"Graphic",format:"Brand Trust",theme:"Merry Christmas from Aiwibi Nepal",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-12-25",postingDate:"2026-12-25",status:"Posted",delayReason:"",views:19800,likes:1480,comments:118,shares:420,saves:260,notes:"Christmas engagement high",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Merry+Christmas",creativeType:"image"},
  {id:"D010",date:"2026-12-31",cat:"Pant Diapers",type:"Video",format:"Brand Trust",theme:"Happy New Year 2027 from Aiwibi Nepal",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-31",postingDate:"2026-12-31",status:"Posted",delayReason:"",views:31200,likes:2210,comments:195,shares:680,saves:395,notes:"Highest post of 2026",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Happy+New+Year+2027",creativeType:"video"},
];

const ALL_POSTS = [
  {id:"P001",date:"2026-07-01",cat:"Pant Diapers",type:"Video",format:"Product Benefit",theme:"Leak-proof Pant Diaper Demo",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-01",postingDate:"2026-07-01",status:"Posted",delayReason:"",views:18400,likes:1240,comments:87,shares:310,saves:145,notes:"Strong hook",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Leak+Proof+Demo",creativeType:"video"},
  {id:"P002",date:"2026-07-01",cat:"Baby Cosmetics",type:"Graphic",format:"Product Benefit",theme:"Baby Lotion 5 Benefits",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-01",postingDate:"2026-07-01",status:"Posted",delayReason:"",views:4200,likes:310,comments:18,shares:45,saves:60,notes:"Low engagement",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Baby+Lotion",creativeType:"image"},
  {id:"P003",date:"2026-07-01",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Formula Milk Feeding Guide",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-01",postingDate:"2026-07-02",status:"Posted",delayReason:"Approval delay",views:6800,likes:520,comments:34,shares:110,saves:90,notes:"1 day late",creativeImage:"https://placehold.co/300x200/10b981/white?text=Feeding+Guide",creativeType:"image"},
  {id:"P004",date:"2026-07-02",cat:"Tape Diapers",type:"Video",format:"Testimonial",theme:"Mom Testimonial Tape Diaper",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-02",postingDate:"2026-07-03",status:"Posted",delayReason:"Editing delay",views:14200,likes:980,comments:62,shares:195,saves:110,notes:"High trust",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Mom+Testimonial",creativeType:"video"},
  {id:"P005",date:"2026-07-02",cat:"Baby Accessories",type:"Graphic",format:"Brand Trust",theme:"Aiwibi Safety Standards",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-02",postingDate:"2026-07-02",status:"Posted",delayReason:"",views:3100,likes:220,comments:12,shares:30,saves:25,notes:"Low reach",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Safety+Standards",creativeType:"image"},
  {id:"P006",date:"2026-07-04",cat:"Feeding Series",type:"Video",format:"Educational",theme:"How to Use Formula Milk Correctly",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-04",postingDate:"2026-07-05",status:"Posted",delayReason:"Script revision",views:21500,likes:1540,comments:103,shares:420,saves:280,notes:"Best educational video",creativeImage:"https://placehold.co/300x200/10b981/white?text=Formula+Milk",creativeType:"video"},
  {id:"P007",date:"2026-07-07",cat:"Baby Accessories",type:"Video",format:"Product Benefit",theme:"Baby Bottle Sterilizer Demo",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-07",postingDate:"2026-07-08",status:"Posted",delayReason:"Shoot reschedule",views:11200,likes:830,comments:54,shares:170,saves:130,notes:"Good demo",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Sterilizer+Demo",creativeType:"video"},
  {id:"P008",date:"2026-07-10",cat:"Baby Cosmetics",type:"Video",format:"Product Benefit",theme:"Baby Skincare Routine",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-10",postingDate:"2026-07-11",status:"Posted",delayReason:"Editing queue",views:16800,likes:1180,comments:78,shares:290,saves:195,notes:"High saves",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Skincare+Routine",creativeType:"video"},
  {id:"P009",date:"2026-07-12",cat:"Pant Diapers",type:"Video",format:"Testimonial",theme:"Dad Review Pant Diaper Overnight",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-12",postingDate:"2026-07-12",status:"Posted",delayReason:"",views:19600,likes:1390,comments:94,shares:360,saves:170,notes:"Boost candidate",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Dad+Review",creativeType:"video"},
  {id:"P010",date:"2026-07-14",cat:"Feeding Series",type:"Video",format:"Educational",theme:"Signs Baby Not Getting Enough Milk",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-14",postingDate:"2026-07-14",status:"Posted",delayReason:"",views:24100,likes:1720,comments:145,shares:510,saves:310,notes:"Top performer",creativeImage:"https://placehold.co/300x200/10b981/white?text=Baby+Milk+Signs",creativeType:"video"},
  {id:"P011",date:"2026-07-17",cat:"Tape Diapers",type:"Video",format:"Product Benefit",theme:"Tape Diaper Easy Adjustable Fit",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-17",postingDate:"2026-07-17",status:"Posted",delayReason:"",views:13500,likes:960,comments:68,shares:240,saves:145,notes:"Clean shoot",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Adjustable+Fit",creativeType:"video"},
  {id:"P012",date:"2026-07-20",cat:"Pant Diapers",type:"Video",format:"Educational",theme:"How to Change a Pant Diaper",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-20",postingDate:"2026-07-21",status:"Posted",delayReason:"Editing queue",views:17200,likes:1210,comments:88,shares:330,saves:200,notes:"Evergreen",creativeImage:"https://placehold.co/300x200/1e40af/white?text=How+to+Change",creativeType:"video"},
  {id:"P013",date:"2026-07-23",cat:"Baby Accessories",type:"Video",format:"Educational",theme:"How to Clean Baby Bottles",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-23",postingDate:"2026-07-24",status:"Posted",delayReason:"Minor edit fix",views:10800,likes:790,comments:58,shares:200,saves:155,notes:"Good saves",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Clean+Bottles",creativeType:"video"},
  {id:"P014",date:"2026-07-26",cat:"Baby Cosmetics",type:"Video",format:"Testimonial",theme:"Dermatologist Recommends Aiwibi Wash",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-26",postingDate:"2026-07-27",status:"Posted",delayReason:"Shoot day shift",views:20400,likes:1450,comments:110,shares:390,saves:220,notes:"High authority",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Dermatologist",creativeType:"video"},
  {id:"P015",date:"2026-07-29",cat:"Feeding Series",type:"Video",format:"Educational",theme:"Formula Milk Storage Tips",script:"kamal",presenter:"kritika",designer:"",editor:"youraj",camera:"youraj",postedBy:"hasila",plannedDate:"2026-07-29",postingDate:"2026-07-29",status:"Posted",delayReason:"",views:14800,likes:1060,comments:80,shares:295,saves:190,notes:"Strong saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Storage+Tips",creativeType:"video"},
  {id:"P016",date:"2026-07-03",cat:"Pant Diapers",type:"Graphic",format:"Offer/Sales",theme:"Buy 2 Get 1 Pant Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-03",postingDate:"2026-07-03",status:"Posted",delayReason:"",views:9800,likes:710,comments:45,shares:210,saves:80,notes:"Strong shares",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Buy+2+Get+1",creativeType:"image"},
  {id:"P017",date:"2026-07-06",cat:"Tape Diapers",type:"Graphic",format:"Product Benefit",theme:"All Night Dry Tape Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-06",postingDate:"2026-07-06",status:"Posted",delayReason:"",views:7400,likes:560,comments:28,shares:120,saves:95,notes:"Consistent",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=All+Night+Dry",creativeType:"image"},
  {id:"P018",date:"2026-07-09",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Feeding Schedule Newborn 0-6m",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-09",postingDate:"2026-07-09",status:"Posted",delayReason:"",views:8200,likes:640,comments:47,shares:185,saves:160,notes:"High saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Feeding+Schedule",creativeType:"image"},
  {id:"P019",date:"2026-07-13",cat:"Baby Accessories",type:"Graphic",format:"Educational",theme:"Baby Cleaning Essentials Checklist",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-13",postingDate:"2026-07-13",status:"Posted",delayReason:"",views:5800,likes:430,comments:19,shares:88,saves:75,notes:"Saves driven",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Checklist",creativeType:"image"},
  {id:"P020",date:"2026-07-16",cat:"Pant Diapers",type:"Graphic",format:"Educational",theme:"Size Guide Pant Diaper by Weight",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-16",postingDate:"2026-07-16",status:"Posted",delayReason:"",views:7100,likes:540,comments:38,shares:130,saves:120,notes:"High saves",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Size+Guide",creativeType:"image"},
  {id:"P021",date:"2026-07-19",cat:"Feeding Series",type:"Graphic",format:"Offer/Sales",theme:"Formula Milk Introductory Offer",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-19",postingDate:"2026-07-19",status:"Posted",delayReason:"",views:8900,likes:670,comments:52,shares:200,saves:85,notes:"Sales performing well",creativeImage:"https://placehold.co/300x200/10b981/white?text=Intro+Offer",creativeType:"image"},
  {id:"P022",date:"2026-07-22",cat:"Tape Diapers",type:"Graphic",format:"Brand Trust",theme:"Hospital Grade Quality Tape Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-22",postingDate:"2026-07-22",status:"Posted",delayReason:"",views:6600,likes:500,comments:27,shares:115,saves:88,notes:"Trust building",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Hospital+Grade",creativeType:"image"},
  {id:"P023",date:"2026-07-24",cat:"Feeding Series",type:"Graphic",format:"Educational",theme:"Bottle vs Breastfeeding Mom FAQ",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-24",postingDate:"2026-07-24",status:"Posted",delayReason:"",views:9400,likes:720,comments:65,shares:230,saves:180,notes:"High saves",creativeImage:"https://placehold.co/300x200/10b981/white?text=Bottle+vs+Breast",creativeType:"image"},
  {id:"P024",date:"2026-07-27",cat:"Tape Diapers",type:"Graphic",format:"Educational",theme:"Choosing the Right Tape Diaper Size",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-27",postingDate:"2026-07-27",status:"Posted",delayReason:"",views:7300,likes:555,comments:33,shares:125,saves:105,notes:"",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Tape+Size+Guide",creativeType:"image"},
  {id:"P025",date:"2026-07-30",cat:"Pant Diapers",type:"Graphic",format:"Offer/Sales",theme:"End of Month Sale Pant Diaper",script:"",presenter:"",designer:"pravash",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-30",postingDate:"2026-07-30",status:"Posted",delayReason:"",views:11200,likes:840,comments:60,shares:245,saves:95,notes:"Strong promo",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Month+Sale",creativeType:"image"},
  {id:"P026",date:"2026-07-05",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"Ingredient Guide Baby Shampoo",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-05",postingDate:"2026-07-07",status:"Posted",delayReason:"Design revision x2",views:3800,likes:290,comments:15,shares:35,saves:50,notes:"2 revisions",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Ingredient+Guide",creativeType:"image"},
  {id:"P027",date:"2026-07-08",cat:"Pant Diapers",type:"Graphic",format:"Brand Trust",theme:"Dermatologist Tested Badge",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-08",postingDate:"2026-07-08",status:"Posted",delayReason:"",views:5500,likes:410,comments:22,shares:80,saves:65,notes:"Trust content",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Derm+Tested",creativeType:"image"},
  {id:"P028",date:"2026-07-11",cat:"Tape Diapers",type:"Graphic",format:"Offer/Sales",theme:"Bundle Deal Tape Diaper Pack",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-11",postingDate:"2026-07-13",status:"Posted",delayReason:"Design late",views:6100,likes:450,comments:30,shares:95,saves:40,notes:"Delayed 2 days",creativeImage:"https://placehold.co/300x200/8b5cf6/white?text=Bundle+Deal",creativeType:"image"},
  {id:"P029",date:"2026-07-15",cat:"Baby Cosmetics",type:"Graphic",format:"Brand Trust",theme:"No Harmful Chemicals Baby Wash",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-15",postingDate:"2026-07-17",status:"Posted",delayReason:"Revision and late post",views:4400,likes:330,comments:20,shares:55,saves:45,notes:"Posting 2 days late",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=No+Chemicals",creativeType:"image"},
  {id:"P030",date:"2026-07-18",cat:"Baby Accessories",type:"Graphic",format:"Product Benefit",theme:"Aiwibi Wet Wipes Gentle Formula",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-18",postingDate:"2026-07-20",status:"Posted",delayReason:"Designer sick",views:3900,likes:290,comments:14,shares:40,saves:30,notes:"Delayed",creativeImage:"https://placehold.co/300x200/ef4444/white?text=Wet+Wipes",creativeType:"image"},
  {id:"P031",date:"2026-07-21",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"Baby Massage Oil When and How",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-21",postingDate:"2026-07-23",status:"Posted",delayReason:"Revision x1",views:5200,likes:390,comments:24,shares:72,saves:68,notes:"1 revision",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Massage+Oil",creativeType:"image"},
  {id:"P032",date:"2026-07-25",cat:"Pant Diapers",type:"Graphic",format:"Product Benefit",theme:"6 Reasons Moms Choose Aiwibi",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-25",postingDate:"2026-07-26",status:"Posted",delayReason:"Revision x1",views:6900,likes:520,comments:31,shares:105,saves:90,notes:"1 revision",creativeImage:"https://placehold.co/300x200/1e40af/white?text=6+Reasons",creativeType:"image"},
  {id:"P033",date:"2026-07-28",cat:"Baby Accessories",type:"Graphic",format:"Brand Trust",theme:"Trusted by 50000 Nepali Families",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-28",postingDate:"2026-07-30",status:"Posted",delayReason:"Revision and late posting",views:4800,likes:360,comments:22,shares:75,saves:50,notes:"Late 2 days",creativeImage:"https://placehold.co/300x200/ef4444/white?text=50K+Families",creativeType:"image"},
  {id:"P034",date:"2026-07-31",cat:"Baby Cosmetics",type:"Graphic",format:"Educational",theme:"Baby Skincare Myths Busted",script:"",presenter:"",designer:"sabidya",editor:"",camera:"",postedBy:"hasila",plannedDate:"2026-07-31",postingDate:"2026-07-31",status:"Posted",delayReason:"",views:6100,likes:460,comments:35,shares:100,saves:75,notes:"",creativeImage:"https://placehold.co/300x200/f59e0b/white?text=Myths+Busted",creativeType:"image"},
  {id:"D010",date:"2026-12-31",cat:"Pant Diapers",type:"Video",format:"Brand Trust",theme:"Happy New Year 2027 from Aiwibi Nepal",script:"kamal",presenter:"pratima",designer:"",editor:"adhik",camera:"youraj",postedBy:"hasila",plannedDate:"2026-12-31",postingDate:"2026-12-31",status:"Posted",delayReason:"",views:31200,likes:2210,comments:195,shares:680,saves:395,notes:"Highest post of 2026",creativeImage:"https://placehold.co/300x200/1e40af/white?text=Happy+New+Year+2027",creativeType:"video"},
].concat(EXTRA_POSTS.filter(function(p){ return p.id !== "D010"; }));
// Owner notes (manual, editorial judgment — kept static)
const OWNER_NOTES = {
  kamal:"appreciate", pratima:"appreciate", kritika:"appreciate",
  hasila:"train", sabidya:"train", pravash:"appreciate",
  youraj:"appreciate", adhik:"supervise"
};

// Dynamic score computation from real post data
function computeScores(posts) {
  var result = {};
  TEAM.forEach(function(m) {
    var id = m.id;
    var involved = posts.filter(function(p){
      return [p.script,p.presenter,p.designer,p.editor,p.camera,p.postedBy].indexOf(id) >= 0;
    });
    var posted = involved.filter(function(p){ return p.status === "Posted"; });
    var delayed = involved.filter(function(p){ return p.delayReason && p.delayReason.trim(); });
    var total = Math.max(involved.length, 1);

    // Task Score: % of posts completed (posted / involved) scaled 60–100
    var taskPct = posted.length / total;
    var taskScore = Math.round(60 + taskPct * 40);

    // Time Score: penalise delays — each delay -3pts from 100, floor 50
    var timeScore = Math.max(50, Math.round(100 - delayed.length * 3));

    // Quality Score: based on avg ER of posts they were involved in
    var pub = posted.filter(function(p){ return p.views > 0; });
    var avgER = pub.length ? pub.reduce(function(a,p){ return a + getER(p); }, 0) / pub.length : 4;
    var qualityTotal = Math.min(100, Math.round(50 + avgER * 4));

    // Performance Contribution: views contribution relative to team avg
    var myViews = pub.reduce(function(a,p){ return a + p.views; }, 0);
    var allViews = posts.filter(function(p){ return p.status==="Posted" && p.views>0; })
                       .reduce(function(a,p){ return a + p.views; }, 0);
    var teamAvgViews = allViews / 8;
    var perfContrib = teamAvgViews > 0
      ? Math.min(100, Math.round(60 + (myViews / teamAvgViews) * 20))
      : 70;

    // Collaboration: posts where they worked alongside others (multi-role posts)
    var multiRole = involved.filter(function(p){
      var roles = [p.script,p.presenter,p.designer,p.editor,p.camera].filter(Boolean);
      return roles.length >= 2;
    });
    var collab = Math.min(100, Math.round(60 + (multiRole.length / Math.max(total,1)) * 40));

    var overall = Math.round((taskScore*0.25 + timeScore*0.2 + qualityTotal*0.2 + perfContrib*0.2 + collab*0.15));

    result[id] = {
      overall: overall,
      taskScore: taskScore,
      timeScore: timeScore,
      qualityTotal: qualityTotal,
      perfContrib: perfContrib,
      collab: collab,
      ownerNote: OWNER_NOTES[id] || "monitor"
    };
  });
  return result;
}

// SC is now computed dynamically — will be recalculated inside Dashboard using useMemo-style
// We keep a module-level default for components that need it before posts are available
var SC = computeScores(ALL_POSTS);

// pure functions — no arrow functions at module scope
function getER(p) {
  if (p.views <= 0) return 0;
  return +((p.likes + p.comments + p.shares + p.saves) / p.views * 100).toFixed(2);
}
function getAvg(arr) {
  if (!arr.length) return 0;
  return arr.reduce(function(a, b) { return a + b; }, 0) / arr.length;
}
function getAvgER(ps) {
  var f = ps.filter(function(p) { return p.views > 0; });
  if (!f.length) return 0;
  return +getAvg(f.map(function(p) { return getER(p); })).toFixed(2);
}
function getAvgViews(ps, type) {
  var f = ps.filter(function(p) { return p.type === type && p.views > 0; });
  if (!f.length) return 0;
  return getAvg(f.map(function(p) { return p.views; }));
}
function isBoost(p, all) {
  if (!p.views) return false;
  var tv = getAvgViews(all, p.type);
  var ce = getAvgER(all.filter(function(x) { return x.cat === p.cat && x.views > 0; }));
  return p.views >= tv * 1.5 || getER(p) >= ce * 1.25 || p.shares >= 250;
}
function getBadge(s) {
  if (s >= 90) return {l:"Excellent",       bg:"#dcfce7", c:"#166534"};
  if (s >= 80) return {l:"Very Good",       bg:"#dbeafe", c:"#1e40af"};
  if (s >= 70) return {l:"Good",            bg:"#fef9c3", c:"#854d0e"};
  if (s >= 60) return {l:"Needs Improvement",bg:"#fde8d0",c:"#9a3412"};
  return              {l:"Critical",         bg:"#fee2e2", c:"#991b1b"};
}
function getOwnerNote(n) {
  if (n === "appreciate") return {bg:"#dcfce7", c:"#166534", l:"⭐ Appreciate"};
  if (n === "train")      return {bg:"#fef9c3", c:"#854d0e", l:"📚 Train"};
  if (n === "supervise")  return {bg:"#fee2e2", c:"#991b1b", l:"👁 Supervise"};
  return                         {bg:"#f1f5f9", c:"#475569", l:"📋 Monitor"};
}
function getMemberName(id) {
  if (!id) return "—";
  var m = TEAM.find(function(t) { return t.id === id; });
  return m ? m.name.split(" ")[0] : id;
}

// ── SMALL COMPONENTS ─────────────────────────────────────────────────────────

function KpiCard(props) {
  var label = props.label, value = props.value, sub = props.sub, color = props.color || "#3b82f6";
  return (
    <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:"14px 16px"}}>
      <div style={{fontSize:10,color:"#6b7280",textTransform:"uppercase",letterSpacing:"0.04em",marginBottom:4}}>{label}</div>
      <div style={{fontSize:22,fontWeight:700,color:color}}>{value}</div>
      {sub && <div style={{fontSize:10,color:"#9ca3af",marginTop:2}}>{sub}</div>}
    </div>
  );
}

function ScoreBadge(props) {
  var b = getBadge(props.score);
  return <span style={{background:b.bg,color:b.c,fontSize:11,padding:"2px 8px",borderRadius:6,fontWeight:700}}>{b.l}</span>;
}

function Avatar(props) {
  var photo = props.photo, avatar = props.avatar, size = props.size || 38;
  var st = useState(false);
  var err = st[0], setErr = st[1];
  return (
    <div style={{width:size,height:size,borderRadius:"50%",overflow:"hidden",flexShrink:0,background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid #e5e7eb"}}>
      {photo && !err
        ? <img src={photo} onError={function(){setErr(true);}} style={{width:"100%",height:"100%",objectFit:"cover"}} alt="" />
        : <span style={{fontWeight:700,fontSize:size*0.3,color:"#fff"}}>{avatar}</span>}
    </div>
  );
}

function CreativeThumb(props) {
  var post = props.post, onClick = props.onClick;
  var st = useState(false);
  var err = st[0], setErr = st[1];
  var isVid = post.creativeType === "video";
  return (
    <div onClick={onClick} style={{width:64,height:44,borderRadius:6,overflow:"hidden",position:"relative",cursor:"pointer",flexShrink:0,background:"#f1f5f9",border:"1px solid #e5e7eb"}}>
      {post.creativeImage && !err
        ? <img src={post.creativeImage} onError={function(){setErr(true);}} style={{width:"100%",height:"100%",objectFit:"cover"}} alt="" />
        : <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",fontSize:18}}>{isVid ? "🎬" : "🖼"}</div>}
      {isVid && post.creativeImage && !err && (
        <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.3)"}}>
          <span style={{color:"#fff",fontSize:14}}>▶</span>
        </div>
      )}
    </div>
  );
}

// ── MODALS ────────────────────────────────────────────────────────────────────

function ModalWrap(props) {
  return (
    <div onClick={props.onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <div onClick={function(e){e.stopPropagation();}} style={{background:"#fff",borderRadius:16,maxWidth:props.maxW||760,width:"100%",maxHeight:"92vh",overflowY:"auto",boxShadow:"0 25px 60px rgba(0,0,0,0.3)"}}>
        {props.children}
      </div>
    </div>
  );
}

function CreativeModal(props) {
  var post = props.post, allPosts = props.allPosts, onClose = props.onClose;
  var st = useState(false);
  var ie = st[0], setIe = st[1];
  var e2 = getER(post);
  var b2 = isBoost(post, allPosts);
  var ci = CATS.indexOf(post.cat);
  return (
    <ModalWrap onClose={onClose} maxW={580}>
      <div style={{background:"#0f172a",borderRadius:"16px 16px 0 0",position:"relative",minHeight:180}}>
        <button onClick={onClose} style={{position:"absolute",top:12,right:12,zIndex:10,background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:"50%",width:32,height:32,cursor:"pointer",fontSize:16}}>✕</button>
        {post.creativeImage && !ie
          ? <img src={post.creativeImage} onError={function(){setIe(true);}} style={{width:"100%",maxHeight:240,objectFit:"cover",borderRadius:"16px 16px 0 0",display:"block"}} alt="" />
          : <div style={{height:180,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",color:"#64748b"}}><div style={{fontSize:48}}>{post.creativeType==="video"?"🎬":"🖼"}</div><div style={{fontSize:12,marginTop:8}}>No Creative Uploaded</div></div>}
        {post.creativeType==="video" && post.creativeImage && !ie && (
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{width:52,height:52,borderRadius:"50%",background:"rgba(255,255,255,0.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>▶</div>
          </div>
        )}
        <div style={{position:"absolute",bottom:10,left:12,display:"flex",gap:6}}>
          <span style={{background:CCOLS[ci],color:"#fff",padding:"2px 8px",borderRadius:12,fontSize:10,fontWeight:700}}>{post.cat}</span>
          <span style={{background:"rgba(0,0,0,0.5)",color:"#fff",padding:"2px 8px",borderRadius:12,fontSize:10}}>{post.type}</span>
          {b2 && <span style={{background:"#f97316",color:"#fff",padding:"2px 8px",borderRadius:12,fontSize:10,fontWeight:700}}>🚀 Boost</span>}
        </div>
      </div>
      <div style={{padding:"18px 22px"}}>
        <div style={{fontWeight:800,fontSize:16,marginBottom:4}}>{post.theme}</div>
        <div style={{fontSize:12,color:"#64748b",marginBottom:14}}>{post.id} · {post.format} · {post.date}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:14}}>
          {[["👁 Views", post.views>0?post.views.toLocaleString():"—","#8b5cf6"],
            ["❤️ Likes",  post.likes>0?post.likes.toLocaleString():"—","#ec4899"],
            ["💬 Comments",post.comments||"—","#f59e0b"],
            ["🔁 Shares",  post.shares||"—","#14b8a6"],
            ["🔖 Saves",   post.saves||"—","#3b82f6"],
            ["📊 ER",      post.views>0?e2+"%":"—","#10b981"]
          ].map(function(row) {
            return (
              <div key={row[0]} style={{background:"#f8fafc",borderRadius:8,padding:"10px",textAlign:"center"}}>
                <div style={{fontSize:15,fontWeight:700,color:row[2]}}>{row[1]}</div>
                <div style={{fontSize:10,color:"#64748b"}}>{row[0]}</div>
              </div>
            );
          })}
        </div>
        {post.delayReason && <div style={{background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:8,padding:"8px 12px",fontSize:12,color:"#991b1b",marginBottom:10}}>⚠️ {post.delayReason}</div>}
        {post.notes && <div style={{background:"#f0f9ff",borderRadius:8,padding:"8px 12px",fontSize:12,color:"#0c4a6e",marginBottom:10}}>📝 {post.notes}</div>}
        <button onClick={onClose} style={{width:"100%",padding:"10px",background:"#1e293b",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13}}>Close</button>
      </div>
    </ModalWrap>
  );
}

function EmpModal(props) {
  var memberId = props.memberId, posts = props.posts, photos = props.photos, onClose = props.onClose;
  var scMap = props.scMap || SC;
  var m = TEAM.find(function(x){return x.id===memberId;});
  var s = scMap[memberId] || SC[memberId];
  var b = getBadge(s.overall);
  var ns = getOwnerNote(s.ownerNote);
  var photo = photos[memberId] || null;
  var inv = posts.filter(function(p){return [p.script,p.presenter,p.designer,p.editor,p.camera,p.postedBy].indexOf(memberId)>=0;});
  var dlyd = inv.filter(function(p){return p.delayReason && p.delayReason.trim();});
  var rad = [
    {m:"Task",v:s.taskScore},{m:"Time",v:s.timeScore},
    {m:"Quality",v:s.qualityTotal},{m:"Perf",v:s.perfContrib},{m:"Collab",v:s.collab}
  ];
  return (
    <ModalWrap onClose={onClose}>
      <div style={{background:"linear-gradient(135deg,#1e40af,#7c3aed)",borderRadius:"16px 16px 0 0",padding:"24px 24px 18px",color:"#fff",position:"relative"}}>
        <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:"50%",width:30,height:30,cursor:"pointer",fontSize:16}}>✕</button>
        <div style={{display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
          <div style={{width:120,height:120,borderRadius:"50%",border:"3px solid rgba(255,255,255,0.5)",overflow:"hidden",flexShrink:0}}>
            <Avatar photo={photo} avatar={m.avatar} size={120} />
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:22,fontWeight:800}}>{m.name}</div>
            <div style={{fontSize:13,opacity:0.85,marginTop:3}}>{m.role}</div>
            <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"}}>
              <span style={{background:b.bg,color:b.c,padding:"3px 10px",borderRadius:6,fontWeight:700,fontSize:12}}>{b.l}</span>
              <span style={{background:ns.bg,color:ns.c,padding:"3px 10px",borderRadius:6,fontWeight:700,fontSize:12}}>{ns.l}</span>
            </div>
          </div>
          <div style={{background:"rgba(255,255,255,0.15)",borderRadius:12,padding:"12px 20px",textAlign:"center"}}>
            <div style={{fontSize:38,fontWeight:800,lineHeight:1}}>{s.overall}</div>
            <div style={{fontSize:11,opacity:0.8,marginTop:2}}>Score</div>
          </div>
        </div>
      </div>
      <div style={{padding:"18px 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
          <div>
            <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Performance Scores</div>
            {[["Task Completion",s.taskScore,"#3b82f6"],["Timeliness",s.timeScore,"#f59e0b"],["Quality",s.qualityTotal,"#10b981"],["Performance",s.perfContrib,"#8b5cf6"],["Collaboration",s.collab,"#ec4899"]].map(function(row){
              return (
                <div key={row[0]} style={{marginBottom:7}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:2}}>
                    <span>{row[0]}</span><span style={{fontWeight:700,color:row[2]}}>{row[1]}</span>
                  </div>
                  <div style={{background:"#f1f5f9",borderRadius:4,height:6}}>
                    <div style={{background:row[2],width:row[1]+"%",borderRadius:4,height:6}} />
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Performance Radar</div>
            <ResponsiveContainer width="100%" height={165}>
              <RadarChart data={rad} cx="50%" cy="50%" outerRadius={60}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="m" tick={{fontSize:10}} />
                <Radar dataKey="v" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={{background:"#f8fafc",borderRadius:8,padding:12,marginBottom:12,fontSize:12}}>
          <div style={{fontWeight:700,marginBottom:6,color:"#475569"}}>Posts Involved ({inv.length})</div>
          <div style={{maxHeight:130,overflowY:"auto"}}>
            {inv.map(function(p){
              return (
                <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"0.5px solid #f1f5f9",fontSize:11}}>
                  <span style={{color:"#3b82f6",fontWeight:600}}>{p.id}</span>
                  <span style={{flex:1,paddingLeft:8,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</span>
                  <span style={{color:p.status==="Posted"?"#22c55e":"#f59e0b",fontWeight:600,marginLeft:8}}>{p.status}</span>
                  <span style={{color:"#64748b",marginLeft:8}}>{p.views>0?p.views.toLocaleString()+"v":"—"}</span>
                </div>
              );
            })}
          </div>
        </div>
        {dlyd.length > 0 && (
          <div style={{background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:8,padding:10,marginBottom:12}}>
            <div style={{fontWeight:700,fontSize:12,color:"#991b1b",marginBottom:4}}>⚠️ Delays ({dlyd.length})</div>
            {dlyd.map(function(p){return <div key={p.id} style={{fontSize:11,marginBottom:2}}>• {p.id}: <span style={{color:"#ef4444"}}>{p.delayReason}</span></div>;})}
          </div>
        )}
        <button onClick={onClose} style={{width:"100%",padding:"10px",background:"#1e40af",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13}}>Close Profile</button>
      </div>
    </ModalWrap>
  );
}

function CatModal(props) {
  var catName = props.catName, posts = props.posts, onClose = props.onClose;
  var ci = CATS.indexOf(catName), color = CCOLS[ci] || "#3b82f6";
  var st1 = useState(""), st2 = useState("views");
  var q = st1[0], setQ = st1[1], sk = st2[0], setSk = st2[1];
  var ps = posts.filter(function(p){return p.cat===catName;});
  var pub = ps.filter(function(p){return p.status==="Posted" && p.views>0;});
  var sorted = ps.filter(function(p){return q===""||p.theme.toLowerCase().indexOf(q.toLowerCase())>=0||p.id.toLowerCase().indexOf(q.toLowerCase())>=0;}).sort(function(a,b){return sk==="views"?b.views-a.views:sk==="er"?getER(b)-getER(a):a.date.localeCompare(b.date);});
  var best = pub.length ? [...pub].sort(function(a,b){return b.views-a.views;})[0] : null;
  var wrst = pub.length ? [...pub].sort(function(a,b){return a.views-b.views;})[0] : null;
  var chartD = pub.slice(0,6).map(function(p){return {n:p.id,v:p.views};});
  return (
    <ModalWrap onClose={onClose}>
      <div style={{background:"linear-gradient(135deg,"+color+","+color+"bb)",borderRadius:"16px 16px 0 0",padding:"20px 24px 16px",color:"#fff",position:"relative"}}>
        <button onClick={onClose} style={{position:"absolute",top:14,right:14,background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:"50%",width:30,height:30,cursor:"pointer",fontSize:16}}>✕</button>
        <div style={{fontSize:22,fontWeight:800,marginBottom:10}}>{catName}</div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {[["Posts",ps.length],["Published",pub.length],["Videos",ps.filter(function(p){return p.type==="Video";}).length],["Graphics",ps.filter(function(p){return p.type==="Graphic";}).length],["ER",getAvgER(pub)+"%"]].map(function(row){
            return (
              <div key={row[0]} style={{background:"rgba(255,255,255,0.15)",borderRadius:8,padding:"7px 14px",textAlign:"center"}}>
                <div style={{fontSize:16,fontWeight:700}}>{row[1]}</div>
                <div style={{fontSize:10,opacity:0.85}}>{row[0]}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{padding:"16px 20px"}}>
        {best && wrst && (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
            <div style={{background:"#dcfce7",border:"1px solid #86efac",borderRadius:8,padding:10}}>
              <div style={{fontSize:11,fontWeight:700,color:"#166534",marginBottom:4}}>🏆 Best Post</div>
              <div style={{fontSize:12,fontWeight:600}}>{best.theme}</div>
              <div style={{fontSize:11,color:"#374151",marginTop:2}}>{best.views.toLocaleString()} views · {getER(best)}% ER</div>
            </div>
            <div style={{background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:8,padding:10}}>
              <div style={{fontSize:11,fontWeight:700,color:"#991b1b",marginBottom:4}}>📉 Lowest Post</div>
              <div style={{fontSize:12,fontWeight:600}}>{wrst.theme}</div>
              <div style={{fontSize:11,color:"#374151",marginTop:2}}>{wrst.views.toLocaleString()} views · {getER(wrst)}% ER</div>
            </div>
          </div>
        )}
        <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:12,marginBottom:12}}>
          <div style={{fontWeight:600,fontSize:12,marginBottom:8}}>Views by Post</div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={chartD} margin={{top:0,right:5,left:0,bottom:16}}>
              <XAxis dataKey="n" tick={{fontSize:9}} angle={-30} textAnchor="end" />
              <YAxis tick={{fontSize:9}} tickFormatter={function(v){return v>=1000?(v/1000).toFixed(0)+"k":v;}} />
              <Tooltip formatter={function(v){return v.toLocaleString();}} />
              <Bar dataKey="v" fill={color} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:8,flexWrap:"wrap",alignItems:"center"}}>
          <span style={{fontWeight:700,fontSize:12,flex:1}}>All Posts ({sorted.length})</span>
          <input value={q} onChange={function(e){setQ(e.target.value);}} placeholder="Search…" style={{padding:"5px 9px",border:"1px solid #e5e7eb",borderRadius:6,fontSize:11,width:120}} />
          <select value={sk} onChange={function(e){setSk(e.target.value);}} style={{padding:"5px 8px",border:"1px solid #e5e7eb",borderRadius:6,fontSize:11}}>
            <option value="views">By Views</option>
            <option value="er">By ER%</option>
            <option value="date">By Date</option>
          </select>
        </div>
        <div style={{overflowX:"auto",border:"1px solid #e5e7eb",borderRadius:8,maxHeight:200}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead>
              <tr style={{background:"#f8fafc"}}>
                {["ID","Theme","Type","Views","ER%","Status","Delay"].map(function(h){
                  return <th key={h} style={{padding:"6px 8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"}}>{h}</th>;
                })}
              </tr>
            </thead>
            <tbody>
              {sorted.map(function(p,i){
                var e2 = getER(p);
                return (
                  <tr key={p.id} style={{borderBottom:"0.5px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                    <td style={{padding:"5px 8px",color:"#3b82f6",fontWeight:600}}>{p.id}</td>
                    <td style={{padding:"5px 8px",maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</td>
                    <td style={{padding:"5px 8px"}}>{p.type}</td>
                    <td style={{padding:"5px 8px",fontWeight:600}}>{p.views>0?p.views.toLocaleString():"—"}</td>
                    <td style={{padding:"5px 8px",color:e2>=8?"#22c55e":e2>=4?"#f59e0b":"#ef4444",fontWeight:600}}>{p.views>0?e2+"%":"—"}</td>
                    <td style={{padding:"5px 8px"}}><span style={{background:p.status==="Posted"?"#dcfce7":"#fef9c3",color:p.status==="Posted"?"#166534":"#854d0e",padding:"1px 5px",borderRadius:4,fontSize:10}}>{p.status}</span></td>
                    <td style={{padding:"5px 8px",color:p.delayReason?"#ef4444":"#22c55e"}}>{p.delayReason||"—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <button onClick={onClose} style={{width:"100%",marginTop:14,padding:"10px",background:color,color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13}}>Close</button>
      </div>
    </ModalWrap>
  );
}

// ── DAY PANEL ─────────────────────────────────────────────────────────────────

function DayPanel(props) {
  var ds = props.ds, posts = props.posts, onClose = props.onClose;
  var setTab = props.setTab, setCatModal = props.setCatModal, setCreativeModal = props.setCreativeModal;
  var dp = posts.filter(function(p){return p.plannedDate===ds;});
  if (!dp.length) return null;
  var dt = new Date(ds+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
  var hasBoost = dp.some(function(p){return isBoost(p,posts);});
  var hasDelay = dp.some(function(p){return p.delayReason && p.delayReason.trim();});
  return (
    <div style={{marginTop:14,background:"#fff",border:"2px solid #3b82f6",borderRadius:14,overflow:"hidden",boxShadow:"0 8px 32px rgba(59,130,246,0.18)"}}>
      <div style={{background:"linear-gradient(135deg,#1e40af,#3b82f6)",padding:"14px 18px",display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div>
          <div style={{color:"#bfdbfe",fontSize:11,marginBottom:2}}>July 2026</div>
          <div style={{color:"#fff",fontWeight:800,fontSize:17}}>{dt}</div>
          <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
            {[["📋",dp.length+" posts"],["✅",dp.filter(function(p){return p.status==="Posted";}).length+" posted"],["⚠️",dp.filter(function(p){return p.delayReason;}).length+" delayed"],["👁",dp.reduce(function(a,p){return a+p.views;},0).toLocaleString()+" views"]].map(function(row){
              return <span key={row[1]} style={{background:"rgba(255,255,255,0.15)",color:"#fff",fontSize:11,padding:"3px 9px",borderRadius:20}}>{row[0]} {row[1]}</span>;
            })}
          </div>
        </div>
        <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:"50%",width:32,height:32,cursor:"pointer",fontSize:18,flexShrink:0}}>✕</button>
      </div>
      <div style={{padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
        {dp.map(function(p){
          var e2 = getER(p);
          var b2 = isBoost(p,posts);
          var ci = CATS.indexOf(p.cat);
          var sc = p.status==="Posted"?"#22c55e":p.delayReason?"#ef4444":"#f59e0b";
          return (
            <div key={p.id} style={{display:"flex",gap:10,alignItems:"flex-start",background:"#f8fafc",borderRadius:10,padding:10,border:"1px solid #e2e8f0"}}>
              <CreativeThumb post={p} onClick={function(){setCreativeModal(p);}} />
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:4}}>
                  <span style={{fontWeight:700,fontSize:12}}>{p.theme}</span>
                  {b2 && <span style={{background:"#fff7ed",color:"#c2410c",fontSize:9,padding:"1px 5px",borderRadius:4,fontWeight:700}}>🚀 BOOST</span>}
                </div>
                <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:5}}>
                  <span style={{background:CCOLS[ci]+"22",color:CCOLS[ci],fontSize:10,padding:"1px 6px",borderRadius:4,fontWeight:600}}>{p.cat}</span>
                  <span style={{background:"#f1f5f9",color:"#475569",fontSize:10,padding:"1px 6px",borderRadius:4}}>{p.type}</span>
                  <span style={{background:sc+"22",color:sc,fontSize:10,padding:"1px 6px",borderRadius:4,fontWeight:600}}>{p.status}</span>
                </div>
                {p.views > 0 && (
                  <div style={{display:"flex",gap:8,fontSize:11,flexWrap:"wrap",marginBottom:4}}>
                    <span>👁 <b>{p.views.toLocaleString()}</b></span>
                    <span>❤️ <b>{p.likes.toLocaleString()}</b></span>
                    <span>💬 <b>{p.comments}</b></span>
                    <span style={{color:e2>=8?"#22c55e":e2>=4?"#f59e0b":"#ef4444",fontWeight:700}}>📊 {e2}%</span>
                  </div>
                )}
                <div style={{display:"flex",gap:5,flexWrap:"wrap",fontSize:10,color:"#64748b"}}>
                  {[["✍️",p.script],["🎤",p.presenter],["🎨",p.designer],["✂️",p.editor],["📤",p.postedBy]].filter(function(row){return !!row[1];}).map(function(row){
                    return <span key={row[0]+row[1]}>{row[0]} {getMemberName(row[1])}</span>;
                  })}
                </div>
                {p.delayReason && <div style={{marginTop:5,fontSize:11,color:"#ef4444",background:"#fee2e2",padding:"3px 8px",borderRadius:5}}>⚠️ {p.delayReason}</div>}
              </div>
              <button onClick={function(){setCreativeModal(p);}} style={{flexShrink:0,padding:"6px 10px",background:"#3b82f6",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>👁 Preview</button>
            </div>
          );
        })}
      </div>
      <div style={{padding:"10px 14px",borderTop:"1px solid #e5e7eb",background:"#f8fafc"}}>
        <div style={{fontSize:11,color:"#64748b",marginBottom:7,fontWeight:600}}>Jump to:</div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
          <button onClick={function(){setTab("posts");onClose();}} style={{padding:"7px 12px",background:"#3b82f6",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>📊 Post Analytics</button>
          <button onClick={function(){setTab("matrix");onClose();}} style={{padding:"7px 12px",background:"#475569",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>📋 Responsibility Matrix</button>
          {dp[0] && dp[0].cat && <button onClick={function(){setCatModal(dp[0].cat);onClose();}} style={{padding:"7px 12px",background:"#8b5cf6",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>📦 Category Stats</button>}
          {hasBoost && <button onClick={function(){setTab("boost");onClose();}} style={{padding:"7px 12px",background:"#f97316",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>🚀 Boost Candidates</button>}
          {hasDelay && <button onClick={function(){setTab("matrix");onClose();}} style={{padding:"7px 12px",background:"#ef4444",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>⚠️ View Delays</button>}
          <button onClick={function(){setTab("scorecards");onClose();}} style={{padding:"7px 12px",background:"#10b981",color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>👥 Team Scorecards</button>
          <button onClick={function(){setTab("owner");onClose();}} style={{padding:"7px 12px",background:"#fff",color:"#374151",border:"1px solid #e5e7eb",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600}}>👑 Owner Panel</button>
          <button onClick={onClose} style={{padding:"7px 12px",background:"#fff",color:"#ef4444",border:"1px solid #fca5a5",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600,marginLeft:"auto"}}>Close ✕</button>
        </div>
      </div>
    </div>
  );
}

// ── CONTENT PLANNER (self-contained) ─────────────────────────────────────────
function ContentPlanner(props) {
  var allPhotos = props.photos;
  var onApprove = props.onApprove;

  var ms1 = useState("2026-08"); var planMonth = ms1[0]; var setPlanMonth = ms1[1];
  var ms2 = useState([]);        var planPosts  = ms2[0]; var setPlanPosts  = ms2[1];
  var ms3 = useState(null);      var formData   = ms3[0]; var setFormData   = ms3[1];
  var ms4 = useState(null);      var editingId  = ms4[0]; var setEditingId  = ms4[1];
  var ms5 = useState(false);     var showConfirm= ms5[0]; var setShowConfirm= ms5[1];

  var BLANK = {plannedDate:"",cat:"Pant Diapers",type:"Video",format:"Product Benefit",theme:"",priority:"High",script:"",presenter:"",designer:"",editor:"",camera:"",postedBy:"hasila",scriptDeadline:"",shootDate:"",editDeadline:"",status:"Idea",notes:""};

  function openAdd(ds) { setFormData(Object.assign({},BLANK,{plannedDate:ds||""})); setEditingId(null); }
  function openEdit(p)  { setFormData(Object.assign({},p)); setEditingId(p.id); }
  function closeForm()  { setFormData(null); setEditingId(null); }

  function savePost() {
    if (!formData.theme.trim()) { alert("Please enter a theme/topic."); return; }
    if (!formData.plannedDate)   { alert("Please select a planned date."); return; }
    if (editingId) {
      setPlanPosts(function(prev) { return prev.map(function(p){ return p.id===editingId ? Object.assign({},formData,{id:editingId}) : p; }); });
    } else {
      var nid = "PL"+String(Date.now()).slice(-6);
      var newPost = Object.assign({},formData,{id:nid,views:0,likes:0,comments:0,shares:0,saves:0,postingDate:"",delayReason:"",creativeImage:"",creativeType:formData.type==="Video"?"video":"image",date:formData.plannedDate,analyticsBy:"hasila"});
      setPlanPosts(function(prev){ return prev.concat([newPost]); });
    }
    closeForm();
  }

  function deletePost(id) {
    setPlanPosts(function(prev){ return prev.filter(function(p){ return p.id!==id; }); });
  }

  function setField(key, val) {
    setFormData(function(f){ var n=Object.assign({},f); n[key]=val; return n; });
  }

  function doApprove() {
    onApprove(planPosts);
    setPlanPosts([]);
    setShowConfirm(false);
    alert("Plan approved! "+planPosts.length+" posts sent to Execution Calendar.");
  }

  var MONTHS = [{v:"2026-07",l:"Jul"},{v:"2026-08",l:"Aug"},{v:"2026-09",l:"Sep"},{v:"2026-10",l:"Oct"},{v:"2026-11",l:"Nov"},{v:"2026-12",l:"Dec"}];
  var MNAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var STAGE_COLS = {Idea:"#94a3b8",Planned:"#3b82f6",Script:"#8b5cf6",Design:"#f59e0b",Shoot:"#f97316",Edit:"#10b981",Approval:"#ec4899",Scheduled:"#22c55e"};

  var yr  = parseInt(planMonth.split("-")[0]);
  var mo  = parseInt(planMonth.split("-")[1]);
  var dim = new Date(yr, mo, 0).getDate();
  var fd  = new Date(yr, mo-1, 1).getDay();
  var mp  = planPosts.filter(function(p){ return p.plannedDate && p.plannedDate.startsWith(planMonth); });
  var mps = mp.slice().sort(function(a,b){ return a.plannedDate.localeCompare(b.plannedDate); });

  return (
    <div>

      {/* ── FORM MODAL ── */}
      {formData && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:"#fff",borderRadius:14,maxWidth:600,width:"100%",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.3)"}}>
            <div style={{background:"linear-gradient(135deg,#1e40af,#7c3aed)",borderRadius:"14px 14px 0 0",padding:"16px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{color:"#fff",fontWeight:800,fontSize:15}}>{editingId?"✏️ Edit Post":"➕ New Planned Post"}</span>
              <button onClick={closeForm} style={{background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",borderRadius:"50%",width:28,height:28,cursor:"pointer",fontSize:16,fontFamily:"inherit"}}>✕</button>
            </div>
            <div style={{padding:"16px 20px"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>📅 Date *</div>
                  <input type="date" value={formData.plannedDate} onChange={function(e){setField("plannedDate",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12,boxSizing:"border-box"}}/>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>🎯 Priority</div>
                  <select value={formData.priority} onChange={function(e){setField("priority",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                    <option>High</option><option>Medium</option><option>Low</option>
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>📦 Category *</div>
                  <select value={formData.cat} onChange={function(e){setField("cat",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                    {CATS.map(function(c){return <option key={c}>{c}</option>;})}
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>🎬 Type</div>
                  <select value={formData.type} onChange={function(e){setField("type",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                    <option>Video</option><option>Graphic</option>
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>📋 Format</div>
                  <select value={formData.format} onChange={function(e){setField("format",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                    <option>Product Benefit</option><option>Educational</option><option>Testimonial</option><option>Offer/Sales</option><option>Brand Trust</option>
                  </select>
                </div>
                <div>
                  <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>🔄 Stage</div>
                  <select value={formData.status} onChange={function(e){setField("status",e.target.value);}} style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                    <option>Idea</option><option>Planned</option><option>Script</option><option>Design</option><option>Shoot</option><option>Edit</option><option>Approval</option><option>Scheduled</option>
                  </select>
                </div>
              </div>
              <div style={{marginBottom:10}}>
                <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>✍️ Theme / Topic *</div>
                <input value={formData.theme} onChange={function(e){setField("theme",e.target.value);}} placeholder="e.g. Overnight Leak Test for Pant Diaper" style={{width:"100%",padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12,boxSizing:"border-box"}}/>
              </div>
              <div style={{background:"#f8fafc",borderRadius:9,padding:10,marginBottom:10}}>
                <div style={{fontSize:12,fontWeight:700,color:"#374151",marginBottom:7}}>👥 Team Assignment</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                  {[["Script","script"],["Presenter","presenter"],["Designer","designer"],["Editor","editor"],["Camera","camera"],["Posted By","postedBy"]].map(function(row){
                    var fld=row[1];
                    return (
                      <div key={fld}>
                        <div style={{fontSize:10,color:"#64748b",marginBottom:2}}>{row[0]}</div>
                        <select value={formData[fld]||""} onChange={function(e){setField(fld,e.target.value);}} style={{width:"100%",padding:"5px",border:"1px solid #e5e7eb",borderRadius:5,fontSize:11}}>
                          <option value="">— None —</option>
                          {TEAM.map(function(m){return <option key={m.id} value={m.id}>{m.name.split(" ")[0]}</option>;})}
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{background:"#f0f9ff",borderRadius:9,padding:10,marginBottom:10}}>
                <div style={{fontSize:12,fontWeight:700,color:"#0c4a6e",marginBottom:7}}>📆 Deadlines</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7}}>
                  {[["Script DL","scriptDeadline"],["Shoot Date","shootDate"],["Edit DL","editDeadline"]].map(function(row){
                    var fld=row[1];
                    return (
                      <div key={fld}>
                        <div style={{fontSize:10,color:"#0c4a6e",marginBottom:2}}>{row[0]}</div>
                        <input type="date" value={formData[fld]||""} onChange={function(e){setField(fld,e.target.value);}} style={{width:"100%",padding:"5px",border:"1px solid #bae6fd",borderRadius:5,fontSize:11}}/>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{marginBottom:14}}>
                <div style={{fontSize:11,fontWeight:600,color:"#475569",marginBottom:3}}>📝 Notes</div>
                <textarea value={formData.notes||""} onChange={function(e){setField("notes",e.target.value);}} placeholder="Ideas, references, important notes…" style={{width:"100%",height:60,padding:"7px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12,resize:"vertical",boxSizing:"border-box"}}/>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={savePost} style={{flex:1,padding:"11px",background:"#1e40af",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>
                  {editingId?"💾 Save Changes":"➕ Add to Plan"}
                </button>
                <button onClick={closeForm} style={{padding:"11px 16px",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── APPROVE CONFIRM ── */}
      {showConfirm && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div style={{background:"#fff",borderRadius:14,maxWidth:420,width:"100%",padding:"28px",boxShadow:"0 20px 60px rgba(0,0,0,0.3)",textAlign:"center"}}>
            <div style={{fontSize:36,marginBottom:8}}>✅</div>
            <div style={{fontWeight:800,fontSize:17,marginBottom:6}}>Approve Content Plan?</div>
            <div style={{fontSize:13,color:"#64748b",marginBottom:20}}>{planPosts.length} posts will be sent to the Execution Calendar.</div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={doApprove} style={{flex:1,padding:"11px",background:"#22c55e",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:14,fontFamily:"inherit"}}>✅ Approve</button>
              <button onClick={function(){setShowConfirm(false);}} style={{padding:"11px 16px",background:"#f1f5f9",color:"#475569",border:"none",borderRadius:8,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <div style={{marginBottom:14}}>
        <div style={{fontWeight:800,fontSize:16,color:"#1e293b"}}>📅 Content Planner</div>
        <div style={{fontSize:12,color:"#64748b",marginTop:2}}>Plan content before production starts. Approve to push to Execution Calendar.</div>
      </div>

      {/* ── MONTH TABS ── */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
        {MONTHS.map(function(m){
          var ia=planMonth===m.v;
          var cnt=planPosts.filter(function(p){return p.plannedDate&&p.plannedDate.startsWith(m.v);}).length;
          return (
            <button key={m.v} onClick={function(){setPlanMonth(m.v);}}
              style={{padding:"7px 14px",border:ia?"2px solid #1e40af":"1px solid #e5e7eb",borderRadius:8,background:ia?"#1e40af":"#fff",color:ia?"#fff":"#374151",cursor:"pointer",fontSize:12,fontWeight:ia?700:400,fontFamily:"inherit"}}>
              {m.l} 2026{cnt>0?" ("+cnt+")":""}
            </button>
          );
        })}
      </div>

      {/* ── ACTION BUTTONS ── */}
      <div style={{display:"flex",gap:8,marginBottom:16,flexWrap:"wrap"}}>
        <button onClick={function(){openAdd(planMonth+"-01");}}
          style={{padding:"9px 20px",background:"#1e40af",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>
          ➕ Add Post
        </button>
        {planPosts.length>0&&(
          <button onClick={function(){setShowConfirm(true);}}
            style={{padding:"9px 20px",background:"#22c55e",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>
            ✅ Approve Plan ({planPosts.length} posts)
          </button>
        )}
      </div>

      {/* ── EMPTY STATE ── */}
      {mp.length===0&&(
        <div style={{textAlign:"center",padding:"44px 20px",background:"#f8fafc",borderRadius:12,border:"2px dashed #e2e8f0",marginBottom:16}}>
          <div style={{fontSize:48,marginBottom:10}}>📅</div>
          <div style={{fontWeight:700,fontSize:15,color:"#374151",marginBottom:6}}>No posts planned for {MNAMES[mo-1]} 2026</div>
          <div style={{fontSize:12,color:"#94a3b8",marginBottom:16}}>Click Add Post or tap the blue + on any calendar day</div>
          <button onClick={function(){openAdd(planMonth+"-01");}}
            style={{padding:"10px 24px",background:"#1e40af",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>
            ➕ Start Planning
          </button>
        </div>
      )}

      {/* ── BALANCE & WORKLOAD ── */}
      {mp.length>0&&(
        <div>
          <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:12}}>
            <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>📊 Category Balance <span style={{fontSize:11,fontWeight:400,color:"#94a3b8"}}>(target: 6 per category)</span></div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
              {CATS.map(function(cat,i){
                var cnt=mp.filter(function(p){return p.cat===cat;}).length;
                var col=cnt>=6?"#22c55e":cnt>=3?"#f59e0b":"#ef4444";
                return (
                  <div key={cat} style={{textAlign:"center",background:"#f8fafc",borderRadius:8,padding:"10px 6px"}}>
                    <div style={{fontSize:10,color:"#64748b",marginBottom:4}}>{cat.split(" ")[0]}</div>
                    <div style={{background:"#e5e7eb",borderRadius:6,height:7,marginBottom:4}}>
                      <div style={{background:CCOLS[i],width:Math.min(cnt/6*100,100)+"%",borderRadius:6,height:7}}/>
                    </div>
                    <div style={{fontSize:18,fontWeight:800,color:CCOLS[i]}}>{cnt}</div>
                    <div style={{fontSize:10,color:col,fontWeight:600}}>{cnt>=6?"✅ OK":cnt>=3?"⚠️ Low":"❌ Critical"}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:14}}>
            <div style={{fontWeight:700,fontSize:13,marginBottom:10}}>👥 Team Workload</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
              {TEAM.map(function(m){
                var cnt=mp.filter(function(p){return [p.script,p.presenter,p.designer,p.editor,p.camera].indexOf(m.id)>=0;}).length;
                var col=cnt<=5?"#22c55e":cnt<=10?"#f59e0b":"#ef4444";
                return (
                                      <div key={m.id} style={{background:"#f8fafc",borderRadius:8,padding:"10px",textAlign:"center",border:"1px solid #e5e7eb"}}>
                    <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto",overflow:"hidden",border:"2px solid #e5e7eb"}}>
                      {(allPhotos[m.id])?<img src={allPhotos[m.id]} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>:<span style={{fontWeight:700,fontSize:10,color:"#fff"}}>{m.avatar}</span>}
                    </div>
                    <div style={{fontSize:11,fontWeight:600,marginTop:4}}>{m.name.split(" ")[0]}</div>
                    <div style={{fontSize:19,fontWeight:800,color:col,marginTop:2}}>{cnt}</div>
                    <div style={{fontSize:9,color:col,fontWeight:600}}>{cnt<=5?"✅ OK":cnt<=10?"⚠️ Busy":"🔴 Overloaded"}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── CALENDAR GRID ── */}
      <div style={{marginBottom:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={{fontWeight:700,fontSize:14}}>{MNAMES[mo-1]} 2026 Plan</div>
          <div style={{fontSize:11,color:"#64748b"}}>{mp.length} planned · target ~{dim*5} posts</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:3}}>
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(function(d){
            return <div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,color:"#64748b",padding:"4px 0",background:"#f1f5f9",borderRadius:4}}>{d}</div>;
          })}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
          {Array.from({length:fd},function(_,i){return <div key={"sp"+i}/>;}) }
          {Array.from({length:dim},function(_,i){
            var day=i+1;
            var ds=planMonth+"-"+String(day).padStart(2,"0");
            var dp=mp.filter(function(p){return p.plannedDate===ds;});
            var hasH=dp.some(function(p){return p.priority==="High";});
            var hasM=dp.some(function(p){return p.priority==="Medium";});
            var bc=dp.length===0?"#e2e8f0":hasH?"#ef4444":hasM?"#f59e0b":"#22c55e";
            return (
              <div key={day} style={{background:"#fff",border:"2px solid "+bc,borderRadius:7,padding:"5px",minHeight:88}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:3}}>
                  <span style={{fontWeight:700,fontSize:12,color:"#1e293b"}}>{day}</span>
                  <button onClick={function(){openAdd(ds);}} style={{width:17,height:17,borderRadius:"50%",background:"#3b82f6",color:"#fff",border:"none",cursor:"pointer",fontSize:13,lineHeight:"17px",textAlign:"center",padding:0,fontFamily:"inherit"}}>+</button>
                </div>
                {dp.length===0&&<div style={{fontSize:9,color:"#d1d5db",textAlign:"center",paddingTop:10}}>empty</div>}
                {dp.map(function(p){
                  var ci=CATS.indexOf(p.cat);
                  var pc=p.priority==="High"?"#ef4444":p.priority==="Medium"?"#f59e0b":"#22c55e";
                  return (
                    <div key={p.id} onClick={function(){openEdit(p);}}
                      style={{background:CCOLS[ci]+"18",border:"1px solid "+CCOLS[ci]+"44",borderRadius:4,padding:"3px 4px",marginBottom:2,cursor:"pointer",position:"relative"}}>
                      <div style={{fontSize:9,fontWeight:700,color:CCOLS[ci],overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",paddingRight:12}}>{p.theme||"(untitled)"}</div>
                      <div style={{display:"flex",gap:3,alignItems:"center"}}>
                        <span style={{fontSize:8}}>{p.type==="Video"?"🎬":"🖼"}</span>
                        <span style={{fontSize:8,color:"#64748b"}}>{p.cat.split(" ")[0]}</span>
                        <span style={{marginLeft:"auto",fontSize:8,color:pc,fontWeight:700}}>{p.priority[0]}</span>
                      </div>
                      <span onClick={function(pid){return function(e){e.stopPropagation();deletePost(pid);};}(p.id)}
                        style={{position:"absolute",top:2,right:2,cursor:"pointer",color:"#9ca3af",fontSize:10,lineHeight:1}}>✕</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── POST TABLE ── */}
      {mps.length>0&&(
        <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,overflow:"hidden"}}>
          <div style={{padding:"11px 14px",borderBottom:"1px solid #e5e7eb",fontWeight:700,fontSize:13}}>📋 All Planned Posts — {MNAMES[mo-1]} ({mps.length})</div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
              <thead>
                <tr style={{background:"#f8fafc"}}>
                  {["Date","Theme","Category","Type","Priority","Stage","Script","Presenter","Designer","Editor","Script DL","Shoot","Edit DL",""].map(function(h){
                    return <th key={h} style={{padding:"7px 8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"}}>{h}</th>;
                  })}
                </tr>
              </thead>
              <tbody>
                {mps.map(function(p,i){
                  var ci=CATS.indexOf(p.cat);
                  var pc=p.priority==="High"?"#ef4444":p.priority==="Medium"?"#f59e0b":"#22c55e";
                  var sc=STAGE_COLS[p.status]||"#94a3b8";
                  return (
                    <tr key={p.id} style={{borderBottom:"0.5px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa",cursor:"pointer"}}
                      onClick={function(){openEdit(p);}}>
                      <td style={{padding:"6px 8px",color:"#3b82f6",fontWeight:600,whiteSpace:"nowrap"}}>{p.plannedDate.slice(5)}</td>
                      <td style={{padding:"6px 8px",maxWidth:150,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</td>
                      <td style={{padding:"6px 8px"}}><span style={{background:CCOLS[ci]+"22",color:CCOLS[ci],padding:"1px 6px",borderRadius:4,fontSize:10,fontWeight:600}}>{p.cat.split(" ")[0]}</span></td>
                      <td style={{padding:"6px 8px"}}>{p.type==="Video"?"🎬 Video":"🖼 Graphic"}</td>
                      <td style={{padding:"6px 8px",color:pc,fontWeight:700}}>{p.priority}</td>
                      <td style={{padding:"6px 8px"}}><span style={{background:sc+"22",color:sc,padding:"2px 6px",borderRadius:4,fontSize:10,fontWeight:600}}>{p.status}</span></td>
                      <td style={{padding:"6px 8px"}}>{getMemberName(p.script)}</td>
                      <td style={{padding:"6px 8px"}}>{getMemberName(p.presenter)}</td>
                      <td style={{padding:"6px 8px"}}>{getMemberName(p.designer)}</td>
                      <td style={{padding:"6px 8px"}}>{getMemberName(p.editor)}</td>
                      <td style={{padding:"6px 8px",color:"#64748b"}}>{p.scriptDeadline?p.scriptDeadline.slice(5):"—"}</td>
                      <td style={{padding:"6px 8px",color:"#64748b"}}>{p.shootDate?p.shootDate.slice(5):"—"}</td>
                      <td style={{padding:"6px 8px",color:"#64748b"}}>{p.editDeadline?p.editDeadline.slice(5):"—"}</td>
                      <td style={{padding:"6px 8px"}} onClick={function(e){e.stopPropagation();}}>
                        <div style={{display:"flex",gap:4}}>
                          <button onClick={function(){openEdit(p);}} style={{padding:"3px 7px",background:"#eff6ff",color:"#3b82f6",border:"1px solid #bfdbfe",borderRadius:5,cursor:"pointer",fontSize:10,fontFamily:"inherit"}}>✏️</button>
                          <button onClick={function(){deletePost(p.id);}} style={{padding:"3px 7px",background:"#fee2e2",color:"#ef4444",border:"1px solid #fca5a5",borderRadius:5,cursor:"pointer",fontSize:10,fontFamily:"inherit"}}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}

// ── PLANNER CALENDAR GRID ────────────────────────────────────────────────────
function PlannerGrid(props) {
  var planMonth=props.planMonth, planPosts=props.planPosts, openAddForm=props.openAddForm, openEditForm=props.openEditForm, deletePlanPost=props.deletePlanPost;
  var yr=parseInt(planMonth.split("-")[0]);
  var mo=parseInt(planMonth.split("-")[1]);
  var dim=new Date(yr,mo,0).getDate();
  var fd=new Date(yr,mo-1,1).getDay();
  var monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var mp=planPosts.filter(function(p){return p.plannedDate&&p.plannedDate.startsWith(planMonth);});
  var days=[];
  for(var i=0;i<fd;i++){days.push(<div key={"sp"+i}/>);}
  for(var d=1;d<=dim;d++){
    var day=d;
    var ds=planMonth+"-"+String(day).padStart(2,"0");
    var dp=mp.filter(function(p){return p.plannedDate===ds;});
    var hasHigh=dp.some(function(p){return p.priority==="High";});
    var hasMed=dp.some(function(p){return p.priority==="Medium";});
    var borderCol=dp.length===0?"#e2e8f0":hasHigh?"#ef4444":hasMed?"#f59e0b":"#22c55e";
    days.push(
      <div key={day} style={{background:"#fff",border:"2px solid "+borderCol,borderRadius:8,padding:"6px 5px",minHeight:90,position:"relative"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:3}}>
          <span style={{fontWeight:700,fontSize:12,color:"#1e293b"}}>{day}</span>
          <button onClick={function(date){return function(e){e.stopPropagation();openAddForm(date);};}(ds)} style={{width:18,height:18,borderRadius:"50%",background:"#3b82f6",color:"#fff",border:"none",cursor:"pointer",fontSize:13,lineHeight:"18px",textAlign:"center",fontFamily:"inherit"}}>+</button>
        </div>
        {dp.length>0 ? (
          dp.map(function(p){
            var ci=CATS.indexOf(p.cat);
            var pc=p.priority==="High"?"#ef4444":p.priority==="Medium"?"#f59e0b":"#22c55e";
            return (
              <div key={p.id} style={{background:CCOLS[ci]+"15",border:"1px solid "+CCOLS[ci]+"44",borderRadius:5,padding:"3px 5px",marginBottom:3,cursor:"pointer",position:"relative"}}
                onClick={function(post){return function(){openEditForm(post);};}(p)}>
                <div style={{fontSize:9,fontWeight:700,color:CCOLS[ci],marginBottom:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",paddingRight:12}}>{p.theme||"(no title)"}</div>
                <div style={{display:"flex",alignItems:"center",gap:3}}>
                  <span style={{fontSize:8,background:CCOLS[ci]+"33",color:CCOLS[ci],padding:"0px 3px",borderRadius:3}}>{p.type==="Video"?"🎬":"🖼"}</span>
                  <span style={{fontSize:8,color:"#64748b"}}>{p.cat.split(" ")[0]}</span>
                  <span style={{marginLeft:"auto",fontSize:8,color:pc,fontWeight:700}}>{p.priority[0]}</span>
                </div>
                <button onClick={function(pid){return function(e){e.stopPropagation();deletePlanPost(pid);};}(p.id)}
                  style={{position:"absolute",top:2,right:2,background:"none",border:"none",color:"#94a3b8",cursor:"pointer",fontSize:10,lineHeight:1,padding:0,fontFamily:"inherit"}}>✕</button>
              </div>
            );
          })
        ) : (
          <div style={{fontSize:9,color:"#cbd5e1",textAlign:"center",marginTop:14}}>empty</div>
        )}
      </div>
    );
  }
  return (
    <div style={{marginBottom:16}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
        <div style={{fontWeight:700,fontSize:14,color:"#1e293b"}}>{monthNames[mo-1]} 2026 Plan</div>
        <div style={{fontSize:11,color:"#64748b"}}>{mp.length} posts planned · Daily target: 5 posts</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3,marginBottom:3}}>
        {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(function(d){
          return <div key={d} style={{textAlign:"center",fontSize:10,fontWeight:700,color:"#64748b",padding:"4px 0",background:"#f1f5f9",borderRadius:4}}>{d}</div>;
        })}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>{days}</div>
    </div>
  );
}

// ── PLANNER BALANCE + WORKLOAD ────────────────────────────────────────────────
function PlannerBalance(props) {
  var mp=props.mp, photos=props.photos;
  return (
    <div>
      <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:12}}>
        <div style={{fontWeight:700,fontSize:13,marginBottom:10,color:"#374151"}}>📊 Category Balance Check <span style={{fontSize:11,fontWeight:400,color:"#94a3b8"}}>(target: 6 per category)</span></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
          {CATS.map(function(cat,i){
            var cnt=mp.filter(function(p){return p.cat===cat;}).length;
            var pct=Math.min(cnt/6*100,100);
            var status=cnt>=6?"✅":cnt>=3?"⚠️":"❌";
            var col=cnt>=6?"#22c55e":cnt>=3?"#f59e0b":"#ef4444";
            return (
              <div key={cat} style={{textAlign:"center",background:"#f8fafc",borderRadius:8,padding:"10px 6px"}}>
                <div style={{fontSize:10,color:"#64748b",marginBottom:5,fontWeight:500}}>{cat.split(" ")[0]}</div>
                <div style={{background:"#e5e7eb",borderRadius:6,height:8,marginBottom:5}}>
                  <div style={{background:CCOLS[i],width:pct+"%",borderRadius:6,height:8,transition:"width 0.3s"}}/>
                </div>
                <div style={{fontSize:18,fontWeight:800,color:CCOLS[i]}}>{cnt}</div>
                <div style={{fontSize:12}}>{status}</div>
                <div style={{fontSize:9,color:col,fontWeight:600}}>{cnt>=6?"On Track":cnt>=3?"Needs More":"Critical"}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:12}}>
        <div style={{fontWeight:700,fontSize:13,marginBottom:10,color:"#374151"}}>👥 Team Workload This Month</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
          {TEAM.map(function(m){
            var cnt=mp.filter(function(p){return [p.script,p.presenter,p.designer,p.editor,p.camera].indexOf(m.id)>=0;}).length;
            var col=cnt<=5?"#22c55e":cnt<=10?"#f59e0b":"#ef4444";
            var label=cnt<=5?"✅ OK":cnt<=10?"⚠️ Busy":"🔴 Overloaded";
            return (
              <div key={m.id} style={{background:"#f8fafc",borderRadius:8,padding:"10px",textAlign:"center",border:"1px solid #e5e7eb"}}>
                <Avatar photo={photos[m.id]} avatar={m.avatar} size={32}/>
                <div style={{fontSize:11,fontWeight:600,marginTop:5,color:"#374151"}}>{m.name.split(" ")[0]}</div>
                <div style={{fontSize:11,color:"#64748b",marginBottom:3}}>{m.role.split(" ")[0]}</div>
                <div style={{fontSize:20,fontWeight:800,color:col}}>{cnt}</div>
                <div style={{fontSize:9,color:col,fontWeight:600}}>{label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── PLANNER POST TABLE ────────────────────────────────────────────────────────
function PlannerTable(props) {
  var mp=props.mp, openEditForm=props.openEditForm, deletePlanPost=props.deletePlanPost;
  var stageCol={Idea:"#94a3b8",Planned:"#3b82f6",Script:"#8b5cf6",Design:"#f59e0b",Shoot:"#f97316",Edit:"#10b981",Approval:"#ec4899",Scheduled:"#22c55e"};
  return (
    <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,overflow:"hidden",marginTop:12}}>
      <div style={{padding:"12px 14px",borderBottom:"1px solid #e5e7eb",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{fontWeight:700,fontSize:13}}>📋 All Planned Posts ({mp.length})</div>
        <div style={{fontSize:11,color:"#64748b"}}>Click any row to edit</div>
      </div>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
          <thead>
            <tr style={{background:"#f8fafc"}}>
              {["Date","Theme","Cat","Type","Priority","Stage","Script","Presenter","Designer","Editor","Script DL","Shoot","Edit DL","Actions"].map(function(h){
                return <th key={h} style={{padding:"8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"}}>{h}</th>;
              })}
            </tr>
          </thead>
          <tbody>
            {mp.map(function(p,i){
              var ci=CATS.indexOf(p.cat);
              var pc=p.priority==="High"?"#ef4444":p.priority==="Medium"?"#f59e0b":"#22c55e";
              var sc=stageCol[p.status]||"#94a3b8";
              return (
                <tr key={p.id} style={{borderBottom:"0.5px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa",cursor:"pointer"}}
                  onClick={function(post){return function(){openEditForm(post);};}(p)}>
                  <td style={{padding:"7px 8px",fontWeight:600,color:"#3b82f6",whiteSpace:"nowrap"}}>{p.plannedDate.slice(5)}</td>
                  <td style={{padding:"7px 8px",maxWidth:150,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</td>
                  <td style={{padding:"7px 8px"}}><span style={{background:CCOLS[ci]+"22",color:CCOLS[ci],padding:"1px 6px",borderRadius:4,fontSize:10,fontWeight:600}}>{p.cat.split(" ")[0]}</span></td>
                  <td style={{padding:"7px 8px"}}>{p.type==="Video"?"🎬 Video":"🖼 Graphic"}</td>
                  <td style={{padding:"7px 8px"}}><span style={{color:pc,fontWeight:700}}>{p.priority}</span></td>
                  <td style={{padding:"7px 8px"}}><span style={{background:sc+"22",color:sc,padding:"2px 6px",borderRadius:4,fontSize:10,fontWeight:600}}>{p.status}</span></td>
                  <td style={{padding:"7px 8px"}}>{getMemberName(p.script)}</td>
                  <td style={{padding:"7px 8px"}}>{getMemberName(p.presenter)}</td>
                  <td style={{padding:"7px 8px"}}>{getMemberName(p.designer)}</td>
                  <td style={{padding:"7px 8px"}}>{getMemberName(p.editor)}</td>
                  <td style={{padding:"7px 8px",color:"#64748b"}}>{p.scriptDeadline?p.scriptDeadline.slice(5):"—"}</td>
                  <td style={{padding:"7px 8px",color:"#64748b"}}>{p.shootDate?p.shootDate.slice(5):"—"}</td>
                  <td style={{padding:"7px 8px",color:"#64748b"}}>{p.editDeadline?p.editDeadline.slice(5):"—"}</td>
                  <td style={{padding:"7px 8px"}} onClick={function(e){e.stopPropagation();}}>
                    <div style={{display:"flex",gap:4}}>
                      <button onClick={function(post){return function(e){e.stopPropagation();openEditForm(post);};}(p)} style={{padding:"3px 8px",background:"#eff6ff",color:"#3b82f6",border:"1px solid #bfdbfe",borderRadius:5,cursor:"pointer",fontSize:10,fontWeight:600,fontFamily:"inherit"}}>✏️ Edit</button>
                      <button onClick={function(pid){return function(e){e.stopPropagation();deletePlanPost(pid);};}(p.id)} style={{padding:"3px 8px",background:"#fee2e2",color:"#ef4444",border:"1px solid #fca5a5",borderRadius:5,cursor:"pointer",fontSize:10,fontWeight:600,fontFamily:"inherit"}}>🗑️</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── localStorage helpers ──────────────────────────────────────────────────────
var LS_KEYS = {
  posts:      "aiwibi_posts",
  imported:   "aiwibi_imported",
  planPosts:  "aiwibi_planPosts",
  photos:     "aiwibi_photos",
  calMonth:   "aiwibi_calMonth",
  planMonth:  "aiwibi_planMonth",
};
function lsGet(key, fallback) {
  try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch(e) { return fallback; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {}
}
function lsClear() {
  Object.values(LS_KEYS).forEach(function(k){ try { localStorage.removeItem(k); } catch(e){} });
}

export default function Dashboard() {
  // ── STATE — all initialised from localStorage ─────────────────────────────
  var s1  = useState(function(){ return lsGet(LS_KEYS.posts, ALL_POSTS); });
  var posts = s1[0]; var setPosts = s1[1];

  var s2  = useState("summary");  var tab   = s2[0]; var setTab   = s2[1];
  var s3  = useState(null);       var calDay= s3[0]; var setCalDay= s3[1];

  var s3b = useState(function(){ return lsGet(LS_KEYS.calMonth, "2026-07"); });
  var calMonth= s3b[0]; var setCalMonth= s3b[1];

  var s4  = useState(null);       var empMod= s4[0]; var setEmpMod= s4[1];
  var s5  = useState(null);       var catMod= s5[0]; var setCatMod= s5[1];
  var s6  = useState(null);       var creMod= s6[0]; var setCreMod= s6[1];
  var s7  = useState("kamal");    var selMem= s7[0]; var setSelMem= s7[1];

  var s8  = useState(function(){ return lsGet(LS_KEYS.photos, {kamal:"",pratima:"",kritika:"",hasila:"",sabidya:"",pravash:"",youraj:"",adhik:""}); });
  var photos=s8[0]; var setPhotos=s8[1];

  var s9  = useState("All");      var fCat  = s9[0]; var setFCat  = s9[1];
  var s10 = useState("All");      var fType = s10[0];var setFType = s10[1];
  var s11 = useState("All");      var fMem  = s11[0];var setFMem  = s11[1];
  var s12 = useState("");         var srch  = s12[0];var setSrch  = s12[1];
  var s13 = useState("");         var csvTxt= s13[0];var setCsvTxt= s13[1];
  var s14 = useState("");         var csvErr= s14[0];var setCsvErr= s14[1];

  var s15 = useState(function(){ return lsGet(LS_KEYS.imported, false); });
  var imported=s15[0]; var setImported=s15[1];

  var s16 = useState(false);      var cpDone=s16[0]; var setCpDone= s16[1];

  // save indicator
  var s17 = useState(false); var saveFlash=s17[0]; var setSaveFlash=s17[1];

  // ── CONTENT PLANNER STATE ─────────────────────────────────────────────────
  var sp1 = useState(function(){ return lsGet(LS_KEYS.planMonth, "2026-08"); });
  var planMonth=sp1[0]; var setPlanMonth=sp1[1];

  var sp2 = useState(function(){ return lsGet(LS_KEYS.planPosts, []); });
  var planPosts=sp2[0]; var setPlanPosts=sp2[1];

  var sp3 = useState(null);      var planForm=sp3[0];  var setPlanForm=sp3[1];
  var sp4 = useState(null);      var editPlan=sp4[0];  var setEditPlan=sp4[1];
  var sp5 = useState(false);     var showApprove=sp5[0]; var setShowApprove=sp5[1];

  // ── AUTO-SAVE to localStorage whenever key data changes ───────────────────
  useEffect(function(){ lsSet(LS_KEYS.posts, posts); }, [posts]);
  useEffect(function(){ lsSet(LS_KEYS.imported, imported); }, [imported]);
  useEffect(function(){ lsSet(LS_KEYS.planPosts, planPosts); }, [planPosts]);
  useEffect(function(){ lsSet(LS_KEYS.calMonth, calMonth); }, [calMonth]);
  useEffect(function(){ lsSet(LS_KEYS.planMonth, planMonth); }, [planMonth]);
  useEffect(function(){
    // photos can be large (base64) — save only if total size < 4MB
    try {
      var str = JSON.stringify(photos);
      if (str.length < 4 * 1024 * 1024) { lsSet(LS_KEYS.photos, photos); }
    } catch(e) {}
  }, [photos]);

  // flash "Saved" indicator for 1.5 seconds whenever planPosts or posts change
  useEffect(function(){
    setSaveFlash(true);
    var t = setTimeout(function(){ setSaveFlash(false); }, 1500);
    return function(){ clearTimeout(t); };
  }, [posts, planPosts, photos]);

  // ── RESET all saved data ──────────────────────────────────────────────────
  function resetAll() {
    if (!window.confirm("Reset dashboard to sample data? This will clear all saved plans, imports and photos.")) return;
    lsClear();
    setPosts(ALL_POSTS);
    setPlanPosts([]);
    setPhotos({kamal:"",pratima:"",kritika:"",hasila:"",sabidya:"",pravash:"",youraj:"",adhik:""});
    setImported(false);
    setTab("summary");
  }

  var EMPTY_FORM = {
    plannedDate:"", cat:"Pant Diapers", type:"Video",
    format:"Product Benefit", theme:"", priority:"High",
    script:"", presenter:"", designer:"", editor:"", camera:"", postedBy:"hasila",
    scriptDeadline:"", shootDate:"", editDeadline:"",
    status:"Idea", notes:""
  };

  function openAddForm(ds) {
    setPlanForm(Object.assign({}, EMPTY_FORM, {plannedDate:ds||""}));
    setEditPlan(null);
  }
  function openEditForm(p) {
    setPlanForm(Object.assign({}, p));
    setEditPlan(p.id);
  }
  function savePlanPost() {
    if(!planForm.theme.trim()||!planForm.plannedDate){alert("Please fill Date and Theme.");return;}
    if(editPlan) {
      setPlanPosts(function(prev){return prev.map(function(p){return p.id===editPlan?Object.assign({},planForm,{id:editPlan}):p;});});
    } else {
      var newId = "PL"+(Date.now()%100000);
      setPlanPosts(function(prev){return prev.concat([Object.assign({},planForm,{id:newId,views:0,likes:0,comments:0,shares:0,saves:0,postingDate:"",delayReason:"",creativeImage:"",creativeType:planForm.type==="Video"?"video":"image",date:planForm.plannedDate,analyticsBy:"hasila"})]);});
    }
    setPlanForm(null); setEditPlan(null);
  }
  function deletePlanPost(id) {
    if(window.confirm("Delete this planned post?")) setPlanPosts(function(prev){return prev.filter(function(p){return p.id!==id;});});
  }
  function approvePlan() {
    var approved = planPosts.map(function(p){return Object.assign({},p,{status:p.status==="Idea"?"Planned":p.status});});
    setPosts(function(prev){
      var ids = approved.map(function(p){return p.id;});
      var existing = prev.filter(function(p){return ids.indexOf(p.id)<0;});
      return existing.concat(approved);
    });
    setShowApprove(false);
    alert("Plan approved and "+approved.length+" posts added to the Execution Calendar!");
  }

  var posted  = posts.filter(function(p){return p.status==="Posted";});
  var delayed = posts.filter(function(p){return p.delayReason&&p.delayReason.trim();});
  var bstList = posts.filter(function(p){return isBoost(p,posts);});

  // Recompute scores dynamically from current posts
  var dynamicSC = computeScores(posts);

  var catStats = CATS.map(function(cat,i){
    var ps=posts.filter(function(p){return p.cat===cat;}), pub=ps.filter(function(p){return p.status==="Posted";});
    return {cat:cat,short:CSHORT[i],color:CCOLS[i],planned:ps.length,published:pub.length,views:pub.reduce(function(a,p){return a+p.views;},0),engRate:getAvgER(pub)};
  });

  var fmtStats = ["Product Benefit","Educational","Testimonial","Offer/Sales","Brand Trust"].map(function(fmt){
    var ps=posted.filter(function(p){return p.format===fmt;});
    return {fmt:fmt,count:ps.length,views:ps.reduce(function(a,p){return a+p.views;},0),engRate:getAvgER(ps)};
  });

  var ranking = TEAM.map(function(m){
    var sc=dynamicSC[m.id];
    return {id:m.id,name:m.name,role:m.role,avatar:m.avatar,overall:sc.overall,task:sc.taskScore,time:sc.timeScore,quality:sc.qualityTotal,perf:sc.perfContrib,collab:sc.collab};
  }).sort(function(a,b){return b.overall-a.overall;});

  // Dynamic top performer
  var topPerformer = ranking.length ? ranking[0] : null;

  var filtered = posts.filter(function(p){
    var mc=fCat==="All"||p.cat===fCat;
    var mt=fType==="All"||p.type===fType;
    var mm=fMem==="All"||[p.script,p.presenter,p.designer,p.editor,p.camera,p.postedBy].indexOf(fMem)>=0;
    var ms=srch===""||p.theme.toLowerCase().indexOf(srch.toLowerCase())>=0||p.id.toLowerCase().indexOf(srch.toLowerCase())>=0;
    return mc&&mt&&mm&&ms;
  });

  function gPhoto(id){ return photos[id]||null; }

  var TABS = [
    {id:"summary",l:"Executive Summary"},
    {id:"planner",l:"📅 Content Planner"},
    {id:"calendar",l:"📊 Execution Calendar"},
    {id:"categories",l:"Categories"},
    {id:"formats",l:"Formats"},
    {id:"scorecards",l:"Team Scorecards"},
    {id:"matrix",l:"Responsibility Matrix"},
    {id:"ranking",l:"Team Ranking"},
    {id:"posts",l:"Post Analytics"},
    {id:"boost",l:"Boost Candidates"},
    {id:"pipeline",l:"Pipeline"},
    {id:"owner",l:"Owner Panel"},
    {id:"importer",l:"📥 Import"},
    {id:"photos",l:"📸 Photos"},
  ];

  var scm = dynamicSC[selMem] || SC[selMem];
  var radD = [{m:"Task",v:scm.taskScore},{m:"Time",v:scm.timeScore},{m:"Quality",v:scm.qualityTotal},{m:"Perf",v:scm.perfContrib},{m:"Collab",v:scm.collab}];

  return (
    <div style={{fontFamily:"Inter,system-ui,sans-serif",background:"#f8fafc",minHeight:"100vh",fontSize:13,color:"#1e293b"}}>

      {empMod && <EmpModal memberId={empMod} posts={posts} photos={photos} scMap={dynamicSC} onClose={function(){setEmpMod(null);}} />}
      {catMod && <CatModal catName={catMod} posts={posts} onClose={function(){setCatMod(null);}} />}
      {creMod && <CreativeModal post={creMod} allPosts={posts} onClose={function(){setCreMod(null);}} />}

      {/* Header */}
      <div style={{background:"#fff",borderBottom:"1px solid #e5e7eb",padding:"11px 20px",display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",position:"sticky",top:0,zIndex:200}}>
        <div style={{width:34,height:34,borderRadius:8,background:"#3b82f6",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14}}>A</div>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:15}}>Aiwibi Content Team Dashboard</div>
          <div style={{fontSize:11,color:"#64748b"}}>Shubham Healthcare Products Pvt. Ltd. · 2026</div>
        </div>
        {saveFlash && (
          <span style={{fontSize:11,padding:"4px 10px",borderRadius:6,fontWeight:600,background:"#dcfce7",color:"#166534",transition:"opacity 0.3s"}}>
            💾 Saved
          </span>
        )}
        <span style={{fontSize:11,padding:"4px 10px",borderRadius:6,fontWeight:600,background:imported?"#dcfce7":"#fef9c3",color:imported?"#166534":"#854d0e"}}>
          {imported?"✓ Live Data – "+posts.length+" posts":"Sample Data – "+posts.length+" posts"}
        </span>
        <button onClick={resetAll} style={{fontSize:11,padding:"4px 10px",borderRadius:6,border:"1px solid #fca5a5",background:"#fee2e2",color:"#991b1b",cursor:"pointer",fontWeight:600}}>🔄 Reset</button>
      </div>

      {/* Tabs */}
      <div style={{background:"#fff",borderBottom:"1px solid #e5e7eb",overflowX:"auto",display:"flex",padding:"0 12px",position:"sticky",top:57,zIndex:199}}>
        {TABS.map(function(t){
          return (
            <button key={t.id} onClick={function(){setTab(t.id);}} style={{padding:"10px 12px",border:"none",background:"none",cursor:"pointer",fontSize:11,fontWeight:tab===t.id?700:400,color:tab===t.id?"#3b82f6":"#64748b",borderBottom:tab===t.id?"2px solid #3b82f6":"2px solid transparent",whiteSpace:"nowrap",fontFamily:"inherit"}}>
              {t.l}
            </button>
          );
        })}
      </div>

      <div style={{padding:"18px 20px",maxWidth:1200,margin:"0 auto"}}>

        {/* SUMMARY */}
        {tab==="summary" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Executive Summary – All Months 2026 ({posts.length} posts total)</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:9,marginBottom:18}}>
              <KpiCard label="Total Posts" value={posts.length} />
              <KpiCard label="Published" value={posted.length} color="#22c55e" />
              <KpiCard label="Total Views" value={posted.reduce(function(a,p){return a+p.views;},0).toLocaleString()} color="#8b5cf6" />
              <KpiCard label="Total Likes" value={posted.reduce(function(a,p){return a+p.likes;},0).toLocaleString()} color="#ec4899" />
              <KpiCard label="Total Shares" value={posted.reduce(function(a,p){return a+p.shares;},0).toLocaleString()} color="#14b8a6" />
              <KpiCard label="Avg ER" value={getAvgER(posted)+"%"} />
              <KpiCard label="Delayed" value={delayed.length} color="#ef4444" />
              <KpiCard label="Boost Candidates" value={bstList.length} color="#f97316" />
              <KpiCard label="Top Performer" value={topPerformer ? topPerformer.name.split(" ")[0]+" "+topPerformer.name.split(" ")[1] : "—"} sub={topPerformer ? topPerformer.overall+"/100" : ""} color="#3b82f6" />
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
              <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
                <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>Views by Category</div>
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={[...catStats].sort(function(a,b){return b.views-a.views;})} margin={{top:0,right:8,left:0,bottom:18}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="short" tick={{fontSize:10}} angle={-25} textAnchor="end" />
                    <YAxis tick={{fontSize:10}} tickFormatter={function(v){return v>=1000?(v/1000).toFixed(0)+"k":v;}} />
                    <Tooltip formatter={function(v){return v.toLocaleString();}} />
                    <Bar dataKey="views" radius={[4,4,0,0]}>
                      {[...catStats].sort(function(a,b){return b.views-a.views;}).map(function(c,i){return <Cell key={i} fill={c.color} />;}) }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
                <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>ER by Category</div>
                <ResponsiveContainer width="100%" height={190}>
                  <BarChart data={catStats} margin={{top:0,right:8,left:0,bottom:18}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="short" tick={{fontSize:10}} angle={-25} textAnchor="end" />
                    <YAxis tick={{fontSize:10}} />
                    <Tooltip />
                    <Bar dataKey="engRate" fill="#8b5cf6" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
              <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>Team – click any row to open profile</div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    {["Member","Role","Score","Rating"].map(function(h){return <th key={h} style={{padding:"8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb"}}>{h}</th>;})}
                  </tr>
                </thead>
                <tbody>
                  {ranking.map(function(m,i){
                    var b = getBadge(m.overall);
                    return (
                      <tr key={m.id} style={{borderBottom:"0.5px solid #f1f5f9",cursor:"pointer"}} onClick={function(){setEmpMod(m.id);}}
                        onMouseEnter={function(e){e.currentTarget.style.background="#eff6ff";}}
                        onMouseLeave={function(e){e.currentTarget.style.background="";}} >
                        <td style={{padding:"8px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <Avatar photo={gPhoto(m.id)} avatar={m.avatar} size={28} />
                            <b>{m.name}</b>
                          </div>
                        </td>
                        <td style={{padding:"8px",color:"#64748b"}}>{m.role}</td>
                        <td style={{padding:"8px",fontWeight:700,fontSize:15,color:b.c}}>{m.overall}</td>
                        <td style={{padding:"8px"}}><ScoreBadge score={m.overall} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ═══ CONTENT PLANNER ═══ */}
        {tab==="planner" && (
          <ContentPlanner
            photos={photos}
            onApprove={function(plannedList){
              var approved = plannedList.map(function(p){
                return Object.assign({}, p, {
                  status: p.status === "Idea" ? "Planned" : p.status,
                  date: p.plannedDate,
                  postingDate: p.postingDate || "",
                  views: p.views || 0,
                  likes: p.likes || 0,
                  comments: p.comments || 0,
                  shares: p.shares || 0,
                  saves: p.saves || 0,
                  delayReason: p.delayReason || "",
                  creativeImage: p.creativeImage || "",
                  creativeType: p.type === "Video" ? "video" : "image"
                });
              });
              setPosts(function(prev){
                var ids = approved.map(function(p){ return p.id; });
                return prev.filter(function(p){ return ids.indexOf(p.id) < 0; }).concat(approved);
              });
              setCalMonth(planMonth || "2026-08");
              setTab("calendar");
            }}
          />
        )}


        {/* ═══ EXECUTION CALENDAR ═══ */}
        {tab==="calendar" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>Content Calendar 2026</div>

            {/* Month selector */}
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,flexWrap:"wrap"}}>
              <div style={{fontWeight:600,fontSize:13,color:"#374151"}}>Select Month:</div>
              <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                {[
                  {val:"2026-07",label:"July"},
                  {val:"2026-08",label:"August"},
                  {val:"2026-09",label:"September"},
                  {val:"2026-10",label:"October"},
                  {val:"2026-11",label:"November"},
                  {val:"2026-12",label:"December"},
                ].map(function(m){
                  var isActive = calMonth === m.val;
                  return (
                    <button key={m.val} onClick={function(){setCalMonth(m.val);setCalDay(null);}}
                      style={{padding:"7px 14px",border:isActive?"2px solid #3b82f6":"1px solid #e5e7eb",borderRadius:8,background:isActive?"#3b82f6":"#fff",color:isActive?"#fff":"#374151",cursor:"pointer",fontSize:12,fontWeight:isActive?700:400,fontFamily:"inherit",transition:"all 0.15s"}}>
                      {m.label}
                    </button>
                  );
                })}
              </div>
              <div style={{marginLeft:"auto",background:"#f1f5f9",borderRadius:8,padding:"6px 14px",fontSize:12,color:"#475569",fontWeight:600}}>
                {["January","February","March","April","May","June","July","August","September","October","November","December"][parseInt(calMonth.split("-")[1])-1]} 2026
              </div>
            </div>

            {/* Legend */}
            <div style={{display:"flex",gap:10,marginBottom:12,flexWrap:"wrap",fontSize:11,alignItems:"center"}}>
              {[{c:"#22c55e",l:"Posted"},{c:"#f59e0b",l:"In Progress"},{c:"#ef4444",l:"Delayed"},{c:"#f97316",l:"Boost"}].map(function(x){
                return <span key={x.l} style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:2,background:x.c,display:"inline-block"}} />{x.l}</span>;
              })}
              <span style={{marginLeft:"auto",color:"#64748b",fontStyle:"italic"}}>👆 Click any day to see posts</span>
            </div>

            {/* Day headers */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:4}}>
              {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(function(d){
                return <div key={d} style={{textAlign:"center",fontSize:11,fontWeight:700,color:"#64748b",padding:"5px 0",background:"#f1f5f9",borderRadius:5}}>{d}</div>;
              })}
            </div>

            {/* Calendar grid */}
            {(function(){
              var yr  = parseInt(calMonth.split("-")[0]);
              var mo  = parseInt(calMonth.split("-")[1]);
              var daysInMonth = new Date(yr, mo, 0).getDate();
              var firstDay    = new Date(yr, mo-1, 1).getDay(); // 0=Sun
              var monthStr    = calMonth; // e.g. "2026-08"

              return (
                <div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4}}>
                    {Array.from({length:firstDay},function(_,i){return <div key={"sp"+i} />;}) }
                    {Array.from({length:daysInMonth},function(_,i){
                      var day = i+1;
                      var ds  = monthStr+"-"+String(day).padStart(2,"0");
                      var dp  = posts.filter(function(p){return p.plannedDate===ds;});
                      var hd  = dp.some(function(p){return p.delayReason&&p.delayReason.trim();});
                      var ap  = dp.length>0 && dp.every(function(p){return p.status==="Posted";});
                      var hb  = dp.some(function(p){return isBoost(p,posts);});
                      var bc  = hb?"#f97316":hd?"#ef4444":ap?"#22c55e":dp.length>0?"#f59e0b":"#e2e8f0";
                      var sel = calDay===ds;
                      var today = new Date();
                      var isToday = today.getFullYear()===yr && today.getMonth()+1===mo && today.getDate()===day;
                      return (
                        <div key={day}
                          onClick={function(){ if(dp.length>0){ setCalDay(sel?null:ds); } }}
                          style={{
                            background:sel?bc+"18":dp.length>0?"#fff":"#f8fafc",
                            border:"2px solid "+(isToday?"#3b82f6":dp.length>0?bc:"#e2e8f0"),
                            borderRadius:8, padding:"8px 7px", minHeight:82,
                            cursor:dp.length>0?"pointer":"default",
                            boxShadow:sel?"0 4px 14px "+bc+"55":"none",
                            transition:"all 0.15s",
                            position:"relative",
                          }}>
                          <div style={{fontWeight:700,fontSize:13,color:sel?bc:isToday?"#3b82f6":"#1e293b",marginBottom:3,display:"flex",alignItems:"center",gap:4}}>
                            {day}
                            {isToday && <span style={{fontSize:8,background:"#3b82f6",color:"#fff",padding:"1px 4px",borderRadius:3,fontWeight:700}}>TODAY</span>}
                          </div>
                          {dp.length>0 ? (
                            <div>
                              <div style={{fontSize:10,color:"#64748b",marginBottom:2,fontWeight:500}}>{dp.length} post{dp.length>1?"s":""}</div>
                              <div style={{fontSize:10,color:"#94a3b8",marginBottom:4}}>🎬{dp.filter(function(p){return p.type==="Video";}).length} 🖼{dp.filter(function(p){return p.type==="Graphic";}).length}</div>
                              <div style={{display:"flex",flexWrap:"wrap",gap:2}}>
                                {dp.slice(0,2).map(function(p){
                                  return <span key={p.id} style={{fontSize:9,background:p.status==="Posted"?"#dcfce7":p.delayReason?"#fee2e2":"#fef9c3",color:p.status==="Posted"?"#166534":p.delayReason?"#991b1b":"#854d0e",padding:"1px 4px",borderRadius:3,fontWeight:600}}>{p.cat.split(" ")[0]}</span>;
                                })}
                                {dp.length>2&&<span style={{fontSize:9,color:"#94a3b8"}}>+{dp.length-2}</span>}
                              </div>
                              {sel && <div style={{fontSize:9,color:bc,fontWeight:700,marginTop:3,textAlign:"center"}}>▼ open</div>}
                            </div>
                          ) : (
                            <div style={{fontSize:9,color:"#d1d5db",marginTop:4}}>—</div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Month summary bar */}
                  <div style={{marginTop:14,background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:"12px 16px",display:"flex",gap:16,flexWrap:"wrap",fontSize:12}}>
                    <div style={{fontWeight:700,color:"#374151"}}>
                      {["January","February","March","April","May","June","July","August","September","October","November","December"][mo-1]} Summary
                    </div>
                    {(function(){
                      var mPosts = posts.filter(function(p){return p.plannedDate&&p.plannedDate.startsWith(monthStr);});
                      var mPosted = mPosts.filter(function(p){return p.status==="Posted";});
                      var mDelay  = mPosts.filter(function(p){return p.delayReason&&p.delayReason.trim();});
                      var mViews  = mPosted.reduce(function(a,p){return a+p.views;},0);
                      var mBoost  = mPosts.filter(function(p){return isBoost(p,posts);});
                      return [
                        ["📋 Total Posts",mPosts.length,"#374151"],
                        ["✅ Posted",mPosted.length,"#22c55e"],
                        ["⚠️ Delayed",mDelay.length,"#ef4444"],
                        ["👁 Total Views",mViews.toLocaleString(),"#8b5cf6"],
                        ["🚀 Boost Candidates",mBoost.length,"#f97316"],
                      ].map(function(row){
                        return (
                          <div key={row[0]} style={{display:"flex",flexDirection:"column",alignItems:"center",background:"#f8fafc",borderRadius:8,padding:"8px 14px",minWidth:80,textAlign:"center"}}>
                            <div style={{fontWeight:700,fontSize:15,color:row[2]}}>{row[1]}</div>
                            <div style={{fontSize:10,color:"#64748b",marginTop:2}}>{row[0]}</div>
                          </div>
                        );
                      });
                    })()}
                    {posts.filter(function(p){return p.plannedDate&&p.plannedDate.startsWith(monthStr);}).length===0 && (
                      <div style={{color:"#94a3b8",fontSize:12,fontStyle:"italic"}}>No posts planned for this month yet. Import data to populate this calendar.</div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Day detail panel */}
            {calDay && (
              <DayPanel ds={calDay} posts={posts} onClose={function(){setCalDay(null);}} setTab={setTab} setCatModal={setCatMod} setCreativeModal={setCreMod} />
            )}
          </div>
        )}

        {/* CATEGORIES */}
        {tab==="categories" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>Product Category Performance</div>
            <div style={{fontSize:12,color:"#64748b",marginBottom:14}}>Click any card for detailed analysis</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:10,marginBottom:18}}>
              {catStats.map(function(c){
                return (
                  <div key={c.cat} style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,borderTop:"3px solid "+c.color,cursor:"pointer",transition:"all 0.2s"}}
                    onMouseEnter={function(e){e.currentTarget.style.boxShadow="0 8px 24px "+c.color+"44";e.currentTarget.style.transform="translateY(-2px)";}}
                    onMouseLeave={function(e){e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="translateY(0)";}}>
                    <div style={{fontSize:11,color:"#64748b",marginBottom:4}}>{c.cat}</div>
                    <div style={{fontSize:22,fontWeight:700,color:c.color,marginBottom:2}}>{c.views.toLocaleString()}</div>
                    <div style={{fontSize:11,color:"#94a3b8",marginBottom:10}}>views</div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4,fontSize:11,marginBottom:10}}>
                      <div><span style={{color:"#64748b"}}>Posts: </span><b>{c.published}</b></div>
                      <div><span style={{color:"#64748b"}}>ER: </span><b>{c.engRate}%</b></div>
                    </div>
                    <button onClick={function(){setCatMod(c.cat);}} style={{width:"100%",padding:"7px",background:c.color,color:"#fff",border:"none",borderRadius:7,cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"inherit"}}>📊 View Details</button>
                  </div>
                );
              })}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
                <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>Posts by Category</div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={catStats} dataKey="published" nameKey="cat" cx="50%" cy="50%" outerRadius={75} label={function(x){return x.name.split(" ")[0]+": "+x.published;}} labelLine={false}>
                      {catStats.map(function(c,i){return <Cell key={i} fill={c.color} />;}) }
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
                <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>Views by Category</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[...catStats].sort(function(a,b){return b.views-a.views;})} layout="vertical" margin={{top:0,right:16,left:8,bottom:0}}>
                    <XAxis type="number" tick={{fontSize:10}} tickFormatter={function(v){return (v/1000).toFixed(0)+"k";}} />
                    <YAxis type="category" dataKey="cat" tick={{fontSize:10}} width={90} />
                    <Tooltip formatter={function(v){return v.toLocaleString();}} />
                    <Bar dataKey="views" radius={[0,4,4,0]}>
                      {[...catStats].sort(function(a,b){return b.views-a.views;}).map(function(c,i){return <Cell key={i} fill={c.color} />;}) }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* FORMATS */}
        {tab==="formats" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Content Format Performance</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:9,marginBottom:18}}>
              {fmtStats.map(function(f,i){
                var cols=["#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6"];
                return (
                  <div key={f.fmt} style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14,borderLeft:"3px solid "+cols[i]}}>
                    <div style={{fontSize:11,color:"#64748b",marginBottom:3}}>{f.fmt}</div>
                    <div style={{fontSize:18,fontWeight:700,color:cols[i]}}>{f.views.toLocaleString()}</div>
                    <div style={{fontSize:11,color:"#94a3b8"}}>{f.engRate}% ER · {f.count} posts</div>
                  </div>
                );
              })}
            </div>
            <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:14}}>
              <div style={{fontWeight:600,fontSize:13,marginBottom:10}}>Format Comparison</div>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={fmtStats} margin={{top:0,right:28,left:0,bottom:38}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="fmt" tick={{fontSize:10}} angle={-30} textAnchor="end" />
                  <YAxis yAxisId="l" tick={{fontSize:10}} tickFormatter={function(v){return v>=1000?(v/1000).toFixed(0)+"k":v;}} />
                  <YAxis yAxisId="r" orientation="right" tick={{fontSize:10}} tickFormatter={function(v){return v+"%";}} />
                  <Tooltip /><Legend wrapperStyle={{fontSize:11}} />
                  <Bar yAxisId="l" dataKey="views" name="Views" fill="#3b82f6" radius={[4,4,0,0]} />
                  <Bar yAxisId="r" dataKey="engRate" name="ER%" fill="#10b981" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* SCORECARDS */}
        {tab==="scorecards" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>Team Scorecards</div>
            <div style={{fontSize:12,color:"#64748b",marginBottom:12}}>Click any scorecard to open full profile</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
              {TEAM.map(function(m){
                return (
                  <button key={m.id} onClick={function(){setSelMem(m.id);}} style={{padding:"6px 12px",borderRadius:8,border:selMem===m.id?"2px solid #3b82f6":"1px solid #e5e7eb",background:selMem===m.id?"#eff6ff":"#fff",color:selMem===m.id?"#1d4ed8":"#374151",cursor:"pointer",fontSize:12,fontWeight:selMem===m.id?700:400,fontFamily:"inherit"}}>
                    {m.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>
            {(function(){
              var m = TEAM.find(function(x){return x.id===selMem;});
              var s = dynamicSC[selMem] || SC[selMem];
              var b = getBadge(s.overall);
              var ns = getOwnerNote(s.ownerNote);
              return (
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                  <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:12,padding:18,cursor:"pointer"}}
                    onClick={function(){setEmpMod(selMem);}}
                    onMouseEnter={function(e){e.currentTarget.style.boxShadow="0 4px 18px rgba(59,130,246,0.15)";}}
                    onMouseLeave={function(e){e.currentTarget.style.boxShadow="none";}}>
                    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                      <Avatar photo={gPhoto(selMem)} avatar={m.avatar} size={52} />
                      <div>
                        <div style={{fontWeight:700,fontSize:15}}>{m.name}</div>
                        <div style={{fontSize:12,color:"#64748b"}}>{m.role}</div>
                        <span style={{fontSize:10,background:ns.bg,color:ns.c,padding:"2px 7px",borderRadius:4,fontWeight:600,marginTop:4,display:"inline-block"}}>{ns.l}</span>
                      </div>
                      <div style={{marginLeft:"auto",textAlign:"right"}}>
                        <div style={{fontSize:28,fontWeight:700,color:b.c}}>{s.overall}</div>
                        <ScoreBadge score={s.overall} />
                      </div>
                    </div>
                    {[["Task",s.taskScore,"#3b82f6"],["Timeliness",s.timeScore,"#f59e0b"],["Quality",s.qualityTotal,"#10b981"],["Performance",s.perfContrib,"#8b5cf6"],["Collaboration",s.collab,"#ec4899"]].map(function(row){
                      return (
                        <div key={row[0]} style={{marginBottom:8}}>
                          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:2}}>
                            <span>{row[0]}</span><span style={{fontWeight:700,color:row[2]}}>{row[1]}</span>
                          </div>
                          <div style={{background:"#f1f5f9",borderRadius:4,height:6}}>
                            <div style={{background:row[2],width:row[1]+"%",borderRadius:4,height:6}} />
                          </div>
                        </div>
                      );
                    })}
                    <div style={{marginTop:10,fontSize:11,color:"#3b82f6",fontWeight:600,textAlign:"center"}}>👆 Click to view full profile</div>
                  </div>
                  <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:12,padding:18}}>
                    <div style={{fontWeight:600,fontSize:13,marginBottom:8}}>Performance Radar</div>
                    <ResponsiveContainer width="100%" height={260}>
                      <RadarChart data={radD} cx="50%" cy="50%" outerRadius={95}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="m" tick={{fontSize:11}} />
                        <Radar dataKey="v" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.25} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* MATRIX */}
        {tab==="matrix" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Responsibility Matrix</div>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    {["Creative","ID","Theme","Cat","Type","Script","Presenter","Designer","Editor","Posted","Date","Delay","Views"].map(function(h){
                      return <th key={h} style={{padding:"8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"}}>{h}</th>;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {posts.map(function(p,i){
                    var ci = CATS.indexOf(p.cat);
                    return (
                      <tr key={p.id} style={{borderBottom:"0.5px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                        <td style={{padding:"5px 8px"}}><CreativeThumb post={p} onClick={function(){setCreMod(p);}} /></td>
                        <td style={{padding:"5px 8px",color:"#3b82f6",fontWeight:600}}>{p.id}</td>
                        <td style={{padding:"5px 8px",maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</td>
                        <td style={{padding:"5px 8px"}}><span style={{background:CCOLS[ci]+"22",color:CCOLS[ci],padding:"2px 5px",borderRadius:4,fontSize:10}}>{CSHORT[ci]}</span></td>
                        <td style={{padding:"5px 8px"}}>{p.type}</td>
                        <td style={{padding:"5px 8px"}}>{getMemberName(p.script)}</td>
                        <td style={{padding:"5px 8px"}}>{getMemberName(p.presenter)}</td>
                        <td style={{padding:"5px 8px"}}>{getMemberName(p.designer)}</td>
                        <td style={{padding:"5px 8px"}}>{getMemberName(p.editor)}</td>
                        <td style={{padding:"5px 8px"}}>{getMemberName(p.postedBy)}</td>
                        <td style={{padding:"5px 8px",color:"#64748b"}}>{p.plannedDate ? p.plannedDate.slice(5) : "—"}</td>
                        <td style={{padding:"5px 8px",color:p.delayReason?"#ef4444":"#22c55e"}}>{p.delayReason||"None"}</td>
                        <td style={{padding:"5px 8px",fontWeight:600}}>{p.views>0?p.views.toLocaleString():"—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* RANKING */}
        {tab==="ranking" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Team Ranking</div>
            {ranking.map(function(m,i){
              var b = getBadge(m.overall);
              var ns = getOwnerNote((dynamicSC[m.id]||SC[m.id]).ownerNote);
              return (
                <div key={m.id} onClick={function(){setEmpMod(m.id);}} style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:13,marginBottom:9,display:"flex",alignItems:"center",gap:12,cursor:"pointer",transition:"all 0.15s"}}
                  onMouseEnter={function(e){e.currentTarget.style.boxShadow="0 4px 14px rgba(59,130,246,0.12)";e.currentTarget.style.borderColor="#93c5fd";}}
                  onMouseLeave={function(e){e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor="#e5e7eb";}}>
                  <div style={{width:26,height:26,borderRadius:"50%",background:i<3?"#fef9c3":"#f1f5f9",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:i<3?"#854d0e":"#64748b",fontSize:13,flexShrink:0}}>{i+1}</div>
                  <Avatar photo={gPhoto(m.id)} avatar={m.avatar} size={40} />
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:4,flexWrap:"wrap"}}>
                      <span style={{fontWeight:700,fontSize:13}}>{m.name}</span>
                      <span style={{fontSize:11,color:"#64748b"}}>{m.role}</span>
                      <ScoreBadge score={m.overall} />
                      <span style={{fontSize:10,background:ns.bg,color:ns.c,padding:"1px 6px",borderRadius:4,fontWeight:600}}>{ns.l}</span>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:6,fontSize:11}}>
                      {[["Task",m.task,"#3b82f6"],["Time",m.time,"#f59e0b"],["Quality",m.quality,"#10b981"],["Perf",m.perf,"#8b5cf6"],["Collab",m.collab,"#ec4899"]].map(function(row){
                        return (
                          <div key={row[0]}>
                            <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}>
                              <span style={{color:"#64748b"}}>{row[0]}</span>
                              <span style={{color:row[2],fontWeight:700}}>{row[1]}</span>
                            </div>
                            <div style={{background:"#f1f5f9",borderRadius:3,height:4}}>
                              <div style={{background:row[2],width:row[1]+"%",borderRadius:3,height:4}} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div style={{textAlign:"center",minWidth:48}}>
                    <div style={{fontSize:24,fontWeight:700,color:b.c}}>{m.overall}</div>
                    <div style={{fontSize:10,color:"#94a3b8"}}>/100</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* POST ANALYTICS */}
        {tab==="posts" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>Post Analytics</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:10}}>
              <input placeholder="Search…" value={srch} onChange={function(e){setSrch(e.target.value);}} style={{padding:"6px 10px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12,minWidth:150}} />
              <select value={fCat} onChange={function(e){setFCat(e.target.value);}} style={{padding:"6px 9px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                <option value="All">All Categories</option>
                {CATS.map(function(c){return <option key={c}>{c}</option>;})}
              </select>
              <select value={fType} onChange={function(e){setFType(e.target.value);}} style={{padding:"6px 9px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                <option value="All">All Types</option><option>Video</option><option>Graphic</option>
              </select>
              <select value={fMem} onChange={function(e){setFMem(e.target.value);}} style={{padding:"6px 9px",border:"1px solid #e5e7eb",borderRadius:7,fontSize:12}}>
                <option value="All">All Members</option>
                {TEAM.map(function(m){return <option key={m.id} value={m.id}>{m.name}</option>;})}
              </select>
            </div>
            <div style={{fontSize:11,color:"#64748b",marginBottom:8}}>Showing {filtered.length} of {posts.length} · Click thumbnail to preview</div>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    {["Creative","ID","Date","Cat","Type","Theme","Views","Likes","ER%","Status","Boost","Delay"].map(function(h){
                      return <th key={h} style={{padding:"7px 8px",textAlign:"left",fontWeight:600,color:"#475569",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"}}>{h}</th>;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(function(p,i){
                    var e2 = getER(p);
                    var b2 = isBoost(p,posts);
                    var ci = CATS.indexOf(p.cat);
                    return (
                      <tr key={p.id} style={{borderBottom:"0.5px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                        <td style={{padding:"5px 8px"}}><CreativeThumb post={p} onClick={function(){setCreMod(p);}} /></td>
                        <td style={{padding:"5px 8px",color:"#3b82f6",fontWeight:600}}>{p.id}</td>
                        <td style={{padding:"5px 8px",color:"#64748b"}}>{p.date ? p.date.slice(5) : "—"}</td>
                        <td style={{padding:"5px 8px"}}>
                          <span style={{background:CCOLS[ci]+"22",color:CCOLS[ci],padding:"2px 5px",borderRadius:4,fontSize:10,cursor:"pointer"}} onClick={function(){setCatMod(p.cat);}}>
                            {CSHORT[ci]}
                          </span>
                        </td>
                        <td style={{padding:"5px 8px"}}>{p.type}</td>
                        <td style={{padding:"5px 8px",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.theme}</td>
                        <td style={{padding:"5px 8px",fontWeight:600}}>{p.views>0?p.views.toLocaleString():"—"}</td>
                        <td style={{padding:"5px 8px"}}>{p.likes>0?p.likes.toLocaleString():"—"}</td>
                        <td style={{padding:"5px 8px",fontWeight:600,color:e2>=8?"#22c55e":e2>=4?"#f59e0b":"#ef4444"}}>{p.views>0?e2+"%":"—"}</td>
                        <td style={{padding:"5px 8px"}}>
                          <span style={{background:p.status==="Posted"?"#dcfce7":"#fef9c3",color:p.status==="Posted"?"#166534":"#854d0e",padding:"1px 5px",borderRadius:4,fontSize:10}}>
                            {p.status}
                          </span>
                        </td>
                        <td style={{padding:"5px 8px"}}>
                          {b2 ? <span style={{background:"#fff7ed",color:"#c2410c",padding:"2px 5px",borderRadius:4,fontWeight:700,fontSize:10}}>YES</span> : <span style={{color:"#94a3b8"}}>No</span>}
                        </td>
                        <td style={{padding:"5px 8px",color:p.delayReason?"#ef4444":"#22c55e"}}>{p.delayReason||"None"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BOOST */}
        {tab==="boost" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:6}}>Boost Candidates</div>
            <div style={{background:"#fff7ed",border:"1px solid #fed7aa",borderRadius:8,padding:"9px 14px",fontSize:12,color:"#7c2d12",marginBottom:14}}>
              Views ≥ 1.5× type avg OR ER ≥ 1.25× category avg OR Shares ≥ 250
            </div>
            {bstList.length===0
              ? <div style={{color:"#94a3b8",padding:20}}>No boost candidates.</div>
              : bstList.map(function(p){
                var e2 = getER(p);
                var tv = getAvgViews(posts,p.type);
                var pc = p.views>=tv*2||p.shares>=350?"#ef4444":p.views>=tv*1.5||p.shares>=200?"#f59e0b":"#3b82f6";
                var prio = p.views>=tv*2||p.shares>=350?"High":p.views>=tv*1.5||p.shares>=200?"Medium":"Low";
                return (
                  <div key={p.id} style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:10,padding:13,marginBottom:10,display:"flex",gap:12}}>
                    <div style={{width:4,borderRadius:4,alignSelf:"stretch",background:pc,flexShrink:0}} />
                    <CreativeThumb post={p} onClick={function(){setCreMod(p);}} />
                    <div style={{flex:1}}>
                      <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:5,alignItems:"center"}}>
                        <span style={{fontWeight:700,fontSize:13}}>{p.theme}</span>
                        <span style={{background:CCOLS[CATS.indexOf(p.cat)]+"22",color:CCOLS[CATS.indexOf(p.cat)],padding:"2px 7px",borderRadius:4,fontSize:11}}>{p.cat}</span>
                        <span style={{background:pc+"22",color:pc,padding:"2px 7px",borderRadius:4,fontSize:11,fontWeight:700}}>{prio}</span>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,fontSize:12}}>
                        <div><span style={{color:"#64748b"}}>Views: </span><b>{p.views.toLocaleString()}</b></div>
                        <div><span style={{color:"#64748b"}}>ER: </span><b>{e2}%</b></div>
                        <div><span style={{color:"#64748b"}}>Shares: </span><b>{p.shares}</b></div>
                        <div><span style={{color:"#64748b"}}>Comments: </span><b>{p.comments}</b></div>
                      </div>
                    </div>
                  </div>
                );
              })
            }
          </div>
        )}

        {/* PIPELINE */}
        {tab==="pipeline" && (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Content Pipeline</div>
            <div style={{display:"flex",alignItems:"flex-end",gap:3,flexWrap:"wrap",marginBottom:20}}>
              {[{s:"Idea",n:8},{s:"Script",n:5},{s:"Design",n:6},{s:"Edit",n:4},{s:"Approval",n:3},{s:"Scheduled",n:2},{s:"Posted",n:119},{s:"Analyzed",n:98},{s:"Boosted",n:4}].map(function(item,i){
                var cols=["#8b5cf6","#3b82f6","#f59e0b","#10b981","#ec4899","#14b8a6","#22c55e","#64748b","#f97316"];
                var h = Math.max(36, Math.round(item.n/119*120));
                return (
                  <div key={item.s} style={{textAlign:"center",flex:1,minWidth:55}}>
                    <div style={{fontSize:13,fontWeight:700,color:cols[i],marginBottom:3}}>{item.n}</div>
                    <div style={{height:h,background:cols[i]+"22",border:"1px solid "+cols[i]+"44",borderRadius:"6px 6px 0 0",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
                      <div style={{height:Math.round(h*0.7),width:"60%",background:cols[i],borderRadius:"4px 4px 0 0"}} />
                    </div>
                    <div style={{fontSize:10,color:"#64748b",marginTop:3,lineHeight:1.3}}>{item.s}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* OWNER PANEL */}
        {tab==="owner" && (function(){
          // Data-driven insights
          var sortedRanking = Object.keys(dynamicSC).map(function(id){
            return {id:id, name:TEAM.find(function(t){return t.id===id;}).name, sc:dynamicSC[id]};
          }).sort(function(a,b){return b.sc.overall - a.sc.overall;});

          var topPerformers = sortedRanking.filter(function(x){return x.sc.overall >= 85;});
          var needsTraining = sortedRanking.filter(function(x){return x.sc.overall < 80 || x.sc.timeScore < 75;});
          var needsSupervision = sortedRanking.filter(function(x){return x.sc.overall < 78 || x.sc.timeScore < 72;});

          var delayedByMember = TEAM.map(function(m){
            var delays = posts.filter(function(p){
              return [p.script,p.presenter,p.designer,p.editor,p.camera,p.postedBy].indexOf(m.id)>=0 && p.delayReason && p.delayReason.trim();
            }).length;
            return {name:m.name.split(" ")[0]+" "+m.name.split(" ")[1], delays:delays};
          }).filter(function(x){return x.delays > 0;}).sort(function(a,b){return b.delays-a.delays;});

          var topCatsByViews = [...catStats].sort(function(a,b){return b.views-a.views;});
          var boostTop = bstList.slice(0,3);

          var cards = [
            {icon:"🏆",t:"Deserves Appreciation",c:"#22c55e",bg:"#dcfce7",
              items: topPerformers.length
                ? topPerformers.map(function(x){return x.name+" – Score "+x.sc.overall+"/100";})
                : ["All team members performing at expected levels"]},
            {icon:"📚",t:"Needs Training",c:"#f59e0b",bg:"#fef9c3",
              items: needsTraining.length
                ? needsTraining.map(function(x){return x.name+" – Score "+x.sc.overall+", Time "+x.sc.timeScore;})
                : ["No members flagged for training at this time"]},
            {icon:"👁",t:"Needs Supervision",c:"#ef4444",bg:"#fee2e2",
              items: delayedByMember.length
                ? delayedByMember.slice(0,3).map(function(x){return x.name+" – "+x.delays+" delayed posts";})
                : ["No significant delay patterns detected"]},
            {icon:"📊",t:"Category Focus",c:"#8b5cf6",bg:"#ede9fe",
              items: topCatsByViews.slice(-2).reverse().map(function(c){return c.cat+" – "+c.views.toLocaleString()+" views, "+c.engRate+"% ER";})
                .concat([topCatsByViews[0].cat+" – Top performing, "+topCatsByViews[0].views.toLocaleString()+" views"])},
            {icon:"📈",t:"Content to Increase",c:"#3b82f6",bg:"#dbeafe",
              items: fmtStats.sort(function(a,b){return b.views-a.views;}).slice(0,3).map(function(f){return f.fmt+" – "+f.views.toLocaleString()+" views, "+f.engRate+"% ER";})},
            {icon:"📉",t:"Content to Reduce",c:"#f97316",bg:"#fff7ed",
              items: fmtStats.sort(function(a,b){return a.views-b.views;}).slice(0,2).map(function(f){return f.fmt+" – Only "+f.views.toLocaleString()+" views avg";})
                .concat(["Low-ER posts under 4% ER: "+posted.filter(function(p){return getER(p)<4;}).length+" posts"])},
            {icon:"🚀",t:"Posts to Boost Now",c:"#ec4899",bg:"#fce7f3",
              items: boostTop.length
                ? boostTop.map(function(p){return p.theme.slice(0,40)+(p.theme.length>40?"…":"")+" – "+p.views.toLocaleString()+" views";})
                : ["No boost candidates at current threshold"]},
            {icon:"⚖️",t:"Workload Balance",c:"#64748b",bg:"#f1f5f9",
              items: (function(){
                var loads = TEAM.map(function(m){
                  var cnt = posts.filter(function(p){return [p.script,p.presenter,p.designer,p.editor,p.camera].indexOf(m.id)>=0;}).length;
                  return {name:m.name.split(" ")[0], cnt:cnt};
                }).sort(function(a,b){return b.cnt-a.cnt;});
                return [
                  "Highest load: "+loads[0].name+" ("+loads[0].cnt+" posts)",
                  "Lowest load: "+loads[loads.length-1].name+" ("+loads[loads.length-1].cnt+" posts)",
                  "Consider redistributing if gap > 20 posts"
                ];
              })()},
          ];

          return (
          <div>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>Owner Decision Panel – Data Driven</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {cards.map(function(card,i){
                return (
                  <div key={i} style={{background:card.bg,border:"1px solid "+card.c+"44",borderRadius:10,padding:14}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:9}}>
                      <span style={{fontSize:18}}>{card.icon}</span>
                      <span style={{fontWeight:700,fontSize:13,color:card.c}}>{card.t}</span>
                    </div>
                    <ul style={{margin:0,padding:"0 0 0 16px",fontSize:12,color:"#374151",lineHeight:1.8}}>
                      {card.items.map(function(item,j){return <li key={j}>{item}</li>;})}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          );
        })()}

        {/* IMPORTER */}
        {tab==="importer" && (
          <div style={{maxWidth:700}}>
            <div style={{fontWeight:700,fontSize:15,marginBottom:14}}>📥 Import Data</div>
            <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:12,padding:18,marginBottom:12}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:10}}>Step 1 – Download Excel Template</div>
              <button onClick={function(){
                if(!window.XLSX){alert("Loading, try again.");return;}
                var wb=window.XLSX.utils.book_new();
                var ws=window.XLSX.utils.aoa_to_sheet([["id","date","cat","type","format","theme","script","presenter","designer","editor","camera","postedBy","plannedDate","postingDate","status","delayReason","views","likes","comments","shares","saves","notes"],["P001","2026-07-01","Pant Diapers","Video","Product Benefit","Your post title","kamal","pratima","","adhik","youraj","hasila","2026-07-01","2026-07-01","Posted","",0,0,0,0,0,""]]);
                window.XLSX.utils.book_append_sheet(wb,ws,"Content Data");
                window.XLSX.writeFile(wb,"Aiwibi_Template.xlsx");
              }} style={{padding:"9px 18px",background:"#16a34a",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>
                📊 Download Excel Template
              </button>
            </div>
            <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:12,padding:18,marginBottom:12}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:10}}>Step 2 – Paste CSV Data</div>
              <textarea value={csvTxt} onChange={function(e){setCsvTxt(e.target.value);setCsvErr("");}} placeholder="Paste your CSV data here…" style={{width:"100%",minHeight:140,padding:11,border:"1px solid #e5e7eb",borderRadius:8,fontSize:11,fontFamily:"monospace",resize:"vertical",background:"#fafafa",boxSizing:"border-box"}} />
              {csvErr && <div style={{marginTop:7,padding:"9px 12px",background:"#fee2e2",border:"1px solid #fca5a5",borderRadius:8,fontSize:12,color:"#991b1b"}}>⚠️ {csvErr}</div>}
            </div>
            <div style={{background:"#fff",border:"0.5px solid #e5e7eb",borderRadius:12,padding:18}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:10}}>Step 3 – Import</div>
              {imported
                ? <div style={{padding:"13px",background:"#dcfce7",border:"1px solid #86efac",borderRadius:10,fontSize:13,color:"#166534",fontWeight:600}}>✅ Imported {posts.length} posts!</div>
                : <div style={{display:"flex",gap:8}}>
                    <button onClick={function(){
                      if(!csvTxt.trim()){setCsvErr("No data pasted.");return;}
                      try{
                        var ls=csvTxt.trim().split("\n").filter(function(l){return l.trim();});
                        if(ls.length<2){setCsvErr("Need at least 2 rows.");return;}
                        var hs=ls[0].split(",").map(function(h){return h.trim().replace(/^"|"$/g,"");});
                        var parsed=ls.slice(1).map(function(ln){
                          var vs=[],c="",q=false;
                          for(var i=0;i<ln.length;i++){if(ln[i]==='"'){q=!q;}else if(ln[i]===','&&!q){vs.push(c.trim());c="";}else{c+=ln[i];}}
                          vs.push(c.trim());
                          var o={};
                          hs.forEach(function(h,i){var v=(vs[i]||"").replace(/^"|"$/g,"").trim();o[h]=["views","likes","comments","shares","saves"].indexOf(h)>=0?parseInt(v)||0:v;});
                          return o;
                        }).filter(function(r){return r.id&&r.theme;});
                        if(!parsed.length){setCsvErr("No valid rows found.");return;}
                        setPosts(parsed);setImported(true);setCsvErr("");
                        setTimeout(function(){setTab("summary");},1200);
                      }catch(e){setCsvErr("Error: "+e.message);}
                    }} style={{padding:"11px 24px",background:"#7c3aed",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:700,fontSize:14,fontFamily:"inherit"}}>
                      Import into Dashboard
                    </button>
                    {csvTxt && <button onClick={function(){setCsvTxt("");setCsvErr("");}} style={{padding:"11px 16px",background:"#fff",color:"#ef4444",border:"1px solid #fca5a5",borderRadius:8,cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Clear</button>}
                  </div>
              }
            </div>
          </div>
        )}

        {/* PHOTOS */}
        {tab==="photos" && (
          <div style={{maxWidth:700}}>
            <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>📸 Team Photos</div>
            <div style={{fontSize:12,color:"#64748b",marginBottom:14}}>Click Upload Photo to select from your device. Shows instantly across all tabs.</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {TEAM.map(function(m){
                return (
                  <div key={m.id} style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:10,padding:14}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                      <Avatar photo={photos[m.id]} avatar={m.avatar} size={50} />
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:13}}>{m.name}</div>
                        <div style={{fontSize:11,color:"#64748b",marginBottom:4}}>{m.role}</div>
                        {photos[m.id]
                          ? <span style={{fontSize:10,background:"#dcfce7",color:"#166534",padding:"2px 7px",borderRadius:4,fontWeight:600}}>✓ Uploaded</span>
                          : <span style={{fontSize:10,background:"#fef9c3",color:"#854d0e",padding:"2px 7px",borderRadius:4}}>No photo</span>}
                      </div>
                    </div>
                    <div style={{display:"flex",gap:7}}>
                      <input type="file" accept="image/*" id={"ph-"+m.id} style={{display:"none"}}
                        onChange={function(mid){return function(e){
                          var f=e.target.files[0]; if(!f) return;
                          var r=new FileReader();
                          r.onload=function(ev){setPhotos(function(prev){var n=Object.assign({},prev);n[mid]=ev.target.result;return n;});};
                          r.readAsDataURL(f);
                        };}(m.id)} />
                      <label htmlFor={"ph-"+m.id} style={{flex:1,padding:"8px",background:"#7c3aed",color:"#fff",borderRadius:7,cursor:"pointer",fontSize:12,fontWeight:600,textAlign:"center",display:"block"}}>📷 Upload Photo</label>
                      {photos[m.id] && (
                        <button onClick={function(mid){return function(){setPhotos(function(prev){var n=Object.assign({},prev);n[mid]="";return n;});};}(m.id)} style={{padding:"8px 11px",background:"#fee2e2",color:"#ef4444",border:"none",borderRadius:7,cursor:"pointer",fontWeight:700,fontFamily:"inherit"}}>✕</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{marginTop:12,padding:"9px 14px",background:"#dcfce7",border:"1px solid #86efac",borderRadius:8,fontSize:11,color:"#166534"}}>
              💾 Photos are saved automatically to this browser. They will stay after refresh — but only on this device.
            </div>
          </div>
        )}

      </div>

      <div style={{textAlign:"center",padding:"14px 0",fontSize:11,color:"#94a3b8",borderTop:"1px solid #e5e7eb",marginTop:8}}>
        Aiwibi Content Team Dashboard · Shubham Healthcare Products Pvt. Ltd. · 2026 · 💾 Auto-saved to this browser
      </div>
    </div>
  );
}
