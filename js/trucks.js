const TRUCKS = [
  {
    id: 'heavy-duty',
    name: 'Titan X9000',
    type: 'Heavy Duty',
    tagline: 'Built for extreme loads',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80',
    description: 'Our flagship heavy-duty truck engineered for construction, mining, and industrial hauling. Reinforced chassis, 900HP engine, and advanced load management systems.',
    specs: [
      { label: 'Engine Power', value: '900 HP' },
      { label: 'Max Payload', value: '40 Tons' },
      { label: 'Range', value: '1,200 km' },
      { label: 'Torque', value: '3,200 Nm' }
    ],
    features: ['All-Terrain', '900HP Engine', 'Smart Load AI', 'Reinforced Frame']
  },
  {
    id: 'electric',
    name: 'Titan Volt E',
    type: 'Electric Fleet',
    tagline: 'Zero emissions. Maximum efficiency.',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&q=80',
    description: 'Next-generation electric fleet truck for urban logistics and sustainable transport. Silent operation, rapid charging, and fleet telematics built in.',
    specs: [
      { label: 'Battery Range', value: '500 km' },
      { label: 'Charge Time', value: '45 min' },
      { label: 'Max Payload', value: '26 Tons' },
      { label: 'Emissions', value: 'Zero' }
    ],
    features: ['Zero Emissions', 'Fast Charge', 'Fleet Telematics', 'Quiet Operation']
  },
  {
    id: 'long-haul',
    name: 'Titan Horizon',
    type: 'Long Haul',
    tagline: 'Cross continents without compromise',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80',
    description: 'Designed for long-distance freight with maximum fuel efficiency, driver comfort, and autonomous assist technology for highway operations.',
    specs: [
      { label: 'Fuel Efficiency', value: '32 L/100km' },
      { label: 'Max Range', value: '2,400 km' },
      { label: 'Cab Comfort', value: 'Premium' },
      { label: 'Assist Tech', value: 'Level 2' }
    ],
    features: ['Fuel Efficient', 'Driver Assist', 'Premium Cab', 'Highway Optimized']
  }
];
