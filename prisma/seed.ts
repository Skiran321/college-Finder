import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const colleges = [
    {
      name: "Indian Institute of Technology Bombay",
      location: "Mumbai, Maharashtra",
      city: "Mumbai", state: "Maharashtra",
      fees: 250000, rating: 4.8, type: "government", established: 1958,
      description: "IIT Bombay is one of India's premier engineering institutions known for excellence in technical education.",
      website: "https://www.iitb.ac.in",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 250000, seats: 120 },
        { name: "B.Tech Electrical Engineering", duration: "4 years", fees: 250000, seats: 100 },
        { name: "M.Tech AI & Data Science", duration: "2 years", fees: 50000, seats: 60 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 2800000, highestPackage: 25000000, placementRate: 95.5, topRecruiters: ["Google", "Microsoft", "Goldman Sachs", "DE Shaw"] }
      ]},
      reviews: { create: [
        { rating: 5, comment: "World class faculty and amazing research opportunities.", author: "Alumni 2023" },
        { rating: 4.5, comment: "Great campus life and excellent placement support.", author: "Current Student" }
      ]}
    },
    {
      name: "Indian Institute of Technology Delhi",
      location: "New Delhi, Delhi",
      city: "New Delhi", state: "Delhi",
      fees: 240000, rating: 4.9, type: "government", established: 1961,
      description: "IIT Delhi is among the top engineering institutions with outstanding research and industry connections.",
      website: "https://home.iitd.ac.in",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 240000, seats: 100 },
        { name: "B.Tech Electrical Engineering", duration: "4 years", fees: 240000, seats: 110 },
        { name: "M.Tech Machine Learning", duration: "2 years", fees: 50000, seats: 40 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 3000000, highestPackage: 30000000, placementRate: 96, topRecruiters: ["Google", "Microsoft", "Facebook", "Goldman Sachs"] }
      ]},
      reviews: { create: [
        { rating: 5, comment: "Best in class research and top tier placements.", author: "Alumni 2024" }
      ]}
    },
    {
      name: "National Institute of Technology Trichy",
      location: "Tiruchirappalli, Tamil Nadu",
      city: "Tiruchirappalli", state: "Tamil Nadu",
      fees: 180000, rating: 4.5, type: "government", established: 1964,
      description: "NIT Trichy is consistently ranked among the top NITs with strong industry connections.",
      website: "https://www.nitt.edu",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 180000, seats: 90 },
        { name: "B.Tech Mechanical Engineering", duration: "4 years", fees: 180000, seats: 120 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 1800000, highestPackage: 18000000, placementRate: 92, topRecruiters: ["Amazon", "Infosys", "TCS", "Wipro"] }
      ]},
      reviews: { create: [
        { rating: 4.5, comment: "Very good placement record and active student clubs.", author: "Alumni 2022" }
      ]}
    },
    {
      name: "BITS Pilani",
      location: "Pilani, Rajasthan",
      city: "Pilani", state: "Rajasthan",
      fees: 550000, rating: 4.6, type: "deemed", established: 1964,
      description: "BITS Pilani is a premier private engineering university with industry-integrated programs.",
      website: "https://www.bits-pilani.ac.in",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 550000, seats: 150 },
        { name: "B.Tech Electronics", duration: "4 years", fees: 550000, seats: 120 },
        { name: "MBA", duration: "2 years", fees: 700000, seats: 80 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 2200000, highestPackage: 20000000, placementRate: 93, topRecruiters: ["Google", "Microsoft", "Adobe", "Qualcomm"] }
      ]},
      reviews: { create: [
        { rating: 5, comment: "Practice school program gives amazing industry exposure.", author: "Alumni 2024" }
      ]}
    },
    {
      name: "Vellore Institute of Technology",
      location: "Vellore, Tamil Nadu",
      city: "Vellore", state: "Tamil Nadu",
      fees: 350000, rating: 4.2, type: "deemed", established: 1984,
      description: "VIT is one of India's largest private engineering universities with strong industry partnerships.",
      website: "https://vit.ac.in",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 350000, seats: 500 },
        { name: "B.Tech Information Technology", duration: "4 years", fees: 350000, seats: 300 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 750000, highestPackage: 10000000, placementRate: 85, topRecruiters: ["Infosys", "TCS", "Wipro", "Cognizant"] }
      ]},
      reviews: { create: [
        { rating: 4, comment: "Good infrastructure and decent placements for CSE.", author: "Student 2023" }
      ]}
    },
    {
      name: "SRM Institute of Science and Technology",
      location: "Chennai, Tamil Nadu",
      city: "Chennai", state: "Tamil Nadu",
      fees: 320000, rating: 4.0, type: "deemed", established: 1985,
      description: "SRM is a popular private engineering college with strong focus on placements.",
      website: "https://www.srmist.edu.in",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 320000, seats: 600 },
        { name: "B.Tech AI & ML", duration: "4 years", fees: 360000, seats: 200 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 650000, highestPackage: 8000000, placementRate: 82, topRecruiters: ["TCS", "Wipro", "HCL", "Zoho"] }
      ]},
      reviews: { create: [
        { rating: 4, comment: "Active placement cell and good campus facilities.", author: "Alumni 2023" }
      ]}
    },
    {
      name: "Manipal Institute of Technology",
      location: "Manipal, Karnataka",
      city: "Manipal", state: "Karnataka",
      fees: 420000, rating: 4.3, type: "deemed", established: 1957,
      description: "MIT Manipal is a well known private engineering college with a large alumni network.",
      website: "https://manipal.edu",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 420000, seats: 300 },
        { name: "B.Tech Mechatronics", duration: "4 years", fees: 420000, seats: 120 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 900000, highestPackage: 12000000, placementRate: 88, topRecruiters: ["Oracle", "Cisco", "Samsung", "Infosys"] }
      ]},
      reviews: { create: [
        { rating: 4.3, comment: "Great campus life and strong alumni network.", author: "Alumni 2023" }
      ]}
    },
    {
      name: "PSG College of Technology",
      location: "Coimbatore, Tamil Nadu",
      city: "Coimbatore", state: "Tamil Nadu",
      fees: 95000, rating: 4.1, type: "private", established: 1951,
      description: "PSG Tech is a highly reputed autonomous institution with strong industry ties in South India.",
      website: "https://www.psgtech.edu",
      courses: { create: [
        { name: "B.Tech Computer Science", duration: "4 years", fees: 95000, seats: 120 },
        { name: "B.Tech Mechanical Engineering", duration: "4 years", fees: 90000, seats: 120 },
      ]},
      placements: { create: [
        { year: 2024, avgPackage: 650000, highestPackage: 7000000, placementRate: 87, topRecruiters: ["Zoho", "TCS", "L&T", "Bosch"] }
      ]},
      reviews: { create: [
        { rating: 4, comment: "Excellent for core engineering branches and affordable fees.", author: "Alumni 2022" }
      ]}
    },
  ]

  for (const college of colleges) {
    await prisma.college.create({ data: college })
  }

  console.log('✅ Seeded 8 colleges successfully')
}

main().catch(console.error).finally(() => prisma.$disconnect())