import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/project2.png";
import project3 from "../assets/projects/project3.png";

export const HERO_CONTENT = `Backend-focused Full Stack Software Engineer with experience building RESTful APIs and developing scalable applications using Java, Spring Boot, Hibernate, MySQL, and MongoDB. Skilled in React, Angular, and modern JavaScript, with hands-on experience in database optimization, debugging production issues, and building maintainable software. Passionate about solving engineering problems and continuously improving application performance and reliability.`;

export const ABOUT_TEXT = `I am a Full Stack Software Engineer with a strong focus on backend development, specializing in Java, Spring Boot, Hibernate, and database technologies such as MySQL and MongoDB. I have experience developing and maintaining RESTful APIs, optimizing database queries, troubleshooting production issues, and building reliable application features. Alongside backend engineering, I work with React, Angular, JavaScript, HTML, and CSS to build complete web applications. I enjoy understanding problems at a deeper level, writing clean and maintainable code, and continuously strengthening my software engineering skills.`;

export const PROJECTS = [
  {
    id: 1,
    title: "RealEstatePRO",
    image: project1,
    description:
      "RealEstatePRO is a full-stack real estate platform with a React frontend and a Java Spring Boot backend. The backend follows a layered architecture using Spring Boot, Spring Data JPA, Hibernate, and MySQL. It provides RESTful APIs for user authentication, property listings, reviews, and newsletter management. Spring Security, JWT, and BCrypt provide authentication and security, while DTOs, validation, and centralized exception handling help maintain a clean and reliable API architecture.",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "Spring Data JPA",
      "MySQL",
      "Redis",
      "Kafka",
      "JWT",
      "React",
      "Angular",
      "TailwindCSS",
    ],
    link: "https://realestateapp-kritirajs-projects.vercel.app",
    github: "https://github.com/KritirajChakraborty/realestate-client",
  },
  {
    id: 2,
    title: "Impressio",
    image: project2,
    description:
      "Impressio simplifies image processing by securely storing modified images for easy access and download. Built with the MERN stack and Cloudinary, it supports uploads, editing, format conversion, quality adjustments, and DPI scaling. JWT authentication ensures privacy, creating a seamless and organized environment for managing images efficiently.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "TailwindCSS"],
    link: "https://impressioclient.vercel.app/",
    github: "https://github.com/KritirajChakraborty/Impressio",
  },
  {
    id: 3,
    title: "RentExchange",
    image: project3,
    description:
      "RentExchange is a sleek and interactive renting frontend application developed with React, utilizing Context API for state management and React Router DOM for seamless navigation. The app offers users the ability to sort rental listings based on various criteria, enhancing their search experience. Tt features a user-friendly payment modal for alerting the user in the browser, making the entire rental process more efficient and enjoyable.",
    technologies: ["React", "React-Router", "Content API", "TailwindCSS"],
    link: "https://rental-e-commerce.vercel.app/",
    github: "https://github.com/KritirajChakraborty/RentalECommerce",
  },
];

export const CONTACT = {
  address: "Bangalore, Karnataka, India ",
  phoneNo: +917002142964,
  email: "kritirajchakraborty@gmail.com",
};
