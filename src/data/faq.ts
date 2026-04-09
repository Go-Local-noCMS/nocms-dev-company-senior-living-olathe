export interface FaqCategory {
  title: string;
  items: { question: string; answer: string }[];
}

export const faqCategories: FaqCategory[] = [
  {
    title: "Getting Started",
    items: [
      {
        question: "How do I know when it's time to consider senior living?",
        answer: "Common signs include difficulty managing daily activities like cooking or personal care, increased isolation, safety concerns at home such as falls, or caregiver burnout. We recommend scheduling a complimentary care assessment where our team can help evaluate needs and explore options together.",
      },
      {
        question: "What's the difference between independent living, assisted living, and memory care?",
        answer: "Independent living is for active seniors who want a maintenance-free lifestyle with resort-style amenities. Assisted living provides personalized support with daily activities while maintaining as much independence as possible. Memory care offers specialized, secure environments designed for those with Alzheimer's or dementia, with trained staff and structured programming.",
      },
      {
        question: "Can I tour a community before deciding?",
        answer: "Absolutely. We encourage families to visit, meet the team, join for a meal, and experience the atmosphere firsthand. We offer in-person and virtual tours seven days a week with no pressure or commitment required.",
      },
    ],
  },
  {
    title: "Costs & Planning",
    items: [
      {
        question: "How much does senior living at Golden Oaks cost?",
        answer: "Costs vary by care level, apartment size, and individual needs. Independent living typically starts from $3,200/month, assisted living from $4,500, and memory care from $5,800. Rates are all-inclusive covering housing, meals, activities, and care services. We're committed to full transparency — no hidden fees.",
      },
      {
        question: "Does Medicare or insurance cover senior living?",
        answer: "Medicare does not typically cover long-term residential care. However, long-term care insurance, veterans' benefits (VA Aid & Attendance), and certain Medicaid programs may help offset costs. Our financial advisors can help explore all available options for your family's situation.",
      },
      {
        question: "Are there additional fees beyond the monthly rate?",
        answer: "Our pricing is transparent and all-inclusive. The monthly rate covers your residence, three meals daily, utilities, housekeeping, activities, and the care level you've selected. Additional services like specialized therapies or salon services carry modest charges, always disclosed upfront before you commit.",
      },
    ],
  },
  {
    title: "Daily Life",
    items: [
      {
        question: "What does a typical day look like?",
        answer: "Every day is unique, and residents choose their own level of participation. A day might include morning exercise or yoga, chef-prepared breakfast, an art class or lecture, lunch with friends, a garden walk, happy hour, restaurant-style dinner, and evening entertainment or a movie. We offer 200+ activities monthly.",
      },
      {
        question: "Can residents personalize their living spaces?",
        answer: "Yes! We encourage residents to bring their own furniture, artwork, photos, and personal items to make their apartment feel truly like home. Our team can assist with arranging the space, and we accommodate most modifications for comfort and accessibility.",
      },
      {
        question: "What about dining and dietary needs?",
        answer: "Our executive chef prepares restaurant-quality meals three times daily using fresh, seasonal ingredients. We accommodate all dietary needs including vegetarian, vegan, gluten-free, diabetic-friendly, kosher, and halal options. A bistro is available for snacks and beverages throughout the day.",
      },
      {
        question: "Can family members visit at any time?",
        answer: "Family is central to everything we do. Visitors are welcome during generous visiting hours, and we offer guest suites for overnight stays, private dining rooms for celebrations, and beautiful outdoor spaces for gatherings. We also host regular family events and provide a digital portal for staying connected.",
      },
    ],
  },
  {
    title: "Care & Safety",
    items: [
      {
        question: "What are your staff-to-resident ratios?",
        answer: "We maintain an industry-leading 1:6 staff-to-resident ratio during the day, with 24/7 licensed nursing coverage. Our Memory Care program has even more dedicated staffing to ensure personalized attention and prompt response times for every resident.",
      },
      {
        question: "What happens if my loved one's needs change?",
        answer: "One of the greatest advantages of Golden Oaks is our continuum of care. If your loved one's needs evolve, they can seamlessly transition between Independent Living, Assisted Living, and Memory Care without leaving the community and friendships they've built. Our care team conducts regular assessments to ensure the right level of support.",
      },
    ],
  },
];
