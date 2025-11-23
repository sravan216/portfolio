const mongoose = require('mongoose');
const Project = require('../src/models/Project');
const Skill = require('../src/models/Skill');
const Experience = require('../src/models/Experience');
const Achievement = require('../src/models/Achievement');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Experience.deleteMany({});
    await Achievement.deleteMany({});

    // Seed Projects
    const projects = await Project.insertMany([
      {
        title: 'Student Performance Predictor',
        description: 'Full-stack MERN application with ML integration for predicting student performance. Features React + Tailwind frontend, FastAPI backend, and MongoDB Atlas. Achieved 89% accuracy using tuned Random Forest model.',
        techStack: ['React', 'Tailwind CSS', 'FastAPI', 'MongoDB', 'Python', 'Random Forest', 'XGBoost', 'Docker'],
        category: 'ML',
        featured: true,
        links: {
          github: 'https://github.com/Codequirk/Student_Performance_Predictor',
          live: ''
        },
        order: 1
      },
      {
        title: 'Night-time Road Obstacle Detection',
        description: 'Computer vision project using YOLOv8 and OpenCV for real-time obstacle detection in low-light conditions. Implements advanced image processing techniques for enhanced night vision.',
        techStack: ['Python', 'YOLOv8', 'OpenCV', 'Computer Vision'],
        category: 'ML',
        featured: true,
        links: {
          github: 'https://github.com/sravan216/road-obstacle',
          live: ''
        },
        order: 2
      }
    ]);

    // Seed Skills
    const skills = await Skill.insertMany([
      // Programming Languages
      { name: 'Python', category: 'Backend', level: 90, order: 1 },
      { name: 'Java', category: 'Backend', level: 80, order: 2 },
      { name: 'C', category: 'Backend', level: 75, order: 3 },
      { name: 'JavaScript', category: 'Frontend', level: 85, order: 4 },
      
      // Frontend
      { name: 'React', category: 'Frontend', level: 85, order: 5 },
      { name: 'HTML/CSS', category: 'Frontend', level: 90, order: 6 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 80, order: 7 },
      
      // Backend & Database
      { name: 'FastAPI', category: 'Backend', level: 85, order: 8 },
      { name: 'MongoDB', category: 'Database', level: 80, order: 9 },
      
      // ML & AI
      { name: 'Machine Learning', category: 'Other', level: 85, order: 10 },
      { name: 'Random Forest', category: 'Other', level: 85, order: 11 },
      { name: 'XGBoost', category: 'Other', level: 80, order: 12 },
      { name: 'SVM', category: 'Other', level: 75, order: 13 },
      { name: 'YOLOv8', category: 'Other', level: 80, order: 14 },
      { name: 'OpenCV', category: 'Other', level: 75, order: 15 },
      
      // Tools
      { name: 'Git/GitHub', category: 'Tools', level: 85, order: 16 },
      { name: 'VS Code', category: 'Tools', level: 90, order: 17 },
      { name: 'Docker', category: 'Tools', level: 70, order: 18 }
    ]);

    // Seed Experience/Education
    const experiences = await Experience.insertMany([
      {
        title: 'B.E. in Artificial Intelligence & Data Science',
        company: 'CMR Institute of Technology',
        location: 'Bengaluru, Karnataka',
        startDate: new Date('2023-08-01'),
        endDate: new Date('2027-06-01'),
        current: true,
        description: 'Pursuing Bachelor of Engineering with focus on AI, Machine Learning, and Data Science. Working on multiple full-stack and ML projects.',
        responsibilities: [
          'Developing full-stack MERN applications with ML integration',
          'Building computer vision projects using YOLOv8 and OpenCV',
          'Learning advanced ML algorithms and model optimization',
          'Studying NPTEL Machine Learning course from IIT Kharagpur'
        ],
        order: 1
      }
    ]);

    // Seed Achievements
    const achievements = await Achievement.insertMany([
      {
        title: 'Student Performance Predictor - 89% Accuracy',
        description: 'Achieved 89% accuracy in predicting student performance using tuned Random Forest model with comprehensive feature engineering.',
        date: new Date('2024-11-01'),
        category: 'Award',
        order: 1
      },
      {
        title: 'Full-Stack MERN Developer',
        description: 'Successfully built and deployed multiple full-stack applications using MongoDB, Express, React, and Node.js with ML integration.',
        date: new Date('2024-10-01'),
        category: 'Other',
        order: 2
      }
    ]);

    console.log('✅ Data seeded successfully!');
    console.log(`- ${projects.length} projects`);
    console.log(`- ${skills.length} skills`);
    console.log(`- ${experiences.length} experiences`);
    console.log(`- ${achievements.length} achievements`);
    
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
